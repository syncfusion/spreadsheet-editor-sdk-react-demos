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
exports.RemoteDataBinding = void 0;
var React = require("react");
var ej2_react_spreadsheet_1 = require("@syncfusion/ej2-react-spreadsheet");
var ej2_data_1 = require("@syncfusion/ej2-data");
var sample_base_1 = require("../common/sample-base");
require("./spreadsheet.css");
var CustomAdaptor_1 = require("./CustomAdaptor");
/**
 * Remote data binding sample
 */
var RemoteDataBinding = /** @class */ (function (_super) {
    __extends(RemoteDataBinding, _super);
    function RemoteDataBinding() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        //Initialize DataManager.
        _this.data = new ej2_data_1.DataManager({
            // Remote service url
            url: 'https://services.syncfusion.com/react/production/api/Orders',
            adaptor: new CustomAdaptor_1.CustomAdaptor,
            crossDomain: true
        });
        return _this;
    }
    RemoteDataBinding.prototype.onCreated = function () {
        this.spreadsheet.cellFormat({ fontWeight: 'bold', textAlign: 'center' }, 'A1:G1');
    };
    RemoteDataBinding.prototype.render = function () {
        var _this = this;
        return (React.createElement("div", { className: 'control-pane' },
            React.createElement("div", { className: 'control-section spreadsheet-control' },
                React.createElement(ej2_react_spreadsheet_1.SpreadsheetComponent, { openUrl: 'https://document.syncfusion.com/web-services/spreadsheet-editor/api/spreadsheet/open', saveUrl: 'https://document.syncfusion.com/web-services/spreadsheet-editor/api/spreadsheet/save', ref: function (ssObj) { _this.spreadsheet = ssObj; }, created: this.onCreated.bind(this) },
                    React.createElement(ej2_react_spreadsheet_1.SheetsDirective, null,
                        React.createElement(ej2_react_spreadsheet_1.SheetDirective, { name: 'Shipment Details' },
                            React.createElement(ej2_react_spreadsheet_1.RangesDirective, null,
                                React.createElement(ej2_react_spreadsheet_1.RangeDirective, { dataSource: this.data, showFieldAsHeader: false, startCell: 'A2' })),
                            React.createElement(ej2_react_spreadsheet_1.RowsDirective, null,
                                React.createElement(ej2_react_spreadsheet_1.RowDirective, null,
                                    React.createElement(ej2_react_spreadsheet_1.CellsDirective, null,
                                        React.createElement(ej2_react_spreadsheet_1.CellDirective, { value: 'Order ID' }),
                                        React.createElement(ej2_react_spreadsheet_1.CellDirective, { value: 'Customer Name' }),
                                        React.createElement(ej2_react_spreadsheet_1.CellDirective, { value: 'Ship Name' }),
                                        React.createElement(ej2_react_spreadsheet_1.CellDirective, { value: 'Ship City' }),
                                        React.createElement(ej2_react_spreadsheet_1.CellDirective, { value: 'Ship Country' })))),
                            React.createElement(ej2_react_spreadsheet_1.ColumnsDirective, null,
                                React.createElement(ej2_react_spreadsheet_1.ColumnDirective, { width: 100 }),
                                React.createElement(ej2_react_spreadsheet_1.ColumnDirective, { width: 130 }),
                                React.createElement(ej2_react_spreadsheet_1.ColumnDirective, { width: 150 }),
                                React.createElement(ej2_react_spreadsheet_1.ColumnDirective, { width: 200 }),
                                React.createElement(ej2_react_spreadsheet_1.ColumnDirective, { width: 180 })))))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null,
                    "This sample demonstrates data binding to the ",
                    React.createElement("code", null, "Spreadsheet"),
                    " component with a remote service using ",
                    React.createElement("code", null, "DataManager"),
                    ".")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null,
                    "The ",
                    React.createElement("code", null, "Spreadsheet"),
                    " supports data binding. The ",
                    React.createElement("code", null, "dataSource"),
                    " property can be assigned with the instance of ",
                    React.createElement("code", null, "DataManager"),
                    " to bind remote data."),
                React.createElement("p", null, "DataManager, which will act as an interface between the service endpoint and the Spreadsheet, requires the following minimum configuration to interact with the service endpoint properly:"),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("code", null, "DataManager > url"),
                        " : Defines the service endpoint to fetch data."),
                    React.createElement("li", null,
                        React.createElement("code", null, "DataManager > adaptor"),
                        " : Defines the adaptor option. By default, ",
                        React.createElement("code", null, "ODataAdaptor"),
                        "is used for remote binding.")),
                React.createElement("p", null,
                    "Adaptor is responsible for processing the response from the service endpoint and the request to it. The",
                    React.createElement("code", null, "@syncfusion/ej2-data"),
                    " package provides some predefined adaptors that are designed to interact with service endpoints. They are:"),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("code", null, "UrlAdaptor"),
                        " : Use this to interact with any remote services. This is the base adaptor for all remote-based adaptors. "),
                    React.createElement("li", null,
                        React.createElement("code", null, "ODataAdaptor"),
                        " : Use this to interact with OData endpoints."),
                    React.createElement("li", null,
                        React.createElement("code", null, "ODataV4Adaptor"),
                        " : Use this to interact with OData V4 endpoints."),
                    React.createElement("li", null,
                        React.createElement("code", null, "WebApiAdaptor"),
                        " : Use this to interact with Web API created under OData standards."),
                    React.createElement("li", null,
                        React.createElement("code", null, "WebMethodAdaptor"),
                        " : Use this to interact with web methods.")),
                React.createElement("p", null,
                    "In this demo, remote data is bound by assigning service data as an instance of ",
                    React.createElement("code", null, "DataManager"),
                    " to the",
                    React.createElement("code", null, "dataSource"),
                    " property under the ",
                    React.createElement("code", null, "ranges"),
                    " of sheet."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("strong", null, "Remote data binding"),
                        " : Bind spreadsheet ranges directly to remote data sources using the DataManager and dataSource properties. "),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Multiple adaptor support"),
                        " : Connect to various backend services using built-in adaptors such as UrlAdaptor, ODataAdaptor, ODataV4Adaptor, WebApiAdaptor, and WebMethodAdaptor."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Query-based data retrieval"),
                        " : Retrieve and shape remote data using Query operations such as column selection, filtering, sorting, and record limits."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Dynamic data updates"),
                        " :  Refresh or replace datasource content dynamically using datasource assignment and the updateRange method for efficient bulk updates."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Datasource synchronization"),
                        " : Track data modifications through the dataSourceChanged event, enabling integration with backend CRUD operations and business workflows.")),
                React.createElement("p", null, "Learn how to bind remote service data to the Spreadsheet using DataManager and configurable adaptors, as demonstrated in this sample."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Documentation Links")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/excel/spreadsheet/react/data-binding" }, "Data Binding")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/excel/spreadsheet/react/data-binding/#remote-data" }, "Remote Data Binding"))),
                React.createElement("p", null,
                    React.createElement("strong", null, "More Resources")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/api/spreadsheet/databind" }, "Data Binding API Reference")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/spreadsheet-editor-sdk/react-spreadsheet-editor" }, "React Spreadsheet Editor Overview"))))));
    };
    return RemoteDataBinding;
}(sample_base_1.SampleBase));
exports.RemoteDataBinding = RemoteDataBinding;
