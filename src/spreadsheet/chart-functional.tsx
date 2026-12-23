import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { SpreadsheetComponent, SheetsDirective, SheetDirective, ColumnsDirective, CellStyleModel, ChartModel } from '@syncfusion/ej2-react-spreadsheet';
import { ColumnDirective, RowDirective, RowsDirective, CellsDirective, CellDirective } from '@syncfusion/ej2-react-spreadsheet';
import { RangeDirective } from '@syncfusion/ej2-react-spreadsheet';
import { RangesDirective } from '@syncfusion/ej2-react-spreadsheet';
import { GDPData } from './data';
import { updateSampleSection } from '../common/sample-base';
import './spreadsheet.css';

/**
 * Chart sample
 */

function Chart() {
    React.useEffect(() => {
        updateSampleSection();
    }, [])
    let spreadsheet: SpreadsheetComponent;
    const style: CellStyleModel = {
        backgroundColor: '#D21856', color: '#F5F5F5',
        fontWeight: 'bold', textAlign: 'center', verticalAlign: 'middle'
    };
    const chart: ChartModel[] = [{ type: 'Column', range: 'A3:E10' }];
    function onCreated(): void {
        // Formatting cells dynamically using cellFormat method
        spreadsheet.cellFormat({ backgroundColor: '#D21856', color: '#F5F5F5', fontWeight: 'bold', textAlign: 'center' }, 'A3:E3');
        // Applying currency format to the specified range.
        spreadsheet.numberFormat('$#,##0.00', 'B4:E10');
        // Merging the cells from A1 to E1
        spreadsheet.merge('A1:E1');
    }

    return (
        <div className='control-pane'>
            <div className='control-section spreadsheet-control'>
                <SpreadsheetComponent openUrl='https://document.syncfusion.com/web-services/spreadsheet-editor/api/spreadsheet/open'
                    saveUrl='https://document.syncfusion.com/web-services/spreadsheet-editor/api/spreadsheet/save'
                    ref={(ssObj) => { spreadsheet = ssObj }} created={onCreated.bind(this)}>
                    <SheetsDirective>
                        <SheetDirective name='GDP'>
                            <RowsDirective>
                                <RowDirective height={30}>
                                    <CellsDirective>
                                        <CellDirective value='Gross Domestic Product (in trillions)' style={style}></CellDirective>
                                    </CellsDirective>
                                </RowDirective>
                                <RowDirective>
                                    <CellsDirective>
                                        <CellDirective index={6} chart={chart}></CellDirective>
                                    </CellsDirective>
                                </RowDirective>
                            </RowsDirective>
                            <RangesDirective>
                                <RangeDirective dataSource={GDPData} startCell='A3' ></RangeDirective>
                            </RangesDirective>
                            <ColumnsDirective>
                                <ColumnDirective width={80}></ColumnDirective>
                                <ColumnDirective width={75}></ColumnDirective>
                                <ColumnDirective width={75}></ColumnDirective>
                                <ColumnDirective width={75}></ColumnDirective>
                                <ColumnDirective width={75}></ColumnDirective>
                            </ColumnsDirective>
                        </SheetDirective>
                    </SheetsDirective>
                </SpreadsheetComponent>
            </div>
            <div id="action-description">
                <p>
                    This sample visualizes the data using chart feature by comparing the GDP of different
                    countries with various years.
                </p>
            </div>
            <div id="description">
                <p>
                    In this demo, the chart has been inserted in the specific cell position by using the <code>chart</code>
                    property in the cell object. You can also insert a chart by using the <a target="_blank"
                        href="https://ej2.syncfusion.com/javascript/documentation/api/spreadsheet#insertchart"> insertChart</a>
                    method.
                    To enable or disable this feature use the <a target="_blank"
                        href="https://ej2.syncfusion.com/javascript/documentation/api/spreadsheet#allowchart"> allowChart</a>
                    property in Spreadsheet.
                </p>
                <p>
                    This sample is configured with import and export options. Use <b>Ctrl + O</b> to open an excel file
                    and <b>Ctrl + S</b> to save an excel file with chart.
                </p>
                <p><strong>Key Features</strong></p>
                <ul>
                    <li>
                        <strong>Chart visualization</strong> - Transform worksheet data into interactive visual representations for easier analysis and reporting.
                    </li>
                    <li>
                        <strong>Multiple chart types</strong> - Create column, bar, line, area, pie, and scatter charts to represent data in different ways.
                    </li>
                    <li>
                        <strong>Dynamic data synchronization</strong> - Keep charts automatically synchronized with the underlying worksheet data source.
                    </li>
                    <li>
                        <strong>Chart customization</strong> - Customize chart titles, legends, axes, data labels, styles, and layouts to match business requirements.
                    </li>
                    <li>
                        <strong>Interactive chart management</strong> - Insert, move, resize, and manage charts directly within the worksheet.
                    </li>
                </ul>
                <p>
                    Learn how to insert charts into cells and configure visualization options, as demonstrated in this sample.
                </p>
                <p><strong>Documentation Links</strong></p>
                <ul>
                    <li><a target="_blank" href="https://help.syncfusion.com/document-processing/excel/spreadsheet/react/charts-and-visualizations/insert-charts">Insert Chart</a></li>
                    <li><a target="_blank" href="https://help.syncfusion.com/document-processing/excel/spreadsheet/react/charts-and-visualizations/customize-chart-appearance">Chart Appearance Customization</a></li>
                </ul>
                <p><strong>More Resources</strong></p>
                <ul>
                    <li><a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#insertchart">Insert Chart API Reference</a></li>
                    <li><a target="_blank" href="https://www.syncfusion.com/spreadsheet-editor-sdk/react-spreadsheet-editor">React Spreadsheet Editor Overview</a></li>
                </ul>
            </div>
        </div>
    )
}
export default Chart;