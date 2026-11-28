import * as React from 'react';
import { CollaborativeEditingHandler, Spreadsheet, SpreadsheetComponent } from '@syncfusion/ej2-react-spreadsheet';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { TooltipComponent } from '@syncfusion/ej2-react-popups';
import { CollaborationClient } from '@syncfusion/ej2-collaborator';
import { updateSampleSection } from '../common/sample-base';
import { SpreadsheetEditorAdapter } from './spreadsheetEditorAdapter';
import { grossPay } from './datasource';
import './spreadsheet.css';
Spreadsheet.Inject(CollaborativeEditingHandler);
const SERVICE_URL = 'https://appservice-267100-e9c8cxaab6a2dfeu.centralindia-01.azurewebsites.net/';
const collaboratorNames = [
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
function generateCollaboratorName() {
    return collaboratorNames[Math.floor(Math.random() * collaboratorNames.length)];
}
function getCurrentUserName() {
    const hash = window.location.hash;
    const hashQueryIndex = hash.indexOf('?');
    const hashParams = new URLSearchParams(hashQueryIndex > -1 ? hash.substring(hashQueryIndex + 1) : '');
    const hashUserName = (hashParams.get('name') || '').trim();
    if (hashUserName) {
        return hashUserName;
    }
    const queryUserName = (new URLSearchParams(window.location.search).get('name') || '').trim();
    return queryUserName || generateCollaboratorName();
}
function CollaborativeEditingSample() {
    const spreadsheetRef = React.useRef(null);
    const adapterRef = React.useRef(null);
    const clientRef = React.useRef(null);
    const shareTooltipRef = React.useRef(null);
    const shareButtonElementRef = React.useRef(null);
    const initializedRef = React.useRef(false);
    const roomNameRef = React.useRef('');
    const [copyButtonText, setCopyButtonText] = React.useState('Copy URL');
    const [shareUrl, setShareUrl] = React.useState('');
    React.useEffect(() => {
        updateSampleSection();
        const closeShareTooltip = () => {
            if (shareTooltipRef.current) {
                shareTooltipRef.current.close();
            }
        };
        const handleDocumentMouseDown = (event) => {
            const target = event.target;
            const tooltipElement = document.querySelector('.collaboration-share-tooltip.e-tooltip-wrap');
            const shareButtonElement = shareButtonElementRef.current;
            if ((shareButtonElement && shareButtonElement.contains(target)) || (tooltipElement && tooltipElement.contains(target))) {
                return;
            }
            closeShareTooltip();
        };
        document.addEventListener('mousedown', handleDocumentMouseDown);
        document.addEventListener('scroll', closeShareTooltip, true);
        window.addEventListener('resize', closeShareTooltip);
        return () => {
            document.removeEventListener('mousedown', handleDocumentMouseDown);
            document.removeEventListener('scroll', closeShareTooltip, true);
            window.removeEventListener('resize', closeShareTooltip);
        };
    }, []);
    function getShareUrl() {
        const currentUrl = new URL(window.location.href);
        const hash = currentUrl.hash;
        const hashQueryIndex = hash.indexOf('?');
        const route = hashQueryIndex > -1
            ? hash.substring(0, hashQueryIndex)
            : hash;
        const hashParams = new URLSearchParams(hashQueryIndex > -1 ? hash.substring(hashQueryIndex + 1) : '');
        hashParams.set('id', roomNameRef.current);
        hashParams.delete('name');
        currentUrl.hash = route + '?' + hashParams.toString();
        currentUrl.searchParams.delete('id');
        currentUrl.searchParams.delete('name');
        return currentUrl.toString();
    }
    function showCopiedState() {
        setCopyButtonText('Copied!');
        window.setTimeout(() => {
            setCopyButtonText('Copy URL');
        }, 3000);
    }
    async function handleCopyUrl() {
        const collaborationUrl = shareUrl || getShareUrl();
        try {
            await navigator.clipboard.writeText(collaborationUrl);
            showCopiedState();
        }
        catch (error) {
            console.error('[Collaborative Editing] Copy URL failed.', error);
        }
    }
    async function initializeCollaboration() {
        const spreadsheet = spreadsheetRef.current;
        if (initializedRef.current || !spreadsheet) {
            return;
        }
        initializedRef.current = true;
        const currentUserName = getCurrentUserName();
        const adapter = new SpreadsheetEditorAdapter(spreadsheet, SERVICE_URL, currentUserName);
        adapterRef.current = adapter;
        try {
            const roomName = await adapter.loadFromServer('Sample');
            roomNameRef.current = roomName;
            setShareUrl(getShareUrl());
            const collaborationClient = new CollaborationClient(adapter, {
                serviceUrl: SERVICE_URL,
                currentUser: currentUserName
            });
            clientRef.current = collaborationClient;
            await collaborationClient.joinRoomAsync(roomName);
        }
        catch (error) {
            initializedRef.current = false;
            clientRef.current = null;
            adapterRef.current = null;
            console.error('[Collaborative Editing] Failed to join the room.', error);
        }
    }
    function actionComplete(args) {
        if (!clientRef.current || !adapterRef.current || !initializedRef.current) {
            return;
        }
        adapterRef.current.sendActionToServer(args);
    }
    function getShareTooltipContent() {
        const collaborationUrl = shareUrl || getShareUrl();
        return (<div className='collaboration-share-popup'>
                <div className='collaboration-share-popup-text'>
                    Copy this URL and share it with others to join the same Spreadsheet session.
                </div>
                <div className='collaboration-share-popup-controls'>
                    <input className='e-input collaboration-share-url' type='text' value={collaborationUrl} readOnly={true} aria-label='Collaboration URL' onFocus={(event) => {
                event.currentTarget.select();
            }}/>
                    <ButtonComponent cssClass='e-primary' onClick={handleCopyUrl}>
                        {copyButtonText}
                    </ButtonComponent>
                </div>
            </div>);
    }
    function toggleShareTooltip() {
        if (!shareTooltipRef.current || !shareButtonElementRef.current) {
            return;
        }
        const tooltipElement = document.querySelector('.collaboration-share-tooltip.e-tooltip-wrap');
        if (tooltipElement && tooltipElement.classList.contains('e-popup-open')) {
            shareTooltipRef.current.close();
        }
        else {
            shareTooltipRef.current.open(shareButtonElementRef.current);
        }
    }
    return (<div className='control-pane'>
            <div className='control-section collaborative-spreadsheet-control'>
                <div className='collaboration-share-bar'>
                    <div className='collaboration-share-message'>
                        Copy and share this demo URL with others to collaborate in real time. The link contains a unique session ID that connects all participants to the same workbook.
                    </div>
                    <div className='collaboration-share-action'>
                        <TooltipComponent ref={shareTooltipRef} content={getShareTooltipContent} opensOn='Custom' position='BottomCenter' cssClass='collaboration-share-tooltip' showTipPointer={true} isSticky={false}>
                            <ButtonComponent ref={(button) => {
            shareButtonElementRef.current = button
                ? button.element
                : null;
        }} content='Share' cssClass='e-primary' onClick={toggleShareTooltip}/>
                        </TooltipComponent>
                    </div>
                </div>
                <SpreadsheetComponent id='spreadsheet' ref={spreadsheetRef} sheets={[
            {
                name: 'Gross Pay',
                ranges: [
                    {
                        dataSource: grossPay,
                        startCell: 'A1'
                    }
                ]
            }
        ]} enableCollaborativeEditing={true} created={initializeCollaboration} actionComplete={actionComplete}>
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
        </div>);
}
export default CollaborativeEditingSample;
