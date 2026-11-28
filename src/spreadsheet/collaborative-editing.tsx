import * as React from 'react';
import {
    CollaborativeEditingHandler,
    Spreadsheet,
    SpreadsheetComponent
} from '@syncfusion/ej2-react-spreadsheet';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { TooltipComponent } from '@syncfusion/ej2-react-popups';
import { CollaborationClient } from '@syncfusion/ej2-collaborator';
import { SampleBase } from '../common/sample-base';
import { SpreadsheetEditorAdapter } from './spreadsheetEditorAdapter';
import { grossPay } from './datasource';
import './spreadsheet.css';

Spreadsheet.Inject(CollaborativeEditingHandler);

interface CollaborativeEditingState {
    copyButtonText: string;
    shareUrl: string;
}

const SERVICE_URL: string =
    'https://appservice-267100-e9c8cxaab6a2dfeu.centralindia-01.azurewebsites.net/';

const collaboratorNames: string[] = [
    'Alex Morgan',
    'Avery Brooks',
    'Blake Turner',
    'Cameron Reed',
    'Casey Parker',
    'Charlie Evans',
    'Dakota Hayes',
    'Drew Bennett',
    'Elliot Cooper',
    'Emerson Clark',
    'Finley Adams',
    'Frankie Collins',
    'Harper Lewis',
    'Hayden Scott',
    'Jamie Carter',
    'Jordan Mitchell',
    'Jules Anderson',
    'Kai Roberts',
    'Kelly Morgan',
    'Kendall Bailey',
    'Lane Foster',
    'Logan Murphy',
    'Marley Hughes',
    'Morgan Bell',
    'Noel Richardson',
    'Oakley Ward',
    'Parker James',
    'Payton Brooks',
    'Quinn Stewart',
    'Reese Phillips',
    'Remy Watson',
    'Riley Turner',
    'Robin Coleman',
    'Rowan Jenkins',
    'Sage Perry',
    'Sam Taylor',
    'Shawn Baker',
    'Skyler Price',
    'Spencer Russell',
    'Sydney Griffin',
    'Taylor Foster',
    'Terry Howard',
    'Toby Simmons',
    'Tracy Patterson',
    'Val Carter',
    'Wesley Morris',
    'Winter Bennett',
    'Zion Parker',
    'Arden Wells',
    'Bailey Ross'
];

export class CollaborativeEditingSample extends SampleBase<{}, CollaborativeEditingState> {
    private spreadsheet: SpreadsheetComponent;
    private collaborationAdapter: SpreadsheetEditorAdapter | null = null;
    private collaborationClient: CollaborationClient | null = null;
    private collaborationInitialized: boolean = false;
    private roomName: string = '';
    private currentUserName: string = '';
    private shareTooltip: TooltipComponent | null = null;
    private shareButtonElement: HTMLElement | null = null;

    public constructor(props: {}) {
        super(props);
        this.state = {
            copyButtonText: 'Copy URL',
            shareUrl: ''
        };
    }

    private handleDocumentMouseDown = (event: MouseEvent): void => {
        const target: Node = event.target as Node;
        const tooltipElement: HTMLElement = document.querySelector(
            '.collaboration-share-tooltip.e-tooltip-wrap'
        ) as HTMLElement;

        if (
            (this.shareButtonElement && this.shareButtonElement.contains(target)) ||
            (tooltipElement && tooltipElement.contains(target))
        ) {
            return;
        }

        this.closeShareTooltip();
    };

    public componentDidMount(): void {
        document.addEventListener(
            'mousedown',
            this.handleDocumentMouseDown
        );
        document.addEventListener(
            'scroll',
            this.closeShareTooltip,
            true
        );
        window.addEventListener(
            'resize',
            this.closeShareTooltip
        );
    }

    public componentWillUnmount(): void {
        document.removeEventListener(
            'mousedown',
            this.handleDocumentMouseDown
        );
        document.removeEventListener(
            'scroll',
            this.closeShareTooltip,
            true
        );
        window.removeEventListener(
            'resize',
            this.closeShareTooltip
        );
    }

    private getCurrentUserName(): string {
        const hash: string = window.location.hash;
        const hashQueryIndex: number = hash.indexOf('?');
        const hashParams: URLSearchParams = new URLSearchParams(
            hashQueryIndex > -1 ? hash.substring(hashQueryIndex + 1) : ''
        );
        const hashUserName: string = (hashParams.get('name') || '').trim();

        if (hashUserName) {
            return hashUserName;
        }

        const queryUserName: string = (
            new URLSearchParams(window.location.search).get('name') || ''
        ).trim();

        return queryUserName || this.generateCollaboratorName();
    }

