"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SpreadsheetEditorAdapter = void 0;
var SpreadsheetEditorAdapter = /** @class */ (function () {
    function SpreadsheetEditorAdapter(spreadsheet, serviceUrl, currentUser) {
        this.currentRoomName = '';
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
    SpreadsheetEditorAdapter.prototype.loadFromServer = function (fileName) {
        return __awaiter(this, void 0, void 0, function () {
            var roomName, response, responseText, data;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        roomName = this.getRoomName();
                        this.currentRoomName = roomName;
                        if (!this.spreadsheet.collaborativeEditingModule) {
                            throw new Error('CollaborativeEditing module is unavailable. Ensure that ' +
                                'CollaborativeEditing is injected and ' +
                                'enableCollaborativeEditing is set to true.');
                        }
                        return [4 /*yield*/, fetch(this.serviceUrl + 'api/CollaborativeEditing/ImportFile', {
                                method: 'POST',
                                headers: { 'Content-Type': 'application/json' },
                                body: JSON.stringify({ fileName: fileName, roomName: roomName })
                            })];
                    case 1:
                        response = _a.sent();
                        if (!response.ok) {
                            throw new Error('Failed to load document from collaborative editing service.');
                        }
                        return [4 /*yield*/, response.text()];
                    case 2:
                        responseText = _a.sent();
                        data = JSON.parse(responseText);
                        // Use the server-provided version — never hardcode 0.
                        this.spreadsheet.collaborativeEditingModule.updateRoomInfo(roomName, data.version, this.serviceUrl + 'api/CollaborativeEditing/');
                        this.spreadsheet.collaborativeEditingModule.setLocalUser(this.currentUser);
                        // Only open from JSON if content already exists (subsequent joins).
                        if (data.sfdt) {
                            this.spreadsheet.openFromJson({ file: data.sfdt });
                        }
                        return [2 /*return*/, roomName];
                }
            });
        });
    };
    SpreadsheetEditorAdapter.prototype.sendActionToServer = function (action) {
        if (!action) {
            return;
        }
        this.spreadsheet.collaborativeEditingModule.sendActionToServer(action);
    };
    SpreadsheetEditorAdapter.prototype.applyRemoteAction = function (action, data) {
        if (!data) {
            return;
        }
        this.spreadsheet.collaborativeEditingModule.applyRemoteAction(action, data.payload);
    };
    SpreadsheetEditorAdapter.prototype.getRoomName = function () {
        var hash = window.location.hash;
        var hashQueryIndex = hash.indexOf('?');
        var route = hashQueryIndex > -1
            ? hash.substring(0, hashQueryIndex)
            : hash;
        var queryText = hashQueryIndex > -1
            ? hash.substring(hashQueryIndex + 1)
            : '';
        var hashParams = new URLSearchParams(queryText);
        var roomId = (hashParams.get('id') || '').trim();
        if (!roomId) {
            roomId = (new URLSearchParams(window.location.search).get('id') || '').trim();
        }
        if (!roomId) {
            roomId = Math.random().toString(32).slice(2);
            hashParams.set('id', roomId);
            window.history.replaceState({}, '', route + '?' + hashParams.toString());
        }
        return roomId;
    };
    return SpreadsheetEditorAdapter;
}());
exports.SpreadsheetEditorAdapter = SpreadsheetEditorAdapter;
