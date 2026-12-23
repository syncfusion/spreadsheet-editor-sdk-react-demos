import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { SpreadsheetComponent, SheetsDirective, SheetDirective, ColumnsDirective, RangesDirective, RangeDirective } from '@syncfusion/ej2-react-spreadsheet';
import { RowsDirective, RowDirective, CellsDirective, CellDirective, CellStyleModel, ColumnDirective } from '@syncfusion/ej2-react-spreadsheet';
import { freezePaneData } from './data';
import { SampleBase } from '../common/sample-base';
import './spreadsheet.css';

/**
 * Freeze pane Spreadsheet sample
 */

export class FreezePane extends SampleBase<{}, {}> {
    public spreadsheet: SpreadsheetComponent;
    public cellStyle: CellStyleModel = { fontSize: '12pt', fontWeight: 'bold', textAlign: 'center', verticalAlign: 'middle' };
    public bold: CellStyleModel = { fontWeight: 'bold' };

    public onCreated(): void {
        this.spreadsheet.wrap("C2:P2");
        this.spreadsheet.merge('A1:B1');
        this.spreadsheet.merge('C1:P1');
        this.spreadsheet.cellFormat({ backgroundColor: '#4e4ee6', color: '#FFFFF4', fontSize: '12pt', fontWeight: 'bold', textAlign: 'center', verticalAlign:
        'middle' }, 'A1:P2');
        this.spreadsheet.cellFormat({ backgroundColor: '#4e4ee6', color: '#FFFFF4' }, 'A3:B26');
        this.spreadsheet.numberFormat('$#,##0.00', 'C2:P26');
        this.spreadsheet.numberFormat('$#,##0.00', 'O27:P27');
    }

