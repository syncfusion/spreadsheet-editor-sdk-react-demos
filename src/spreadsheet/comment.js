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
Object.defineProperty(exports, "__esModule", { value: true });
exports.Comment = void 0;
var React = require("react");
var ej2_react_spreadsheet_1 = require("@syncfusion/ej2-react-spreadsheet");
var sample_base_1 = require("../common/sample-base");
var data_1 = require("./data");
require("./spreadsheet.css");
/**
 * Comments sample
 */
var Comment = /** @class */ (function (_super) {
    __extends(Comment, _super);
    function Comment() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    Comment.prototype.onCreated = function () {
        this.spreadsheet.cellFormat({ fontWeight: 'bold', textAlign: 'center' }, 'Shipment Details!A1:F1');
        this.spreadsheet.hideRibbonTabs(['Home', 'Insert', 'Formulas', 'Data', 'View'], true);
        // Added comments using the updateCell method.
        this.spreadsheet.updateCell({
            comment: {
                author: 'Cristi Espinos', text: 'Validate customer name for Order 10249.', createdTime: 'November 18, 2025 at 4:00 PM',
                isResolved: false, replies: [{ author: 'Julius Gorner', text: 'Confirmed as Karin Josephs', createdTime: 'November 18, 2025 at 4:30 PM' },
                    { author: 'Cristi Espinos', text: 'Perfect, noted.', createdTime: 'November 18, 2025 at 5:30 PM' }]
            }
        }, 'Shipment Details!B3');
        this.spreadsheet.updateCell({
            comment: {
                author: 'Cristi Espinos', text: 'Verify address details for delivery.', createdTime: 'November 18, 2025 at 4:00 PM',
                isResolved: true, replies: [{ author: 'Julius Gorner', text: 'Address confirmed as Boulevard Tirou, 255.', createdTime: 'November 18, 2025 at 4:30 PM' }]
            }
        }, 'Shipment Details!C6');
        this.spreadsheet.updateCell({
            comment: {
                author: 'Cristi Espinos', text: 'Confirm country for Order 10255 delivery.', createdTime: 'November 18, 2025 at 4:00 PM',
                isResolved: false, replies: [{ author: 'Julius Gorner', text: 'Country verified as Switzerland.', createdTime: 'November 18, 2025 at 4:30 PM' },
                    { author: 'Cristi Espinos', text: 'Acknowledged.', createdTime: 'November 18, 2025 at 5:30 PM' }]
            }
        }, 'Shipment Details!D9');
    };
    Comment.prototype.render = function () {
        var _this = this;
        return (React.createElement("div", { className: 'control-pane' },
            React.createElement("div", { className: 'control-section spreadsheet-control' },
                React.createElement(ej2_react_spreadsheet_1.SpreadsheetComponent, { ref: function (ssObj) { _this.spreadsheet = ssObj; }, created: this.onCreated.bind(this), showCommentsPane: true, openUrl: 'https://document.syncfusion.com/web-services/spreadsheet-editor/api/spreadsheet/open', saveUrl: 'https://document.syncfusion.com/web-services/spreadsheet-editor/api/spreadsheet/save' },
                    React.createElement(ej2_react_spreadsheet_1.SheetsDirective, null,
                        React.createElement(ej2_react_spreadsheet_1.SheetDirective, { name: 'Shipment Details' },
                            React.createElement(ej2_react_spreadsheet_1.RangesDirective, null,
                                React.createElement(ej2_react_spreadsheet_1.RangeDirective, { dataSource: data_1.shipmentDetails })),
                            React.createElement(ej2_react_spreadsheet_1.ColumnsDirective, null,
                                React.createElement(ej2_react_spreadsheet_1.ColumnDirective, { width: 80 }),
                                React.createElement(ej2_react_spreadsheet_1.ColumnDirective, { width: 130 }),
                                React.createElement(ej2_react_spreadsheet_1.ColumnDirective, { width: 150 }),
                                React.createElement(ej2_react_spreadsheet_1.ColumnDirective, { width: 100 }),
                                React.createElement(ej2_react_spreadsheet_1.ColumnDirective, { width: 100 })),
                            React.createElement(ej2_react_spreadsheet_1.RowsDirective, null,
                                React.createElement(ej2_react_spreadsheet_1.RowDirective, { index: 1 },
                                    React.createElement(ej2_react_spreadsheet_1.CellsDirective, null,
                                        React.createElement(ej2_react_spreadsheet_1.CellDirective, { index: 4, comment: {
                                                author: 'Julius Gorner', text: 'Confirm delivery status for Order 10248.', createdTime: 'November 18, 2025 at 3:00 PM',
                                                isResolved: true, replies: [{ author: 'Cristi Espinos', text: 'Status verified as delivered.', createdTime: 'November 18, 2025 at 3:30 PM' },
                                                    { author: 'Julius Gorner', text: 'Acknowledged, thank you.', createdTime: 'November 18, 2025 at 3:45 PM' }]
                                            } }))),
                                React.createElement(ej2_react_spreadsheet_1.RowDirective, { index: 3 },
                                    React.createElement(ej2_react_spreadsheet_1.CellsDirective, null,
                                        React.createElement(ej2_react_spreadsheet_1.CellDirective, { index: 4, comment: {
                                                author: 'Julius Gorner', text: 'Order 10250 is marked as Shipped, any update on current status?', createdTime: 'November 16, 2025 at 9:00 PM',
                                                isResolved: false, replies: [{ author: 'Cristi Espinos', text: 'Shipment is in transit.', createdTime: 'November 17, 2025 at 3:30 PM' },
                                                    { author: 'Julius Gorner', text: 'Thanks for the update.', createdTime: 'November 17, 2025 at 3:45 PM' }]
                                            } }))),
                                React.createElement(ej2_react_spreadsheet_1.RowDirective, { index: 6 },
                                    React.createElement(ej2_react_spreadsheet_1.CellsDirective, null,
                                        React.createElement(ej2_react_spreadsheet_1.CellDirective, { index: 4, comment: {
                                                author: 'Julius Gorner', text: 'Reason for cancellation of Order 10253?', createdTime: 'November 18, 2025 at 1:00 PM',
                                                isResolved: false, replies: [{ author: 'Cristi Espinos', text: 'Customer requested cancellation.', createdTime: 'November 18, 2025 at 1:30 PM' },
                                                    { author: 'Julius Gorner', text: 'Understood, thanks.', createdTime: 'November 18, 2025 at 3:15 PM' }]
                                            } }))),
                                React.createElement(ej2_react_spreadsheet_1.RowDirective, { index: 7 },
                                    React.createElement(ej2_react_spreadsheet_1.CellsDirective, null,
                                        React.createElement(ej2_react_spreadsheet_1.CellDirective, { index: 4, comment: {
                                                author: 'Julius Gorner', text: 'Pending status for Order 10254 - any progress?', createdTime: 'November 19, 2025 at 3:00 PM',
                                                isResolved: false, replies: [{ author: 'Cristi Espinos', text: 'Awaiting customs clearance.', createdTime: 'November 19, 2025 at 3:30 PM' },
                                                    { author: 'Julius Gorner', text: 'Please keep me posted,', createdTime: 'November 19, 2025 at 3:45 PM' }]
                                            } }))),
                                React.createElement(ej2_react_spreadsheet_1.RowDirective, { index: 9 },
                                    React.createElement(ej2_react_spreadsheet_1.CellsDirective, null,
                                        React.createElement(ej2_react_spreadsheet_1.CellDirective, { index: 4, comment: {
                                                author: 'Julius Gorner', text: 'Order 10256 shipped, tracking details shared?', createdTime: 'November 18, 2025 at 3:00 AM',
                                                isResolved: false, replies: [{ author: 'Cristi Espinos', text: 'Tracking sent via email,', createdTime: 'November 18, 2025 at 3:30 AM' },
                                                    { author: 'Julius Gorner', text: 'Received, thank you,', createdTime: 'November 18, 2025 at 3:45 AM' }]
                                            } }))),
                                React.createElement(ej2_react_spreadsheet_1.RowDirective, { index: 10 },
                                    React.createElement(ej2_react_spreadsheet_1.CellsDirective, null,
                                        React.createElement(ej2_react_spreadsheet_1.CellDirective, { index: 4, comment: {
                                                author: 'Julius Gorner', text: 'Delivered order 10257, confirm recipient name.', createdTime: 'November 18, 2025 at 2:00 PM',
                                                isResolved: true, replies: [{ author: 'Cristi Espinos', text: 'Recipient verified as Michael Holz.', createdTime: 'November 18, 2025 at 2:30 PM' },
                                                    { author: 'Julius Gorner', text: 'Great, noted.', createdTime: 'November 18, 2025 at 2:45 PM' }]
                                            } }))),
                                React.createElement(ej2_react_spreadsheet_1.RowDirective, { index: 11 },
                                    React.createElement(ej2_react_spreadsheet_1.CellsDirective, null,
                                        React.createElement(ej2_react_spreadsheet_1.CellDirective, { index: 4, comment: {
                                                author: 'Julius Gorner', text: 'Order 10258 cancelled, reason documented?', createdTime: 'November 18, 2025 at 12:00 PM',
                                                isResolved: false, replies: [{ author: 'Cristi Espinos', text: 'Customer changed requirements', createdTime: 'November 18, 2025 at 12:30 PM' },
                                                    { author: 'Julius Gorner', text: 'Understood, thanks.', createdTime: 'November 18, 2025 at 12:45 PM' }]
                                            } })))))))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null,
                    "This sample showcases ",
                    React.createElement("b", null, "threaded comments"),
                    " using shipment data. Add remarks and replies to cells, preview comments on hover, and manage threads from an optional review pane.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null,
                    "The ",
                    React.createElement("b", null, "Comments"),
                    " feature lets you add remarks and threaded replies to cells. When a cell contains a comment, a small indicator appears in its corner. Hover over the indicator to view the comment. You can show or hide the comments review pane using the ",
                    React.createElement("code", null, "showCommentsPane"),
                    " property:"),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("code", null, "false"),
                        " (default) - Hides the review pane."),
                    React.createElement("li", null,
                        React.createElement("code", null, "true"),
                        " - Displays the review pane.")),
                React.createElement("p", null,
                    "Comments can be added directly to cells via the context menu, the ribbon, the comments review pane, or programmatically using the ",
                    React.createElement("code", null, "updateCell"),
                    " method. You can perform the following actions:"),
                React.createElement("p", null,
                    React.createElement("ul", null,
                        React.createElement("li", null,
                            React.createElement("b", null, "Add Comment"),
                            " - Create a new comment to provide feedback or context."),
                        React.createElement("li", null,
                            React.createElement("b", null, "Edit Comment"),
                            " - Update the text of a comment or reply to keep information accurate."),
                        React.createElement("li", null,
                            React.createElement("b", null, "Delete Comment"),
                            " - Remove a single comment, a reply, or the entire thread when it's no longer needed."),
                        React.createElement("li", null,
                            React.createElement("b", null, "Reply"),
                            " - Add one or more replies to an existing comment thread to provide additional details or answers."),
                        React.createElement("li", null,
                            React.createElement("b", null, "Resolve"),
                            " - Mark a comment thread as resolved when the issue has been addressed."),
                        React.createElement("li", null,
                            React.createElement("b", null, "Reopen"),
                            " - Restore a resolved thread if further discussion or clarification is required."))),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("strong", null, "Threaded comments"),
                        " - Add contextual feedback to cells without modifying the underlying worksheet data."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Comment lifecycle managemen"),
                        " -  Create, edit, delete, resolve, and reopen comment threads to manage review workflows effectively."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Comments review pane"),
                        " - View, navigate, filter, and manage comment threads from a centralized review interface."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Workbook-wide comment navigation"),
                        " - Move quickly between commented cells across worksheets to streamline review and validation processes.."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Author and status tracking"),
                        " - Maintain author information and track active or resolved comment threads for better collaboration visibility.")),
                React.createElement("p", null, "Learn how to add, reply, resolve, and manage threaded comments on cells using the comments review pane, as demonstrated in this sample."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Documentation Links")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/excel/spreadsheet/react/comment" }, "Comment overview")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/excel/spreadsheet/react/comment#adding-a-comment" }, "Adding comment")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/excel/spreadsheet/react/comment#editing-a-comment" }, "Editing comment")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/excel/spreadsheet/react/comment#deleting-a-comment-or-reply" }, "Deleting comment or reply")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/excel/spreadsheet/react/comment#resolve-and-reopen" }, "Resolve and Reopen"))),
                React.createElement("p", null,
                    React.createElement("strong", null, "More Resources")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/api/spreadsheet/spreadsheetcomment" }, "Spreadsheet Comment API Reference")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/spreadsheet-editor-sdk/react-spreadsheet-editor" }, "React Spreadsheet Editor Overview"))))));
    };
    return Comment;
}(sample_base_1.SampleBase));
exports.Comment = Comment;
