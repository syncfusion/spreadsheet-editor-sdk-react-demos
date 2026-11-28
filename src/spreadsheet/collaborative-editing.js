"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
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
exports.CollaborativeEditingSample = void 0;
var React = require("react");
var ej2_react_spreadsheet_1 = require("@syncfusion/ej2-react-spreadsheet");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var ej2_react_popups_1 = require("@syncfusion/ej2-react-popups");
var ej2_collaborator_1 = require("@syncfusion/ej2-collaborator");
var sample_base_1 = require("../common/sample-base");
var spreadsheetEditorAdapter_1 = require("./spreadsheetEditorAdapter");
var datasource_1 = require("./datasource");
require("./spreadsheet.css");
ej2_react_spreadsheet_1.Spreadsheet.Inject(ej2_react_spreadsheet_1.CollaborativeEditingHandler);
var SERVICE_URL = 'https://appservice-267100-e9c8cxaab6a2dfeu.centralindia-01.azurewebsites.net/';
var collaboratorNames = [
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
var CollaborativeEditingSample = /** @class */ (function (_super) {
    __extends(CollaborativeEditingSample, _super);
    function CollaborativeEditingSample(props) {
        var _this = _super.call(this, props) || this;
        _this.collaborationAdapter = null;
        _this.collaborationClient = null;
        _this.collaborationInitialized = false;
        _this.roomName = '';
        _this.currentUserName = '';
        _this.shareTooltip = null;
        _this.shareButtonElement = null;
        _this.handleDocumentMouseDown = function (event) {
            var target = event.target;
            var tooltipElement = document.querySelector('.collaboration-share-tooltip.e-tooltip-wrap');
            if ((_this.shareButtonElement && _this.shareButtonElement.contains(target)) ||
                (tooltipElement && tooltipElement.contains(target))) {
                return;
            }
            _this.closeShareTooltip();
        };
        _this.handleCopyUrl = function () { return __awaiter(_this, void 0, void 0, function () {
            var shareUrl, error_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        shareUrl = this.state.shareUrl || this.getShareUrl();
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 3, , 4]);
                        return [4 /*yield*/, navigator.clipboard.writeText(shareUrl)];
                    case 2:
                        _a.sent();
                        this.showCopiedState();
                        return [3 /*break*/, 4];
                    case 3:
                        error_1 = _a.sent();
                        console.error('[Collaborative Editing] Copy URL failed.', error_1);
                        return [3 /*break*/, 4];
                    case 4: return [2 /*return*/];
                }
            });
        }); };
        _this.getShareTooltipContent = function () {
            var shareUrl = _this.state.shareUrl || _this.getShareUrl();
            return (React.createElement("div", { className: 'collaboration-share-popup' },
                React.createElement("div", { className: 'collaboration-share-popup-text' }, "Copy this URL and share it with others to join the same Spreadsheet session."),
                React.createElement("div", { className: 'collaboration-share-popup-controls' },
                    React.createElement("input", { className: 'e-input collaboration-share-url', type: 'text', value: shareUrl, readOnly: true, "aria-label": 'Collaboration URL', onFocus: function (event) {
                            event.currentTarget.select();
                        } }),
                    React.createElement(ej2_react_buttons_1.ButtonComponent, { cssClass: 'e-primary', onClick: _this.handleCopyUrl }, _this.state.copyButtonText))));
        };
        _this.toggleShareTooltip = function () {
            if (!_this.shareTooltip || !_this.shareButtonElement) {
                return;
            }
            var tooltipElement = document.querySelector('.collaboration-share-tooltip.e-tooltip-wrap');
            if (tooltipElement && tooltipElement.classList.contains('e-popup-open')) {
                _this.shareTooltip.close();
            }
            else {
                _this.shareTooltip.open(_this.shareButtonElement);
            }
        };
        _this.closeShareTooltip = function () {
            if (_this.shareTooltip) {
                _this.shareTooltip.close();
            }
        };
        _this.initializeCollaboration = function () { return __awaiter(_this, void 0, void 0, function () {
            var _a, error_2;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        if (this.collaborationInitialized || !this.spreadsheet) {
                            return [2 /*return*/];
                        }
                        this.collaborationInitialized = true;
                        this.currentUserName = this.getCurrentUserName();
                        this.collaborationAdapter = new spreadsheetEditorAdapter_1.SpreadsheetEditorAdapter(this.spreadsheet, SERVICE_URL, this.currentUserName);
                        _b.label = 1;
                    case 1:
                        _b.trys.push([1, 4, , 5]);
                        _a = this;
                        return [4 /*yield*/, this.collaborationAdapter.loadFromServer('Sample')];
                    case 2:
                        _a.roomName = _b.sent();
                        this.setState({ shareUrl: this.getShareUrl() });
                        this.collaborationClient = new ej2_collaborator_1.CollaborationClient(this.collaborationAdapter, {
                            serviceUrl: SERVICE_URL,
                            currentUser: this.currentUserName
                        });
                        return [4 /*yield*/, this.collaborationClient.joinRoomAsync(this.roomName)];
                    case 3:
                        _b.sent();
                        return [3 /*break*/, 5];
                    case 4:
                        error_2 = _b.sent();
                        this.collaborationInitialized = false;
                        this.collaborationAdapter = null;
                        this.collaborationClient = null;
                        console.error('[Collaborative Editing] Failed to join the room.', error_2);
                        return [3 /*break*/, 5];
                    case 5: return [2 /*return*/];
                }
            });
        }); };
        _this.onCreated = function () { return __awaiter(_this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.initializeCollaboration()];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        }); };
        _this.onActionComplete = function (args) {
            if (!_this.collaborationClient ||
                !_this.collaborationAdapter ||
                !_this.collaborationInitialized) {
                return;
            }
            _this.collaborationAdapter.sendActionToServer(args);
        };
        _this.state = {
            copyButtonText: 'Copy URL',
            shareUrl: ''
        };
        return _this;
    }
    CollaborativeEditingSample.prototype.componentDidMount = function () {
        document.addEventListener('mousedown', this.handleDocumentMouseDown);
        document.addEventListener('scroll', this.closeShareTooltip, true);
        window.addEventListener('resize', this.closeShareTooltip);
    };
    CollaborativeEditingSample.prototype.componentWillUnmount = function () {
        document.removeEventListener('mousedown', this.handleDocumentMouseDown);
        document.removeEventListener('scroll', this.closeShareTooltip, true);
        window.removeEventListener('resize', this.closeShareTooltip);
    };
    CollaborativeEditingSample.prototype.getCurrentUserName = function () {
        var hash = window.location.hash;
        var hashQueryIndex = hash.indexOf('?');
        var hashParams = new URLSearchParams(hashQueryIndex > -1 ? hash.substring(hashQueryIndex + 1) : '');
        var hashUserName = (hashParams.get('name') || '').trim();
        if (hashUserName) {
            return hashUserName;
        }
        var queryUserName = (new URLSearchParams(window.location.search).get('name') || '').trim();
        return queryUserName || this.generateCollaboratorName();
    };
    CollaborativeEditingSample.prototype.generateCollaboratorName = function () {
        return collaboratorNames[Math.floor(Math.random() * collaboratorNames.length)];
    };
    CollaborativeEditingSample.prototype.getShareUrl = function () {
        var currentUrl = new URL(window.location.href);
        var hash = currentUrl.hash;
        var hashQueryIndex = hash.indexOf('?');
        var route = hashQueryIndex > -1
            ? hash.substring(0, hashQueryIndex)
            : hash;
        var hashParams = new URLSearchParams(hashQueryIndex > -1 ? hash.substring(hashQueryIndex + 1) : '');
        hashParams.set('id', this.roomName);
        hashParams.delete('name');
        currentUrl.hash = route + '?' + hashParams.toString();
        currentUrl.searchParams.delete('id');
        currentUrl.searchParams.delete('name');
        return currentUrl.toString();
    };
    CollaborativeEditingSample.prototype.showCopiedState = function () {
        var _this = this;
        this.setState({ copyButtonText: 'Copied!' });
        window.setTimeout(function () {
            _this.setState({ copyButtonText: 'Copy URL' });
        }, 3000);
    };
    CollaborativeEditingSample.prototype.render = function () {
        var _this = this;
        return (React.createElement("div", { className: 'control-pane' },
            React.createElement("div", { className: 'control-section collaborative-spreadsheet-control' },
                React.createElement("div", { className: 'collaboration-share-bar' },
                    React.createElement("div", { className: 'collaboration-share-message' }, "Copy and share this demo URL with others to collaborate in real time. The link contains a unique session ID that connects all participants to the same workbook."),
                    React.createElement("div", { className: 'collaboration-share-action' },
                        React.createElement(ej2_react_popups_1.TooltipComponent, { ref: function (tooltip) {
                                _this.shareTooltip = tooltip;
                            }, content: this.getShareTooltipContent, opensOn: 'Custom', position: 'BottomCenter', cssClass: 'collaboration-share-tooltip', showTipPointer: true, isSticky: false },
                            React.createElement(ej2_react_buttons_1.ButtonComponent, { ref: function (button) {
                                    _this.shareButtonElement = button
                                        ? button.element
                                        : null;
                                }, content: 'Share', cssClass: 'e-primary', onClick: this.toggleShareTooltip })))),
                React.createElement(ej2_react_spreadsheet_1.SpreadsheetComponent, { id: 'spreadsheet', ref: function (spreadsheet) {
                        _this.spreadsheet = spreadsheet;
                    }, sheets: [
                        {
                            name: 'Gross Pay',
                            ranges: [
                                {
                                    dataSource: datasource_1.grossPay,
                                    startCell: 'A1'
                                }
                            ]
                        }
                    ], enableCollaborativeEditing: true, created: this.onCreated, actionComplete: this.onActionComplete })),
            React.createElement("div", { id: 'action-description' },
                React.createElement("p", null,
                    "This sample demonstrates real-time collaborative editing in the ",
                    React.createElement("a", { target: '_blank', href: 'https://ej2.syncfusion.com/documentation/api/spreadsheet' }, "Spreadsheet"),
                    ", allowing multiple users to edit the same workbook and view each other's changes and selections.")),
            React.createElement("div", { id: 'description' },
                React.createElement("p", null,
                    "This sample demonstrates the real-time collaborative editing capability of the Syncfusion React Spreadsheet. To enable collaborative editing, set the ",
                    React.createElement("code", null, "enableCollaborativeEditing"),
                    " property to ",
                    React.createElement("code", null, "true"),
                    " and inject the ",
                    React.createElement("code", null, "CollaborativeEditingHandler"),
                    " module into the Spreadsheet. The sample integrates with the ",
                    React.createElement("code", null, "@syncfusion/ej2-collaborator"),
                    " package to enable multi-user editing through a WebSocket/SignalR-based collaboration service. The ",
                    React.createElement("code", null, "SpreadsheetEditorAdapter"),
                    " provided with this sample acts as a bridge between the Spreadsheet, the collaboration client, and the backend collaboration service."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("strong", null, "Real-time workbook updates"),
                        " - Automatically reflects supported changes made by one user in the Spreadsheet instances of all other users connected to the same room."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Comprehensive action synchronization"),
                        " - Synchronizes Spreadsheet actions such as cell value updates, formatting, clipboard operations, sorting, filtering, row and column operations, formulas, comments, notes, hyperlinks, images, charts, validation, and other supported workbook changes across all connected users."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "User presence and selection"),
                        " - Displays the users currently connected to the collaboration session and highlights their active cell or selected range, allowing participants to see where other users are working in the workbook."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Conflict resolution"),
                        " - Coordinates concurrent changes from multiple users and applies them in a consistent order, helping maintain workbook integrity when participants edit the same content simultaneously.")),
                React.createElement("p", null,
                    React.createElement("strong", null, "Documentation Links")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: '_blank', href: 'https://help.syncfusion.com/document-processing/excel/spreadsheet/react/collaborative-editing/overview' }, "Collaborative Editing"))),
                React.createElement("p", null,
                    React.createElement("strong", null, "More Resources")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/api/spreadsheet/enableCollaborativeEditing" }, " Enable Collaborative Editing API")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/spreadsheet-editor-sdk/react-spreadsheet-editor" }, "React Spreadsheet Editor Overview"))))));
    };
    return CollaborativeEditingSample;
}(sample_base_1.SampleBase));
exports.CollaborativeEditingSample = CollaborativeEditingSample;
exports.default = CollaborativeEditingSample;
