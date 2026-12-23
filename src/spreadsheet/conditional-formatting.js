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
exports.ConditionalFormatting = void 0;
var React = require("react");
var ej2_react_spreadsheet_1 = require("@syncfusion/ej2-react-spreadsheet");
var ej2_react_spreadsheet_2 = require("@syncfusion/ej2-react-spreadsheet");
var ej2_react_spreadsheet_3 = require("@syncfusion/ej2-react-spreadsheet");
var ej2_react_spreadsheet_4 = require("@syncfusion/ej2-react-spreadsheet");
var data_1 = require("./data");
var sample_base_1 = require("../common/sample-base");
require("./spreadsheet.css");
/**
 * ConditionalFormatting sample
 */
var ConditionalFormatting = /** @class */ (function (_super) {
    __extends(ConditionalFormatting, _super);
    function ConditionalFormatting() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    ConditionalFormatting.prototype.onCreated = function () {
        this.spreadsheet.merge('A1:H1');
        this.spreadsheet.cellFormat({ fontWeight: 'bold', textAlign: 'center' }, 'A2:H2');
        this.spreadsheet.cellFormat({ fontWeight: 'bold', textAlign: 'center', verticalAlign: 'middle', fontSize: '13pt' }, 'A1:H1');
        // Apply format to the specified range in the active sheet.
        this.spreadsheet.numberFormat('$#,##0.00', 'D3:D18');
        this.spreadsheet.numberFormat('$#,##0.00', 'E3:E18');
        this.spreadsheet.numberFormat('$#,##0.00', 'F3:F18');
        this.spreadsheet.numberFormat('m/d/yyyy', 'G3:G18');
        this.spreadsheet.conditionalFormat({ type: 'BlueDataBar', range: 'D3:D18' });
        this.spreadsheet.conditionalFormat({ type: 'GreenDataBar', range: 'E3:E18' });
        this.spreadsheet.conditionalFormat({ type: 'ThreeStars', range: 'H3:H18' });
        this.spreadsheet.conditionalFormat({ type: 'Top10Items', value: '1', format: { style: { color: '#ffffff', backgroundColor: '#009999', fontWeight: 'bold' } }, range: 'F3:F18' });
        this.spreadsheet.conditionalFormat({ type: 'Bottom10Items', value: '1', format: { style: { color: '#FFFFFF', backgroundColor: '#A56C32', fontWeight: 'bold' } }, range: 'F3:F18' });
        this.spreadsheet.conditionalFormat({ type: 'Formula', value: '=H3>=4.5', cFColor: 'GreenFT', range: 'H3:H18' });
        // Text overflow
        this.spreadsheet.cellFormat({ fontWeight: 'bold' }, 'F20:H23');
        this.spreadsheet.updateCell({ formula: '=SUM(D3:D18)' }, 'H20');
        this.spreadsheet.updateCell({ formula: '=SUM(E3:E18)' }, 'H21');
        this.spreadsheet.updateCell({ formula: '=SUMIFS(F3:F18,G3:G18,">="&DATE(2019,1,1),G3:G18,"<"&DATE(2020,1,1))' }, 'H22');
        this.spreadsheet.updateCell({ formula: '=SUMIFS(F3:F18,G3:G18,">="&DATE(2020,1,1),G3:G18,"<"&DATE(2021,1,1))' }, 'H23');
        this.spreadsheet.numberFormat('$#,##0.00', 'H20:H23');
    };
    ConditionalFormatting.prototype.render = function () {
        var _this = this;
        return (React.createElement("div", { className: 'control-pane' },
            React.createElement("div", { className: 'control-section spreadsheet-control' },
                React.createElement(ej2_react_spreadsheet_1.SpreadsheetComponent, { openUrl: 'https://document.syncfusion.com/web-services/spreadsheet-editor/api/spreadsheet/open', saveUrl: 'https://document.syncfusion.com/web-services/spreadsheet-editor/api/spreadsheet/save', ref: function (ssObj) { _this.spreadsheet = ssObj; }, created: this.onCreated.bind(this) },
                    React.createElement(ej2_react_spreadsheet_1.SheetsDirective, null,
                        React.createElement(ej2_react_spreadsheet_1.SheetDirective, { name: 'Inventory List' },
                            React.createElement(ej2_react_spreadsheet_2.RowsDirective, null,
                                React.createElement(ej2_react_spreadsheet_2.RowDirective, { height: 30 },
                                    React.createElement(ej2_react_spreadsheet_2.CellsDirective, null,
                                        React.createElement(ej2_react_spreadsheet_2.CellDirective, { index: 1, value: 'Inventory List' }))),
                                React.createElement(ej2_react_spreadsheet_2.RowDirective, { index: 19 },
                                    React.createElement(ej2_react_spreadsheet_2.CellsDirective, null,
                                        React.createElement(ej2_react_spreadsheet_2.CellDirective, { index: 5, value: 'Total Purchase Price' }))),
                                React.createElement(ej2_react_spreadsheet_2.RowDirective, { index: 20 },
                                    React.createElement(ej2_react_spreadsheet_2.CellsDirective, null,
                                        React.createElement(ej2_react_spreadsheet_2.CellDirective, { index: 5, value: 'Total Selling Price' }))),
                                React.createElement(ej2_react_spreadsheet_2.RowDirective, { index: 21 },
                                    React.createElement(ej2_react_spreadsheet_2.CellsDirective, null,
                                        React.createElement(ej2_react_spreadsheet_2.CellDirective, { index: 5, value: 'Total Profits in 2019' }))),
                                React.createElement(ej2_react_spreadsheet_2.RowDirective, { index: 22 },
                                    React.createElement(ej2_react_spreadsheet_2.CellsDirective, null,
                                        React.createElement(ej2_react_spreadsheet_2.CellDirective, { index: 5, value: 'Total Profits in 2020' })))),
                            React.createElement(ej2_react_spreadsheet_4.RangesDirective, null,
                                React.createElement(ej2_react_spreadsheet_3.RangeDirective, { dataSource: data_1.conditionalFormatting, startCell: 'A2' })),
                            React.createElement(ej2_react_spreadsheet_3.ConditionalFormatsDirective, null,
                                React.createElement(ej2_react_spreadsheet_3.ConditionalFormatDirective, { type: 'GYRColorScale', range: 'C3:C18' }),
                                React.createElement(ej2_react_spreadsheet_3.ConditionalFormatDirective, { type: 'LessThan', cFColor: 'RedFT', value: '8-8-2019', range: 'G3:G18' })),
                            React.createElement(ej2_react_spreadsheet_1.ColumnsDirective, null,
                                React.createElement(ej2_react_spreadsheet_2.ColumnDirective, { width: 100 }),
                                React.createElement(ej2_react_spreadsheet_2.ColumnDirective, { width: 158 }),
                                React.createElement(ej2_react_spreadsheet_2.ColumnDirective, { width: 72 }),
                                React.createElement(ej2_react_spreadsheet_2.ColumnDirective, { width: 113 }),
                                React.createElement(ej2_react_spreadsheet_2.ColumnDirective, { width: 113 }),
                                React.createElement(ej2_react_spreadsheet_2.ColumnDirective, { width: 77 }),
                                React.createElement(ej2_react_spreadsheet_2.ColumnDirective, { width: 97 }),
                                React.createElement(ej2_react_spreadsheet_2.ColumnDirective, { width: 73 })))))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This sample demonstrates about the conditional formatting features like highlight cell rules, data bars, color scales, icon sets, and formula-based conditional formatting by using the inventory list details.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null,
                    "This feature allows you to format a cell or range of cells based on the conditions applied. You can enable or disable conditional formats by using the ",
                    React.createElement("code", null, "allowConditionalFormat"),
                    " property."),
                React.createElement("p", null,
                    "In this sample, we have applied conditional formatting color scales in Quantity column, data bars in Purchase price and selling price column, highlight cell rules in last updated column, rating icon sets applied in rating column, and formula-based conditional formatting in the rating column by using the ",
                    React.createElement("code", null, "conditionalFormat"),
                    " method and ",
                    React.createElement("code", null, "conditionalFormats"),
                    " property in sheets model."),
                React.createElement("p", null, "In the Profit column, we have applied conditional formatting custom format. Using the support you can set cell styles like color, background color, font style, font weight and underline etc."),
                React.createElement("p", null, "This sample also demonstrates the Text Overflow feature. The profit calculations in cell `F20:F23` contain lengthy text that extends across adjacent empty cells, showcasing text overflow behavior and improving content visibility without requiring column resizing."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("strong", null, "Conditional formatting"),
                        " - Automatically apply visual formatting to cells and ranges based on predefined rules and data conditions."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Highlight cell rules"),
                        " - Identify important values using conditions such as greater than, less than, between, duplicates, unique values, and text-based criteria."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Data bars"),
                        " -  Display in-cell data bars to visually compare numeric values and identify trends across a range."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Color scales"),
                        " -  Use two-color and three-color gradients to highlight value distributions and emphasize data patterns."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Icon sets"),
                        " - Represent data states and performance indicators using visual icons such as arrows, ratings, symbols, and traffic lights."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Custom formatting styles"),
                        " - Apply customized font, color, background, and text styling based on conditional formatting rules."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Dynamic data visualization"),
                        " - Improve data analysis and decision-making by automatically updating formatting when worksheet values change."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Formula-based conditional formatting"),
                        " - Use custom formulas to apply formatting when specified conditions evaluate to TRUE."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Text Overflow"),
                        " - Display long text across adjacent empty cells without truncation.")),
                React.createElement("p", null, "Learn how to apply conditional formatting rules such as highlight cell rules, data bars, color scales, icon sets, and formula-based conditional formatting as demonstrated in this sample."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Documentation Links")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/excel/spreadsheet/react/formatting/conditional-formatting" }, "Conditional Formatting")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/excel/spreadsheet/react/formatting/conditional-formatting#color-scales" }, "Color Scales")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/excel/spreadsheet/react/formatting/conditional-formatting#data-bars" }, "Data Bars")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/excel/spreadsheet/react/formatting/conditional-formatting#icon-sets" }, "Icon Sets")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/excel/spreadsheet/react/formatting/text-cell-formatting#text-overflow" }, "Text Overflow"))),
                React.createElement("p", null,
                    React.createElement("strong", null, "More Resources")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#conditionalformat" }, "Conditional Formatting API Reference")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/spreadsheet-editor-sdk/react-spreadsheet-editor" }, "React Spreadsheet Editor Overview"))))));
    };
    return ConditionalFormatting;
}(sample_base_1.SampleBase));
exports.ConditionalFormatting = ConditionalFormatting;
