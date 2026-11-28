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
exports.Zoom = void 0;
var React = require("react");
var ej2_react_spreadsheet_1 = require("@syncfusion/ej2-react-spreadsheet");
var ej2_react_spreadsheet_2 = require("@syncfusion/ej2-react-spreadsheet");
var ej2_react_inputs_1 = require("@syncfusion/ej2-react-inputs");
var data_1 = require("./data");
var sample_base_1 = require("../common/sample-base");
require("./spreadsheet.css");
/**
 * Zoom sample (class-based)
 */
var Zoom = /** @class */ (function (_super) {
    __extends(Zoom, _super);
    function Zoom(props) {
        var _this = _super.call(this, props) || this;
        _this.sliderTooltip = {
            placement: 'Before',
            isVisible: true,
            showOn: 'Hover'
        };
        _this.state = { minZoom: 0.25, maxZoom: 4, sliderValue: 1 };
        _this.setZoom = _this.setZoom.bind(_this);
        _this.onSliderChange = _this.onSliderChange.bind(_this);
        _this.onMinChange = _this.onMinChange.bind(_this);
        _this.onMaxChange = _this.onMaxChange.bind(_this);
        return _this;
    }
    Zoom.prototype.setZoom = function (factor, sheet) {
        if (this.spreadsheet && this.spreadsheet.zoom) {
            this.spreadsheet.zoom(factor, sheet);
        }
    };
    Zoom.prototype.onSliderChange = function (args) {
        var value = args.value;
        this.setState({ sliderValue: value });
        this.setZoom(value);
    };
    Zoom.prototype.onMinChange = function (args) {
        var _this = this;
        var value = args.value;
        if (value < this.state.maxZoom) {
            this.setState(function (prev) { return ({ minZoom: value, sliderValue: prev.sliderValue < value ? value : prev.sliderValue }); }, function () {
                if (_this.state.sliderValue < value) {
                    _this.setZoom(value);
                }
            });
        }
    };
    Zoom.prototype.onMaxChange = function (args) {
        var _this = this;
        var value = args.value;
        if (value > this.state.minZoom) {
            this.setState(function (prev) { return ({ maxZoom: value, sliderValue: prev.sliderValue > value ? value : prev.sliderValue }); }, function () {
                if (_this.state.sliderValue > value) {
                    _this.setZoom(value);
                }
            });
        }
    };
    Zoom.prototype.onCreated = function () {
        this.spreadsheet.cellFormat({ fontWeight: 'bold', textAlign: 'center', verticalAlign: 'middle' }, 'Car Service Report!A1:H1');
        this.spreadsheet.cellFormat({ fontWeight: 'bold', textAlign: 'center', verticalAlign: 'middle' }, 'Car Sales Report!A1:F1');
        this.spreadsheet.numberFormat('$#,##0.00', 'Car Service Report!F2:G21');
        this.spreadsheet.numberFormat('$#,##0.00', 'Car Sales Report!F2:F30');
    };
    Zoom.prototype.render = function () {
        var _this = this;
        var _a = this.state, minZoom = _a.minZoom, maxZoom = _a.maxZoom, sliderValue = _a.sliderValue;
        return (React.createElement("div", { className: 'control-pane' },
            React.createElement("div", { className: 'spreadsheet-control' },
                React.createElement("div", { className: "col-lg-9 control-section" },
                    React.createElement(ej2_react_spreadsheet_2.SpreadsheetComponent, { allowZoom: true, showRibbon: false, showFormulaBar: false, openUrl: 'https://document.syncfusion.com/web-services/spreadsheet-editor/api/spreadsheet/open', saveUrl: 'https://document.syncfusion.com/web-services/spreadsheet-editor/api/spreadsheet/save', ref: function (ssObj) { _this.spreadsheet = ssObj; }, created: this.onCreated.bind(this) },
                        React.createElement(ej2_react_spreadsheet_1.SheetsDirective, null,
                            React.createElement(ej2_react_spreadsheet_1.SheetDirective, { name: 'Car Service Report', zoomFactor: 0.90 },
                                React.createElement(ej2_react_spreadsheet_1.RangesDirective, null,
                                    React.createElement(ej2_react_spreadsheet_1.RangeDirective, { dataSource: data_1.carServiceReport, startCell: 'A1' })),
                                React.createElement(ej2_react_spreadsheet_1.ColumnsDirective, null,
                                    React.createElement(ej2_react_spreadsheet_1.ColumnDirective, { width: 170 }),
                                    React.createElement(ej2_react_spreadsheet_1.ColumnDirective, { width: 170 }),
                                    React.createElement(ej2_react_spreadsheet_1.ColumnDirective, { width: 130 }),
                                    React.createElement(ej2_react_spreadsheet_1.ColumnDirective, { width: 170 }),
                                    React.createElement(ej2_react_spreadsheet_1.ColumnDirective, { width: 130 }),
                                    React.createElement(ej2_react_spreadsheet_1.ColumnDirective, { width: 120 }),
                                    React.createElement(ej2_react_spreadsheet_1.ColumnDirective, { width: 120 }),
                                    React.createElement(ej2_react_spreadsheet_1.ColumnDirective, { width: 130 }))),
                            React.createElement(ej2_react_spreadsheet_1.SheetDirective, { name: 'Car Sales Report', zoomFactor: 0.95 },
                                React.createElement(ej2_react_spreadsheet_1.RangesDirective, null,
                                    React.createElement(ej2_react_spreadsheet_1.RangeDirective, { dataSource: data_1.defaultData, startCell: 'A1' })),
                                React.createElement(ej2_react_spreadsheet_1.ColumnsDirective, null,
                                    React.createElement(ej2_react_spreadsheet_1.ColumnDirective, { width: 170 }),
                                    React.createElement(ej2_react_spreadsheet_1.ColumnDirective, { width: 130 }),
                                    React.createElement(ej2_react_spreadsheet_1.ColumnDirective, { width: 130 }),
                                    React.createElement(ej2_react_spreadsheet_1.ColumnDirective, { width: 170 }),
                                    React.createElement(ej2_react_spreadsheet_1.ColumnDirective, { width: 130 }),
                                    React.createElement(ej2_react_spreadsheet_1.ColumnDirective, { width: 120 })))))),
                React.createElement("div", { className: "col-lg-3 property-section" },
                    React.createElement("div", { className: "zoom-properties" },
                        React.createElement("p", null,
                            React.createElement("strong", null, "Zoom Properties"))),
                    React.createElement("div", { className: "property-section-heading" },
                        React.createElement("p", null,
                            React.createElement("strong", null, "Slide to Zoom:"))),
                    React.createElement("div", { className: 'wrap' },
                        React.createElement("div", { className: "sliderwrap" },
                            React.createElement(ej2_react_inputs_1.SliderComponent, { id: 'zoomSlider', min: minZoom, max: maxZoom, value: sliderValue, type: 'MinRange', step: 0.01, tooltip: this.sliderTooltip, change: this.onSliderChange }))),
                    React.createElement("div", { className: "control-group" },
                        React.createElement("div", { className: "control-label" },
                            React.createElement("p", null,
                                React.createElement("strong", null, "Max Zoom factor:"))),
                        React.createElement(ej2_react_inputs_1.NumericTextBoxComponent, { value: maxZoom, min: 0.25, max: 4, step: 0.1, change: this.onMaxChange })),
                    React.createElement("div", { className: "control-group" },
                        React.createElement("div", { className: "control-label" },
                            React.createElement("p", null,
                                React.createElement("strong", null, "Min Zoom factor:"))),
                        React.createElement(ej2_react_inputs_1.NumericTextBoxComponent, { value: minZoom, min: 0.25, max: 4, step: 0.1, change: this.onMinChange })))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This sample demonstrates the Zoom feature in the React Spreadsheet component. Adjust the zoom level dynamically using the slider, or define custom minimum and maximum zoom limits using the provided numeric input.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "This sample illustrates the Zoom feature that enables scaling of active worksheet content for improved readability and better viewing experience. Users can interactively adjust the zoom level using the slider, or control the allowed zoom range through minimum and maximum value dropdown."),
                React.createElement("p", null,
                    "The React Spreadsheet supports zoom levels ranging between ",
                    React.createElement("b", null, "25%"),
                    " and ",
                    React.createElement("b", null, "400%"),
                    ", allowing flexible magnification based on user preference or display requirements. Each worksheet can maintain its own zoom state, ensuring independent scaling across multiple sheets."),
                React.createElement("p", null,
                    "To enable zooming functionality, set the ",
                    React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#allowzoom" }),
                    "allowZoom property to true when SpreadsheetComponent initialization."),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("b", null, "Interactive Zoom"),
                        " - Adjust the zoom level dynamically using the slider control or using the + or - buttons."),
                    React.createElement("li", null,
                        React.createElement("b", null, "Custom Range"),
                        " - Define minimum and maximum zoom factors to restrict scaling limits."),
                    React.createElement("li", null,
                        React.createElement("b", null, "Per-Sheet Zoom"),
                        " - Maintain independent zoom settings for each worksheet.")),
                React.createElement("p", null, "Zoom functionality can also be applied programmatically using the zoom method, which updates the view without affecting the underlying cell data, formulas, or structures."),
                React.createElement("p", null, "This feature enhances usability by improving content visibility, especially when working with dense data or varying screen sizes."))));
    };
    return Zoom;
}(sample_base_1.SampleBase));
exports.Zoom = Zoom;
exports.default = Zoom;