    private generateCollaboratorName(): string {
        return collaboratorNames[
            Math.floor(Math.random() * collaboratorNames.length)
        ];
    }

    private getShareUrl(): string {
        const currentUrl: URL = new URL(window.location.href);
        const hash: string = currentUrl.hash;
        const hashQueryIndex: number = hash.indexOf('?');
        const route: string = hashQueryIndex > -1
            ? hash.substring(0, hashQueryIndex)
            : hash;
        const hashParams: URLSearchParams = new URLSearchParams(
            hashQueryIndex > -1 ? hash.substring(hashQueryIndex + 1) : ''
        );

        hashParams.set('id', this.roomName);
        hashParams.delete('name');
        currentUrl.hash = route + '?' + hashParams.toString();
        currentUrl.searchParams.delete('id');
        currentUrl.searchParams.delete('name');

        return currentUrl.toString();
    }

    private showCopiedState(): void {
        this.setState({ copyButtonText: 'Copied!' });

        window.setTimeout((): void => {
            this.setState({ copyButtonText: 'Copy URL' });
        }, 3000);
    }

    private handleCopyUrl = async (): Promise<void> => {
        const shareUrl: string = this.state.shareUrl || this.getShareUrl();

        try {
            await navigator.clipboard.writeText(shareUrl);
            this.showCopiedState();
        } catch (error) {
            console.error('[Collaborative Editing] Copy URL failed.', error);
        }
    };

    private getShareTooltipContent = (): React.ReactNode => {
        const shareUrl: string = this.state.shareUrl || this.getShareUrl();

        return (
            <div className='collaboration-share-popup'>
                <div className='collaboration-share-popup-text'>
                    Copy this URL and share it with others to join the same Spreadsheet session.
                </div>
                <div className='collaboration-share-popup-controls'>
                    <input
                        className='e-input collaboration-share-url'
                        type='text'
                        value={shareUrl}
                        readOnly={true}
                        aria-label='Collaboration URL'
                        onFocus={(event: React.FocusEvent<HTMLInputElement>): void => {
                            event.currentTarget.select();
                        }}
                    />
                    <ButtonComponent
                        cssClass='e-primary'
                        onClick={this.handleCopyUrl}
                    >
                        {this.state.copyButtonText}
                    </ButtonComponent>
                </div>
            </div>
        );
    };

    private toggleShareTooltip = (): void => {
        if (!this.shareTooltip || !this.shareButtonElement) {
            return;
        }

        const tooltipElement: HTMLElement = document.querySelector(
            '.collaboration-share-tooltip.e-tooltip-wrap'
        ) as HTMLElement;

        if (tooltipElement && tooltipElement.classList.contains('e-popup-open')) {
            this.shareTooltip.close();
        } else {
            this.shareTooltip.open(this.shareButtonElement);
        }
    };

    private closeShareTooltip = (): void => {
        if (this.shareTooltip) {
            this.shareTooltip.close();
        }
    };

    private initializeCollaboration = async (): Promise<void> => {
        if (this.collaborationInitialized || !this.spreadsheet) {
            return;
        }

        this.collaborationInitialized = true;
        this.currentUserName = this.getCurrentUserName();
        this.collaborationAdapter = new SpreadsheetEditorAdapter(
            this.spreadsheet,
            SERVICE_URL,
            this.currentUserName
        );

        try {
            this.roomName = await this.collaborationAdapter.loadFromServer('Sample');
            this.setState({ shareUrl: this.getShareUrl() });
            this.collaborationClient = new CollaborationClient(
                this.collaborationAdapter,
                {
                    serviceUrl: SERVICE_URL,
                    currentUser: this.currentUserName
                }
            );
            await this.collaborationClient.joinRoomAsync(this.roomName);
        } catch (error) {
            this.collaborationInitialized = false;
            this.collaborationAdapter = null;
            this.collaborationClient = null;
            console.error('[Collaborative Editing] Failed to join the room.', error);
        }
    };

    private onCreated = async (): Promise<void> => {
        await this.initializeCollaboration();
    };

    private onActionComplete = (args: any): void => {
        if (
            !this.collaborationClient ||
            !this.collaborationAdapter ||
            !this.collaborationInitialized
        ) {
            return;
        }

        this.collaborationAdapter.sendActionToServer(args);
    };

