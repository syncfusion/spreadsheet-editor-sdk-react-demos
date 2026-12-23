import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { HashRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
import { spreadsheetRoutes } from '../spreadsheet/spreadsheet-routes';


export const routes = (
    <HashRouter>
        <Routes>
        {spreadsheetRoutes}

            <Route path= '/' element={<Navigate replace to="fluent2/spreadsheet/default" />} />
        </Routes>
    </HashRouter>
)

export const category: any = {"spreadsheet": {"default":{"name":"Default Functionalities","category":"Spreadsheet"},"formula":{"name":"Formula","category":"Spreadsheet"},"protect-sheet":{"name":"Protection","category":"Spreadsheet"},"freeze-pane":{"name":"Freeze Panes","category":"Spreadsheet"},"data-validation":{"name":"Data Validation","category":"Spreadsheet"},"hyperlink":{"name":"Hyperlink","category":"Spreadsheet"},"ai-smart-spreadsheets":{"name":"Smart Spreadsheet","category":"Smart AI Solutions"},"cell-data-binding":{"name":"Cell Data Binding","category":"Data Binding"},"remote-data-binding":{"name":"Remote Data Binding","category":"Data Binding"},"cell-formatting":{"name":"Cell Formatting","category":"Formatting"},"number-formatting":{"name":"Number Formatting","category":"Formatting"},"conditional-formatting":{"name":"Conditional Formatting","category":"Formatting"},"sorting-and-filtering":{"name":"Sorting and Filtering","category":"Data Analysis"},"chart":{"name":"Chart","category":"Data Visualization"},"image":{"name":"Image","category":"Illustrations"},"cell-template":{"name":"Cell Template","category":"Templates"},"comment":{"name":"Comment","category":"Review"},"notes":{"name":"Notes","category":"Review"},"print":{"name":"Print","category":"Printing"},"defaultSample":"spreadsheet/default"}
}