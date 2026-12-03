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
exports.Notes = void 0;
var React = require("react");
var ej2_react_spreadsheet_1 = require("@syncfusion/ej2-react-spreadsheet");
var sample_base_1 = require("../common/sample-base");
var data_1 = require("./data");
require("./spreadsheet.css");
var Notes = /** @class */ (function (_super) {
    __extends(Notes, _super);
    function Notes() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.cellStyle = { fontWeight: 'bold', textAlign: 'center' };
        _this.currencyFormat = '$#,##0.00';
        return _this;
    }
    Notes.prototype.onCreated = function () {
        this.spreadsheet.hideRibbonTabs(['Home', 'Insert', 'Formulas', 'Data', 'View'], true);
        this.spreadsheet.numberFormat('$#,##0.00', 'F4:F12');
        this.spreadsheet.numberFormat('$###', 'E4:E12');
        this.spreadsheet.freezePanes(3, 0);
    };
    Notes.prototype.render = function () {
        var _this = this;
        return (React.createElement("div", { className: 'control-pane' },
            React.createElement("div", { className: 'control-section spreadsheet-control' },
                React.createElement(ej2_react_spreadsheet_1.SpreadsheetComponent, { openUrl: 'https://document.syncfusion.com/web-services/spreadsheet-editor/api/spreadsheet/open', saveUrl: 'https://document.syncfusion.com/web-services/spreadsheet-editor/api/spreadsheet/save', ref: function (ssObj) { _this.spreadsheet = ssObj; }, created: this.onCreated.bind(this) },
                    React.createElement(ej2_react_spreadsheet_1.SheetsDirective, null,
                        React.createElement(ej2_react_spreadsheet_1.SheetDirective, { name: 'Cart' },
                            React.createElement(ej2_react_spreadsheet_1.RangesDirective, null,
                                React.createElement(ej2_react_spreadsheet_1.RangeDirective, { dataSource: data_1.notesData, startCell: 'B3' })),
                            React.createElement(ej2_react_spreadsheet_1.RowsDirective, null,
                                React.createElement(ej2_react_spreadsheet_1.RowDirective, null,
                                    React.createElement(ej2_react_spreadsheet_1.CellsDirective, null,
                                        React.createElement(ej2_react_spreadsheet_1.CellDirective, { value: 'Shopping Cart', rowSpan: 2, colSpan: 6, style: { fontSize: '20pt', fontWeight: 'bold', textAlign: 'center', backgroundColor: '#279377', verticalAlign: 'middle', color: '#ffffff' } }))),
                                React.createElement(ej2_react_spreadsheet_1.RowDirective, { index: 2 },
                                    React.createElement(ej2_react_spreadsheet_1.CellsDirective, null,
                                        React.createElement(ej2_react_spreadsheet_1.CellDirective, { value: 'Product ID', style: this.cellStyle }),
                                        React.createElement(ej2_react_spreadsheet_1.CellDirective, { style: this.cellStyle }),
                                        React.createElement(ej2_react_spreadsheet_1.CellDirective, { style: this.cellStyle }),
                                        React.createElement(ej2_react_spreadsheet_1.CellDirective, { style: this.cellStyle }),
                                        React.createElement(ej2_react_spreadsheet_1.CellDirective, { style: this.cellStyle }),
                                        React.createElement(ej2_react_spreadsheet_1.CellDirective, { style: this.cellStyle, notes: { text: 'This column represents the total revenue of all products.', isVisible: true } }))),
                                React.createElement(ej2_react_spreadsheet_1.RowDirective, null,
                                    React.createElement(ej2_react_spreadsheet_1.CellsDirective, null,
                                        React.createElement(ej2_react_spreadsheet_1.CellDirective, { value: '101', style: { textAlign: 'left' } }),
                                        React.createElement(ej2_react_spreadsheet_1.CellDirective, { index: 1, notes: { text: 'This product has been the most profitable this month.' } }))),
                                React.createElement(ej2_react_spreadsheet_1.RowDirective, null,
                                    React.createElement(ej2_react_spreadsheet_1.CellsDirective, null,
                                        React.createElement(ej2_react_spreadsheet_1.CellDirective, { value: '102', style: { textAlign: 'left' } }),
                                        React.createElement(ej2_react_spreadsheet_1.CellDirective, { index: 1, notes: { text: 'This product has had the lowest sales in terms of quantity this month.' } }))),
                                React.createElement(ej2_react_spreadsheet_1.RowDirective, null,
                                    React.createElement(ej2_react_spreadsheet_1.CellsDirective, null,
                                        React.createElement(ej2_react_spreadsheet_1.CellDirective, { value: '103', style: { textAlign: 'left' } }),
                                        React.createElement(ej2_react_spreadsheet_1.CellDirective, { index: 1, notes: { text: 'This product has been the least profitable this month.' } }))),
                                React.createElement(ej2_react_spreadsheet_1.RowDirective, null,
                                    React.createElement(ej2_react_spreadsheet_1.CellsDirective, null,
                                        React.createElement(ej2_react_spreadsheet_1.CellDirective, { value: '104', style: { textAlign: 'left' } }))),
                                React.createElement(ej2_react_spreadsheet_1.RowDirective, null,
                                    React.createElement(ej2_react_spreadsheet_1.CellsDirective, null,
                                        React.createElement(ej2_react_spreadsheet_1.CellDirective, { value: '105', style: { textAlign: 'left' } }),
                                        React.createElement(ej2_react_spreadsheet_1.CellDirective, { index: 1, notes: { text: 'This product has had the highest sales in terms of quantity this month.' } }))),
                                React.createElement(ej2_react_spreadsheet_1.RowDirective, null,
                                    React.createElement(ej2_react_spreadsheet_1.CellsDirective, null,
                                        React.createElement(ej2_react_spreadsheet_1.CellDirective, { value: '106', style: { textAlign: 'left' } }))),
                                React.createElement(ej2_react_spreadsheet_1.RowDirective, null,
                                    React.createElement(ej2_react_spreadsheet_1.CellsDirective, null,
                                        React.createElement(ej2_react_spreadsheet_1.CellDirective, { value: '107', style: { textAlign: 'left' } }))),
                                React.createElement(ej2_react_spreadsheet_1.RowDirective, null,
                                    React.createElement(ej2_react_spreadsheet_1.CellsDirective, null,
                                        React.createElement(ej2_react_spreadsheet_1.CellDirective, { value: '108', style: { textAlign: 'left' } }))),
                                React.createElement(ej2_react_spreadsheet_1.RowDirective, null,
                                    React.createElement(ej2_react_spreadsheet_1.CellsDirective, null,
                                        React.createElement(ej2_react_spreadsheet_1.CellDirective, { value: '109', style: { textAlign: 'left' } }))),
                                React.createElement(ej2_react_spreadsheet_1.RowDirective, null,
                                    React.createElement(ej2_react_spreadsheet_1.CellsDirective, null,
                                        React.createElement(ej2_react_spreadsheet_1.CellDirective, { index: 4, value: 'Total Amount', style: { border: '1px solid #A6A6A6', fontWeight: 'bold', textAlign: 'center', verticalAlign: 'middle' } }),
                                        React.createElement(ej2_react_spreadsheet_1.CellDirective, { formula: '=Sum(F4:F12)', format: this.currencyFormat, style: { border: '1px solid #A6A6A6', textAlign: 'right', verticalAlign: 'middle', fontWeight: 'bold' } })))),
                            React.createElement(ej2_react_spreadsheet_1.ColumnsDirective, null,
                                React.createElement(ej2_react_spreadsheet_1.ColumnDirective, { width: 88 }),
                                React.createElement(ej2_react_spreadsheet_1.ColumnDirective, { width: 120 }),
                                React.createElement(ej2_react_spreadsheet_1.ColumnDirective, { width: 100 }),
                                React.createElement(ej2_react_spreadsheet_1.ColumnDirective, { width: 100 }),
                                React.createElement(ej2_react_spreadsheet_1.ColumnDirective, { width: 100 }),
                                React.createElement(ej2_react_spreadsheet_1.ColumnDirective, { width: 110 })))))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null,
                    "This sample demonstrates the ",
                    React.createElement("b", null, "Notes"),
                    " feature using the shopping cart scenario as an example.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null,
                    "The ",
                    React.createElement("b", null, "Notes"),
                    " feature lets you add annotations to cells while reviewing a worksheet. When a cell contains a note, a red indicator appears in the corner. Hover over the indicator to view the note. You can enable or disable notes using the ",
                    React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#enablenotes" },
                        React.createElement("code", null, "enableNotes")),
                    "property; by default, it's enabled."),
                React.createElement("p", null,
                    "Notes can be added directly to cells using the context menu, the ribbon, or programmatically using the ",
                    React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#updatecell" },
                        React.createElement("code", null, "updateCell")),
                    "method. You can perform the following actions:"),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("b", null, "Add Note"),
                        " - Create a new note for a cell to provide feedback or context."),
                    React.createElement("li", null,
                        React.createElement("b", null, "Edit Note"),
                        " - Update the text of an existing note to keep information accurate."),
                    React.createElement("li", null,
                        React.createElement("b", null, "Delete Note"),
                        " - Remove a note when it's no longer needed."),
                    React.createElement("li", null,
                        React.createElement("b", null, "Show/Hide Note"),
                        " - Toggle the visibility of the note on the selected cell."),
                    React.createElement("li", null,
                        React.createElement("b", null, "Previous Note"),
                        " - Navigate to the previous note in the workbook."),
                    React.createElement("li", null,
                        React.createElement("b", null, "Next Note"),
                        " - Navigate to the next note in the workbook."),
                    React.createElement("li", null,
                        React.createElement("b", null, "Show All Notes"),
                        " - Display all notes in the worksheet for a comprehensive view.")),
                React.createElement("p", null,
                    "The following keyboard shortcuts apply to the ",
                    React.createElement("b", null, "Notes"),
                    " feature:"),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("kbd", null, "Shift"),
                        " + ",
                        React.createElement("kbd", null, "F2"),
                        " - Add a note to the current cell."),
                    React.createElement("li", null,
                        React.createElement("kbd", null, "Esc"),
                        " - Save and close the note only if the ",
                        React.createElement("code", null, "isVisible"),
                        " property is set to ",
                        React.createElement("code", null, "false"),
                        ".")),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("b", null, "Cell annotations and feedback"),
                        " - Add notes to cells to provide review feedback and contextual information."),
                    React.createElement("li", null,
                        React.createElement("b", null, "Note management"),
                        " - Create, edit, delete, and update notes using the ribbon, context menu, keyboard shortcuts, or programmatic APIs."),
                    React.createElement("li", null,
                        React.createElement("b", null, "Note navigation"),
                        " - Quickly move between notes across worksheets using Previous Note and Next Note commands during document review."),
                    React.createElement("li", null,
                        React.createElement("b", null, "Flexible note visibility"),
                        " - Show, hide, or display all notes in a worksheet to improve accessibility and streamline review workflows."),
                    React.createElement("li", null,
                        React.createElement("b", null, "Import, export, and persistence"),
                        " - Preserve notes when opening and saving supported Excel workbook formats, ensuring annotations remain available across sessions.")),
                React.createElement("p", null, "Learn how to add, edit, and navigate cell notes to annotate a worksheet during review, as demonstrated in this sample."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Documentation Links")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/excel/spreadsheet/react/notes" }, "Notes")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/excel/spreadsheet/react/notes#adding-a-note" }, "Adding a note")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/excel/spreadsheet/react/notes#editing-a-note" }, "Editing a note")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/excel/spreadsheet/react/notes#disabling-notes" }, "Disabling notes"))),
                React.createElement("p", null,
                    React.createElement("strong", null, "More Resources")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#enablenotes" }, "Enable notes API Reference")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/spreadsheet-editor-sdk/react-spreadsheet-editor" }, "React Spreadsheet Editor Overview"))))));
    };
    return Notes;
}(sample_base_1.SampleBase));
exports.Notes = Notes;