    render() {
        return (
            <div className='control-pane'>
                <div className='control-section spreadsheet-control'>
                    <SpreadsheetComponent openUrl='https://document.syncfusion.com/web-services/spreadsheet-editor/api/spreadsheet/open'
                        saveUrl='https://document.syncfusion.com/web-services/spreadsheet-editor/api/spreadsheet/save'
                        ref={(ssObj) => { this.spreadsheet = ssObj }} created={this.onCreated.bind(this)}>
                        <SheetsDirective>
                            <SheetDirective name='Gross Salary' frozenRows= {2} frozenColumns= {2} selectedRange='C1'>
                                <RangesDirective>
                                    <RangeDirective dataSource={freezePaneData} startCell='A2'></RangeDirective>
                                </RangesDirective>
                                <RowsDirective>
                                    <RowDirective>
                                        <CellsDirective>
                                            <CellDirective index={1} value='Period' style={this.cellStyle}></CellDirective>
                                            <CellDirective index={3} value='Total Gross Salary' style={this.cellStyle}></CellDirective>
                                        </CellsDirective>
                                    </RowDirective>
                                    <RowDirective index={26}>
                                        <CellsDirective>
                                            <CellDirective index={13} value="Total Amount:" style={this.bold}></CellDirective>
                                            <CellDirective formula='=SUM(O4:O26)' style={this.cellStyle}></CellDirective>
                                            <CellDirective formula='=SUM(P4:P26)' style={this.cellStyle}></CellDirective>
                                        </CellsDirective>
                                    </RowDirective>
                                </RowsDirective>
                                <ColumnsDirective>
                                    <ColumnDirective width={80}></ColumnDirective>
                                    <ColumnDirective width={80}></ColumnDirective>
                                    <ColumnDirective width={100}></ColumnDirective>
                                    <ColumnDirective width={100}></ColumnDirective>
                                    <ColumnDirective width={100}></ColumnDirective>
                                    <ColumnDirective width={100}></ColumnDirective>
                                    <ColumnDirective width={100}></ColumnDirective>
                                    <ColumnDirective width={100}></ColumnDirective>
                                    <ColumnDirective width={100}></ColumnDirective>
                                    <ColumnDirective width={100}></ColumnDirective>
                                    <ColumnDirective width={100}></ColumnDirective>
                                    <ColumnDirective width={100}></ColumnDirective>
                                    <ColumnDirective width={80}></ColumnDirective>
                                    <ColumnDirective width={100}></ColumnDirective>
                                    <ColumnDirective width={100}></ColumnDirective>
                                    <ColumnDirective width={100}></ColumnDirective>
                                </ColumnsDirective>
                            </SheetDirective>
                        </SheetsDirective>
                    </SpreadsheetComponent>
                </div>
                <div id="action-description">
                    <p>
                        This sample demonstrates the <code>Spreadsheet</code> freeze pane feature by applying frozen rows and columns with the Gross Salary scenario as an example. In this sample, you can see the frozen rows/columns that are visible while scrolling the sheet content vertically/horizontally.
                    </p>
                </div>
                <div id="description">
                    <p>
                        Freeze Panes helps you to keep particular rows or columns visible when scrolling the sheet content in the spreadsheet.
                        You can specify the number of frozen rows and columns using <code>frozenRows</code> and <code>frozenColumns</code> properties inside the `Sheet` property.
                    </p>
                    <p>
                        In this sample, the first 2 rows and columns are frozen using the `frozenRows` and `frozenColumns` properties.
                    </p>
                    <p><strong>Key Features</strong></p>
                    <ul>
                        <li><strong>Freeze panes</strong> - Keep important rows and columns visible while scrolling through large worksheets for easier data navigation.</li>
                        <li><strong>Frozen rows</strong> - Retain header rows at the top of the worksheet using the frozenRows property.</li>
                        <li><strong>Frozen columns</strong> -  Keep key columns visible during horizontal scrolling using the frozenColumns property.</li>
                    </ul>
                    <p>
                        Learn how to freeze rows and columns so they stay visible while scrolling, as demonstrated in this sample.
                    </p>
                    <p><strong>Documentation Link</strong></p>
                    <ul>
                        <li><a target="_blank" href="https://help.syncfusion.com/document-processing/excel/spreadsheet/react/rows-and-columns/freeze-pane">Freeze Panes</a></li>                        
                    </ul>
                    <p><strong>More Resources</strong></p>
                    <ul>
                        <li><a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#freezepanes">Freeze Panes API Reference</a></li>
                        <li><a target="_blank" href="https://www.syncfusion.com/spreadsheet-editor-sdk/react-spreadsheet-editor">React Spreadsheet Editor Overview</a></li>
                    </ul>
                </div>
                <div id="description">
                    <p>
                        Freeze Panes helps you to keep particular rows or columns visible when scrolling the sheet content in the spreadsheet.
                        You can specify the number of frozen rows and columns using <code>frozenRows</code> and <code>frozenColumns</code> properties inside the `Sheet` property.
                    </p>
                    <p>
                        In this sample, the first 2 rows and columns are frozen using the `frozenRows` and `frozenColumns` properties.
                    </p>
                    <p>
                        Learn how to freeze rows and columns so they stay visible while scrolling, as demonstrated in this sample.
                    </p>
                    <p><strong>Documentation Links</strong></p>
                    <ul>
                        <li><a target="_blank" href="https://help.syncfusion.com/document-processing/excel/spreadsheet/react/rows-and-columns/freeze-pane">Freeze Panes</a></li>
                        <li><a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#freezepanes">API Reference</a></li>
                    </ul>
                    <p><strong>More Resources</strong></p>
                    <ul>
                        <li><a target="_blank" href="https://support.syncfusion.com/kb/web/section/1272">Knowledge Base</a></li>
                    </ul>
                    <p>
                        Looking for the full React Spreadsheet Editor overview, features, pricing, and documentation? Visit the
                        <a target="_blank" href="https://www.syncfusion.com/spreadsheet-editor-sdk/react-spreadsheet-editor"> React Spreadsheet Editor</a> page.
                    </p>
                </div>
            </div>
        )
    }
}