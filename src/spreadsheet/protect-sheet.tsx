import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { SpreadsheetComponent, SheetsDirective, SheetDirective, ColumnsDirective, CellStyleModel, RowsDirective, RowDirective, CellsDirective, RangesDirective, RangeDirective, CellDirective, getFormatFromType, ColumnDirective, CellRenderEventArgs } from '@syncfusion/ej2-react-spreadsheet';
import { protectSheetData } from './data';
import { SampleBase } from '../common/sample-base';
import './spreadsheet.css';

/**
 * ProtectSheet sample
 */

export class ProtectSheet extends SampleBase<{}, {}> {
    public spreadsheet: SpreadsheetComponent;
    public boldCenter: CellStyleModel = { fontWeight: 'bold', textAlign: 'center' };

    public onCreated(): void {
        this.spreadsheet.numberFormat('$#,##0.00', 'EMI Schedule!C2:F13');
    }
    public beforeCellRender(args: CellRenderEventArgs): void {
        if (this.spreadsheet.activeSheetIndex === 0 && args.address === 'B1') {
            (args.element as HTMLTableCellElement).colSpan = 2;
        }
    }

    render() {
        return (
            <div className='control-pane'>
                <div className='control-section spreadsheet-control'>
                    <SpreadsheetComponent
                        password= 'spreadsheet' openUrl='https://document.syncfusion.com/web-services/spreadsheet-editor/api/spreadsheet/open'
                        saveUrl='https://document.syncfusion.com/web-services/spreadsheet-editor/api/spreadsheet/save' ref={(ssObj) => { this.spreadsheet = ssObj }} created={this.onCreated.bind(this)}
                        beforeCellRender={this.beforeCellRender.bind(this)}>
                        <SheetsDirective>
                            <SheetDirective name='EMI Calculator' isProtected={true}>
                                <RowsDirective>
                                    <RowDirective>
                                        <CellsDirective>
                                            <CellDirective index={1} value='Home Loan Calculator' style={this.boldCenter}></CellDirective>
                                        </CellsDirective>
                                    </RowDirective>
                                    <RowDirective>
                                        <CellsDirective>
                                            <CellDirective index={1} value='Loan Amount:'></CellDirective>
                                            <CellDirective value='100000' format='$#,##0.00' ></CellDirective>
                                        </CellsDirective>
                                    </RowDirective>
                                    <RowDirective>
                                        <CellsDirective>
                                            <CellDirective index={1} value='Interest Rate:'></CellDirective>
                                            <CellDirective value='0.08' format={getFormatFromType('Percentage')}></CellDirective>
                                        </CellsDirective>
                                    </RowDirective>
                                    <RowDirective>
                                        <CellsDirective>
                                            <CellDirective index={1} value='Periods (terms in year):'></CellDirective>
                                            <CellDirective value='1'></CellDirective>
                                        </CellsDirective>
                                    </RowDirective>
                                    <RowDirective>
                                        <CellsDirective>
                                            <CellDirective index={1} value='Start Date:'></CellDirective>
                                            <CellDirective value='03-03-2020'></CellDirective>
                                        </CellsDirective>
                                    </RowDirective>
                                    <RowDirective>
                                        <CellsDirective>
                                            <CellDirective index={1} value='Loan EMI:'></CellDirective>
                                            <CellDirective value='8698.84' format='$#,##0.00'></CellDirective>
                                        </CellsDirective>
                                    </RowDirective>
                                    <RowDirective>
                                        <CellsDirective>
                                            <CellDirective index={1} value='Number of Payments:'></CellDirective>
                                            <CellDirective value='12'></CellDirective>
                                        </CellsDirective>
                                    </RowDirective>
                                    <RowDirective>
                                        <CellsDirective>
                                            <CellDirective index={1} value='Total Repayment Amount:'></CellDirective>
                                            <CellDirective value='104386.11' format='$#,##0.00'></CellDirective>
                                        </CellsDirective>
                                    </RowDirective>
                                    <RowDirective>
                                        <CellsDirective>
                                            <CellDirective index={1} value='Total Interest Amount:'></CellDirective>
                                            <CellDirective value='4386.11' format='$#,##0.00'></CellDirective>
                                        </CellsDirective>
                                    </RowDirective>
                                </RowsDirective>
                                <ColumnsDirective>
                                    <ColumnDirective index={1} width={190}></ColumnDirective>
                                    <ColumnDirective width={100}></ColumnDirective>
                                </ColumnsDirective>
                            </SheetDirective>
                            <SheetDirective name='EMI Schedule' isProtected={true}>
                                <RangesDirective>
                                    <RangeDirective dataSource={protectSheetData} showFieldAsHeader={true}></RangeDirective>
                                </RangesDirective>
                                <RowsDirective>
                            <RowDirective>
                                <CellsDirective>
                                    <CellDirective style={this.boldCenter}></CellDirective>
                                    <CellDirective style={this.boldCenter}></CellDirective>
                                    <CellDirective style={this.boldCenter}></CellDirective>
                                    <CellDirective style={this.boldCenter}></CellDirective>
                                    <CellDirective style={this.boldCenter}></CellDirective>
                                    <CellDirective style={this.boldCenter}></CellDirective>
                                </CellsDirective>
                            </RowDirective>
                        </RowsDirective>
                                <ColumnsDirective>
                                    <ColumnDirective index={1} width={110}></ColumnDirective>
                                    <ColumnDirective width={85}></ColumnDirective>
                                    <ColumnDirective width={85}></ColumnDirective>
                                    <ColumnDirective width={80}></ColumnDirective>
                                    <ColumnDirective width={90}></ColumnDirective>
                                </ColumnsDirective>
                            </SheetDirective>
                        </SheetsDirective>
                    </SpreadsheetComponent>
                </div>
                <div id="action-description">
                    <p>
                        This sample demonstrates protect sheet and protect workbook with EMI calculation scenario as an example. To unprotect the sheet, click the unprotect sheet button in the Data tab. Meanwhile, to unprotect the workbook, click the unprotect workbook button in the data tab and provide the password as <code>spreadsheet</code> in the dialog box.
                    </p>
                </div>
                <div id="description">
                    <p>
                        Protect sheet helps you to prevent the users from modifying the data in the spreadsheet. Protect workbook helps you to protect the workbook with a password. In this demo, the `EMI Schedule` sheet is locked using <code>isProtected</code> property inside the `Sheet` property and protect the workbook with a password using <code>password</code> property.
                    </p>
                    <p><strong>Key Features</strong></p>
                    <ul>
                        <li><strong>Sheet protection</strong> -  Protect worksheets from unauthorized editing, formatting, insertion, deletion, and other modifications using sheet protection settings.</li>
                        <li><strong>Workbook protection</strong> - Secure workbook structure with password protection to restrict sheet-level operations such as inserting, deleting, renaming, moving, hiding, and unhiding worksheets.</li>
                        <li><strong>Selective editing and read-only support </strong> - Unlock specific cells or ranges in protected sheets and configure rows, columns, or cell ranges as read-only without protecting the entire worksheet.</li>
                        <li><strong>Protection management</strong> - Protect and unprotect sheets or workbooks through the user interface or programmatically using dedicated Spreadsheet APIs.</li>
                    </ul>
                    <p>
                        Learn how to protect a sheet and secure a workbook with a password, as demonstrated in this sample.
                    </p>
                    <p><strong>Documentation Links</strong></p>
                    <ul>
                        <li><a target="_blank" href="https://help.syncfusion.com/document-processing/excel/spreadsheet/react/protect-sheet#protect-sheet">Protect Sheet</a></li>
                        <li><a target="_blank" href="https://help.syncfusion.com/document-processing/excel/spreadsheet/react/protect-sheet#protect-workbook">Protect Workbook</a></li>
                        
                    </ul>
                    <p><strong>More Resources</strong></p>
                    <ul>
                        <li><a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#protectsheet">Protect Sheet API Reference</a></li>
                        <li><a target="_blank" href="https://www.syncfusion.com/spreadsheet-editor-sdk/react-spreadsheet-editor">React Spreadsheet Editor Overview</a></li>
                    </ul>
                </div>
            </div>
        )
    }
}
