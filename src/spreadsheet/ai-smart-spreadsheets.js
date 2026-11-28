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
exports.SmartSpreadsheet = void 0;
var React = require("react");
var sample_base_1 = require("../common/sample-base");
var sample_base_2 = require("../common/sample-base");
/* custom code start*/
var ai_smart_spreadsheet_1 = require("./ai-smart-spreadsheet");
/* custom code end*/
var SmartSpreadsheet = /** @class */ (function (_super) {
    __extends(SmartSpreadsheet, _super);
    function SmartSpreadsheet() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    SmartSpreadsheet.prototype.componentDidMount = function () {
        (0, sample_base_2.updateAISampleSection)();
    };
    SmartSpreadsheet.prototype.render = function () {
        return (React.createElement("div", { className: 'control-pane' },
            React.createElement("div", { className: 'control-section spreadsheet-control' },
                React.createElement("div", { id: 'spreadsheet-maincontent' },
                    React.createElement(ai_smart_spreadsheet_1.default, null))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This demo showcases the AI Assist integration in Spreadsheet React sample, enabling users to interact with their data more efficiently. Users can perform a wide range of spreadsheet operations-such as formatting data, generating insights, creating charts, sorting & filtering, and summarizing using simple prompts.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null,
                    "This sample demonstrates the ",
                    React.createElement("strong", null, "Built-in AI Assist"),
                    " functionality in the Spreadsheet component, enabling users to perform a wide range of spreadsheet tasks seamlessly."),
                React.createElement("p", null, "The AI Assist capability includes chat-based interaction with prompt suggestions and support for a resizable layout. All actions triggered through AI are executed directly in the spreadsheet with undo/redo support, providing a seamless and intuitive user experience."),
                React.createElement("p", null,
                    React.createElement("strong", null, "How AI Assist Works")),
                React.createElement("ul", null,
                    React.createElement("li", null, "When a user submits a prompt in the AI Assist panel, the request is sent to the AI service, where the prompt is processed to interpret the user's intent and determine the required operation (such as editing, formatting, reporting, or data analysis)."),
                    React.createElement("li", null, "Based on the interpreted actions, the system sends the action-specific data along with the current spreadsheet context to the AI service to generate relevant, executable commands."),
                    React.createElement("li", null, "The AI service processes this information and returns structured commands, which are then executed directly in the spreadsheet (such as updating cells, applying styles, inserting charts, or reorganizing data)."),
                    React.createElement("li", null, "Changes are immediately reflected in the Spreadsheet UI, and a confirmation is displayed in the AI Assist panel.")),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("strong", null, "AI-powered assistance:"),
                        "  Perform spreadsheet operations using prompt-based interactions."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Natural language prompts:"),
                        "  Execute spreadsheet tasks through conversational commands without manual configuration."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Data analysis:"),
                        " Generate insights, summaries, and analytical results from spreadsheet data."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Spreadsheet automation:"),
                        " Automate editing, formatting, and workbook operations using AI-generated actions."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Navigation:"),
                        " Perform sorting, filtering, and find & replace operations."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Visualization:"),
                        " Insert charts with multiple types, themes, titles, and sizing options.")),
                React.createElement("p", null,
                    "AI Assist can be enabled by injecting the ",
                    React.createElement("strong", null, "AIAssist"),
                    " module into the Spreadsheet using the ",
                    React.createElement("strong", null, "Inject"),
                    " method and setting the ",
                    React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#enableaiassist" }, "enableAIAssist"),
                    " property to ",
                    React.createElement("strong", null, "true"),
                    "."),
                React.createElement("p", null,
                    "Configure AI Assist behaviors using the ",
                    React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#aiassistsettings" }, "aiAssistSettings"),
                    " property:"),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("strong", null, "requestUrl"),
                        " - Endpoint for your AI service."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "placeholder"),
                        " - Placeholder text for the input area."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "promptSuggestions"),
                        " - Predefined prompts to guide user interaction.")),
                React.createElement("p", null, "Learn how to enable and configure the built-in AI Assist feature to perform spreadsheet tasks via prompts, as demonstrated in this sample."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Documentation Links")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/excel/spreadsheet/react/ai-assist" }, "AI Assist")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/excel/spreadsheet/react/ai-assist/ai-service/using-web-api" }, "Web API Server Setup"))),
                React.createElement("p", null,
                    React.createElement("strong", null, "More Resources")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#aiassistsettings" }, "AI Assist API Reference")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/spreadsheet-editor-sdk/react-spreadsheet-editor" }, "React Spreadsheet Editor Overview"))))));
    };
    return SmartSpreadsheet;
}(sample_base_1.SampleBase));
exports.SmartSpreadsheet = SmartSpreadsheet;
