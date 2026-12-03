import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { SpreadsheetComponent, SheetsDirective, SheetDirective, ColumnsDirective, RangesDirective, RangeDirective, RowsDirective, RowDirective, CellsDirective, CellDirective, ColumnDirective } from '@syncfusion/ej2-react-spreadsheet';
import { DataManager } from '@syncfusion/ej2-data';
import { SampleBase } from '../common/sample-base';
import './spreadsheet.css';
import { CustomAdaptor } from './CustomAdaptor';

/**
 * Remote data binding sample
 */

export class RemoteDataBinding extends SampleBase<{}, {}> {
    public spreadsheet: SpreadsheetComponent;
    //Initialize DataManager.
    public data: DataManager = new DataManager({
        // Remote service url
        url: 'https://services.syncfusion.com/react/production/api/Orders',
        adaptor: new CustomAdaptor,
        crossDomain: true
    });

    public onCreated(): void {
        this.spreadsheet.cellFormat({ fontWeight: 'bold', textAlign: 'center' }, 'A1:G1');
    }

    render() {
        return (
            <div className='control-pane'>
                <div className='control-section spreadsheet-control'>
                    <SpreadsheetComponent openUrl='https://document.syncfusion.com/web-services/spreadsheet-editor/api/spreadsheet/open'
                        saveUrl='https://document.syncfusion.com/web-services/spreadsheet-editor/api/spreadsheet/save'
                        ref={(ssObj) => { this.spreadsheet = ssObj }} created={this.onCreated.bind(this)}>
                            <SheetsDirective>
                            <SheetDirective name='Shipment Details'>
                                <RangesDirective>
                                    <RangeDirective dataSource={this.data} showFieldAsHeader={false} startCell='A2'></RangeDirective>
                                </RangesDirective>
                                <RowsDirective>
                                    <RowDirective>
                                        <CellsDirective>
                                            <CellDirective value='Order ID'></CellDirective>
                                            <CellDirective value='Customer Name'></CellDirective>
                                            <CellDirective value='Ship Name'></CellDirective>
                                            <CellDirective value='Ship City'></CellDirective>
                                            <CellDirective value='Ship Country'></CellDirective>
                                        </CellsDirective>
                                    </RowDirective>
                                </RowsDirective>
                                <ColumnsDirective>
                                    <ColumnDirective width={100}></ColumnDirective>
                                    <ColumnDirective width={130}></ColumnDirective>
                                    <ColumnDirective width={150}></ColumnDirective>
                                    <ColumnDirective width={200}></ColumnDirective>
                                    <ColumnDirective width={180}></ColumnDirective>
                                </ColumnsDirective>
                            </SheetDirective>
                        </SheetsDirective>
                    </SpreadsheetComponent>
                </div>
                <div id="action-description">
                    <p>
                        This sample demonstrates data binding to the <code>Spreadsheet</code> component with a remote service
        using <code>DataManager</code>.
                    </p>
                </div>
                <div id="description">
                    <p>
                        The <code>Spreadsheet</code> supports data binding. The <code>dataSource</code> property can be assigned with
        the instance of <code>DataManager</code> to bind remote data.
                    </p>
                    <p>
                        DataManager, which will act as an interface between the service endpoint and the Spreadsheet, requires the
                        following minimum configuration to interact with the service endpoint properly:
                    </p>
                    <ul>
                        <li><code>DataManager &gt; url</code> : Defines the service endpoint to fetch data.</li>
                        <li><code>DataManager &gt; adaptor</code> : Defines the adaptor option. By default, <code>ODataAdaptor</code> 
                        is used for remote binding.</li>
                    </ul>
                    <p>
                        Adaptor is responsible for processing the response from the service endpoint and the request to it. The
                        <code>@syncfusion/ej2-data</code> package provides some predefined adaptors that are designed to interact
                        with service endpoints. They are:
                    </p>
                    <ul>
                        <li><code>UrlAdaptor</code> : Use this to interact with any remote services. This is the base adaptor for
                            all remote-based adaptors. </li>
                        <li><code>ODataAdaptor</code> : Use this to interact with OData endpoints.</li>
                        <li><code>ODataV4Adaptor</code> : Use this to interact with OData V4 endpoints.</li>
                        <li><code>WebApiAdaptor</code> : Use this to interact with Web API created under OData standards.</li>
                        <li><code>WebMethodAdaptor</code> : Use this to interact with web methods.</li>
                    </ul>
                    <p>
                        In this demo, remote data is bound by assigning service data as an instance of <code>DataManager</code> to the
                        <code>dataSource</code> property under the <code>ranges</code> of sheet.
                    </p>
                    <p><strong>Key Features</strong></p>
                    <ul>
                        <li><strong>Remote data binding</strong> : Bind spreadsheet ranges directly to remote data sources using the DataManager and dataSource properties. </li>
                        <li><strong>Multiple adaptor support</strong> : Connect to various backend services using built-in adaptors such as UrlAdaptor, ODataAdaptor, ODataV4Adaptor, WebApiAdaptor, and WebMethodAdaptor.</li>
                        <li><strong>Query-based data retrieval</strong> : Retrieve and shape remote data using Query operations such as column selection, filtering, sorting, and record limits.</li>
                        <li><strong>Dynamic data updates</strong> :  Refresh or replace datasource content dynamically using datasource assignment and the updateRange method for efficient bulk updates.</li>
                        <li><strong>Datasource synchronization</strong> : Track data modifications through the dataSourceChanged event, enabling integration with backend CRUD operations and business workflows.</li>
                    </ul>
                    <p>
                        Learn how to bind remote service data to the Spreadsheet using DataManager and configurable adaptors, as demonstrated in this sample.
                    </p>
                    <p><strong>Documentation Links</strong></p>
                    <ul>
                        <li><a target="_blank" href="https://help.syncfusion.com/document-processing/excel/spreadsheet/react/data-binding">Data Binding</a></li>
                        <li><a target="_blank" href="https://help.syncfusion.com/document-processing/excel/spreadsheet/react/data-binding/#remote-data">Remote Data Binding</a></li>
                    </ul>
                    <p><strong>More Resources</strong></p>
                    <ul>
                        <li><a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/spreadsheet/databind">Data Binding API Reference</a></li>
                        <li><a target="_blank" href="https://www.syncfusion.com/spreadsheet-editor-sdk/react-spreadsheet-editor">React Spreadsheet Editor Overview</a></li>
                    </ul>
                </div>
            </div>
        )
    }
}