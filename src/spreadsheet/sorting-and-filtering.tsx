import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { SpreadsheetComponent, SheetsDirective, SheetDirective, ColumnsDirective, RangesDirective, RangeDirective, ColumnDirective } from '@syncfusion/ej2-react-spreadsheet';
import { sortingAndFiltering } from './data';
import { SampleBase } from '../common/sample-base';
import './spreadsheet.css';

/**
 * SortingAndFiltering sample
 */

export class SortingAndFiltering extends SampleBase<{}, {}> {
    public spreadsheet: SpreadsheetComponent;

    public onCreated(): void {
        this.spreadsheet.cellFormat({ fontWeight: 'bold', textAlign:'center' }, 'A1:G1');
        this.spreadsheet.numberFormat('m/d/yyyy', 'E2:E51');
        this.spreadsheet.sort({ sortDescriptors: { field: 'B' } }, 'A2:G51').then(() => {
            this.spreadsheet.applyFilter([{ field: 'D', operator: 'equal', value: 'Services' }], 'A1:G51');
        });
        this.spreadsheet.numberFormat('$#,##0.00', 'F2:F51');
    }

    render() {
        return (
            <div className='control-pane'>
                <div className='control-section spreadsheet-control'>
                    <SpreadsheetComponent ref={(ssObj) => { this.spreadsheet = ssObj }} openUrl='https://document.syncfusion.com/web-services/spreadsheet-editor/api/spreadsheet/open'
                        saveUrl='https://document.syncfusion.com/web-services/spreadsheet-editor/api/spreadsheet/save' created={this.onCreated.bind(this)}>
                        <SheetsDirective>
                            <SheetDirective name='Employee Details'>
                                <RangesDirective>
                                    <RangeDirective dataSource={sortingAndFiltering} showFieldAsHeader={true} ></RangeDirective>
                                </RangesDirective>
                                <ColumnsDirective>
                                    <ColumnDirective width={110}></ColumnDirective>
                                    <ColumnDirective width={142}></ColumnDirective>
                                    <ColumnDirective width={80}></ColumnDirective>
                                    <ColumnDirective width={137}></ColumnDirective>
                                    <ColumnDirective width={122}></ColumnDirective>
                                    <ColumnDirective width={92}></ColumnDirective>
                                    <ColumnDirective width={124}></ColumnDirective>
                                </ColumnsDirective>
                            </SheetDirective>
                        </SheetsDirective>
                    </SpreadsheetComponent>
                </div>
                <div id="action-description">
                    <p>
                        This sample demonstrates sorting and filtering feature using employee details.
                    </p>
                </div>
                <div id="description">
                    <p>
                    In this demo, sorting is applied to B(Employee Name) column in ascending order using <code>sort</code> method.
                        The sort order can be specified in <code>order</code> property with following values `Ascending` or `Descending` and its
                        default value is `Ascending`.

                        The sorted data is filtered with value 'Services' in `D` column using <code>
                            <a target="_blank" href="https://ej2.syncfusion.com/documentation/api/spreadsheet/#applyfilter">applyFilter</a>
                        </code> method in call back function of <code>
                            <a target="_blank" href="https://ej2.syncfusion.com/documentation/api/spreadsheet/#sort">sort</a>
                        </code> method.
                    </p>
                    <p><strong>Key Features</strong></p>
                    <ul>
                        <li>
                            <strong>Sorting</strong> - Sort worksheet data in ascending or descending order through the user interface or programmatically using the sort method.
                        </li>
                        <li>
                            <strong>Multi-column sorting</strong> -Sort data using multiple columns with configurable sort criteria, custom sort dialogs, and independent sort orders for each column.
                        </li>
                        <li>
                            <strong>Custom sort</strong> - Configure header detection, case-sensitive sorting, and custom sort comparer functions to meet specialized business requirements.
                        </li>
                        <li>
                            <strong>Filtering </strong> - Filter worksheet data using value-based criteria, multiple predicates, selected cell values, keyboard shortcuts, or programmatic APIs.iple columns with configurable sort criteria, custom sort dialogs, and independent sort orders for each column.
                        </li>
                        <li>
                            <strong>Filter management</strong> -  Clear, reapply, and manage filters at the worksheet or individual column level through the ribbon, context menu, or API methods.
                        </li>
                    </ul>
                    <p>
                        Learn how to sort data by column and filter records by value, as demonstrated in this sample.
                    </p>
                    <p><strong>Documentation Links</strong></p>
                    <ul>
                        <li><a target="_blank" href="https://help.syncfusion.com/document-processing/excel/spreadsheet/react/sort">Sorting</a></li>
                        <li><a target="_blank" href="https://help.syncfusion.com/document-processing/excel/spreadsheet/react/sort#custom-sort-dialog">Custom sort</a></li>
                        <li><a target="_blank" href="https://help.syncfusion.com/document-processing/excel/spreadsheet/react/filter">Filtering</a></li>
                    </ul>
                    <p><strong>More Resources</strong></p>
                    <ul>
                        <li><a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#applyfilter">Apply Filter API Reference</a></li>
                        <li><a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#sort">Sort API Reference</a></li>
                        <li><a target="_blank" href="https://www.syncfusion.com/spreadsheet-editor-sdk/react-spreadsheet-editor">React Spreadsheet Editor Overview</a></li>
                    </ul>
                </div>
            </div>
        )
    }
}
