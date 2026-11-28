import {
    Spreadsheet
} from '@syncfusion/ej2-react-spreadsheet';
import type {
    ICollaborationActionData,
    ICollaborationProvider
} from '@syncfusion/ej2-collaborator';

export class SpreadsheetEditorAdapter implements ICollaborationProvider {
    private spreadsheet: Spreadsheet;
    private serviceUrl: string;
    private currentUser: string;

    public currentRoomName: string = '';

    public constructor(
        spreadsheet: Spreadsheet,
        serviceUrl: string,
        currentUser: string
    ) {
        this.spreadsheet = spreadsheet;
        this.serviceUrl = serviceUrl.endsWith('/')
            ? serviceUrl
            : serviceUrl + '/';
        this.currentUser = currentUser;
    }

    /**
     * Loads the document from the collaborative editing service, synchronizes
     * the version and room info, and returns the room name.  Browser 2 (or any
     * subsequent participant) receives the server-authoritative version so that
     * incoming remote actions are applied without a version gap.
     */
    public async loadFromServer(fileName: string): Promise<string> {
        const roomName: string = this.getRoomName();
        this.currentRoomName = roomName;

        if (!this.spreadsheet.collaborativeEditingModule) {
            throw new Error(
                'CollaborativeEditing module is unavailable. Ensure that ' +
                'CollaborativeEditing is injected and ' +
                'enableCollaborativeEditing is set to true.'
            );
        }

        const response: Response = await fetch(
            this.serviceUrl + 'api/CollaborativeEditing/ImportFile',
            {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ fileName, roomName })
            }
        );

        if (!response.ok) {
            throw new Error(
                'Failed to load document from collaborative editing service.'
            );
        }

        const responseText: string = await response.text();
        const data: any = JSON.parse(responseText);

        // Use the server-provided version — never hardcode 0.
        this.spreadsheet.collaborativeEditingModule.updateRoomInfo(
            roomName,
            data.version,
            this.serviceUrl + 'api/CollaborativeEditing/'
        );

        this.spreadsheet.collaborativeEditingModule.setLocalUser(
            this.currentUser
        );

        // Only open from JSON if content already exists (subsequent joins).
        if (data.sfdt) {
            this.spreadsheet.openFromJson({ file: data.sfdt });
        }

        return roomName;
    }

    public sendActionToServer(action: any): void {
        if (!action) {
            return;
        }

        this.spreadsheet.collaborativeEditingModule.sendActionToServer(
            action
        );
    }

    public applyRemoteAction(
        action: string,
        data: ICollaborationActionData
    ): void {
        if (!data) {
            return;
        }

        this.spreadsheet.collaborativeEditingModule.applyRemoteAction(
            action,
            (data as any).payload
        );
    }

    private getRoomName(): string {
        const hash: string = window.location.hash;
        const hashQueryIndex: number = hash.indexOf('?');
        const route: string = hashQueryIndex > -1
            ? hash.substring(0, hashQueryIndex)
            : hash;
        const queryText: string = hashQueryIndex > -1
            ? hash.substring(hashQueryIndex + 1)
            : '';
        const hashParams: URLSearchParams = new URLSearchParams(queryText);
        let roomId: string = (hashParams.get('id') || '').trim();

        if (!roomId) {
            roomId = (
                new URLSearchParams(window.location.search).get('id') || ''
            ).trim();
        }

        if (!roomId) {
            roomId = Math.random().toString(32).slice(2);
            hashParams.set('id', roomId);
            window.history.replaceState(
                {},
                '',
                route + '?' + hashParams.toString()
            );
        }

        return roomId;
    }
}
