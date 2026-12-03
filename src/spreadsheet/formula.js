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
exports.Formula = void 0;
var React = require("react");
var ej2_react_spreadsheet_1 = require("@syncfusion/ej2-react-spreadsheet");
var data_1 = require("./data");
var sample_base_1 = require("../common/sample-base");
require("./spreadsheet.css");
/**
 * Formula sample
 */
var Formula = /** @class */ (function (_super) {
    __extends(Formula, _super);
    function Formula() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.definedNames = [{
                name: 'Profit', refersTo: '=F2:F11'
            },
            {
                name: 'High', refersTo: '=D2:D11'
            }];
        return _this;
    }
    Formula.prototype.onCreated = function () {
        this.spreadsheet.cellFormat({ fontWeight: 'bold', backgroundColor: '#177A61', color: '#FFFFFF', textAlign: 'center', verticalAlign: 'middle', fontSize: '14px' }, 'A1:F1');
        this.spreadsheet.cellFormat({ fontWeight: 'bold', backgroundColor: '#EEEEEE' }, 'A12:F15');
        this.spreadsheet.numberFormat('0.00', 'F2:F11');
    };
    Formula.prototype.render = function () {
        var _this = this;
        return (React.createElement("div", { className: 'control-pane' },
            React.createElement("div", { className: 'control-section spreadsheet-control' },
                React.createElement(ej2_react_spreadsheet_1.SpreadsheetComponent, { showRibbon: false, ref: function (ssObj) { _this.spreadsheet = ssObj; }, definedNames: this.definedNames, created: this.onCreated.bind(this) },
                    React.createElement(ej2_react_spreadsheet_1.SheetsDirective, null,
                        React.createElement(ej2_react_spreadsheet_1.SheetDirective, { name: 'Stock Details', selectedRange: 'F15' },
                            React.createElement(ej2_react_spreadsheet_1.RangesDirective, null,
                                React.createElement(ej2_react_spreadsheet_1.RangeDirective, { dataSource: data_1.formulaData })),
                            React.createElement(ej2_react_spreadsheet_1.RowsDirective, null,
                                React.createElement(ej2_react_spreadsheet_1.RowDirective, { height: 40 }),
                                React.createElement(ej2_react_spreadsheet_1.RowDirective, { index: 11 },
                                    React.createElement(ej2_react_spreadsheet_1.CellsDirective, null,
                                        React.createElement(ej2_react_spreadsheet_1.CellDirective, { index: 3, value: 'Average profit:' }),
                                        React.createElement(ej2_react_spreadsheet_1.CellDirective, { index: 5, formula: '=AVERAGE(Profit)', format: '0.00' }))),
                                React.createElement(ej2_react_spreadsheet_1.RowDirective, { height: 25 },
                                    React.createElement(ej2_react_spreadsheet_1.CellsDirective, null,
                                        React.createElement(ej2_react_spreadsheet_1.CellDirective, { index: 3, value: 'Maximum stock value:' }),
                                        React.createElement(ej2_react_spreadsheet_1.CellDirective, { index: 5, formula: '=MAX(High)', format: '0.00' }))),
                                React.createElement(ej2_react_spreadsheet_1.RowDirective, { height: 25 },
                                    React.createElement(ej2_react_spreadsheet_1.CellsDirective, null,
                                        React.createElement(ej2_react_spreadsheet_1.CellDirective, { index: 3, value: 'Minimum stock value:' }),
                                        React.createElement(ej2_react_spreadsheet_1.CellDirective, { index: 5, formula: '=MIN(E2:E11)' }))),
                                React.createElement(ej2_react_spreadsheet_1.RowDirective, { height: 25 },
                                    React.createElement(ej2_react_spreadsheet_1.CellsDirective, null,
                                        React.createElement(ej2_react_spreadsheet_1.CellDirective, { index: 3, value: 'Non-profitable days:' }),
                                        React.createElement(ej2_react_spreadsheet_1.CellDirective, { index: 5, formula: '=COUNTIF(F2:F11,"<=0")' })))),
                            React.createElement(ej2_react_spreadsheet_1.ColumnsDirective, null,
                                React.createElement(ej2_react_spreadsheet_1.ColumnDirective, { width: 100 }),
                                React.createElement(ej2_react_spreadsheet_1.ColumnDirective, { width: 130 }),
                                React.createElement(ej2_react_spreadsheet_1.ColumnDirective, { width: 140 }),
                                React.createElement(ej2_react_spreadsheet_1.ColumnDirective, { width: 140 }),
                                React.createElement(ej2_react_spreadsheet_1.ColumnDirective, { width: 130 }),
                                React.createElement(ej2_react_spreadsheet_1.ColumnDirective, { width: 130 })))))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This sample demonstrates the analysis of a company's stock value for a certain period with formula feature.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null,
                    " The ",
                    React.createElement("code", null, "Spreadsheet"),
                    " component provides a built-in calculation library that supports most commonly used formulas. In this demo, a formula is specified to a cell using the ",
                    React.createElement("code", null, "formula"),
                    " property."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("strong", null, "Built-in formulas"),
                        " -  Perform calculations using a comprehensive set of Excel-compatible formulas and functions for mathematical, statistical, logical, text, and date operations."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Named ranges"),
                        " - Define meaningful names for cell ranges and use them in formulas to improve readability and simplify maintenance."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Automatic recalculation"),
                        " - Automatically updates formula results whenever dependent cell values change, ensuring calculations remain accurate."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Custom formulas"),
                        " - Create and use user-defined formulas to support application-specific calculation requirements.")),
                React.createElement("p", null, "Learn how to apply built-in formulas to a cell using the formula property, as demonstrated in this sample."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Documentation Links")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/excel/spreadsheet/react/formula-and-calculation/built-in-formulas" }, "Built-in Formulas")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/excel/spreadsheet/react/formula-and-calculation/create-custom-formulas" }, "Custom Formulas")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/excel/spreadsheet/react/formula-and-calculation/named-ranges" }, "Named Ranges"))),
                React.createElement("p", null,
                    React.createElement("strong", null, "More Resources")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/api/spreadsheet/cell#formula" }, "Formula API Reference")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/spreadsheet-editor-sdk/react-spreadsheet-editor" }, "React Spreadsheet Editor Overview"))))));
    };
    return Formula;
}(sample_base_1.SampleBase));
exports.Formula = Formula;