    public render(): React.ReactNode {
        return (
            <div className='control-pane'>
                <div className='control-section collaborative-spreadsheet-control'>
                    <div className='collaboration-share-bar'>
                        <div className='collaboration-share-message'>
                            Copy and share this demo URL with others to collaborate in real time. The link contains a unique session ID that connects all participants to the same workbook.
                        </div>
                        <div className='collaboration-share-action'>
                            <TooltipComponent
                                ref={(tooltip: TooltipComponent | null): void => {
                                    this.shareTooltip = tooltip;
                                }}
                                content={this.getShareTooltipContent}
                                opensOn='Custom'
                                position='BottomCenter'
                                cssClass='collaboration-share-tooltip'
                                showTipPointer={true}
                                isSticky={false}
                            >
                                <ButtonComponent
                                    ref={(button: ButtonComponent | null): void => {
                                        this.shareButtonElement = button
                                            ? button.element
                                            : null;
                                    }}
                                    content='Share'
                                    cssClass='e-primary'
                                    onClick={this.toggleShareTooltip}
                                />
                            </TooltipComponent>
                        </div>
                    </div>
                    <SpreadsheetComponent
                        id='spreadsheet'
                        ref={(spreadsheet: SpreadsheetComponent): void => {
                            this.spreadsheet = spreadsheet;
                        }}
                        sheets={[
                            {
                                name: 'Gross Pay',
                                ranges: [
                                    {
                                        dataSource: grossPay,
                                        startCell: 'A1'
                                    }
                                ]
                            }
                        ]}
                        enableCollaborativeEditing={true}
                        created={this.onCreated}
                        actionComplete={this.onActionComplete}
                    >
                    </SpreadsheetComponent>
                </div>
                <div id='action-description'>
                    <p>
                        This sample demonstrates real-time collaborative editing in the <a target='_blank' href='https://ej2.syncfusion.com/documentation/api/spreadsheet'>Spreadsheet</a>, allowing multiple users to edit the same workbook and view each other&apos;s changes and selections.
                    </p>
                </div>
                <div id='description'>
                    <p>
                        This sample demonstrates the real-time collaborative editing capability of the Syncfusion React Spreadsheet. To enable collaborative editing, set the <code>enableCollaborativeEditing</code> property to <code>true</code> and inject the <code>CollaborativeEditingHandler</code> module into the Spreadsheet. The sample integrates with the <code>@syncfusion/ej2-collaborator</code> package to enable multi-user editing through a WebSocket/SignalR-based collaboration service. The <code>SpreadsheetEditorAdapter</code> provided with this sample acts as a bridge between the Spreadsheet, the collaboration client, and the backend collaboration service.
                    </p>
                    <p><strong>Key Features</strong></p>
                    <ul>
                        <li><strong>Real-time workbook updates</strong> - Automatically reflects supported changes made by one user in the Spreadsheet instances of all other users connected to the same room.</li>
                        <li><strong>Comprehensive action synchronization</strong> - Synchronizes Spreadsheet actions such as cell value updates, formatting, clipboard operations, sorting, filtering, row and column operations, formulas, comments, notes, hyperlinks, images, charts, validation, and other supported workbook changes across all connected users.</li>
                        <li><strong>User presence and selection</strong> - Displays the users currently connected to the collaboration session and highlights their active cell or selected range, allowing participants to see where other users are working in the workbook.</li>
                        <li><strong>Conflict resolution</strong> - Coordinates concurrent changes from multiple users and applies them in a consistent order, helping maintain workbook integrity when participants edit the same content simultaneously.</li>
                    </ul>
                    <p><strong>Documentation Links</strong></p>
                    <ul>
                        <li><a target='_blank' href='https://help.syncfusion.com/document-processing/excel/spreadsheet/react/collaborative-editing/overview'>Collaborative Editing</a></li>
                    </ul>
                    <p><strong>More Resources</strong></p>
                    <ul>
                        <li><a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/spreadsheet/enableCollaborativeEditing"> Enable Collaborative Editing API</a></li>
                        <li><a target="_blank" href="https://www.syncfusion.com/spreadsheet-editor-sdk/react-spreadsheet-editor">React Spreadsheet Editor Overview</a></li>
                    </ul>
                </div>
            </div>
        );
    }
}

export default CollaborativeEditingSample;
