import * as React from 'react';
import { Spreadsheet, SpreadsheetComponent } from '@syncfusion/ej2-react-spreadsheet';
import { AIAssist } from '@syncfusion/ej2-react-spreadsheet';
import { grossPay } from './datasource';
// Inject the AI Assist module into the Spreadsheet component for enabling AI features.
Spreadsheet.Inject(AIAssist);
function SmartSpreadsheet() {
    const spreadsheetRef = React.useRef(null);
    const sheet = [
        {
            ranges: [{
                    dataSource: grossPay,
                    startCell: 'A3'
                },
            ],
            name: 'Gross Pay',
            rows: [{
                    cells: [{
                            value: 'Gross Pay Calculation',
                            style: {
                                fontSize: '20pt', fontWeight: 'bold', textAlign: 'center', backgroundColor: '#B3FFB3',
                                verticalAlign: 'middle'
                            }
                        }]
                },
                {
                    index: 13,
                    cells: [{
                            index: 7, value: 'Total Gross',
                            style: { border: '1px solid #A6A6A6', textAlign: 'center', verticalAlign: 'middle', fontWeight: 'bold' }
                        },
                        {
                            index: 8, formula: '=Sum(I4:I13)', format: '$#,##0.00',
                            style: { border: '1px solid #A6A6A6', textAlign: 'center', verticalAlign: 'middle', fontWeight: 'bold' }
                        }]
                }
            ],
            columns: [
                { width: 88, }, { width: 120 }, { width: 106 }, { width: 98 }, { width: 110 },
                { width: 110 }, { width: 110 }, { width: 98 }, { width: 130 }
            ]
        }
    ];
    let requestUrl = 'Enter your AI SERVICE URL' + '/api/AIAssist/Chat';
    const aiAssistSettings = {
        requestUrl: requestUrl,
        placeholder: 'Ask the AI about this sheet.',
        promptSuggestions: [
            'Analyze this dataset and summarize',
            'Highlight important values in this sheet',
            'Format this sheet for better readability'
        ]
    };
    function onCreate() {
        const spreadsheet = spreadsheetRef.current;
        if (!spreadsheet) {
            return;
        }
        spreadsheet.merge('A1:I2');
        spreadsheet.setBorder({ border: '1px solid #A6A6A6' }, 'A1:I13');
        spreadsheet.cellFormat({ textAlign: 'center', verticalAlign: 'middle' }, 'A3:I13');
        spreadsheet.cellFormat({ backgroundColor: '#B3FFB3', fontWeight: 'bold' }, 'A3:I3');
        spreadsheet.numberFormat('$#,##0.00', 'H4:I13');
        spreadsheet.wrap('H3:I3');
        spreadsheet.addDataValidation({ type: 'Time', operator: 'LessThan', value1: '9:00:00 AM', ignoreBlank: false }, 'E4:E13');
        spreadsheet.addDataValidation({ type: 'Time', operator: 'LessThan', value1: '6:00:00 PM', ignoreBlank: false }, 'F4:F13');
        spreadsheet.addDataValidation({ type: 'WholeNumber', operator: 'LessThan', value1: '10', ignoreBlank: false }, 'G4:G13');
        spreadsheet.addDataValidation({ type: 'WholeNumber', operator: 'LessThan', value1: '250', ignoreBlank: false }, 'H4:H13');
        spreadsheet.addDataValidation({ type: 'WholeNumber', operator: 'LessThan', value1: '300', ignoreBlank: false }, 'I4:I13');
    }
    function onPromptRequestHandler(args) {
        // You can handle custom logic, such as adding headers or modifying request data, here.
    }
    return (<SpreadsheetComponent id='spreadsheet' ref={spreadsheetRef} sheets={sheet} openUrl='http://localhost:62528/api/spreadsheet/open' saveUrl='http://localhost:62528/api/spreadsheet/save' created={onCreate} enableAIAssist={true} aiAssistSettings={aiAssistSettings} promptRequest={onPromptRequestHandler}>
        </SpreadsheetComponent>);
}
export default SmartSpreadsheet;
