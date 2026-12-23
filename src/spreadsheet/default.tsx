import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { SheetsDirective, SheetDirective, RangesDirective, RangeDirective, ColumnsDirective } from '@syncfusion/ej2-react-spreadsheet';
import { RowsDirective, RowDirective, CellsDirective, CellDirective, ColumnDirective } from '@syncfusion/ej2-react-spreadsheet';
import { SpreadsheetComponent, CellStyleModel } from '@syncfusion/ej2-react-spreadsheet';
import { defaultData } from './data';
import { SampleBase } from '../common/sample-base';
import './spreadsheet.css';

/**
 * Default Spreadsheet sample
 */

export class Default extends SampleBase<{}, {}> {
    public spreadsheet: SpreadsheetComponent;
    public boldRight: CellStyleModel = { fontWeight: 'bold', textAlign: 'right' };
    public bold: CellStyleModel = { fontWeight: 'bold' };

    public onCreated(): void {
        // Apply styles to the specified range in the active sheet.
        this.spreadsheet.cellFormat({ fontWeight: 'bold', textAlign: 'center', verticalAlign: 'middle' }, 'A1:F1');
        // Apply format to the specified range in the active sheet.
        this.spreadsheet.numberFormat('$#,##0.00', 'F2:F31');
        // The default format code for the date format is 'm/d/yyyy'.
        this.spreadsheet.numberFormat('m/d/yyyy', 'E2:E30');
    }

    render() {
        return (
            <div className='control-pane'>
                <div className='control-section spreadsheet-control'>
                    <SpreadsheetComponent openUrl='https://document.syncfusion.com/web-services/spreadsheet-editor/api/spreadsheet/open'
                        saveUrl='https://document.syncfusion.com/web-services/spreadsheet-editor/api/spreadsheet/save'
                        ref={(ssObj) => { this.spreadsheet = ssObj }} created={this.onCreated.bind(this)}>
                        <SheetsDirective>
                            <SheetDirective name="Car Sales Report">
                                <RangesDirective>
                                    <RangeDirective dataSource={defaultData}></RangeDirective>
                                </RangesDirective>
                                <RowsDirective>
                                    <RowDirective index={30}>
                                        <CellsDirective>
                                            <CellDirective index={4} value="Total Amount:" style={this.boldRight}></CellDirective>
                                            <CellDirective formula="=SUM(F2:F30)" style={this.bold}></CellDirective>
                                        </CellsDirective>
                                    </RowDirective>
                                </RowsDirective>
                                <ColumnsDirective>
                                    <ColumnDirective width={180}></ColumnDirective>
                                    <ColumnDirective width={130}></ColumnDirective>
                                    <ColumnDirective width={130}></ColumnDirective>
                                    <ColumnDirective width={180}></ColumnDirective>
                                    <ColumnDirective width={130}></ColumnDirective>
                                    <ColumnDirective width={120}></ColumnDirective>
                                </ColumnsDirective>
                            </SheetDirective>
                        </SheetsDirective>
                    </SpreadsheetComponent>
                </div>
                <div id="action-description">
                    <p>
                        This sample demonstrates the <code>Spreadsheet</code> component and its features such as editing, formulas,
                        formatting, importing, and exporting.
                    </p>
                </div>
                <div id="description">
                    <p>
                        The <code>Spreadsheet</code> component is used to organize and analyze data in a tabular format. It has a
                        built-in calculation library that supports most commonly used formulas. Excel workbook files can be
                        imported and exported by providing the <code>openUrl</code> and <code>saveUrl</code> properties.
                    </p>
                    <p>
                        <strong>Note:</strong> The <code>openUrl</code> and <code>saveUrl</code> endpoints used in these demo samples are
                        provided solely for demonstration purposes. The associated web service may experience memory limitations when
                        handling large Excel files, which could result in import or export failures. For better performance and reliability
                        especially when working with large files, we recommend hosting your own local service. For detailed guidance, please
                        refer to our <a target="_blank" href="https://www.syncfusion.com/blogs/post/host-spreadsheet-open-and-save-services">
                            Blog</a> post.
                    </p>
                    <p>
                        Data binding can be achieved by setting an array of JavaScript objects or an instance of Data Manager to the
                        <code>dataSource</code> property under the <code>ranges</code> of sheet. The <code>cellFormat</code> and
                        <code>numberFormat</code>
                        methods are used to apply format to a range of cells in the <code>created</code> event.
                    </p>
                    <p><strong>Key Features</strong></p>
                    <ul>
                        <li><strong>Data binding</strong> - Populate worksheets by binding data from JavaScript objects, arrays, or DataManager sources.</li>
                        <li><strong>Formula calculation</strong> - Perform calculations using the built-in calculation engine that supports commonly used Excel formulas and functions.</li>
                        <li><strong>Cell and number formatting</strong> -  Apply styles, alignment, currency, date, and custom number formats to enhance data presentation.</li>
                        <li><strong>Import and export support</strong> - Open, edit, and save Excel workbook files while preserving worksheet data and formatting.</li>
                        <li><strong>Excel-like spreadsheet experience</strong> - Organize, analyze, and manage tabular data with familiar spreadsheet features and interactions.</li>
                    </ul>
                    <p>
                        Learn how to bind data, apply format, calculate formulas, and import or export Excel files using the Spreadsheet component features demonstrated in this sample.
                    </p>
                    <p><strong>Documentation Links</strong></p>
                    <ul>
                        <li><a target="_blank" href="https://help.syncfusion.com/document-processing/excel/spreadsheet/react/getting-started">Getting Started</a></li>
                        <li><a target="_blank" href="https://help.syncfusion.com/document-processing/excel/spreadsheet/react/open-excel-files">Open Excel Files</a></li>
                        <li><a target="_blank" href="https://help.syncfusion.com/document-processing/excel/spreadsheet/react/save-excel-files">Save Excel Files</a></li>
                    </ul>
                    <p><strong>More Resources</strong></p>
                    <ul>
                        <li><a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/spreadsheet/">Spreadsheet Editor API Reference</a></li>
                        <li><a target="_blank" href="https://github.com/SyncfusionExamples/getting-started-with-the-react-spreadsheet-component">View Sample in GitHub</a></li>
                        <li><a target="_blank" href="https://www.syncfusion.com/spreadsheet-editor-sdk/react-spreadsheet-editor">React Spreadsheet Editor Overview</a></li>
                    </ul>
                </div>
            </div>
        )
    }
}
