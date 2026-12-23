"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var React = require("react");
var ej2_react_spreadsheet_1 = require("@syncfusion/ej2-react-spreadsheet");
var ej2_react_spreadsheet_2 = require("@syncfusion/ej2-react-spreadsheet");
var ej2_react_spreadsheet_3 = require("@syncfusion/ej2-react-spreadsheet");
var sample_base_1 = require("../common/sample-base");
require("./spreadsheet.css");
var data_1 = require("./data");
/**
 * Image sample with import and export support.
 */
function Image() {
    React.useEffect(function () {
        (0, sample_base_1.updateSampleSection)();
    }, []);
    var spreadsheet;
    //To insert image in a cell
    var image = [{
            src: data_1.base64ImageUrl,
            height: 149, width: 907, top: 20, left: 20
        }];
    function onCreated() {
        spreadsheet.merge('B2:F2');
        spreadsheet.merge('B4:F4');
        spreadsheet.cellFormat({ fontSize: '28pt', fontFamily: 'Arial', color: '#3a3838', verticalAlign: 'middle', textAlign: 'center' }, 'B4');
        spreadsheet.cellFormat({ fontSize: '16pt', fontFamily: 'Calibri', color: '#332F2F', verticalAlign: 'middle' }, 'B6:F6');
        spreadsheet.cellFormat({ fontSize: '14pt', fontFamily: 'Calibri', color: '#332F2F', verticalAlign: 'middle', textAlign: 'center' }, 'B7:B13');
        spreadsheet.cellFormat({ fontSize: '14pt', color: '#000000', verticalAlign: 'middle' }, 'C7:F13');
        spreadsheet.setBorder({ border: '1px solid #e0e0e0' }, 'B7:F13', 'Horizontal');
    }
    return (React.createElement("div", { className: 'control-pane' },
        React.createElement("div", { className: 'control-section spreadsheet-control' },
            React.createElement(ej2_react_spreadsheet_3.SpreadsheetComponent, { openUrl: 'https://document.syncfusion.com/web-services/spreadsheet-editor/api/spreadsheet/open', saveUrl: 'https://document.syncfusion.com/web-services/spreadsheet-editor/api/spreadsheet/save', ref: function (ssObj) { spreadsheet = ssObj; }, created: onCreated.bind(this), showRibbon: false, showFormulaBar: false },
                React.createElement(ej2_react_spreadsheet_1.SheetsDirective, null,
                    React.createElement(ej2_react_spreadsheet_1.SheetDirective, { name: 'Weekly Diet Planner', showGridLines: false, selectedRange: 'B4' },
                        React.createElement(ej2_react_spreadsheet_2.RowsDirective, null,
                            React.createElement(ej2_react_spreadsheet_2.RowDirective, { height: 20 }),
                            React.createElement(ej2_react_spreadsheet_2.RowDirective, { height: 150 },
                                React.createElement(ej2_react_spreadsheet_2.CellsDirective, null,
                                    React.createElement(ej2_react_spreadsheet_2.CellDirective, { index: 1, image: image }))),
                            React.createElement(ej2_react_spreadsheet_2.RowDirective, { height: 20 }),
                            React.createElement(ej2_react_spreadsheet_2.RowDirective, { height: 50 },
                                React.createElement(ej2_react_spreadsheet_2.CellsDirective, null,
                                    React.createElement(ej2_react_spreadsheet_2.CellDirective, { index: 1, value: 'Weekly Diet Planner' }))),
                            React.createElement(ej2_react_spreadsheet_2.RowDirective, { height: 20 }),
                            React.createElement(ej2_react_spreadsheet_2.RowDirective, { height: 50 },
                                React.createElement(ej2_react_spreadsheet_2.CellsDirective, null,
                                    React.createElement(ej2_react_spreadsheet_2.CellDirective, { index: 2, value: 'BREAKFAST' }),
                                    React.createElement(ej2_react_spreadsheet_2.CellDirective, { value: 'LUNCH' }),
                                    React.createElement(ej2_react_spreadsheet_2.CellDirective, { value: 'DINNER' }),
                                    React.createElement(ej2_react_spreadsheet_2.CellDirective, { value: 'SNACKS' }))),
                            React.createElement(ej2_react_spreadsheet_2.RowDirective, { height: 50 },
                                React.createElement(ej2_react_spreadsheet_2.CellsDirective, null,
                                    React.createElement(ej2_react_spreadsheet_2.CellDirective, { index: 1, value: 'S' }),
                                    React.createElement(ej2_react_spreadsheet_2.CellDirective, { value: 'Bacon, Eggs, and Toast' }))),
                            React.createElement(ej2_react_spreadsheet_2.RowDirective, { height: 50 },
                                React.createElement(ej2_react_spreadsheet_2.CellsDirective, null,
                                    React.createElement(ej2_react_spreadsheet_2.CellDirective, { index: 1, value: 'M' }),
                                    React.createElement(ej2_react_spreadsheet_2.CellDirective, { value: 'Strawberry Waffles' }))),
                            React.createElement(ej2_react_spreadsheet_2.RowDirective, { height: 50 },
                                React.createElement(ej2_react_spreadsheet_2.CellsDirective, null,
                                    React.createElement(ej2_react_spreadsheet_2.CellDirective, { index: 1, value: 'T' }),
                                    React.createElement(ej2_react_spreadsheet_2.CellDirective, { value: 'Pancakes and Maple Syrup' }))),
                            React.createElement(ej2_react_spreadsheet_2.RowDirective, { height: 50 },
                                React.createElement(ej2_react_spreadsheet_2.CellsDirective, null,
                                    React.createElement(ej2_react_spreadsheet_2.CellDirective, { index: 1, value: 'W' }),
                                    React.createElement(ej2_react_spreadsheet_2.CellDirective, { value: 'Sausage and Egg Sandwich' }))),
                            React.createElement(ej2_react_spreadsheet_2.RowDirective, { height: 50 },
                                React.createElement(ej2_react_spreadsheet_2.CellsDirective, null,
                                    React.createElement(ej2_react_spreadsheet_2.CellDirective, { index: 1, value: 'T' }))),
                            React.createElement(ej2_react_spreadsheet_2.RowDirective, { height: 50 },
                                React.createElement(ej2_react_spreadsheet_2.CellsDirective, null,
                                    React.createElement(ej2_react_spreadsheet_2.CellDirective, { index: 1, value: 'F' }))),
                            React.createElement(ej2_react_spreadsheet_2.RowDirective, { height: 50 },
                                React.createElement(ej2_react_spreadsheet_2.CellsDirective, null,
                                    React.createElement(ej2_react_spreadsheet_2.CellDirective, { index: 1, value: 'S' })))),
                        React.createElement(ej2_react_spreadsheet_1.ColumnsDirective, null,
                            React.createElement(ej2_react_spreadsheet_3.ColumnDirective, { width: 20 }),
                            React.createElement(ej2_react_spreadsheet_3.ColumnDirective, { width: 100 }),
                            React.createElement(ej2_react_spreadsheet_3.ColumnDirective, { width: 208 }),
                            React.createElement(ej2_react_spreadsheet_3.ColumnDirective, { width: 200 }),
                            React.createElement(ej2_react_spreadsheet_3.ColumnDirective, { width: 200 }),
                            React.createElement(ej2_react_spreadsheet_3.ColumnDirective, { width: 200 })))))),
        React.createElement("div", { id: "action-description" },
            React.createElement("p", null, "This sample explains about the image feature by using weekly diet planner as an example. You can change the height and width of the picture by resizing and move it to another position by drag and drop.")),
        React.createElement("div", { id: "description" },
            React.createElement("p", null,
                "In this demo, the image has been inserted in the specific cell position by using the ",
                React.createElement("code", null, "image"),
                " property in the cell object. You can also insert an image by using the ",
                React.createElement("code", null, "insertImage"),
                " method. To enable or disable this feature use the ",
                React.createElement("code", null, "allowImage"),
                " property in Spreadsheet."),
            React.createElement("p", null,
                "This sample is configured with import and export options. Use ",
                React.createElement("b", null, "Ctrl + O"),
                " to open an excel file and",
                React.createElement("b", null, "Ctrl + S"),
                " to save an excel file with a picture."),
            React.createElement("p", null,
                React.createElement("strong", null, "Key Features")),
            React.createElement("ul", null,
                React.createElement("li", null,
                    React.createElement("strong", null, "Insert images"),
                    " - Add images to worksheets using the image property or programmatically through the insertImage method."),
                React.createElement("li", null,
                    React.createElement("strong", null, "Image positioning"),
                    " -  Place images at specific cell locations to visually enrich worksheet data and layouts."),
                React.createElement("li", null,
                    React.createElement("strong", null, "Image resizing and customization"),
                    " - Adjust image dimensions and position to fit different worksheet designs and presentation requirements."),
                React.createElement("li", null,
                    React.createElement("strong", null, "Image management"),
                    " - Select, deselect, and remove images as needed to maintain and update spreadsheet content.")),
            React.createElement("p", null, "Learn how to insert, resize, and reposition images within spreadsheet cells, as demonstrated in this sample."),
            React.createElement("p", null,
                React.createElement("strong", null, "Documentation Links")),
            React.createElement("ul", null,
                React.createElement("li", null,
                    React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/excel/spreadsheet/react/images-and-illustrations/overview#image" }, "Image")),
                React.createElement("li", null,
                    React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/excel/spreadsheet/react/images-and-illustrations/image-customization" }, "Image Customization"))),
            React.createElement("p", null,
                React.createElement("strong", null, "More Resources")),
            React.createElement("ul", null,
                React.createElement("li", null,
                    React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#insertimage" }, "Insert Image API Reference")),
                React.createElement("li", null,
                    React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#allowimage" }, "Allow Image Property")),
                React.createElement("li", null,
                    React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/spreadsheet-editor-sdk/react-spreadsheet-editor" }, "React Spreadsheet Editor Overview"))))));
}
exports.default = Image;
