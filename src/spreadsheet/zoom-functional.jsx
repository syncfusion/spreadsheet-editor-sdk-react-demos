import * as React from 'react';
import { SpreadsheetComponent, SheetsDirective, SheetDirective, RangesDirective, RangeDirective, ColumnDirective, ColumnsDirective } from '@syncfusion/ej2-react-spreadsheet';
import { SliderComponent, NumericTextBoxComponent } from '@syncfusion/ej2-react-inputs';
import { updateSampleSection } from '../common/sample-base';
import { carServiceReport, defaultData } from './data';
import './spreadsheet.css';
/**
 * Zoom functional sample
 */
function ZoomFunctional() {
    React.useEffect(() => {
        updateSampleSection();
    }, []);
    let spreadsheet;
    const [minZoom, setMinZoom] = React.useState(0.25);
    const [maxZoom, setMaxZoom] = React.useState(4);
    const [sliderValue, setSliderValue] = React.useState(1);
    const setZoom = (factor, sheet) => {
        spreadsheet.zoom(factor, sheet);
    };
    const onSliderChange = (args) => {
        setSliderValue(args.value);
        setZoom(args.value);
    };
    const sliderTooltip = {
        placement: 'Before',
        isVisible: true,
        showOn: 'Hover'
    };
    const onMinChange = (args) => {
        const value = args.value;
        if (value < maxZoom) {
            setMinZoom(value);
            if (sliderValue < value) {
                setSliderValue(value);
                setZoom(value);
            }
        }
    };
    const onMaxChange = (args) => {
        const value = args.value;
        if (value > minZoom) {
            setMaxZoom(value);
            if (sliderValue > value) {
                setSliderValue(value);
                setZoom(value);
            }
        }
    };
    function onCreated() {
        spreadsheet.cellFormat({ fontWeight: 'bold', textAlign: 'center', verticalAlign: 'middle' }, 'Car Service Report!A1:H1');
        spreadsheet.cellFormat({ fontWeight: 'bold', textAlign: 'center', verticalAlign: 'middle' }, 'Car Sales Report!A1:F1');
        spreadsheet.numberFormat('$#,##0.00', 'Car Service Report!F2:G21');
        spreadsheet.numberFormat('$#,##0.00', 'Car Sales Report!F2:F30');
    }
    return (<div className='control-pane'>
			<div className='spreadsheet-control'>
				<div className="col-lg-9 control-section">
					<SpreadsheetComponent allowZoom={true} showRibbon={false} showFormulaBar={false} openUrl='https://document.syncfusion.com/web-services/spreadsheet-editor/api/spreadsheet/open' saveUrl='https://document.syncfusion.com/web-services/spreadsheet-editor/api/spreadsheet/save' ref={(ssObj) => { spreadsheet = ssObj; }} created={onCreated}>
						<SheetsDirective>
							<SheetDirective name='Car Service Report' zoomFactor={0.90}>
								<RangesDirective>
									<RangeDirective dataSource={carServiceReport} startCell='A1'></RangeDirective>
								</RangesDirective>
								<ColumnsDirective>
									<ColumnDirective width={170}></ColumnDirective>
									<ColumnDirective width={170}></ColumnDirective>
									<ColumnDirective width={130}></ColumnDirective>
									<ColumnDirective width={170}></ColumnDirective>
									<ColumnDirective width={130}></ColumnDirective>
									<ColumnDirective width={120}></ColumnDirective>
									<ColumnDirective width={120}></ColumnDirective>
									<ColumnDirective width={130}></ColumnDirective>
								</ColumnsDirective>
							</SheetDirective>
							<SheetDirective name='Car Sales Report' zoomFactor={0.95}>
								<RangesDirective>
									<RangeDirective dataSource={defaultData} startCell='A1'></RangeDirective>
								</RangesDirective>
								<ColumnsDirective>
									<ColumnDirective width={170}></ColumnDirective>
									<ColumnDirective width={130}></ColumnDirective>
									<ColumnDirective width={130}></ColumnDirective>
									<ColumnDirective width={170}></ColumnDirective>
									<ColumnDirective width={130}></ColumnDirective>
									<ColumnDirective width={120}></ColumnDirective>
								</ColumnsDirective>
							</SheetDirective>
						</SheetsDirective>
					</SpreadsheetComponent>
				</div>
				<div className="col-lg-3 property-section">
					<div className="zoom-properties">
						<p><strong>Zoom Properties</strong></p>
					</div>
					<div className="property-section-heading">
						<p><strong>Slide to Zoom:</strong></p>
					</div>
					<div className='wrap'>
						<div className="sliderwrap">
							<SliderComponent id='zoomSlider' min={minZoom} max={maxZoom} value={sliderValue} type='MinRange' step={0.01} tooltip={sliderTooltip} change={onSliderChange}/>
						</div>
					</div>

					<div className="control-group">
						<div className="control-label">
							<p><strong>Max Zoom factor:</strong></p>
						</div>
						<NumericTextBoxComponent value={maxZoom} min={0.25} max={4} step={0.1} change={onMaxChange}/>
					</div>

					<div className="control-group">
						<div className="control-label">
							<p><strong>Min Zoom factor:</strong></p>
						</div>
						<NumericTextBoxComponent value={minZoom} min={0.25} max={4} step={0.1} change={onMinChange}/>
					</div>
				</div>
			</div>
			<div id="action-description">
				<p>
					This sample demonstrates the Zoom feature in the React Spreadsheet component. Adjust the zoom level dynamically using the slider,
					or define custom minimum and maximum zoom limits using the provided numeric input.
				</p>
			</div>
			<div id="description">
				<p>
					This sample illustrates the Zoom feature that enables scaling of active worksheet content for improved readability and
					better viewing experience. Users can interactively adjust the zoom level using the slider, or control the
					allowed zoom range through minimum and maximum value dropdown.
				</p>
				<p>
					The React Spreadsheet supports zoom levels ranging between <b>25%</b> and <b>400%</b>, allowing flexible magnification based on
					user preference or display requirements. Each worksheet can maintain its own zoom state, ensuring independent scaling across
					multiple sheets.
				</p>
				<p>
					To enable zooming functionality, set the <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#allowzoom"></a>allowZoom property to true when SpreadsheetComponent initialization.
				</p>
				<ul>
					<li><b>Interactive Zoom</b> - Adjust the zoom level dynamically using the slider control or using the + or - buttons.</li>
					<li><b>Custom Range</b> - Define minimum and maximum zoom factors to restrict scaling limits.</li>
					<li><b>Per-Sheet Zoom</b> - Maintain independent zoom settings for each worksheet.</li>
				</ul>
				<p>
					Zoom functionality can also be applied programmatically using the zoom method, which updates the view
					without affecting the underlying cell data, formulas, or structures.
				</p>
				<p>
					This feature enhances usability by improving content visibility, especially when working with dense data or varying screen sizes.
				</p>
			</div>
		</div>);
}
export default ZoomFunctional;
