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
exports.Default = void 0;
var React = require("react");
var ej2_react_spreadsheet_1 = require("@syncfusion/ej2-react-spreadsheet");
var ej2_react_spreadsheet_2 = require("@syncfusion/ej2-react-spreadsheet");
var ej2_react_spreadsheet_3 = require("@syncfusion/ej2-react-spreadsheet");
var data_1 = require("./data");
var sample_base_1 = require("../common/sample-base");
require("./spreadsheet.css");
/**
 * Default Spreadsheet sample
 */
var Default = /** @class */ (function (_super) {
    __extends(Default, _super);
    function Default() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.boldRight = { fontWeight: 'bold', textAlign: 'right' };
        _this.bold = { fontWeight: 'bold' };
        return _this;
    }
    Default.prototype.onCreated = function () {
        // Apply styles to the specified range in the active sheet.
        this.spreadsheet.cellFormat({ fontWeight: 'bold', textAlign: 'center', verticalAlign: 'middle' }, 'A1:F1');
        // Apply format to the specified range in the active sheet.
        this.spreadsheet.numberFormat('$#,##0.00', 'F2:F31');
        // The default format code for the date format is 'm/d/yyyy'.
        this.spreadsheet.numberFormat('m/d/yyyy', 'E2:E30');
    };
    Default.prototype.render = function () {
        var _this = this;
        return (React.createElement("div", { className: 'control-pane' },
            React.createElement("div", { className: 'control-section spreadsheet-control' },
                React.createElement(ej2_react_spreadsheet_3.SpreadsheetComponent, { openUrl: 'https://document.syncfusion.com/web-services/spreadsheet-editor/api/spreadsheet/open', saveUrl: 'https://document.syncfusion.com/web-services/spreadsheet-editor/api/spreadsheet/save', ref: function (ssObj) { _this.spreadsheet = ssObj; }, created: this.onCreated.bind(this) },
                    React.createElement(ej2_react_spreadsheet_1.SheetsDirective, null,
                        React.createElement(ej2_react_spreadsheet_1.SheetDirective, { name: "Car Sales Report" },
                            React.createElement(ej2_react_spreadsheet_1.RangesDirective, null,
                                React.createElement(ej2_react_spreadsheet_1.RangeDirective, { dataSource: data_1.defaultData })),
                            React.createElement(ej2_react_spreadsheet_2.RowsDirective, null,
                                React.createElement(ej2_react_spreadsheet_2.RowDirective, { index: 30 },
                                    React.createElement(ej2_react_spreadsheet_2.CellsDirective, null,
                                        React.createElement(ej2_react_spreadsheet_2.CellDirective, { index: 4, value: "Total Amount:", style: this.boldRight }),
                                        React.createElement(ej2_react_spreadsheet_2.CellDirective, { formula: "=SUM(F2:F30)", style: this.bold })))),
                            React.createElement(ej2_react_spreadsheet_1.ColumnsDirective, null,
                                React.createElement(ej2_react_spreadsheet_2.ColumnDirective, { width: 180 }),
                                React.createElement(ej2_react_spreadsheet_2.ColumnDirective, { width: 130 }),
                                React.createElement(ej2_react_spreadsheet_2.ColumnDirective, { width: 130 }),
                                React.createElement(ej2_react_spreadsheet_2.ColumnDirective, { width: 180 }),
                                React.createElement(ej2_react_spreadsheet_2.ColumnDirective, { width: 130 }),
                                React.createElement(ej2_react_spreadsheet_2.ColumnDirective, { width: 120 })))))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null,
                    "This sample demonstrates the ",
                    React.createElement("code", null, "Spreadsheet"),
                    " component and its features such as editing, formulas, formatting, importing, and exporting.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null,
                    "The ",
                    React.createElement("code", null, "Spreadsheet"),
                    " component is used to organize and analyze data in a tabular format. It has a built-in calculation library that supports most commonly used formulas. Excel workbook files can be imported and exported by providing the ",
                    React.createElement("code", null, "openUrl"),
                    " and ",
                    React.createElement("code", null, "saveUrl"),
                    " properties."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Note:"),
                    " The ",
                    React.createElement("code", null, "openUrl"),
                    " and ",
                    React.createElement("code", null, "saveUrl"),
                    " endpoints used in these demo samples are provided solely for demonstration purposes. The associated web service may experience memory limitations when handling large Excel files, which could result in import or export failures. For better performance and reliability especially when working with large files, we recommend hosting your own local service. For detailed guidance, please refer to our ",
                    React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/blogs/post/host-spreadsheet-open-and-save-services" }, "Blog"),
                    " post."),
                React.createElement("p", null,
                    "Data binding can be achieved by setting an array of JavaScript objects or an instance of Data Manager to the",
                    React.createElement("code", null, "dataSource"),
                    " property under the ",
                    React.createElement("code", null, "ranges"),
                    " of sheet. The ",
                    React.createElement("code", null, "cellFormat"),
                    " and",
                    React.createElement("code", null, "numberFormat"),
                    "methods are used to apply format to a range of cells in the ",
                    React.createElement("code", null, "created"),
                    " event."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("strong", null, "Data binding"),
                        " - Populate worksheets by binding data from JavaScript objects, arrays, or DataManager sources."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Formula calculation"),
                        " - Perform calculations using the built-in calculation engine that supports commonly used Excel formulas and functions."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Cell and number formatting"),
                        " -  Apply styles, alignment, currency, date, and custom number formats to enhance data presentation."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Import and export support"),
                        " - Open, edit, and save Excel workbook files while preserving worksheet data and formatting."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Excel-like spreadsheet experience"),
                        " - Organize, analyze, and manage tabular data with familiar spreadsheet features and interactions.")),
                React.createElement("p", null, "Learn how to bind data, apply format, calculate formulas, and import or export Excel files using the Spreadsheet component features demonstrated in this sample."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Documentation Links")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/excel/spreadsheet/react/getting-started" }, "Getting Started")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/excel/spreadsheet/react/open-excel-files" }, "Open Excel Files")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/excel/spreadsheet/react/save-excel-files" }, "Save Excel Files"))),
                React.createElement("p", null,
                    React.createElement("strong", null, "More Resources")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/api/spreadsheet/" }, "Spreadsheet Editor API Reference")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://github.com/SyncfusionExamples/getting-started-with-the-react-spreadsheet-component" }, "View Sample in GitHub")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/spreadsheet-editor-sdk/react-spreadsheet-editor" }, "React Spreadsheet Editor Overview"))))));
    };
    return Default;
}(sample_base_1.SampleBase));
exports.Default = Default;
