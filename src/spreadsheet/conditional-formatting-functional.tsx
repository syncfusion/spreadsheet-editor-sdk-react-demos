import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { SpreadsheetComponent, SheetsDirective, SheetDirective, ColumnsDirective } from '@syncfusion/ej2-react-spreadsheet';
import { ColumnDirective, RowDirective, RowsDirective, CellsDirective, CellDirective } from '@syncfusion/ej2-react-spreadsheet';
import { ConditionalFormatsDirective, ConditionalFormatDirective, RangeDirective } from '@syncfusion/ej2-react-spreadsheet';
import { RangesDirective } from '@syncfusion/ej2-react-spreadsheet';
import { conditionalFormatting } from './data';
import { updateSampleSection } from '../common/sample-base';
import './spreadsheet.css';

/**
 * ConditionalFormatting sample
 */

function ConditionalFormatting() {
    React.useEffect(() => {
        updateSampleSection();
    }, [])
    let spreadsheet: SpreadsheetComponent;
    function onCreated(): void {
        spreadsheet.merge('A1:H1');
        spreadsheet.cellFormat({ fontWeight: 'bold', textAlign: 'center' }, 'A2:H2');
        spreadsheet.cellFormat({ fontWeight: 'bold', textAlign: 'center', verticalAlign: 'middle', fontSize: '13pt' }, 'A1:H1');
        // Apply format to the specified range in the active sheet.
        spreadsheet.numberFormat('$#,##0.00', 'D3:D18');
        spreadsheet.numberFormat('$#,##0.00', 'E3:E18');
        spreadsheet.numberFormat('$#,##0.00', 'F3:F18');
        spreadsheet.numberFormat('m/d/yyyy', 'G3:G18');
        spreadsheet.conditionalFormat({ type: 'BlueDataBar', range: 'D3:D18' });
        spreadsheet.conditionalFormat({ type: 'GreenDataBar', range: 'E3:E18' });
        spreadsheet.conditionalFormat({ type: 'ThreeStars', range: 'H3:H18' });
        spreadsheet.conditionalFormat({ type: 'Top10Items', value: '1', format: { style: { color: '#ffffff', backgroundColor: '#009999', fontWeight: 'bold' } }, range: 'F3:F18' });
        spreadsheet.conditionalFormat({ type: 'Bottom10Items', value: '1', format: { style: { color: '#FFFFFF', backgroundColor: '#A56C32', fontWeight: 'bold' } }, range: 'F3:F18' });
        spreadsheet.conditionalFormat({ type: 'Formula', value: '=H3>=4.5', cFColor: 'GreenFT', range: 'H3:H18' });
        // Text overflow
        spreadsheet.cellFormat({ fontWeight: 'bold' }, 'F20:H23');
        spreadsheet.updateCell({ formula: '=SUM(D3:D18)' }, 'H20');
        spreadsheet.updateCell({ formula: '=SUM(E3:E18)' }, 'H21');
        spreadsheet.updateCell({ formula: '=SUMIFS(F3:F18,G3:G18,">="&DATE(2019,1,1),G3:G18,"<"&DATE(2020,1,1))' }, 'H22');
        spreadsheet.updateCell({ formula: '=SUMIFS(F3:F18,G3:G18,">="&DATE(2020,1,1),G3:G18,"<"&DATE(2021,1,1))' }, 'H23');
        spreadsheet.numberFormat('$#,##0.00', 'H20:H23');
    }

    return (
        <div className='control-pane'>
            <div className='control-section spreadsheet-control'>
                <SpreadsheetComponent openUrl='https://document.syncfusion.com/web-services/spreadsheet-editor/api/spreadsheet/open'
                    saveUrl='https://document.syncfusion.com/web-services/spreadsheet-editor/api/spreadsheet/save'
                    ref={(ssObj) => { spreadsheet = ssObj }} created={onCreated.bind(this)} 
                   >
                    <SheetsDirective>
                        <SheetDirective name='Inventory List'>
                            <RowsDirective>
                                <RowDirective height={30}>
                                    <CellsDirective>
                                        <CellDirective index={1} value='Inventory List'></CellDirective>
                                    </CellsDirective>
                                </RowDirective>
                                <RowDirective index={19}>
                                    <CellsDirective>
                                        <CellDirective index={5} value='Total Purchase Price'></CellDirective>
                                    </CellsDirective>
                                </RowDirective>
                                <RowDirective index={20}>
                                    <CellsDirective>
                                        <CellDirective index={5} value='Total Selling Price'></CellDirective>
                                    </CellsDirective>
                                </RowDirective>
                                <RowDirective index={21}>
                                    <CellsDirective>
                                        <CellDirective index={5} value='Total Profits in 2019'></CellDirective>
                                    </CellsDirective>
                                </RowDirective>
                                <RowDirective index={22}>
                                    <CellsDirective>
                                        <CellDirective index={5} value='Total Profits in 2020'></CellDirective>
                                    </CellsDirective>
                                </RowDirective>
                            </RowsDirective>
                            <RangesDirective>
                                <RangeDirective dataSource={conditionalFormatting} startCell='A2' ></RangeDirective>
                            </RangesDirective>
                            <ConditionalFormatsDirective>
                                <ConditionalFormatDirective type='GYRColorScale' range='C3:C18'></ConditionalFormatDirective>
                                <ConditionalFormatDirective type='LessThan' cFColor='RedFT' value='8-8-2019' range='G3:G18'>
                                </ConditionalFormatDirective>
                            </ConditionalFormatsDirective>
                            <ColumnsDirective>
                                <ColumnDirective width={100}></ColumnDirective>
                                <ColumnDirective width={158}></ColumnDirective>
                                <ColumnDirective width={72}></ColumnDirective>
                                <ColumnDirective width={113}></ColumnDirective>
                                <ColumnDirective width={113}></ColumnDirective>
                                <ColumnDirective width={77}></ColumnDirective>
                                <ColumnDirective width={97}></ColumnDirective>
                                <ColumnDirective width={73}></ColumnDirective>
                            </ColumnsDirective>
                        </SheetDirective>
                    </SheetsDirective>
                </SpreadsheetComponent>
            </div>
            <div id="action-description">
                <p>
                    This sample demonstrates about the conditional formatting features like highlight cell rules, data bars,
                    color scales, icon sets, and formula based conditional formatting by using the inventory list details.
                </p>
            </div>
            <div id="description">
                <p>
                    This feature allows you to format a cell or range of cells based on the conditions applied. You can enable
                    or disable conditional formats by using the <code>allowConditionalFormat</code> property.
                </p>
                <p>
                    In this sample, we have applied conditional formatting color scales in Quantity column, data bars in Purchase
                    price and selling price column, highlight cell rules in last updated column, rating icon sets applied in
                    rating column, and formula-based conditional formatting in the rating column by using the 
                    <code>conditionalFormat</code> method and <code>conditionalFormats</code> property in sheets model.
                </p>
                <p>
                    In the Profit column, we have applied conditional formatting custom format. Using the support you can set cell
                    styles like color, background color, font style, font weight and underline etc.
                </p>
                <p>
                    This sample also demonstrates the Text Overflow feature. The profit calculations in cell `F20:F23` contain lengthy text that extends across adjacent empty cells,
                    showcasing text overflow behavior and improving content visibility without requiring column resizing.
                </p>
                <p><strong>Key Features</strong></p>
                <ul>
                    <li>
                        <strong>Conditional formatting</strong> - Automatically apply visual formatting to cells and ranges based on predefined rules and data conditions.
                    </li>
                    <li>
                        <strong>Highlight cell rules</strong> - Identify important values using conditions such as greater than, less than, between, duplicates, unique values, and text-based criteria.
                    </li>
                    <li>
                        <strong>Data bars</strong> -  Display in-cell data bars to visually compare numeric values and identify trends across a range.
                    </li>
                    <li>
                        <strong>Color scales</strong> -  Use two-color and three-color gradients to highlight value distributions and emphasize data patterns.
                    </li>
                    <li>
                        <strong>Icon sets</strong> - Represent data states and performance indicators using visual icons such as arrows, ratings, symbols, and traffic lights.
                    </li>
                    <li>
                        <strong>Custom formatting styles</strong> - Apply customized font, color, background, and text styling based on conditional formatting rules.
                    </li>
                    <li>
                        <strong>Dynamic data visualization</strong> - Improve data analysis and decision-making by automatically updating formatting when worksheet values change.
                    </li>
                    <li>
                        <strong>Formula-based conditional formatting</strong> - Use custom formulas to apply formatting when specified conditions evaluate to TRUE.
                    </li>
                    <li>
                        <strong>Text Overflow</strong> - Display long text across adjacent empty cells without truncation.
                    </li>
                </ul>
                <p>
                    Learn how to apply conditional formatting rules such as highlight cell rules, data bars, color scales, icon sets, and formula-based conditional formatting as demonstrated in this sample.
                </p>
                <p><strong>Documentation Links</strong></p>
                <ul>
                    <li><a target="_blank" href="https://help.syncfusion.com/document-processing/excel/spreadsheet/react/formatting/conditional-formatting">Conditional Formatting</a></li>
                    <li><a target="_blank" href="https://help.syncfusion.com/document-processing/excel/spreadsheet/react/formatting/conditional-formatting#color-scales">Color Scales</a></li>
                    <li><a target="_blank" href="https://help.syncfusion.com/document-processing/excel/spreadsheet/react/formatting/conditional-formatting#data-bars">Data Bars</a></li>
                    <li><a target="_blank" href="https://help.syncfusion.com/document-processing/excel/spreadsheet/react/formatting/conditional-formatting#icon-sets">Icon Sets</a></li>
                    <li><a target="_blank" href="https://help.syncfusion.com/document-processing/excel/spreadsheet/react/formatting/text-cell-formatting#text-overflow">Text Overflow</a></li>
                </ul>
                <p><strong>More Resources</strong></p>
                <ul>
                    <li><a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#conditionalformat">Conditional Formatting API Reference</a></li>
                    <li><a target="_blank" href="https://www.syncfusion.com/spreadsheet-editor-sdk/react-spreadsheet-editor">React Spreadsheet Editor Overview</a></li>
                </ul>
            </div>
        </div>
    )
}
export default ConditionalFormatting;