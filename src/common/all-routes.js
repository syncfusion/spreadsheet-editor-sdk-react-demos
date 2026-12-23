"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.category = exports.routes = void 0;
var React = require("react");
var react_router_dom_1 = require("react-router-dom");
var spreadsheet_routes_1 = require("../spreadsheet/spreadsheet-routes");
exports.routes = (React.createElement(react_router_dom_1.HashRouter, null,
    React.createElement(react_router_dom_1.Routes, null,
        spreadsheet_routes_1.spreadsheetRoutes,
        React.createElement(react_router_dom_1.Route, { path: '/', element: React.createElement(react_router_dom_1.Navigate, { replace: true, to: "fluent2/spreadsheet/default" }) }))));
exports.category = { "spreadsheet": { "default": { "name": "Default Functionalities", "category": "Spreadsheet" }, "formula": { "name": "Formula", "category": "Spreadsheet" }, "protect-sheet": { "name": "Protection", "category": "Spreadsheet" }, "freeze-pane": { "name": "Freeze Panes", "category": "Spreadsheet" }, "data-validation": { "name": "Data Validation", "category": "Spreadsheet" }, "hyperlink": { "name": "Hyperlink", "category": "Spreadsheet" }, "ai-smart-spreadsheets": { "name": "Smart Spreadsheet", "category": "Smart AI Solutions" }, "cell-data-binding": { "name": "Cell Data Binding", "category": "Data Binding" }, "remote-data-binding": { "name": "Remote Data Binding", "category": "Data Binding" }, "cell-formatting": { "name": "Cell Formatting", "category": "Formatting" }, "number-formatting": { "name": "Number Formatting", "category": "Formatting" }, "conditional-formatting": { "name": "Conditional Formatting", "category": "Formatting" }, "sorting-and-filtering": { "name": "Sorting and Filtering", "category": "Data Analysis" }, "chart": { "name": "Chart", "category": "Data Visualization" }, "image": { "name": "Image", "category": "Illustrations" }, "cell-template": { "name": "Cell Template", "category": "Templates" }, "comment": { "name": "Comment", "category": "Review" }, "notes": { "name": "Notes", "category": "Review" }, "print": { "name": "Print", "category": "Printing" }, "defaultSample": "spreadsheet/default" }
};
