System.register(["jimu-core/emotion","jimu-core","jimu-ui","jimu-ui/basic/item-selector","jimu-ui/basic/copy-button","jimu-theme"],function(e,t){var a={},r={},o={},l={},i={},n={};return{setters:[function(e){a.jsx=e.jsx,a.jsxs=e.jsxs},function(e){r.AppMode=e.AppMode,r.BaseVersionManager=e.BaseVersionManager,r.DataSourceManager=e.DataSourceManager,r.DataSourceStatus=e.DataSourceStatus,r.DataSourceTypes=e.DataSourceTypes,r.DataSourcesChangeMessage=e.DataSourcesChangeMessage,r.DataSourcesChangeType=e.DataSourcesChangeType,r.ExportFormat=e.ExportFormat,r.Immutable=e.Immutable,r.MessageManager=e.MessageManager,r.MutableStoreManager=e.MutableStoreManager,r.React=e.React,r.ReactRedux=e.ReactRedux,r.ServiceManager=e.ServiceManager,r.SupportedItemTypes=e.SupportedItemTypes,r.SupportedLayerServiceTypes=e.SupportedLayerServiceTypes,r.WidgetState=e.WidgetState,r.classNames=e.classNames,r.css=e.css,r.dataSourceUtils=e.dataSourceUtils,r.defaultMessages=e.defaultMessages,r.esri=e.esri,r.focusElementInKeyboardMode=e.focusElementInKeyboardMode,r.getAppStore=e.getAppStore,r.hooks=e.hooks,r.i18n=e.i18n,r.indexedDBUtils=e.indexedDBUtils,r.loadArcGISJSAPIModule=e.loadArcGISJSAPIModule,r.loadArcGISJSAPIModules=e.loadArcGISJSAPIModules,r.moduleLoader=e.moduleLoader,r.polished=e.polished,r.requestUtils=e.requestUtils,r.utils=e.utils,r.uuidv1=e.uuidv1},function(e){o.AdvancedSelect=e.AdvancedSelect,o.Alert=e.Alert,o.Button=e.Button,o.CollapsablePanel=e.CollapsablePanel,o.DataActionList=e.DataActionList,o.DataActionListStyle=e.DataActionListStyle,o.Dropdown=e.Dropdown,o.DropdownButton=e.DropdownButton,o.DropdownItem=e.DropdownItem,o.DropdownMenu=e.DropdownMenu,o.FOCUSABLE_CONTAINER_CLASS=e.FOCUSABLE_CONTAINER_CLASS,o.FloatingPanel=e.FloatingPanel,o.Icon=e.Icon,o.Input=e.Input,o.Label=e.Label,o.Loading=e.Loading,o.LoadingType=e.LoadingType,o.MobilePanel=e.MobilePanel,o.NumericInput=e.NumericInput,o.Option=e.Option,o.PanelHeader=e.PanelHeader,o.Paper=e.Paper,o.Popper=e.Popper,o.Radio=e.Radio,o.Select=e.Select,o.Tab=e.Tab,o.Tabs=e.Tabs,o.TextInput=e.TextInput,o.Tooltip=e.Tooltip,o.UrlInput=e.UrlInput,o.defaultMessages=e.defaultMessages,o.useTrapFocusLoop=e.useTrapFocusLoop},function(e){l.ItemCategory=e.ItemCategory,l.ItemSelector=e.ItemSelector,l.ItemSelectorMode=e.ItemSelectorMode},function(e){i.CopyButton=e.CopyButton},function(e){n.useTheme=e.useTheme}],execute:function(){e((()=>{var e={44270(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 13 16"><path fill="#076fe5" d="M9.4 0H0v16h13V3.6zM12 15H1V1h7v4h4zm0-11H9V1h.31L12 3.69z" opacity=".6"></path></svg>'},19731(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><path fill="#076fe5" d="M15.29 1H3v22h18V6.709zM20 22H4V2h10v6h6zm0-15h-5V2h.2L20 6.8zm-6 4h-4v-1H7v3h1v4H7v3h3v-1h4v1h3v-3h-1v-4h1v-3h-3zm2 0v1h-1v-1zm-8 0h1v1H8zm1 8H8v-1h1zm7 0h-1v-1h1zm-1-2h-1v1h-4v-1H9v-4h1v-1h4v1h1z" opacity=".8"></path></svg>'},28992(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 32 32"><path fill="#076fe5" fill-rule="evenodd" d="M27 13.018V9.699L19.3 2H5v11.018H2.018v14.964H5V30h22v-2.018h2.982V13.018zM19 3l7 7h-7zM6 3h12v8h8v2.018H6zm20 26H6v-1.018h20zm3.018-1.982H2.982V13.982h26.036zM8.85 23.268a3.179 3.179 0 1 1 4.495-4.495l-.707.707a2.18 2.18 0 1 0-3.08 3.082 2.23 2.23 0 0 0 3.08 0l.707.707a3.177 3.177 0 0 1-4.495-.001m13.19.716L19.666 18h1.076l1.768 4.453L24.304 18h1.078l-2.412 5.986zm-4.074-1.523a.84.84 0 0 0-.04-.684 1.33 1.33 0 0 0-.947-.477c-1.289-.198-1.953-.784-1.974-1.743a1.66 1.66 0 0 1 .48-1.2c.34-.354.81-.555 1.3-.557a2.11 2.11 0 0 1 1.902 1.102l-.85.526a1.12 1.12 0 0 0-1.05-.628.8.8 0 0 0-.58.249.67.67 0 0 0-.202.476c.004.206.014.616 1.126.786a2.19 2.19 0 0 1 1.652.952c.265.467.31 1.026.126 1.53a2.13 2.13 0 0 1-2.104 1.307 2.32 2.32 0 0 1-2.146-1.24l.864-.505a1.34 1.34 0 0 0 1.282.745c.482.049.944-.206 1.16-.64zM4.5 23.5a1 1 0 1 1 2 0 1 1 0 0 1-2 0" clip-rule="evenodd"></path></svg>'},69553(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><path fill="#076fe5" d="M3 18H2v-7h1v4.293L5.293 13h1.414L4.85 14.857 7.006 18H5.793l-1.662-2.424L3 16.707zm13-7v7h1v-7zm-8 2v5h1v-3a1 1 0 1 1 2 0v3h1v-3a1 1 0 0 1 2 0v3h1v-3a1.991 1.991 0 0 0-3.5-1.309 1.96 1.96 0 0 0-2.5-.413V13zm13-6.291V23H3v-4h1v3h16V8h-6V2H4v8H3V1h12.29zM20 6.8 15.2 2H15v5h5z" opacity=".8"></path></svg>'},78304(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" d="M12 0h4v16H0v-4h12z"></path><path fill="#fff" d="M13 1h2v14H1v-2h12z"></path></svg>'},60073(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 10 10"><path fill="#b6b6b6" d="M10 2.778V0L0 10h2.778zM10 5.607 5.607 10H10z"></path></svg>'},82809(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" d="m6.036 12.157 8.01-8.01a.5.5 0 1 1 .707.707l-8.01 8.01a1 1 0 0 1-1.415 0L1.146 8.682a.5.5 0 1 1 .708-.707z"></path></svg>'},99742(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" fill-rule="evenodd" d="M7.5 1.5a.5.5 0 0 1 1 0v2.8a.5.5 0 0 1-1 0zm6.028.874a.5.5 0 0 1 .062.705l-1.414 1.685a.5.5 0 1 1-.766-.643l1.414-1.685a.5.5 0 0 1 .704-.062m-10.352.062a.5.5 0 1 0-.766.643l1.414 1.685a.5.5 0 0 0 .766-.643zM6.244 10.6H5.43zM.961 9.8h4.88c.211 0 .359.19.359.4q0 .207.045.4a1.8 1.8 0 0 0 3.51 0h.814a2.6 2.6 0 0 1-5.139 0H.8v3.6h14.4v-3.6H9.755q.045-.194.045-.4c0-.21.148-.4.358-.4h4.881l-2.267-3.4H3.228zm11.81-4.2a.8.8 0 0 1 .666.356l2.429 3.642a.8.8 0 0 1 .134.444V14.2a.8.8 0 0 1-.8.8H.8a.8.8 0 0 1-.8-.8v-4.158a.8.8 0 0 1 .134-.444l2.429-3.642a.8.8 0 0 1 .665-.356z" clip-rule="evenodd"></path></svg>'},52245(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" fill-rule="evenodd" d="M2.146 4.653a.485.485 0 0 1 .708 0L8 10.24l5.146-5.587a.485.485 0 0 1 .708 0 .54.54 0 0 1 0 .738l-5.5 5.956a.485.485 0 0 1-.708 0l-5.5-5.956a.54.54 0 0 1 0-.738" clip-rule="evenodd"></path></svg>'},26650(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" fill-rule="evenodd" d="M13.854 11.347a.486.486 0 0 1-.708 0L8 5.76l-5.146 5.587a.485.485 0 0 1-.708 0 .54.54 0 0 1 0-.738l5.5-5.956a.485.485 0 0 1 .708 0l5.5 5.956a.54.54 0 0 1 0 .738" clip-rule="evenodd"></path></svg>'},43852(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" d="m8.745 8 6.1 6.1a.527.527 0 1 1-.745.746L8 8.746l-6.1 6.1a.527.527 0 1 1-.746-.746l6.1-6.1-6.1-6.1a.527.527 0 0 1 .746-.746l6.1 6.1 6.1-6.1a.527.527 0 0 1 .746.746z"></path></svg>'},53356(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" fill-rule="evenodd" d="M11.227 1.312c-.404-.404-1.045-.417-1.432-.03L2.49 8.587l-.48 2.674a.637.637 0 0 0 .73.73l2.673-.48 7.305-7.306c.387-.387.374-1.028-.03-1.431zm-8.114 9.575.32-1.781 4.991-4.992 1.462 1.462-4.992 4.991zm7.473-6.012 1.402-1.4-1.462-1.463-1.401 1.402z" clip-rule="evenodd"></path><path fill="#000" d="M1.5 14a.5.5 0 0 0 0 1h13a.5.5 0 0 0 0-1z"></path></svg>'},51624(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" d="M7.5 0a.5.5 0 0 0-.5.5V7H.5a.5.5 0 0 0 0 1H7v6.5a.5.5 0 0 0 1 0V8h6.5a.5.5 0 0 0 0-1H8V.5a.5.5 0 0 0-.5-.5"></path></svg>'},12004(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" fill-rule="evenodd" d="M12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0m-1.27 4.936a6.5 6.5 0 1 1 .707-.707l4.136 4.137a.5.5 0 1 1-.707.707z" clip-rule="evenodd"></path></svg>'},84094(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" d="M6 6.5a.5.5 0 0 1 1 0v6a.5.5 0 0 1-1 0zM9.5 6a.5.5 0 0 0-.5.5v6a.5.5 0 0 0 1 0v-6a.5.5 0 0 0-.5-.5"></path><path fill="#000" fill-rule="evenodd" d="M11 0H5a1 1 0 0 0-1 1v2H.5a.5.5 0 0 0 0 1h1.6l.81 11.1a1 1 0 0 0 .995.9h8.19a1 1 0 0 0 .995-.9L13.9 4h1.6a.5.5 0 0 0 0-1H12V1a1 1 0 0 0-1-1m0 3V1H5v2zm1.895 1h-9.79l.8 11h8.19z" clip-rule="evenodd"></path></svg>'},79244(e){"use strict";e.exports=r},67386(e){"use strict";e.exports=a},1888(e){"use strict";e.exports=n},14321(e){"use strict";e.exports=o},48407(e){"use strict";e.exports=i},56340(e){"use strict";e.exports=l}};const t={};function s(a){const r=t[a];if(void 0!==r)return r.exports;const o=t[a]={exports:{}};return e[a](o,o.exports,s),o.exports}s.n=e=>{const t=e&&e.__esModule?()=>e.default:()=>e;return s.d(t,{a:t}),t},s.d=(e,t)=>{if(Array.isArray(t))for(var a=0;a<t.length;){var r=t[a++],o=t[a++];s.o(e,r)?0===o&&a++:0===o?Object.defineProperty(e,r,{enumerable:!0,value:t[a++]}):Object.defineProperty(e,r,{enumerable:!0,get:o})}else for(var r in t)s.o(t,r)&&!s.o(e,r)&&Object.defineProperty(e,r,{enumerable:!0,get:t[r]})},s.o=(e,t)=>Object.prototype.hasOwnProperty.call(e,t),s.r=e=>{Symbol.toStringTag&&Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(e,"__esModule",{value:!0})},s.p="";let d={};return(()=>{"use strict";s.p=window.jimuConfig.baseUrl})(),(()=>{"use strict";s.r(d),s.d(d,{__set_webpack_public_path__:()=>Oa,default:()=>Ta});var e=s(67386),t=s(79244),a=s(14321),r=function(e,t){var a={};for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&t.indexOf(r)<0&&(a[r]=e[r]);if(null!=e&&"function"==typeof Object.getOwnPropertySymbols){var o=0;for(r=Object.getOwnPropertySymbols(e);o<r.length;o++)t.indexOf(r[o])<0&&Object.prototype.propertyIsEnumerable.call(e,r[o])&&(a[r[o]]=e[r[o]])}return a};const o=a=>{const o=window.SVG,{className:l,src:i,srcRTL:n}=a,s=r(a,["className","src","srcRTL"]),d=(0,t.classNames)("jimu-icon jimu-icon-component",{"has-rtl-svg":n},l);return o?(0,e.jsx)(o,Object.assign({className:d,src:i,srcRTL:n},s)):(0,e.jsx)("svg",Object.assign({className:d},s))};var l=s(99742),i=s.n(l);const n=t=>(0,e.jsx)(o,Object.assign({},t,{src:i()})),c={_widgetLabel:"Add Data",_ai_action_addDataByItemId_label:"Add data by item ID",_ai_action_searchAndAddData_label:"Search and add data",_ai_action_addDataByUrl_label:"Add data by URL",_ai_action_renameAddedData_label:"Rename added data",_ai_action_removeData_label:"Remove data",urlType:"Type",arcgisUrl:"ArcGIS Server Web Service",csvUrl:"CSV Layer",geojsonUrl:"GeoJSON Layer",kmlUrl:"KML Layer",wfsUrl:"WFS OGC Web Service",wmsUrl:"WMS OGC Web Service",wmtsUrl:"WMTS OGC Web Service",dropOrBrowse:"Drop or browse",defaultPlaceholderText:"There is currently no added data.",dropOrBrowseToUpload:"Drop or browse to upload",upload:"Upload",notSupportedFileTypeError:"The file type of {fileName} is not supported.",failedToUploadError:"The file {fileName} cannot be successfully uploaded.",corruptedShapefileError:"There was an issue reading the shapefile. It may be corrupted or incomplete.",exceedMaxSizeError:"The file size of {fileName} exceeds the maximum limit.",exceedMaxRecordsError:"The number of records in {fileName} exceeds the maximum threshold.",exceedMaxFileNumberError:"The number of files exceeds the allowed limit.",cannotBeAddedError:"{layerName} cannot be added. Support for adding this type is not yet available.",supportedTypesHint:"Supported formats: Shapefile, CSV, KML, GeoJSON, GPX, FGDB.",fileIsUploading:"{fileName} is being uploaded",filesAreUploading:"{number} files are being uploaded",clickToAddData:"Add data",sampleUrl:"Sample URL",selectLayerToAdd:"Select a layer to add",selectTileMatrixSet:"Select tile matrix set",fileHasNoValidData:"The file {fileName} does not contain any valid data.",multiFilesNotSupportedFileTypeError:"Unsupported type: The file type for {number} file(s) is not supported.",multiFilesFailedToUploadError:"Upload failed: Unable to upload {number} file(s).",multiFilesCorruptedShapefileError:"Corrupted shapefiles: {number} file(s) are corrupted.",multiFilesExceedMaxRecordsError:"Too many records: The limit for {number} file(s) has been exceeded.",multiFilesExceedMaxSizeError:"File size too large: The limit of {number} file(s) has been exceeded.",multiFilesHasNoValidData:"Invalid data: No valid data found for {number} file(s).",confirmZipType:"Confirm data type for ZIP files",fileGeodatabase:"File geodatabase"},u=e=>(null==e?void 0:e.type)===t.DataSourceTypes.WMTS&&!!(null==e?void 0:e.wmtsLayerId)&&!!(null==e?void 0:e.wmtsTileMatrixSetId);var p=function(e,t,a,r){return new(a||(a=Promise))(function(o,l){function i(e){try{s(r.next(e))}catch(e){l(e)}}function n(e){try{s(r.throw(e))}catch(e){l(e)}}function s(e){var t;e.done?o(e.value):(t=e.value,t instanceof a?t:new a(function(e){e(t)})).then(i,n)}s((r=r.apply(e,t||[])).next())})},m=function(e,t){var a={};for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&t.indexOf(r)<0&&(a[r]=e[r]);if(null!=e&&"function"==typeof Object.getOwnPropertySymbols){var o=0;for(r=Object.getOwnPropertySymbols(e);o<r.length;o++)t.indexOf(r[o])<0&&Object.prototype.propertyIsEnumerable.call(e,r[o])&&(a[r[o]]=e[r[o]])}return a};const v=new Map,f=new Map,h=e=>{if(!e||"object"!=typeof e)return!1;const t=e;return!!t.layerDefinition&&!!t.featureSet},y=e=>{var t;if(!(null===(t=null==e?void 0:e.isDataSourceSet)||void 0===t?void 0:t.call(e)))return;const a=e.getDataSourceJson(),r=null==a?void 0:a.childDataSourceJsons;r&&e.getChildDataSources().forEach(e=>{const t=e.jimuChildId,a=t?r[t]:null,o=Array.isArray(null==a?void 0:a.data)?a.data[0]:null,l=(h(o)?o:null)||f.get(e.id),i=f.has(e.id);l&&((null==a?void 0:a.isDataInDataSourceInstance)||i)&&g(e,l)})},g=(e,t)=>{var a,r,o;if(!e)return;const l=t||f.get(e.id)||(Array.isArray(null===(r=null===(a=null==e?void 0:e.getDataSourceJson)||void 0===a?void 0:a.call(e))||void 0===r?void 0:r.data)?e.getDataSourceJson().data[0]:null);if(!h(l))return;const i=e;if("function"!=typeof i.setLayerDefinition||"function"!=typeof i.setSourceRecords)return;i.setLayerDefinition(l.layerDefinition),l.popupInfo&&"function"==typeof i.setPopupInfo&&i.setPopupInfo(l.popupInfo);const n=((null===(o=l.featureSet)||void 0===o?void 0:o.features)||[]).map(e=>{return i.buildRecord((t=e)?Object.assign(Object.assign({},t),{attributes:Object.assign({},t.attributes||{}),geometry:t.geometry?Object.assign(Object.assign({},t.geometry),{spatialReference:t.geometry.spatialReference?Object.assign({},t.geometry.spatialReference):t.geometry.spatialReference}):t.geometry}):t);var t});i.setSourceRecords(n)},x=(e,a)=>p(void 0,void 0,void 0,function*(){const[r,o,l,i,n]=a,s={FeatureLayer:o,Graphic:l,Field:i,jsonUtils:n},d=(null==e?void 0:e.childDataSourceJsons)||{},c=yield Promise.all(Object.entries(d).map(e=>p(void 0,[e],void 0,function*([e,r]){if(!r)return null;const o=e||(null==r?void 0:r.layerId)||(null==r?void 0:r.id);if((null==r?void 0:r.type)===t.DataSourceTypes.GroupLayer||(null==r?void 0:r.childDataSourceJsons)){const e=yield x(r,a);return e&&o&&(e.id=o),e}const l=f.get(r.id)||(Array.isArray(null==r?void 0:r.data)?r.data[0]:null);if(!h(l))return null;const i=r.label||r.sourceLabel;return((e,t,a,r)=>{var o,l,i;const{FeatureLayer:n,Graphic:s,Field:d,jsonUtils:c}=e,u=null==t?void 0:t.layerDefinition,p=null==t?void 0:t.featureSet;if(!u)return null;const m=null===(o=null==u?void 0:u.drawingInfo)||void 0===o?void 0:o.renderer;return new n({id:r,source:(null===(l=null==p?void 0:p.features)||void 0===l?void 0:l.map(e=>s.fromJSON(e)))||[],objectIdField:null==u?void 0:u.objectIdField,fields:null===(i=null==u?void 0:u.fields)||void 0===i?void 0:i.map(e=>d.fromJSON(e)),sourceJSON:u,title:(null==u?void 0:u.name)||a,renderer:m?c.fromJSON(m):void 0})})(s,l,i,o)}))),u=c.filter(Boolean);return new r({title:(null==e?void 0:e.label)||(null==e?void 0:e.sourceLabel),layers:u})}),b=e=>p(void 0,void 0,void 0,function*(){const a=yield(0,t.loadArcGISJSAPIModules)(["esri/layers/GroupLayer","esri/layers/FeatureLayer","esri/Graphic","esri/layers/support/Field","esri/renderers/support/jsonUtils"]);return x(e.getDataSourceJson(),a)}),S=e=>p(void 0,void 0,void 0,function*(){var a,r,o,l;if(!(null===(a=null==e?void 0:e.isDataSourceSet)||void 0===a?void 0:a.call(e)))return;const i=e.getDataSourceJson();if((null==i?void 0:i.type)!==t.DataSourceTypes.GroupLayer||(null==i?void 0:i.url)||(null==i?void 0:i.itemId))return;const n=v.get(e.id)||(e=>{const t=null==e?void 0:e.childDataSourceJsons;if(!t)return null;const a=[],r=e=>{Object.values(e).forEach(e=>{if(null==e?void 0:e.childDataSourceJsons)return void r(e.childDataSourceJsons);const t=Array.isArray(null==e?void 0:e.data)?e.data[0]:null;(null==t?void 0:t.layerDefinition)&&(null==t?void 0:t.featureSet)&&a.push({layerDefinition:t.layerDefinition,featureSet:t.featureSet,popupInfo:t.popupInfo})})};return r(t),a.length?{layers:a}:null})(i),s=e;((e,t)=>{var a;null===(a=e.setItemInfo)||void 0===a||a.call(e,{type:"Feature Collection",typeKeywords:1===t?["Singlelayer"]:[]})})(s,(null===(r=null==n?void 0:n.layers)||void 0===r?void 0:r.length)||e.getChildDataSources().length);const d=yield b(e);if(!d)return;null===(l=(o=s).setJimuChildIdAsLayerId)||void 0===l||l.call(o,d,s),s.layer=d,s.createJSAPILayerByDataSource=()=>b(e).then(e=>{var t,a;return null===(a=(t=s).setJimuChildIdAsLayerId)||void 0===a||a.call(t,e,s),e});const c="__exb_kml_child_ds_hydrate_patched__",u=s;if(!u[c]&&"function"==typeof u.createChildDataSourceById){const e=u.createChildDataSourceById.bind(s);u[c]=!0,u.createChildDataSourceById=(...a)=>p(void 0,void 0,void 0,function*(){var r,o;const l=yield e(...a),i=null===(r=null==l?void 0:l.getDataSourceJson)||void 0===r?void 0:r.call(l);return(null===(o=null==l?void 0:l.isDataSourceSet)||void 0===o?void 0:o.call(l))&&(null==i?void 0:i.type)===t.DataSourceTypes.GroupLayer&&!(null==i?void 0:i.url)&&!(null==i?void 0:i.itemId)?(yield S(l),y(l)):g(l),y(s),l})}});var w=function(e,t,a,r){return new(a||(a=Promise))(function(o,l){function i(e){try{s(r.next(e))}catch(e){l(e)}}function n(e){try{s(r.throw(e))}catch(e){l(e)}}function s(e){var t;e.done?o(e.value):(t=e.value,t instanceof a?t:new a(function(e){e(t)})).then(i,n)}s((r=r.apply(e,t||[])).next())})};function j(e){return t.DataSourceManager.getInstance().getDataSource(e)}function I(e,a,r){const o=new t.DataSourcesChangeMessage(e,a,r);t.MessageManager.getInstance().publishMessage(o)}const M=(e,a)=>e.map(e=>{const r=Object.assign({},e.dataSourceJson);return r.disableExport=a.disableExport,r.disableExport||(r.exportOptions={formats:Object.values(t.ExportFormat).filter(e=>{var t;return!(null===(t=a.notAllowedExportFormat)||void 0===t?void 0:t.includes(e))})}),Object.assign(Object.assign({},e),{dataSourceJson:r})}),C=e=>{var a;const r=e.getDataSourceJson(),o=null===(a=e.getAllChildDataSources)||void 0===a?void 0:a.call(e);(null==o?void 0:o.length)>0&&o.forEach(e=>{const a=e.getDataSourceJson(),o=("function"==typeof(null==a?void 0:a.without)?a.without("data"):a).set("disableExport",r.disableExport).set("exportOptions",r.exportOptions);t.DataSourceManager.getInstance().updateDataSourceByDataSourceJson(e,o)})};function N(e,a,r){return w(this,arguments,void 0,function*(e,a,r,o=!0){if(!e||0===e.length)return Promise.resolve([]);let l,i,n,s,d;if(e.some(e=>e.restLayer)){const e=yield(0,t.loadArcGISJSAPIModules)(["esri/layers/FeatureLayer","esri/Graphic","esri/layers/support/Field","esri/renderers/support/jsonUtils"]);l=e[0],i=e[1],n=e[2],s=e[3]}const c=M(e,r);c.some(e=>u(e.dataSourceJson))&&(d=yield(0,t.loadArcGISJSAPIModule)("esri/layers/WMTSLayer"));const p=[],g=c.map(e=>{var a,r,o,c,y,g,x;if(e.restLayer&&l&&i&&n&&s){const d=null===(r=null===(a=e.restLayer.layerDefinition)||void 0===a?void 0:a.drawingInfo)||void 0===r?void 0:r.renderer,u={id:e.dataSourceJson.id,dataSourceJson:(0,t.Immutable)(e.dataSourceJson),layer:new l({source:(null===(c=null===(o=e.restLayer.featureSet)||void 0===o?void 0:o.features)||void 0===c?void 0:c.map(e=>i.fromJSON(e)))||[],objectIdField:null===(y=e.restLayer.layerDefinition)||void 0===y?void 0:y.objectIdField,fields:null===(x=null===(g=e.restLayer.layerDefinition)||void 0===g?void 0:g.fields)||void 0===x?void 0:x.map(e=>n.fromJSON(e)),sourceJSON:e.restLayer.layerDefinition,title:e.dataSourceJson.label||e.dataSourceJson.sourceLabel,renderer:d?s.fromJSON(d):void 0})};return p.push(u),u}const b=e.dataSourceJson,{dataSourceJson:S,itemData:w}=(e=>{const t=null==e?void 0:e.childDataSourceJsons;if(!t)return{dataSourceJson:e,itemData:null};const a=[],r=e=>{const t={};return Object.keys(e).forEach(o=>{const l=e[o];if(null==l?void 0:l.childDataSourceJsons)return void(t[o]=Object.assign(Object.assign({},l),{childDataSourceJsons:r(l.childDataSourceJsons)}));const i=Array.isArray(null==l?void 0:l.data)?l.data[0]:null;if(h(i)&&(a.push({layerDefinition:i.layerDefinition,featureSet:i.featureSet,popupInfo:i.popupInfo}),(null==l?void 0:l.id)&&f.set(l.id,i)),l){const{data:e}=l,a=m(l,["data"]);t[o]=a}}),t},o=r(t);if(!a.length)return{dataSourceJson:e,itemData:null};const l={layers:a};return(null==e?void 0:e.id)&&v.set(e.id,l),{dataSourceJson:Object.assign(Object.assign({},e),{childDataSourceJsons:o}),itemData:l}})(b),j=d&&u(S)?((e,t)=>new e({url:t.url,title:t.label||t.sourceLabel,activeLayer:{id:t.wmtsLayerId,tileMatrixSetId:t.wmtsTileMatrixSetId}}))(d,S):null;return{id:S.id,dataSourceJson:(0,t.Immutable)(S),itemData:w,layer:j}});return yield Promise.allSettled(p.filter(e=>e.layer).map(e=>w(this,void 0,void 0,function*(){var t;const a=null===(t=e.layer.sourceJSON)||void 0===t?void 0:t.capabilities;a&&(yield e.layer.load(),e.layer.sourceJSON.capabilities=a)}))),Promise.allSettled(g.map(e=>w(this,void 0,void 0,function*(){const a=yield t.DataSourceManager.getInstance().createDataSource(e),r=e.dataSourceJson;return(null==r?void 0:r.type)===t.DataSourceTypes.GroupLayer&&(null==r?void 0:r.childDataSourceJsons)&&!(null==r?void 0:r.url)&&!(null==r?void 0:r.itemId)&&(yield S(a)),a.isDataSourceSet()&&!a.areChildDataSourcesCreated()&&(yield a.childDataSourcesReady()),a}))).then(e=>e.filter(e=>"fulfilled"===e.status).map(e=>e.value)).then(r=>w(this,void 0,void 0,function*(){return r.forEach(e=>{y(e)}),yield Promise.allSettled(r.map(e=>S(e))),r.forEach(e=>{C(e)}),o&&r.length>0&&I(a,t.DataSourcesChangeType.Create,r),r.length<e.length?Promise.reject(new Error("Failed to create some data source.")):r}))})}function T(e){return w(this,void 0,void 0,function*(){return e&&0!==e.length?Promise.resolve().then(()=>{e.forEach(e=>{const a=j(e.dataSourceJson.id);a&&(t.DataSourceManager.getInstance().updateDataSourceByDataSourceJson(a,(0,t.Immutable)(e.dataSourceJson)),C(a))})}):Promise.resolve()})}function D(e,a,r=!0){const o=e.map(e=>j(e)).filter(e=>!!e);return r&&o.length>0&&I(a,t.DataSourcesChangeType.Remove,o),Promise.resolve().then(()=>{(e=>{e.forEach(e=>{e.isDataSourceSet()&&e.getAllChildDataSources().forEach(e=>{f.delete(e.id)})}),e.forEach(e=>{v.delete(e.id)})})(o),e.forEach(e=>{t.MutableStoreManager.getInstance().updateStateValue("setFilter",e,null),t.DataSourceManager.getInstance().destroyDataSource(e)})})}function O(e){var t;e.stopPropagation(),e.preventDefault(),null===(t=e.nativeEvent)||void 0===t||t.stopImmediatePropagation()}function L(e){const a=t.React.useRef(null),r=t.React.useRef(null);return Object.is(r.current,e)||(a.current=r.current,r.current=e),a.current}function F(e,t){return`add-data-${e}-${t}-${(new Date).getTime()}`}function z(e,a){return w(this,void 0,void 0,function*(){var r,o,l,i;if(1===((null==a?void 0:a.layers)||[]).concat((null==a?void 0:a.tables)||[]).length&&(1===(null===(r=null==a?void 0:a.layers)||void 0===r?void 0:r.length)&&(null===(l=null===(o=null==a?void 0:a.layers)||void 0===o?void 0:o[0])||void 0===l?void 0:l.type)===t.SupportedLayerServiceTypes.FeatureLayer||1===(null===(i=null==a?void 0:a.tables)||void 0===i?void 0:i.length))){const r=function(e,t){var a;return`${e}/${(null===(a=((null==t?void 0:t.layers)||[]).concat((null==t?void 0:t.tables)||[])[0])||void 0===a?void 0:a.id)||0}`}(e,a);return{url:r,layerDefinition:yield t.ServiceManager.getInstance().fetchServiceInfo(r).then(e=>e.definition)}}return null})}var R=s(51624),A=s.n(R);const E=t=>(0,e.jsx)(o,Object.assign({},t,{src:A()}));var k=s(56340);const J=()=>[{type:k.ItemCategory.MyContent,customLabel:"",enabled:!0,id:k.ItemCategory.MyContent},{type:k.ItemCategory.MyGroup,customLabel:"",enabled:!0,id:k.ItemCategory.MyGroup},{type:k.ItemCategory.MyOrganization,customLabel:"",enabled:!0,id:k.ItemCategory.MyOrganization},{type:k.ItemCategory.OrganizationContent,customLabel:"",enabled:!0,id:k.ItemCategory.OrganizationContent},{type:k.ItemCategory.Public,customLabel:"",enabled:!0,id:k.ItemCategory.Public},{type:k.ItemCategory.LivingAtlas,customLabel:"",enabled:!0,id:k.ItemCategory.LivingAtlas}],P=(e,t)=>((e,t)=>{var a;if(e.type!==k.ItemCategory.Curated)return t;const r=Number(null===(a=e.id.split("_"))||void 0===a?void 0:a.pop());return!r||r<2?t:`${t} ${r}`})(t,e((e=>{switch(e){case k.ItemCategory.MyContent:return"myContent";case k.ItemCategory.MyGroup:return"myGroup";case k.ItemCategory.MyOrganization:return"myOrganization";case k.ItemCategory.OrganizationContent:return"organizationContent";case k.ItemCategory.Public:return"public";case k.ItemCategory.LivingAtlas:return"livingAtlas";case k.ItemCategory.Curated:return"curated"}})(t.type)));var U=function(e,t,a,r){return new(a||(a=Promise))(function(o,l){function i(e){try{s(r.next(e))}catch(e){l(e)}}function n(e){try{s(r.throw(e))}catch(e){l(e)}}function s(e){var t;e.done?o(e.value):(t=e.value,t instanceof a?t:new a(function(e){e(t)})).then(i,n)}s((r=r.apply(e,t||[])).next())})};const B=t.dataSourceUtils.dataSourceJsonCreator,{useMemo:W,useState:G}=t.React,{useSelector:V}=t.ReactRedux,H=(0,t.Immutable)([t.SupportedItemTypes.FeatureService,t.SupportedItemTypes.MapService,t.SupportedItemTypes.SceneService,t.SupportedItemTypes.KnowledgeGraphLayer,t.SupportedItemTypes.FeatureCollection,t.SupportedItemTypes.ImageService,t.SupportedItemTypes.VectorTileService,t.SupportedItemTypes.CSV,t.SupportedItemTypes.GeoJSON,t.SupportedItemTypes.KML,t.SupportedItemTypes.WFS,t.SupportedItemTypes.WMS,t.SupportedItemTypes.WMTS,t.SupportedItemTypes.GroupLayer]),$=r=>{const{className:o="",widgetId:l,multiDataOptions:i,portalUrl:n,nextOrder:s,onChange:d,itemCategoriesInfo:u,displayedItemTypeCategories:p}=r,m=V(e=>e.dataSourcesInfo),[v,f]=G([]),h=W(()=>(0,t.Immutable)(i.filter(e=>{var a;const r=null===(a=null==m?void 0:m[e.dataSourceJson.id])||void 0===a?void 0:a.instanceStatus;return e.dataSourceJson.itemId&&(!r||r===t.DataSourceStatus.NotCreated)}).map(e=>e.dataSourceJson.itemId).concat(v)),[i,m,v]),y=W(()=>(0,t.Immutable)(i.map(e=>e.dataSourceJson.itemId).filter(e=>!h.some(t=>t===e))),[i,h]),g=t.hooks.useTranslation(a.defaultMessages,c),x=(()=>{const[e,a]=t.React.useState([]);return t.React.useEffect(()=>{"true"===t.utils.readLocalStorage("restrictEnterpriseOnly")&&a([k.ItemCategory.Public,k.ItemCategory.LivingAtlas])},[]),e})(),b=W(()=>u?u.filter(e=>e.enabled&&!x.includes(e.type)).map(e=>({id:e.id,type:e.type,customLabel:e.customLabel||P(g,e),curatedFilter:e.curatedFilter})).asMutable():void 0,[u,x,g]);return(0,e.jsx)("div",{className:`data-item-search w-100 h-100 ${o}`,css:_,children:(0,e.jsx)(k.ItemSelector,{mode:k.ItemSelectorMode.Simple,itemType:H,itemTypeCategory:p,portalUrl:n,isMultiple:!0,onSelect:(e,a)=>U(void 0,void 0,void 0,function*(){if(i.some(e=>{var t;return(null===(t=e.dataSourceJson)||void 0===t?void 0:t.itemId)===a.id}))return;f(v.concat(null==a?void 0:a.id));const e=yield function(e,a){return U(this,void 0,void 0,function*(){var r,o,l;try{if(!a)return Promise.resolve(null);if(a.type===t.SupportedItemTypes.FeatureService&&a.url&&/^(http(s)?:)?\/\//.test(a.url)){const i=a.url.split("?")[0].replace(/^http:/,"https:").replace(/\/$/,""),n=yield t.ServiceManager.getInstance().fetchServiceInfo(i).then(e=>e.definition);let s,d;const c={itemId:a.id,portalUrl:a.portalUrl};if(t.dataSourceUtils.isSupportedSingleArcGISLayerService(a.url))s=a.url,d=n;else{const e=((null==n?void 0:n.layers)||[]).concat((null==n?void 0:n.tables)||[]),t=yield z(i,n);t&&(s=t.url,d=t.layerDefinition,c.sourceLabel=a.title||(null===(r=e[0])||void 0===r?void 0:r.name))}if(s&&d)return null===(l=null===(o=B.createDataSourceJsonByLayerDefinition(e,d,s))||void 0===o?void 0:o.merge(c))||void 0===l?void 0:l.asMutable({deep:!0})}return Promise.resolve(B.createDataSourceJsonByItemInfo(e,a,a.portalUrl).asMutable({deep:!0}))}catch(e){return console.error("Failed to create data source",e),Promise.resolve(null)}})}(F(l,s),a);f(v.filter(e=>e!==(null==a?void 0:a.id))),d(i.concat({dataSourceJson:e,order:s}).filter(e=>!!e.dataSourceJson))}),onRemove:(e,t)=>{d(i.filter(e=>e.dataSourceJson.itemId!==t.id))},selectedItems:y,loadingItems:h,itemCategoriesInfo:b,disableDetailPopper:!0,allowAllSceneService:!0,showItemTypeCategoryFilter:!0,enableContentSortInSimpleMode:!0,disableDefaultSortSetting:!0})})};const _=t.css`
  position: relative;
`;var K=s(48407),q=s(12004),Z=s.n(q);const X=t=>(0,e.jsx)(o,Object.assign({},t,{src:Z()}));var Y=s(82809),Q=s.n(Y);const ee=t=>(0,e.jsx)(o,Object.assign({},t,{src:Q()})),te=t=>{const{label:r,options:o,selectedValues:l,isLoading:i,isMultiple:n=!1,translate:s,onChange:d}=t;return(0,e.jsxs)("div",{className:"chat-input-field","aria-busy":i,children:[(0,e.jsx)("div",{className:"url-input-label",children:r}),(0,e.jsx)(a.AdvancedSelect,{className:"w-100",size:"sm","aria-label":r,placeholder:n?s("selectLayersToAdd"):"Select one option",staticValues:o,selectedValues:l,onChange:d,isMultiple:n,isEmptyOptionHidden:!0,hideBottomTools:!0,autoWidth:!0,sortList:!1,disabled:i||!o.length}),i&&(0,e.jsx)("div",{className:"chat-input-loading",role:"status","aria-label":s("loading"),children:(0,e.jsx)(a.Loading,{type:a.LoadingType.Donut,width:16,height:16})}),!i&&!o.length&&(0,e.jsx)("div",{className:"chat-input-empty",role:"status",children:s("noAvailableLayers")})]})},ae=t=>{const{disabled:r,onConfirm:o,translate:l}=t;return(0,e.jsx)("div",{className:"chat-input-actions",children:(0,e.jsx)(a.Button,{size:"sm",type:"primary",disabled:r,onClick:o,children:l("ok")})})},re=t.css`
  border: 0;
  padding: 0;
  margin: 0 0 12px;
  min-width: 0;
  width: 100%;
  color: var(--sys-color-surface-background-text);
  .url-input-label {
    font-size: 13px;
    margin-bottom: 8px;
  }
  .chat-input-field {
    min-width: 0;
    margin-bottom: 12px;
  }
  .chat-input-actions {
    display: flex;
    justify-content: flex-end;
    margin-top: 12px;
  }
  .chat-input-loading {
    position: relative;
    height: 24px;
  }
  .chat-input-empty {
    margin-top: 8px;
    color: var(--sys-color-surface-background-hint);
  }
  .chat-input-error {
    margin-bottom: 8px;
    overflow-wrap: anywhere;
  }
`;var oe=function(e,t,a,r){return new(a||(a=Promise))(function(o,l){function i(e){try{s(r.next(e))}catch(e){l(e)}}function n(e){try{s(r.throw(e))}catch(e){l(e)}}function s(e){var t;e.done?o(e.value):(t=e.value,t instanceof a?t:new a(function(e){e(t)})).then(i,n)}s((r=r.apply(e,t||[])).next())})},le=function(e,t){var a={};for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&t.indexOf(r)<0&&(a[r]=e[r]);if(null!=e&&"function"==typeof Object.getOwnPropertySymbols){var o=0;for(r=Object.getOwnPropertySymbols(e);o<r.length;o++)t.indexOf(r[o])<0&&Object.prototype.propertyIsEnumerable.call(e,r[o])&&(a[r[o]]=e[r[o]])}return a};const{useState:ie,useMemo:ne,useRef:se,useEffect:de,useCallback:ce}=t.React,ue=1e3,pe={width:240,height:600},me=r=>{const{url:o,translate:l,onConfirm:i,onClose:n,onError:s,failedToFetchMessage:d,presentation:c="popper"}=r,[u,p]=ie(!1),[m,v]=ie([]),[f,h]=ie(""),[y,g]=ie(null),[x,b]=ie(ue),S=se(null),w=ce(e=>oe(void 0,void 0,void 0,function*(){p(!0);try{const a=yield(0,t.loadArcGISJSAPIModule)("esri/layers/ogc/wfsUtils"),r=yield a.getCapabilities(e),o=((null==r?void 0:r.featureTypes)||[]).filter(e=>!!(null==e?void 0:e.name));if(!o.length)throw new Error("NoFeatureTypes");v(o),g(o[0].name),S.current=e}catch(e){s(d),"popper"===c&&(null==n||n())}finally{p(!1)}}),[d,n,s,c]);de(()=>{o&&(h(""),o!==S.current&&(v([]),g(null),b(ue),w(o)))},[o,w]);const j=ne(()=>{const e=f.trim().toLowerCase();return e?m.filter(t=>{var a,r;const o=(null===(a=null==t?void 0:t.name)||void 0===a?void 0:a.toLowerCase())||"",l=(null===(r=null==t?void 0:t.title)||void 0===r?void 0:r.toLowerCase())||"";return o.includes(e)||l.includes(e)}):m},[m,f]),I=e=>{"number"!=typeof e||isNaN(e)?b(ue):b(Math.min(3e4,Math.max(1,Math.floor(e))))},M=()=>{y&&i({layerName:y,maxRecordCount:x})},C=ne(()=>m.map(e=>({value:e.name,label:e.title||e.name})),[m]);return"chat"===c?(0,e.jsxs)("div",{children:[(0,e.jsx)(te,{label:l("selectLayer"),options:C,selectedValues:C.filter(e=>e.value===y),isLoading:u,translate:l,onChange:e=>{g(e[0]?String(e[0].value):null)}}),(0,e.jsxs)("div",{className:"chat-input-field",children:[(0,e.jsx)("div",{className:"url-input-label",children:l("maximumRecordCount")}),(0,e.jsx)(a.NumericInput,{size:"sm",min:1,max:3e4,showHandlers:!0,value:x,onChange:I,"aria-label":l("maximumRecordCount")})]}),(0,e.jsx)(ae,{disabled:u||!y,onConfirm:M,translate:l})]}):(0,e.jsxs)("div",{className:"wfs-layer-content",children:[(0,e.jsx)("div",{className:"url-input-label",children:l("selectLayer")}),(0,e.jsx)(a.TextInput,{className:"wfs-layer-search",allowClear:!0,prefix:(0,e.jsx)(X,{size:"s"}),value:f,onChange:e=>{h(e.target.value)},placeholder:l("SearchLabel")}),(0,e.jsxs)("div",{className:"wfs-layer-list",role:"listbox","aria-label":l("selectLayer"),children:[u&&(0,e.jsx)("div",{className:"wfs-layer-loading",children:(0,e.jsx)(a.Loading,{className:"wfs-layer-loading-spinner",type:a.LoadingType.Donut,width:24,height:24})}),!u&&0===j.length&&(0,e.jsx)("div",{className:"wfs-layer-empty",children:l("noAvailableLayers")}),!u&&j.map(r=>{const o=r.title||r.name,l=r.name===y;return(0,e.jsx)(a.Tooltip,{title:o,enterDelay:1e3,enterNextDelay:1e3,children:(0,e.jsxs)("button",{type:"button",className:(0,t.classNames)("wfs-layer-item",{selected:l}),onClick:()=>{g(r.name)},role:"option","aria-selected":l,children:[(0,e.jsx)("span",{className:(0,t.classNames)("wfs-layer-item-icon",{selected:l}),children:(0,e.jsx)(ee,{size:"s"})}),(0,e.jsx)("span",{className:"wfs-layer-item-label",children:o})]},r.name)})})]}),(0,e.jsxs)("div",{className:"wfs-layer-max-record",children:[(0,e.jsx)("div",{className:"url-input-label wfs-layer-max-record-label",children:l("maximumRecordCount")}),(0,e.jsx)(a.NumericInput,{size:"sm",min:1,max:3e4,showHandlers:!0,value:x,onChange:I,"aria-label":l("maximumRecordCount")})]}),(0,e.jsxs)("div",{className:"wfs-layer-actions",children:[(0,e.jsx)(a.Button,{type:"primary",className:"w-100 mb-2",disabled:!y,onClick:M,children:l("ok")}),(0,e.jsx)(a.Button,{className:"w-100",onClick:n,children:l("cancel")})]})]})},ve=t=>{const{open:r,reference:o,translate:l}=t,i=le(t,["open","reference","translate"]),[n,s]=ie(pe),d=ce(()=>{const e=null==o?void 0:o.current;if(!e)return;const t=e.getBoundingClientRect();(null==t?void 0:t.width)&&(null==t?void 0:t.height)&&s({width:Math.round(t.width),height:Math.round(t.height)})},[o]);return de(()=>{if(!r)return;if(d(),!(null==o?void 0:o.current)||"undefined"==typeof ResizeObserver)return;const e=new ResizeObserver(()=>{d()});return e.observe(o.current),()=>{e.disconnect()}},[r,o,d]),r?(0,e.jsx)(a.Popper,{open:r,toggle:i.onClose,reference:o,placement:"top-start",offsetOptions:[0,-n.height],css:fe,autoFocus:!1,trapFocus:!1,forceLatestFocusElements:!0,children:(0,e.jsxs)("div",{className:"wfs-layer-popper",style:{width:n.width,height:n.height},children:[(0,e.jsx)(a.PanelHeader,{title:l("addLayer"),className:"p-4",showClose:!1,level:1}),(0,e.jsx)(me,Object.assign({},i,{translate:l}))]})}):null},fe=t.css`
  z-index: 2;
  background: none;
  border: none;
  box-shadow: none;
  overflow: visible;
  .wfs-layer-popper {
    color: var(--sys-color-surface-overlay-text);
    display: flex;
    flex-direction: column;
    background: var(--sys-color-surface-overlay);
    border-width: 1px;
    border-style: solid;
    border-color: var(--sys-color-divider-secondary);
    border-radius: var(--sys-shape-2);
    box-shadow: var(--sys-shadow-2);
    .panel-header {
      .title {
        color: var(--sys-color-surface-overlay-text);
      }
      .jimu-btn {
        color: var(--sys-color-action-text);
      }
    }
    .url-input-label {
      font-size: 13px;
      font-weight: 500;
      margin-bottom: 8px;
      color: var(--sys-color-surface-overlay-text);
    }
  }
  .wfs-layer-content {
    display: flex;
    flex-direction: column;
    flex: 1 1 auto;
    padding: 0 16px 16px 16px;
    .wfs-layer-search {
      .input-wrapper {
        border-bottom: none;
        border-bottom-left-radius: 0px;
        border-bottom-right-radius: 0px;
      }
    }
  }
  .wfs-layer-list {
    border: 1px solid var(--sys-color-divider-primary);
    border-radius: var(--sys-shape-1);
    border-top-left-radius: 0;
    border-top-right-radius: 0;
    max-height: 140px;
    overflow-y: auto;
    margin-bottom: 12px;
    position: relative;
  }
  .wfs-layer-item {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: flex-start;
    padding: 0 8px 0 6px;
    height: 28px;
    line-height: 28px;
    background: none;
    border: 1px solid transparent;
    text-align: left;
    color: inherit;
    cursor: pointer;
  }
  .wfs-layer-item:hover {
    background: var(--sys-color-action-hover);
  }
  .wfs-layer-item-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    margin-right: 6px;
    opacity: 0;
  }
  .wfs-layer-item-icon.selected {
    opacity: 1;
  }
  .wfs-layer-item-label {
    flex: 1 1 auto;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .wfs-layer-empty {
    padding: 4px 8px;
    color: var(--sys-color-action-disabled-text);
  }
  .wfs-layer-loading {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 80px;
    padding: 12px 0;
  }
  .wfs-layer-max-record {
    margin-bottom: 12px;
  }
  .wfs-layer-max-record-label {
    margin-bottom: 6px;
  }
  .wfs-layer-actions {
    margin-top: auto;
  }
  .wfs-layer-actions .jimu-btn {
    justify-content: center;
  }
`;var he=function(e,t,a,r){return new(a||(a=Promise))(function(o,l){function i(e){try{s(r.next(e))}catch(e){l(e)}}function n(e){try{s(r.throw(e))}catch(e){l(e)}}function s(e){var t;e.done?o(e.value):(t=e.value,t instanceof a?t:new a(function(e){e(t)})).then(i,n)}s((r=r.apply(e,t||[])).next())})},ye=function(e,t){var a={};for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&t.indexOf(r)<0&&(a[r]=e[r]);if(null!=e&&"function"==typeof Object.getOwnPropertySymbols){var o=0;for(r=Object.getOwnPropertySymbols(e);o<r.length;o++)t.indexOf(r[o])<0&&Object.prototype.propertyIsEnumerable.call(e,r[o])&&(a[r[o]]=e[r[o]])}return a};const{useState:ge,useMemo:xe,useRef:be,useEffect:Se,useCallback:we}=t.React,je={width:240,height:600},Ie=r=>{const{url:o,translate:l,onConfirm:i,onClose:n,onError:s,failedToFetchMessage:d,presentation:c="popper"}=r,[u,p]=ge(!1),[m,v]=ge([]),[f,h]=ge(""),[y,g]=ge(new Set),x=be(null),b=we(e=>he(void 0,void 0,void 0,function*(){var a,r;p(!0);try{const o=new(yield(0,t.loadArcGISJSAPIModule)("esri/layers/WMSLayer"))({url:e});yield o.load();const l=((null===(a=o.allSublayers)||void 0===a?void 0:a.toArray())||(null===(r=o.sublayers)||void 0===r?void 0:r.toArray())||[]).filter(e=>null!=(null==e?void 0:e.id)).map(e=>({id:`${e.id}`,title:e.title,name:e.name}));if(!l.length)throw new Error("NoSublayers");v(l),g(new Set),x.current=e}catch(e){s(d),"popper"===c&&(null==n||n())}finally{p(!1)}}),[d,n,s,c]);Se(()=>{o&&(h(""),o!==x.current&&(v([]),g(new Set),b(o)))},[o,b]);const S=xe(()=>{const e=f.trim().toLowerCase();return e?m.filter(t=>{var a,r;const o=(null===(a=t.name)||void 0===a?void 0:a.toLowerCase())||"",l=(null===(r=t.title)||void 0===r?void 0:r.toLowerCase())||"";return o.includes(e)||l.includes(e)||t.id.includes(e)}):m},[m,f]),w=m.length>0&&y.size===m.length,j=xe(()=>m.map(e=>({value:e.id,label:e.title||e.name||e.id})),[m]);return"chat"===c?(0,e.jsxs)("div",{children:[(0,e.jsx)(te,{label:l("selectLayersToAdd"),options:j,selectedValues:j.filter(e=>y.has(e.value)),isLoading:u,isMultiple:!0,translate:l,onChange:e=>{g(new Set(e.map(e=>String(e.value))))}}),(0,e.jsx)(a.Button,{size:"sm",variant:"text",color:"primary",disabled:u||!m.length,onClick:()=>{g(w?new Set:new Set(m.map(e=>e.id)))},children:l(w?"deselectAll":"selectAll")}),(0,e.jsx)(ae,{disabled:u||!y.size,onConfirm:()=>{i({layerId:m.filter(e=>y.has(e.id)).map(e=>e.id).join("-")})},translate:l})]}):(0,e.jsxs)("div",{className:"wms-layer-content",children:[(0,e.jsx)("div",{className:"url-input-label",children:l("selectLayersToAdd")}),(0,e.jsx)(a.TextInput,{className:"wms-layer-search",allowClear:!0,prefix:(0,e.jsx)(X,{size:"s"}),value:f,onChange:e=>{h(e.target.value)},placeholder:l("SearchLabel")}),(0,e.jsxs)("div",{className:"wms-layer-list",role:"listbox","aria-label":l("selectLayer"),children:[u&&(0,e.jsx)("div",{className:"wms-layer-loading",children:(0,e.jsx)(a.Loading,{className:"wms-layer-loading-spinner",type:a.LoadingType.Donut,width:24,height:24})}),!u&&0===S.length&&(0,e.jsx)("div",{className:"wms-layer-empty",children:l("noAvailableLayers")}),!u&&S.map(r=>{const o=r.title||r.name||r.id,l=y.has(r.id);return(0,e.jsx)(a.Tooltip,{title:o,enterDelay:1e3,enterNextDelay:1e3,children:(0,e.jsxs)("button",{type:"button",className:(0,t.classNames)("wms-layer-item",{selected:l}),onClick:()=>{var e;e=r.id,g(t=>{const a=new Set(t);return a.has(e)?a.delete(e):a.add(e),a})},role:"option","aria-selected":l,children:[(0,e.jsx)("span",{className:(0,t.classNames)("wms-layer-item-icon",{selected:l}),children:(0,e.jsx)(ee,{size:"s"})}),(0,e.jsx)("span",{className:"wms-layer-item-label",children:o})]})},r.id)})]}),(0,e.jsx)(a.Button,{className:"wms-layer-select-toggle",variant:"text",color:"primary",disabled:u||0===m.length,onClick:()=>{g(w?new Set:new Set(m.map(e=>e.id)))},children:l(w?"deselectAll":"selectAll")}),(0,e.jsxs)("div",{className:"wms-layer-actions",children:[(0,e.jsx)(a.Button,{type:"primary",className:"w-100 mb-2",disabled:!y.size,onClick:()=>{i({layerId:m.filter(e=>y.has(e.id)).map(e=>e.id).join("-")})},children:l("ok")}),(0,e.jsx)(a.Button,{className:"w-100",onClick:n,children:l("cancel")})]})]})},Me=t=>{const{open:r,reference:o,translate:l}=t,i=ye(t,["open","reference","translate"]),[n,s]=ge(je),d=we(()=>{var e;const t=null===(e=null==o?void 0:o.current)||void 0===e?void 0:e.getBoundingClientRect();(null==t?void 0:t.width)&&(null==t?void 0:t.height)&&s({width:Math.round(t.width),height:Math.round(t.height)})},[o]);return Se(()=>{if(!r)return;if(d(),!(null==o?void 0:o.current)||"undefined"==typeof ResizeObserver)return;const e=new ResizeObserver(()=>{d()});return e.observe(o.current),()=>{e.disconnect()}},[r,o,d]),r?(0,e.jsx)(a.Popper,{open:r,toggle:i.onClose,reference:o,placement:"top-start",offsetOptions:[0,-n.height],css:Ce,autoFocus:!1,trapFocus:!1,forceLatestFocusElements:!0,children:(0,e.jsxs)("div",{className:"wms-layer-popper",style:{width:n.width,height:n.height},children:[(0,e.jsx)(a.PanelHeader,{title:l("addLayer"),className:"p-4",showClose:!1,level:1}),(0,e.jsx)(Ie,Object.assign({},i,{translate:l}))]})}):null},Ce=t.css`
  z-index: 2;
  background: none;
  border: none;
  box-shadow: none;
  overflow: visible;
  .wms-layer-popper {
    color: var(--sys-color-surface-overlay-text);
    display: flex;
    flex-direction: column;
    background: var(--sys-color-surface-overlay);
    border-width: 1px;
    border-style: solid;
    border-color: var(--sys-color-divider-secondary);
    border-radius: var(--sys-shape-2);
    box-shadow: var(--sys-shadow-2);
    .panel-header {
      .title {
        color: var(--sys-color-surface-overlay-text);
      }
      .jimu-btn {
        color: var(--sys-color-action-text);
      }
    }
    .url-input-label {
      font-size: 13px;
      font-weight: 500;
      margin-bottom: 8px;
      color: var(--sys-color-surface-overlay-text);
    }
  }
  .wms-layer-content {
    display: flex;
    flex-direction: column;
    flex: 1 1 auto;
    padding: 0 16px 16px 16px;
    .wms-layer-search {
      .input-wrapper {
        border-bottom: none;
        border-bottom-left-radius: 0px;
        border-bottom-right-radius: 0px;
      }
    }
  }
  .wms-layer-list {
    border: 1px solid var(--sys-color-divider-primary);
    border-radius: var(--sys-shape-1);
    border-top-left-radius: 0;
    border-top-right-radius: 0;
    max-height: 140px;
    overflow-y: auto;
    margin-bottom: 12px;
    position: relative;
  }
  .wms-layer-item {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: flex-start;
    padding: 0 8px 0 6px;
    height: 28px;
    line-height: 28px;
    background: none;
    border: 1px solid transparent;
    text-align: left;
    color: inherit;
    cursor: pointer;
  }
  .wms-layer-item:hover {
    background: var(--sys-color-action-hover);
  }
  .wms-layer-item-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    margin-right: 6px;
    opacity: 0;
  }
  .wms-layer-item-icon.selected {
    opacity: 1;
  }
  .wms-layer-item-label {
    flex: 1 1 auto;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .wms-layer-empty {
    padding: 4px 8px;
    color: var(--sys-color-action-disabled-text);
  }
  .wms-layer-loading {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 80px;
    padding: 12px 0;
  }
  .wms-layer-actions { margin-top: auto; }
  .wms-layer-actions .jimu-btn {
    justify-content: center;
  }
  .wms-layer-select-toggle {
    padding: 0;
    width: auto;
    align-self: flex-start;
    margin-bottom: 12px;
  }
`;var Ne=function(e,t,a,r){return new(a||(a=Promise))(function(o,l){function i(e){try{s(r.next(e))}catch(e){l(e)}}function n(e){try{s(r.throw(e))}catch(e){l(e)}}function s(e){var t;e.done?o(e.value):(t=e.value,t instanceof a?t:new a(function(e){e(t)})).then(i,n)}s((r=r.apply(e,t||[])).next())})},Te=function(e,t){var a={};for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&t.indexOf(r)<0&&(a[r]=e[r]);if(null!=e&&"function"==typeof Object.getOwnPropertySymbols){var o=0;for(r=Object.getOwnPropertySymbols(e);o<r.length;o++)t.indexOf(r[o])<0&&Object.prototype.propertyIsEnumerable.call(e,r[o])&&(a[r[o]]=e[r[o]])}return a};const{useState:De,useMemo:Oe,useRef:Le,useEffect:Fe,useCallback:ze}=t.React,Re={width:240,height:600},Ae=r=>{const{url:o,translate:l,onConfirm:i,onClose:n,onError:s,failedToFetchMessage:d,presentation:c="popper",chatStep:u}=r,p="chat"===c&&"matrixSet"===(null==u?void 0:u.type)?u.layerId:null,[m,v]=De(!1),[f,h]=De([]),[y,g]=De(""),[x,b]=De(null),[S,w]=De(null),j=Le(null),I=ze(e=>Ne(void 0,void 0,void 0,function*(){var a,r;v(!0);try{const o=new(yield(0,t.loadArcGISJSAPIModule)("esri/layers/WMTSLayer"))({url:e});yield o.load();const l=((null===(a=o.sublayers)||void 0===a?void 0:a.toArray())||[]).filter(e=>null!=(null==e?void 0:e.id)).map(e=>{var t,a;return{id:e.id,title:e.title,tileMatrixSets:((null===(a=null===(t=e.tileMatrixSets)||void 0===t?void 0:t.toArray)||void 0===a?void 0:a.call(t))||[]).filter(e=>!!(null==e?void 0:e.id)).map(e=>({id:`${e.id}`,title:e.title}))}}).filter(e=>e.tileMatrixSets.length>0);if(!l.length)throw new Error("NoSublayers");const i=l.find(e=>e.id===p);if(p&&!i)throw new Error("LayerUnavailable");h(l),b(p||(1===l.length?l[0].id:null)),w((null===(r=(i||l[0]).tileMatrixSets[0])||void 0===r?void 0:r.id)||null),j.current=e}catch(e){s(d),"popper"===c&&(null==n||n())}finally{v(!1)}}),[d,p,n,s,c]);Fe(()=>{o&&(g(""),o!==j.current&&(h([]),b(null),w(null),I(o)))},[o,I]);const M=Oe(()=>{const e=y.trim().toLowerCase();return e?f.filter(t=>{var a;return((null===(a=t.title)||void 0===a?void 0:a.toLowerCase())||"").includes(e)||t.id.includes(e)}):f},[f,y]),C=Oe(()=>f.find(e=>e.id===x)||null,[x,f]),N=p?C:C||f[0]||null;Fe(()=>{var e;N?N.tileMatrixSets.some(e=>e.id===S)||w((null===(e=N.tileMatrixSets[0])||void 0===e?void 0:e.id)||null):w(null)},[N,S]);const T=Oe(()=>(null==N?void 0:N.tileMatrixSets.find(e=>e.id===S))||null,[N,S]),D=Oe(()=>f.map(e=>({value:e.id,label:e.title||e.id})),[f]);return"chat"===c?(0,e.jsxs)("div",{children:["matrixSet"!==(null==u?void 0:u.type)&&(0,e.jsx)(te,{label:l("selectLayerToAdd"),options:D,selectedValues:D.filter(e=>e.value===x),isLoading:m,translate:l,onChange:e=>{b(e[0]?String(e[0].value):null)}}),"layer"!==(null==u?void 0:u.type)&&(0,e.jsxs)("div",{className:"chat-input-field","aria-busy":m,children:[(0,e.jsx)("div",{className:"url-input-label",children:l("selectTileMatrixSet")}),(0,e.jsx)(a.Select,{size:"sm",value:null!=S?S:"",disabled:m||!N,placeholder:"Select one option","aria-label":l("selectTileMatrixSet"),onChange:(e,t)=>{w(String(t))},children:null==N?void 0:N.tileMatrixSets.map(t=>(0,e.jsx)(a.Option,{value:t.id,children:t.title||t.id},t.id))}),"matrixSet"===(null==u?void 0:u.type)&&m&&(0,e.jsx)("div",{className:"chat-input-loading",role:"status","aria-label":l("loading"),children:(0,e.jsx)(a.Loading,{type:a.LoadingType.Donut,width:16,height:16})}),"matrixSet"===(null==u?void 0:u.type)&&!m&&!C&&(0,e.jsx)("div",{className:"chat-input-empty",role:"status",children:l("noAvailableLayers")})]}),(0,e.jsx)(ae,{disabled:m||!C||"layer"!==(null==u?void 0:u.type)&&!T,onConfirm:()=>{C&&!m&&("layer"!==(null==u?void 0:u.type)?T&&i({wmtsLayerId:C.id,wmtsTileMatrixSetId:S,sourceLabel:C.title||C.id}):u.onConfirm(C.id))},translate:l})]}):(0,e.jsxs)("div",{className:"wmts-layer-content",children:[(0,e.jsx)("div",{className:"url-input-label",children:l("selectLayerToAdd")}),(0,e.jsx)(a.TextInput,{className:"wmts-layer-search",allowClear:!0,prefix:(0,e.jsx)(X,{size:"s"}),value:y,onChange:e=>{g(e.target.value)},placeholder:l("SearchLabel")}),(0,e.jsxs)("div",{className:"wmts-layer-list",role:"radiogroup","aria-label":l("selectLayerToAdd"),children:[m&&(0,e.jsx)("div",{className:"wmts-layer-loading",children:(0,e.jsx)(a.Loading,{className:"wmts-layer-loading-spinner",type:a.LoadingType.Donut,width:24,height:24})}),!m&&0===M.length&&(0,e.jsx)("div",{className:"wmts-layer-empty",children:l("noAvailableLayers")}),!m&&M.map(r=>{const o=r.title||r.id,l=r.id===x;return(0,e.jsx)(a.Tooltip,{title:o,enterDelay:1e3,enterNextDelay:1e3,children:(0,e.jsxs)(a.Label,{className:(0,t.classNames)("wmts-layer-item",{selected:l}),children:[(0,e.jsx)(a.Radio,{style:{cursor:"pointer"},name:"wmts-sublayer",className:"mr-2",checked:l,onChange:()=>{b(r.id)}}),(0,e.jsx)("span",{className:"wmts-layer-item-label",children:o})]})},r.id)})]}),(0,e.jsx)("div",{className:"url-input-label mt-3",children:l("selectTileMatrixSet")}),(0,e.jsxs)(a.Dropdown,{menuRole:"listbox",activeIcon:!0,className:"w-100","aria-label":l("selectTileMatrixSet"),children:[(0,e.jsx)(a.DropdownButton,{size:"sm",className:"text-left",children:(null==T?void 0:T.title)||(null==T?void 0:T.id)||""}),(0,e.jsx)(a.DropdownMenu,{children:null==N?void 0:N.tileMatrixSets.map(t=>{const r=t.title||t.id;return(0,e.jsx)(a.DropdownItem,{active:t.id===S,onClick:()=>{w(t.id)},children:r},t.id)})})]}),(0,e.jsxs)("div",{className:"wmts-layer-actions",children:[(0,e.jsx)(a.Button,{type:"primary",className:"w-100 mb-2",disabled:!C||!S,onClick:()=>{i({wmtsLayerId:C.id,wmtsTileMatrixSetId:S,sourceLabel:C.title||C.id})},children:l("ok")}),(0,e.jsx)(a.Button,{className:"w-100",onClick:n,children:l("cancel")})]})]})},Ee=t=>{const{open:r,reference:o,translate:l}=t,i=Te(t,["open","reference","translate"]),[n,s]=De(Re),d=ze(()=>{var e;const t=null===(e=null==o?void 0:o.current)||void 0===e?void 0:e.getBoundingClientRect();(null==t?void 0:t.width)&&(null==t?void 0:t.height)&&s({width:Math.round(t.width),height:Math.round(t.height)})},[o]);return Fe(()=>{if(!r)return;if(d(),!(null==o?void 0:o.current)||"undefined"==typeof ResizeObserver)return;const e=new ResizeObserver(()=>{d()});return e.observe(o.current),()=>{e.disconnect()}},[r,o,d]),r?(0,e.jsx)(a.Popper,{open:r,toggle:i.onClose,reference:o,placement:"top-start",offsetOptions:[0,-n.height],css:ke,autoFocus:!1,trapFocus:!1,forceLatestFocusElements:!0,children:(0,e.jsxs)("div",{className:"wmts-layer-popper",style:{width:n.width,height:n.height},children:[(0,e.jsx)(a.PanelHeader,{title:l("addLayer"),className:"p-4",showClose:!1,level:1}),(0,e.jsx)(Ae,Object.assign({},i,{translate:l}))]})}):null},ke=t.css`
  z-index: 2;
  background: none;
  border: none;
  box-shadow: none;
  overflow: visible;

  .wmts-layer-popper {
    color: var(--sys-color-surface-overlay-text);
    display: flex;
    flex-direction: column;
    background: var(--sys-color-surface-overlay);
    border-width: 1px;
    border-style: solid;
    border-color: var(--sys-color-divider-secondary);
    border-radius: var(--sys-shape-2);
    box-shadow: var(--sys-shadow-2);

    .panel-header {
      .title {
        color: var(--sys-color-surface-overlay-text);
      }

      .jimu-btn {
        color: var(--sys-color-action-text);
      }
    }

    .url-input-label {
      font-size: 13px;
      font-weight: 500;
      margin-bottom: 8px;
      color: var(--sys-color-surface-overlay-text);
    }
  }

  .wmts-layer-content {
    display: flex;
    flex-direction: column;
    flex: 1 1 auto;
    padding: 0 16px 16px 16px;

    .wmts-layer-search {
      .input-wrapper {
        border-bottom: none;
        border-bottom-left-radius: 0px;
        border-bottom-right-radius: 0px;
      }
    }
  }

  .wmts-layer-list {
    border: 1px solid var(--sys-color-divider-primary);
    border-radius: var(--sys-shape-1);
    border-top-left-radius: 0;
    border-top-right-radius: 0;
    max-height: 130px;
    overflow-y: auto;
    margin-bottom: 4px;
    position: relative;
  }

  .dropdown {
    width: 100%;
    margin-bottom: 4px;
  }

  .wmts-layer-item {
    width: 100%;
    display: flex;
    align-items: center;
    padding: 8px 10px;
    color: inherit;
    text-align: left;
    cursor: pointer;
    margin-bottom: 0;

    &:hover {
      background: var(--sys-color-state-hover);
    }

    &.selected {
      background: var(--sys-color-state-primary-hover);
    }
  }

  .wmts-layer-item-label {
    flex: 1 1 auto;
    min-width: 0;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .wmts-layer-loading,
  .wmts-layer-empty {
    min-height: 72px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 12px;
    color: var(--sys-color-surface-overlay-text);
  }

  .wmts-layer-actions {
    margin-top: auto;
    padding-top: 12px;
  }
`;var Je=function(e,t,a,r){return new(a||(a=Promise))(function(o,l){function i(e){try{s(r.next(e))}catch(e){l(e)}}function n(e){try{s(r.throw(e))}catch(e){l(e)}}function s(e){var t;e.done?o(e.value):(t=e.value,t instanceof a?t:new a(function(e){e(t)})).then(i,n)}s((r=r.apply(e,t||[])).next())})};const Pe=t.dataSourceUtils.dataSourceJsonCreator;var Ue;!function(e){e.NotSupportedType="addDataErrorNotSupported",e.FailedToFetch="invalidResourceItem",e.CannotBeAdded="cannotBeAddedError"}(Ue||(Ue={}));const{useState:Be,useMemo:We,useRef:Ge,useEffect:Ve,useCallback:He}=t.React;var $e;!function(e){e.ArcGISWebService="arcgisUrl",e.WMS="wmsUrl",e.WMTS="wmtsUrl",e.WFS="wfsUrl",e.KML="kmlUrl",e.CSV="csvUrl",e.GeoJSON="geojsonUrl"}($e||($e={}));const _e={[$e.ArcGISWebService]:"https://services.arcgis.com/P3ePLMYs2RVChkJx/arcgis/rest/services/World_Cities/FeatureServer/0",[$e.WMS]:"https://mesonet.agron.iastate.edu/cgi-bin/wms/nexrad/n0r.cgi?service=WMS&request=GetCapabilities",[$e.WMTS]:"https://wayback.maptiles.arcgis.com/arcgis/rest/services/World_Imagery/WMTS/1.0.0/default028mm/MapServer/tile/45134/%7Blevel%7D/%7Brow%7D/%7Bcol%7D",[$e.WFS]:"https://dservices.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/services/JapanPrefectures2018/WFSServer",[$e.KML]:"https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/2.5_month_age_animated.kml",[$e.CSV]:"https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/2.5_week.csv",[$e.GeoJSON]:"https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_hour.geojson"},Ke=["https"],qe=r=>{const{className:o="",widgetId:l,onChange:i,setErrorMsg:n,nextOrder:s,multiDataOptions:d,popperReference:u}=r,p=t.hooks.useTranslation(t.defaultMessages,a.defaultMessages,c),[m,v]=Be($e.ArcGISWebService),[f,h]=Be({value:"",valid:!0}),[y,g]=Be(!1),[x,b]=Be(!1),[S,w]=Be(!1),[j,I]=Be(!1),M=Ge(null),C=Ge(null),N=Ge(null),T=null!=u?u:C,D=Ze(null==f?void 0:f.value),O=We(()=>{const e={};return Object.values($e).forEach(t=>{e[t]=p(t)}),e},[p]),L=e=>{const a=function(e,a){if(!e||!a)return!0;const r=Ze(e);if(!r)return!1;return a!==$e.ArcGISWebService?/^https:\/\//.test(r):t.dataSourceUtils.isSupportedArcGISService(r)||Xe(r)}(e,m);return{valid:a,msg:!a&&p("invalidUrlMessage")}};Ve(()=>{m!==$e.WFS&&x&&b(!1),m!==$e.WMS&&S&&w(!1),m!==$e.WMTS&&j&&I(!1)},[m,x,S,j]),Ve(()=>{const e=null==f?void 0:f.value;(x||S||j)&&N.current&&e!==N.current&&(b(!1),w(!1),I(!1)),N.current=e},[null==f?void 0:f.value,x,S,j]);const z=He(()=>{b(!0)},[]),R=He(()=>{b(!1)},[]),A=He(()=>{w(!0)},[]),E=He(()=>{w(!1)},[]),k=He(()=>{I(!0)},[]),J=He(()=>{I(!1)},[]),P=`add-data-${l}-sample-url-content`;return(0,e.jsxs)("div",{className:`data-url-input w-100 h-100 p-4 ${o}`,css:et,children:[(0,e.jsxs)("div",{children:[(0,e.jsx)("div",{className:"url-input-label",children:p("urlType")}),(0,e.jsxs)(a.Dropdown,{className:"w-100",activeIcon:!0,menuRole:"listbox","aria-label":p("urlType"),children:[(0,e.jsx)(a.DropdownButton,{size:"sm",className:"text-left",role:"combobox",children:O[m]}),(0,e.jsx)(a.DropdownMenu,{children:Object.keys(O).map((t,r)=>(0,e.jsx)(a.DropdownItem,{active:m===t,onClick:()=>{var e;(e=t)!==m&&(v(e),h({value:"",valid:f.valid}))},children:O[t]},r))})]})]}),(0,e.jsxs)("div",{className:"mt-4",children:[(0,e.jsx)("div",{className:"url-input-label",children:p("url")}),(0,e.jsx)(a.UrlInput,{className:(0,t.classNames)({"with-error":!f.valid}),height:80,schemes:Ke,value:f.value,checkValidityOnChange:L,checkValidityOnAccept:L,onChange:e=>{h(e)},"aria-label":p("url")})]}),(0,e.jsx)("div",{className:"mt-4",children:(0,e.jsx)(a.Button,{onClick:()=>Je(void 0,void 0,void 0,function*(){var e;const a=null==f?void 0:f.value,r=Ze(a);if(r)if(r!==a&&h({value:r,valid:f.valid}),m!==$e.WFS)if(m!==$e.WMS)if(m!==$e.WMTS)try{g(!0);const e=yield Qe(F(l,s),r,m);if(M.current=e,e.type===t.DataSourceTypes.GroupLayer)throw new Error(Ue.CannotBeAdded);e&&i(d.concat({dataSourceJson:e,order:s}))}catch(t){t.message===Ue.NotSupportedType?n(p(Ue.NotSupportedType)):t.message===Ue.CannotBeAdded?n(p(Ue.CannotBeAdded,{layerName:null===(e=M.current)||void 0===e?void 0:e.sourceLabel})):n(p(Ue.FailedToFetch))}finally{M.current=null,g(!1)}else k();else A();else z()}),type:"primary",disabled:!f.value||!f.valid||x||S||j,className:"px-4 w-100",title:p("add"),"aria-label":p("add"),ref:C,children:p("add")})}),(0,e.jsx)(ve,{open:x,url:D,reference:T,translate:p,onConfirm:e=>Je(void 0,void 0,void 0,function*(){const t=Ze(null==f?void 0:f.value);if(t&&(null==e?void 0:e.layerName))try{g(!0);const a="wfs-laye-option",r=yield Qe(F(l,s),t,$e.WFS,{layerName:e.layerName,maxRecordCount:e.maxRecordCount,query:{id:a,label:a,maximum:e.maxRecordCount}});r&&i(d.concat({dataSourceJson:r,order:s}))}catch(e){n(p(Ue.FailedToFetch))}finally{g(!1),b(!1)}}),onClose:R,onError:n,failedToFetchMessage:p(Ue.FailedToFetch)}),(0,e.jsx)(Me,{open:S,url:D,reference:T,translate:p,onConfirm:e=>Je(void 0,void 0,void 0,function*(){const t=Ze(null==f?void 0:f.value);if(t&&(null==e?void 0:e.layerId))try{g(!0);const a=yield Qe(F(l,s),t,$e.WMS,{layerId:e.layerId});a&&i(d.concat({dataSourceJson:a,order:s}))}catch(e){n(p(Ue.FailedToFetch))}finally{g(!1),w(!1)}}),onClose:E,onError:n,failedToFetchMessage:p(Ue.FailedToFetch)}),(0,e.jsx)(Ee,{open:j,url:D,reference:T,translate:p,onConfirm:e=>Je(void 0,void 0,void 0,function*(){const t=Ze(null==f?void 0:f.value);if(t&&(null==e?void 0:e.wmtsLayerId)&&(null==e?void 0:e.wmtsTileMatrixSetId))try{g(!0);const a=yield Qe(F(l,s),t,$e.WMTS,e);a&&i(d.concat({dataSourceJson:a,order:s}))}catch(e){n(p(Ue.FailedToFetch))}finally{g(!1),I(!1)}}),onClose:J,onError:n,failedToFetchMessage:p(Ue.FailedToFetch)}),(0,e.jsxs)("div",{className:"mt-4",children:[(0,e.jsxs)("div",{className:"url-input-label mb-1 d-flex align-items-center sample-url-title",role:"group","aria-label":p("sampleUrl"),children:[p("sampleUrl"),(0,e.jsx)(K.CopyButton,{text:_e[m],"aria-describedby":P})]}),(0,e.jsx)("div",{className:"sample-url",id:P,children:_e[m]})]}),y&&(0,e.jsx)("div",{className:"upload-loading-container",children:(0,e.jsx)("div",{className:"upload-loading-content",children:(0,e.jsx)(a.Loading,{className:"upload-loading",type:a.LoadingType.Primary,width:30,height:28})})})]})};function Ze(e){var t;return null!==(t=null==e?void 0:e.trim())&&void 0!==t?t:""}function Xe(e){return!(!e||!/^https:\/\//.test(e))&&/\/content\/items\/.+\/resources\/styles\/root.json/.test(e)}const Ye={[$e.CSV]:t.DataSourceTypes.CSV,[$e.GeoJSON]:t.DataSourceTypes.GeoJSON,[$e.KML]:t.DataSourceTypes.KML,[$e.WFS]:t.DataSourceTypes.WFS,[$e.WMS]:t.DataSourceTypes.WMS,[$e.WMTS]:t.DataSourceTypes.WMTS};function Qe(e,a,r,o){return Je(this,void 0,void 0,function*(){const l=Ze(a);if(!l||!r)return Promise.reject(new Error("Need URL."));if(a=l.replace(/^http:/,"https:"),Object.keys(Ye).some(e=>e===r)){const t=r===$e.WFS?o:null,l={id:e,type:Ye[r],sourceLabel:(null==t?void 0:t.layerName)||a.split("?")[0].split("/").filter(e=>!!e).reverse()[0],url:a,query:null==t?void 0:t.query,layerId:null==o?void 0:o.layerId};return r===$e.WMTS&&(null==o?void 0:o.wmtsLayerId)&&(null==o?void 0:o.wmtsTileMatrixSetId)?((e,t)=>Object.assign(Object.assign({},e),{sourceLabel:t.sourceLabel||e.sourceLabel,wmtsLayerId:t.wmtsLayerId,wmtsTileMatrixSetId:t.wmtsTileMatrixSetId}))(l,o):l}return r===$e.ArcGISWebService?Xe(a=a.split("?")[0])?function(e,a){return Je(this,void 0,void 0,function*(){if(!e||!a)return Promise.reject(new Error(Ue.NotSupportedType));const r=e.match(new RegExp("(?<portalUrl>.+)content/items/.+/resources/styles/root.json")).groups.portalUrl,o=e.match(new RegExp(".+/content/items/(?<itemId>.+)/resources/styles/root.json")).groups.itemId,l=yield t.requestUtils.requestWrapper(r,e=>t.esri.restPortal.getItem(o,{portal:r,authentication:e}));return"Vector Tile Service"!==l.type?Promise.reject(new Error(Ue.NotSupportedType)):{id:a,type:t.DataSourceTypes.VectorTileService,sourceLabel:l.title,url:e,itemId:o,portalUrl:r.replace("/sharing/rest/","")}})}(a,e):function(e,a){return Je(this,void 0,void 0,function*(){if(!e||!a)return Promise.reject(new Error(Ue.NotSupportedType));const r=yield t.ServiceManager.getInstance().fetchServiceInfo(e).then(e=>e.definition);let o=e,l=r;if(t.dataSourceUtils.isSupportedWholeArcGISService(e)&&Pe.getDataSourceTypeFromArcGISWholeServiceUrl(e)===t.DataSourceTypes.FeatureService){const t=e.split("?")[0].replace(/^http:/,"https:").replace(/\/$/,""),a=yield z(t,r);a&&(o=a.url,l=a.layerDefinition)}return function(e,t,a){var r;const o=null===(r=Pe.createDataSourceJsonByLayerDefinition(e,a,t))||void 0===r?void 0:r.asMutable({deep:!0});if(o)return o;throw new Error(Ue.FailedToFetch)}(a,o,l)})}(a,e):Promise.reject(new Error(Ue.NotSupportedType))})}const et=t.css`
  position: relative;
  overflow: auto;

  .upload-loading-container {
    position: absolute;
    top: 0;
    bottom: 0;
    right: 0;
    left: 0;
  }
  .upload-loading-content {
    position: absolute;
    top: 0;
    bottom: 0;
    right: 0;
    left: 0;
  }

  .sample-url {
    font-style: italic;
    font-weight: 400;
    font-size: 13px;
    word-break: break-all;
    color: var(--sys-color-surface-overlay-text);
  }

  .url-input.with-error {
    margin-bottom: 60px;
  }
  .url-input-label {
    font-size: 13px;
    font-weight: 500;
    margin-bottom: 8px;
    color: var(--sys-color-surface-overlay-text);
  }
  .sample-url-title {
    justify-content: space-between;
  }
  .jimu-dropdown-button {
    color: var(--sys-color-surface-overlay-text);
  }
`;var tt=s(1888);const at=["xmin","ymin","xmax","ymax"];function rt(e){var t;const a=null===(t=null==e?void 0:e.publishParameters)||void 0===t?void 0:t.layers;return!!Array.isArray(a)&&a.some(e=>{const t=null==e?void 0:e.extent;return!!t&&at.some(e=>{const a=t[e];return null!=a&&function(e){return"number"!=typeof e||Number.isNaN(e)||!Number.isFinite(e)||Math.abs(e)>=1e300}(a)})})}var ot,lt=function(e,t,a,r){return new(a||(a=Promise))(function(o,l){function i(e){try{s(r.next(e))}catch(e){l(e)}}function n(e){try{s(r.throw(e))}catch(e){l(e)}}function s(e){var t;e.done?o(e.value):(t=e.value,t instanceof a?t:new a(function(e){e(t)})).then(i,n)}s((r=r.apply(e,t||[])).next())})};!function(e){e.CSV="csv",e.GeoJson="geojson",e.Shapefile="shapefile",e.KML="kml",e.GPX="gpx",e.FileGeoDatabase="fileGeodatabase"}(ot||(ot={}));const it=[ot.Shapefile,ot.FileGeoDatabase],nt={[ot.CSV]:10485760,[ot.GeoJson]:10485760,[ot.Shapefile]:2097152,[ot.FileGeoDatabase]:10485760,[ot.KML]:10485760,[ot.GPX]:10485760};var st;!function(e){e.NotSupportedType="notSupportedFileTypeError",e.FailedToUpload="failedToUploadError",e.ExceedMaxSize="exceedMaxSizeError",e.ExceedMaxRecords="exceedMaxRecordsError",e.NoValidData="fileHasNoValidData",e.CorruptedShapefile="corruptedShapefileError",e.ExceedMaxFileNumber="exceedMaxFileNumberError"}(st||(st={}));const dt=new Map([[st.NotSupportedType,"multiFilesNotSupportedFileTypeError"],[st.FailedToUpload,"multiFilesFailedToUploadError"],[st.ExceedMaxSize,"multiFilesExceedMaxSizeError"],[st.ExceedMaxRecords,"multiFilesExceedMaxRecordsError"],[st.NoValidData,"multiFilesHasNoValidData"],[st.CorruptedShapefile,"multiFilesCorruptedShapefileError"]]),ct=4e3,{useState:ut,useEffect:pt,useMemo:mt,useRef:vt}=t.React,ft=/iPad|iPhone|iPod/.test(window.navigator.userAgent)?void 0:Object.values(ot).map(e=>gt(e)).join(","),ht=r=>{const{className:o="",onChange:l,setErrorMsg:i,nextOrder:n,portalUrl:d,widgetId:u,multiDataOptions:p,onlyOneTab:m}=r,v=t.hooks.useTranslation(t.defaultMessages,a.defaultMessages,c),f=mt(()=>`${u}-drag-to-upload`,[u]),h=mt(()=>`${u}-click-to-upload`,[u]),[y,g]=ut(!1),x=vt(null),b=vt([]);pt(()=>{l(p)},[p,l]);const S=vt(null),w=e=>lt(void 0,void 0,void 0,function*(){var a;if(!e.type)throw new Error(st.NotSupportedType);if(e.size>nt[e.type])throw new Error(st.ExceedMaxSize);const r=yield function(e,a){return lt(this,void 0,void 0,function*(){var r,o,l,i,n,s,d,c,u,p;const m=yield(0,t.loadArcGISJSAPIModule)("esri/request");if(e.type===ot.KML){const a=function(){var e,a,r;const o=null===(a=null===(e=(0,t.getAppStore)().getState())||void 0===e?void 0:e.portalSelf)||void 0===a?void 0:a.isPortal;if(o){return`${null===(r=(0,t.getAppStore)().getState())||void 0===r?void 0:r.portalUrl}/sharing/kml`}const l=window.jimuConfig.hostEnv;return`https://utility${"dev"===l?"devext":"qa"===l?"qa":""}.arcgis.com/sharing/kml`}(),r=yield function(e){return new Promise(t=>{const a=new FileReader;a.onload=e=>{t(e.target.result)},a.readAsText(e.data.get("file"))})}(e),o=yield m(a,{query:{kmlString:encodeURIComponent(r),model:"simple",folders:""},responseType:"json"});return null==o?void 0:o.data}let v={},f=null;if(e.type!==ot.GPX){if((null===(o=null===(r=(0,t.getAppStore)().getState())||void 0===r?void 0:r.portalSelf)||void 0===o?void 0:o.isPortal)&&e.type===ot.GeoJson)v={targetSR:{wkid:102100,latestWkid:3857},type:e.type,maxRecordCount:ct};else{e.type===ot.Shapefile&&(f=yield function(e){return lt(this,void 0,void 0,function*(){try{const{JSZip:a}=yield t.moduleLoader.loadModule("jimu-core/jszip"),r=yield a.loadAsync(e),o=Object.keys(r.files).find(e=>e.toLowerCase().endsWith(".prj"));if(!o)return null;const l=yield r.files[o].async("string"),i=l.match(/AUTHORITY\["EPSG","(\d+)"\]/);return i?{wkid:Number(i[1])}:{wkt:l}}catch(e){return console.error("Error extracting projection from zip:",e),null}})}(e.data.get("file")));const r=`${a}/sharing/rest/content/features/analyze`;let o;e.data.set("analyzeParameters",JSON.stringify({targetSR:f,enableGlobalGeocoding:!0,sourceLocale:null!==(i=null===(l=(0,t.getAppStore)().getState().appContext)||void 0===l?void 0:l.locale)&&void 0!==i?i:"en"}));try{o=yield m(r,{body:e.data,method:"post"})}finally{e.data.delete("analyzeParameters")}if(h=e.type===ot.Shapefile,y=null==o?void 0:o.data,h&&rt(y))throw new Error(st.CorruptedShapefile);v=null===(n=null==o?void 0:o.data)||void 0===n?void 0:n.publishParameters}}var h,y;const g=`${a}/sharing/rest/content/features/generate`;e.data.set("publishParameters",JSON.stringify(Object.assign(Object.assign({},v),{name:e.name,maxRecordCount:e.type===ot.CSV?v.maxRecordCount:ct,targetSR:f})));const x=yield m(g,{body:e.data,method:"post"});return e.data.delete("publishParameters"),(null===(s=null==x?void 0:x.data)||void 0===s?void 0:s.featureCollection)&&(null===(u=null===(c=null===(d=null==x?void 0:x.data)||void 0===d?void 0:d.featureCollection)||void 0===c?void 0:c.layers)||void 0===u||u.forEach(t=>{var a,r,o,l;null===(r=null===(a=t.featureSet)||void 0===a?void 0:a.features)||void 0===r||r.forEach(e=>{var a,r;null===(r=null===(a=t.layerDefinition)||void 0===a?void 0:a.fields)||void 0===r||r.forEach(t=>{var a;const r=null===(a=e.attributes)||void 0===a?void 0:a[t.name];if("esriFieldTypeSmallInteger"===t.type){if("boolean"==typeof r)return void(e.attributes[t.name]=r?1:0);"number"!=typeof r&&(e.attributes[t.name]=null)}})}),(null===(l=null===(o=t.layerDefinition)||void 0===o?void 0:o.name)||void 0===l?void 0:l.includes(e.name))||(t.layerDefinition.name=`${e.name} - ${t.layerDefinition.name}`)})),null===(p=null==x?void 0:x.data)||void 0===p?void 0:p.featureCollection})}(e,d),o=(null==r?void 0:r.featureCollection)||r,l=e.type===ot.KML?(null==o?void 0:o.layers)||[]:null===(a=null==o?void 0:o.layers)||void 0===a?void 0:a.filter(e=>{var t,a;return(null===(a=null===(t=null==e?void 0:e.featureSet)||void 0===t?void 0:t.features)||void 0===a?void 0:a.length)>0});if(!(null==l?void 0:l.length))throw new Error(st.NoValidData);if(e.type===ot.KML){const a=r,o=F(u,n),i=(null==a?void 0:a.folders)||[],s=new Map;i.forEach(e=>s.set(e.id,e));const d=e=>e.replace("esriGeometry","").toLowerCase(),c=new Map;l.forEach((e,t)=>{var a,r,o;null==(null===(a=null==e?void 0:e.layerDefinition)||void 0===a?void 0:a.id)&&(e.layerDefinition.id=t);const l=(null===(r=e.layerDefinition)||void 0===r?void 0:r.geometryType)||(null===(o=e.featureSet)||void 0===o?void 0:o.geometryType);l&&!c.has(l)&&c.set(l,e)});const p=new Map;l.forEach(e=>{var t,a,r,o;const l=(null===(t=e.layerDefinition)||void 0===t?void 0:t.geometryType)||(null===(a=e.featureSet)||void 0===a?void 0:a.geometryType);if(!l)return;const i=new Map;null===(o=null===(r=e.featureSet)||void 0===r?void 0:r.features)||void 0===o||o.forEach(e=>{var t;const a=null===(t=null==e?void 0:e.attributes)||void 0===t?void 0:t.id;"number"==typeof a&&i.set(a,e)}),p.set(l,i)});const m=(e,a,r,o,l,i)=>{const n=c.get(a);if(!n)return null;const s=Object.assign({},n.layerDefinition),d=function(e,a){var r;const o={};return null===(r=null==e?void 0:e.fields)||void 0===r||r.forEach(e=>{const a=t.dataSourceUtils.convertFieldToJimuField(e,null,null);a&&(o[a.jimuName]=a)}),{label:null==e?void 0:e.name,childId:a,jimuChildId:a,idField:null==e?void 0:e.objectIdField,fields:o}}(s,i),u=t.dataSourceUtils.getChildDataSourceId(e,i),m=p.get(a)||new Map,v=r.map(e=>m.get(e)).filter(Boolean);return{jimuChildId:i,childJson:{id:u,type:t.DataSourceTypes.FeatureLayer,sourceLabel:o,label:o,layerId:i,geometryType:null==s?void 0:s.geometryType,isDataInDataSourceInstance:!0,schema:d,data:[{layerDefinition:s,featureSet:Object.assign(Object.assign({},n.featureSet),{features:v})}]}}},v=(e,a,r)=>{const o={};a.forEach(a=>{const r=s.get(a);if(!r)return;const l=`g${r.id}`,i=t.dataSourceUtils.getChildDataSourceId(e,l),n=[],d=new Set,c=r.subFolderIds||[];for(let e=0;e<c.length;e++){const t=c[e];d.has(t)||(d.add(t),n.push(t))}const u=r.featureInfos||[];for(let e=0;e<u.length;e++){const t=u[e];if("Folder"!==(null==t?void 0:t.type))continue;const a=t.id;d.has(a)||(d.add(a),n.push(a))}const p=v(i,n,(r.featureInfos||[]).filter(e=>"Folder"!==e.type));o[l]={id:i,type:t.DataSourceTypes.GroupLayer,sourceLabel:r.name,label:r.name,childDataSourceJsons:p}});const l=new Map;return(r||[]).forEach(e=>{if("Folder"===(null==e?void 0:e.type))return;const t=l.get(e.type)||[];t.push(e.id),l.set(e.type,t)}),Array.from(l.entries()).forEach(([t,a],r)=>{const l=d(t),i=l.charAt(0).toUpperCase()+l.slice(1),n=e.split("-").pop()||"root",s=m(e,t,a,i,r,`l${n}-${l}`);s&&(o[s.jimuChildId]=s.childJson)}),o},f=i.filter(e=>null==e.parentFolderId||-1===e.parentFolderId).map(e=>e.id),h=((null==a?void 0:a.featureInfos)||[]).filter(e=>"Folder"!==e.type),y=i.length>0?v(o,f,h):l.reduce((e,t,a)=>{var r,l,i;const n=(null===(r=t.layerDefinition)||void 0===r?void 0:r.geometryType)||(null===(l=t.featureSet)||void 0===l?void 0:l.geometryType),s=((null===(i=t.featureSet)||void 0===i?void 0:i.features)||[]).map(e=>{var t;return null===(t=null==e?void 0:e.attributes)||void 0===t?void 0:t.id}).filter(e=>"number"==typeof e),c=d(n),u=c.charAt(0).toUpperCase()+c.slice(1),p=m(o,n,s,u,a,`lroot-${c}`);return p&&(e[p.jimuChildId]=p.childJson),e},{});return[{dataSourceJson:{id:o,type:t.DataSourceTypes.GroupLayer,sourceLabel:e.name,label:e.name,childDataSourceJsons:y},order:n}]}return l.map((a,r)=>{var o;return{dataSourceJson:{id:F(u,n+r),type:t.DataSourceTypes.FeatureLayer,sourceLabel:(null===(o=a.layerDefinition)||void 0===o?void 0:o.name)||(0===r?e.name:`${e.name} ${r}`)},order:n+r,restLayer:Object.assign(Object.assign({},a),{layerDefinition:Object.assign(Object.assign({},a.layerDefinition),{capabilities:"Query, Editing, Create, Delete, Update, Extract"})})}})}),[j,I]=ut(null),[M,C]=ut([]),[N,T]=ut(!1),D=e=>{if(!e.target.files)return;I(null);const a=new Map,r=Array.from(e.target.files);if(r.length>30)a.set(st.ExceedMaxFileNumber,[]),R(a);else{const e=r.map(e=>function(e){const a=function(e){if(yt(e))return null;return Object.values(ot).find(t=>null==e?void 0:e.endsWith(gt(t)))||null}(e.name),r=a?e.name.replace(`.${a}`,""):e.name.replace(/\.zip$/i,""),o=new FormData;o.set("file",e),a&&o.set("filetype",a);return o.set("f","json"),{id:(0,t.uuidv1)(),type:a,isZip:yt(e.name),name:r,data:o,size:e.size}}(e));x.current=e;e.filter(e=>e.isZip).length>0?(C(e),T(!0)):z(e)}},L=M.filter(e=>e.isZip).every(e=>!!e.type),z=e=>lt(void 0,void 0,void 0,function*(){g(!0);let t=[];const a=new Map;yield Promise.allSettled(e.map(e=>w(e))).then(r=>{r.forEach((r,o)=>{var l;const i=e[o];if(b.current.some(e=>e.id===i.id))b.current=b.current.filter(e=>e.id!==i.id);else if("fulfilled"===r.status)(null===(l=r.value)||void 0===l?void 0:l.length)&&(t=t.concat(r.value));else{const e=(e=>{var t,a,r,o;return e.message===st.NotSupportedType?st.NotSupportedType:e.message===st.ExceedMaxSize||(null===(r=null===(a=null===(t=e.details)||void 0===t?void 0:t.messages)||void 0===a?void 0:a[0])||void 0===r?void 0:r.includes("max size"))?st.ExceedMaxSize:e.message===st.ExceedMaxRecords||(null===(o=e.message)||void 0===o?void 0:o.includes("maximum number"))?st.ExceedMaxRecords:e.message===st.NoValidData?st.NoValidData:e.message===st.CorruptedShapefile?st.CorruptedShapefile:st.FailedToUpload})(r.reason);a.set(e,a.has(e)?a.get(e).concat(i.name):[i.name])}})}),(null==t?void 0:t.length)>0&&l(p.concat(t)),g(!1),R(a)}),R=e=>{if(e.size>0){const t=Array.from(e.keys()).map(t=>{const a=e.get(t);return a.length?1===a.length&&1===e.size?{errStr:v(t,{fileName:a[0]})}:{errStr:v(dt.get(t),{number:a.length}),details:a}:{errStr:v(t)}});1!==t.length||t[0].details?I(t.map(e=>Object.assign(Object.assign({},e),{open:!0}))):i(t[0].errStr)}x.current=null,S.current.value=null},A=vt(null);(0,a.useTrapFocusLoop)(A,!0,!0,!0,N);t.hooks.useUpdateEffect(()=>{!y&&S.current&&(0,t.focusElementInKeyboardMode)(S.current)},[y]);const[k,J]=ut(!1),P=(0,tt.useTheme)(),U=vt(null);pt(()=>{if(null==j?void 0:j.length){const e=setTimeout(()=>{U.current===e&&(I(null),U.current=null)},5e3);U.current=e}},[j]);const B=(t=!1)=>{var a,r,o;const l=null===(a=x.current)||void 0===a?void 0:a.length,i=l>1,n=i?"filesAreUploading":"fileIsUploading",s=i?"number":"fileName",d=i?l:null===(o=null===(r=x.current)||void 0===r?void 0:r[0])||void 0===o?void 0:o.name;return v(n,{[s]:!i&&t?(0,e.jsx)("div",{className:"w-100 multiple-lines-truncate font-16",children:d}):d})},W=`add-data-${u}-supported-types-desc`,G=`add-data-${u}-upload-area-desc`,V=`add-data-${u}-uploading-text-container`;return(0,e.jsxs)("div",{className:`data-file-upload w-100 h-100 pb-4 pt-6 px-4 d-flex ${o}`,css:xt(m),children:[(0,e.jsxs)("div",{className:"supported-type-icons d-flex justify-content-around align-items-center px-6 mb-4",children:[(0,e.jsx)(a.Icon,{width:13,height:16,icon:s(44270)}),(0,e.jsx)(a.Icon,{width:24,height:24,icon:s(19731)}),(0,e.jsx)(a.Icon,{width:32,height:32,icon:s(28992)}),(0,e.jsx)(a.Icon,{width:24,height:24,icon:s(69553)}),(0,e.jsx)(a.Icon,{width:13,height:16,icon:s(44270)})]}),(0,e.jsx)("div",{className:"supported-types",id:W,children:v("supportedTypesHint")}),(0,e.jsxs)("div",{className:"mt-4 drag-area-container",children:[(0,e.jsxs)(a.Label,{for:f,className:"drag-area text-center d-flex",children:[(0,e.jsx)("div",{className:"font-14",id:G,children:v("dropOrBrowseToUpload")}),(0,e.jsxs)("div",{className:"upload-btn-container mt-4",title:v("upload"),"aria-live":"assertive",children:[(0,e.jsxs)(a.Label,{for:h,className:"upload-btn text-center mb-0 text-truncate",css:k?t.css`outline: ${t.polished.rem(2)} solid ${P.sys.color.primary.dark}`:"",children:[(0,e.jsx)(E,{size:15,className:"mr-2"}),(0,e.jsx)("span",{children:v("upload")})]}),(0,e.jsx)("input",{id:h,title:"",className:"upload-btn-file-input",type:"file",accept:ft,onChange:D,tabIndex:y?-1:0,ref:S,multiple:!0,onFocus:()=>{J(!0)},onBlur:()=>{J(!1)},"aria-describedby":`${G} ${W}`})]})]}),(0,e.jsx)(a.Input,{id:f,onClick:O,title:"",className:"drag-area-file-input",type:"file",accept:ft,onChange:D,tabIndex:-1})]}),y&&(0,e.jsx)("div",{className:"upload-loading-container",title:B(),"aria-live":"assertive",children:(0,e.jsxs)("div",{className:"upload-loading-content d-flex flex-column",children:[(0,e.jsx)("div",{className:"w-100 px-4 upload-loading-file-name d-flex justify-content-center align-items-center",children:(0,e.jsx)("div",{className:"w-100 font-14 text-center",id:V,children:B(!0)})}),(0,e.jsx)(a.Loading,{className:"upload-loading",type:a.LoadingType.Secondary,width:30,height:28}),(0,e.jsx)("div",{className:"upload-loading-btn",children:(0,e.jsx)(a.Button,{type:"danger",onClick:()=>{b.current=b.current.concat(x.current),x.current=null,g(!1)},ref:e=>{(0,t.focusElementInKeyboardMode)(e)},"aria-describedby":V,children:v("cancel")})})]})}),N&&(0,e.jsx)("div",{className:"confirm-zip-container p-3",ref:A,role:"dialog","aria-label":v("confirmZipType"),"aria-modal":"true",children:(0,e.jsxs)("div",{className:"confirm-zip-content h-100 d-flex flex-column pt-3 pb-4 px-4",role:"",children:[(0,e.jsx)("div",{className:"title mb-4",children:v("confirmZipType")}),(0,e.jsx)("div",{className:"zip-files-content",children:M.map((t,r)=>{var o;return t.isZip&&(0,e.jsxs)("div",{children:[(0,e.jsx)("div",{className:"file-name text-truncate",title:t.name,children:t.name}),(0,e.jsx)(a.Select,{className:"mb-3",size:"sm",value:null!==(o=t.type)&&void 0!==o?o:"",placeholder:v("selectType"),onChange:(e,t)=>{((e,t)=>{const a=[...M];a[e].type=t,a[e].data.set("filetype",t),C(a)})(r,t)},"aria-label":t.name,children:it.map(t=>(0,e.jsx)("option",{value:t,children:t===ot.Shapefile?"Shapefile":v(t)},t))})]},t.id)})}),(0,e.jsxs)("div",{className:"footer pt-4",children:[(0,e.jsx)(a.Button,{className:"w-100",type:"primary",size:"sm",onClick:()=>{L&&(z(M),T(!1),x.current=M)},disabled:!L,children:v("ok")}),(0,e.jsx)(a.Button,{className:"w-100",type:"default",size:"sm",onClick:()=>{const e=M.filter(e=>!e.isZip);z(e),T(!1),x.current=e},children:v("cancel")})]})]})}),(null==j?void 0:j.length)&&(0,e.jsx)("div",{className:"errors-container",children:j.map((t,r)=>{var o;return(0,e.jsx)(a.Alert,{className:"w-100 mb-2",closable:!0,withIcon:!0,form:"basic",type:"warning",title:t.errStr,open:t.open,onClose:()=>{(e=>{const t=[...j];t[e].open=!1,t.every(e=>!e.open)?I(null):I(t)})(r)},children:(null===(o=t.details)||void 0===o?void 0:o.length)&&(0,e.jsx)("div",{className:"collapse-panel-container mt-2",children:(0,e.jsx)(a.CollapsablePanel,{label:v("details"),children:t.details.map((t,a)=>(0,e.jsx)("p",{className:"mb-1",children:t},a))})})},t.errStr)})})]})};function yt(e){return null==e?void 0:e.toLowerCase().endsWith(".zip")}function gt(e){return e===ot.Shapefile||e===ot.FileGeoDatabase?".zip":`.${e}`}const xt=e=>t.css`
  flex-direction: column;
  color: var(--sys-color-surface-overlay-hint);

  .font-14 {
    font-size: 14px;
  }

  .font-16 {
    font-size: 16px;
    font-weight: 500;
  }
  .confirm-zip-container {
    position: absolute;
    top: 0;
    bottom: 0;
    right: 0;
    left: 0;
    background-color: rgba(0, 0, 0, 0.3);
    color: var(--sys-color-surface-overlay-text);
    z-index: 20;
    .confirm-zip-content {
      background-color: var(--sys-color-surface-overlay);
      .title {
        font-family: var(--sys-typography-title2-font-family);
        font-weight: var(--sys-typography-title2-font-weight);
        font-size: var(--sys-typography-title2-font-size);
        line-height: var(--sys-typography-title2-line-height);
      }
      .zip-files-content {
        flex: 1;
        overflow-y: auto;
        .file-name {
          margin-bottom: var(--sys-spacing-1);
          font-family: var(--sys-typography-title3-font-family);
          font-weight: var(--sys-typography-title3-font-weight);
          font-size: var(--sys-typography-title3-font-size);
          line-height: var(--sys-typography-title3-line-height);
        }

      }
      .footer {
        .jimu-btn:first-of-type {
          margin-bottom: 6px;
        }
      }
    }
  }

  .upload-loading-container {
    position: absolute;
    top: ${e?"56px":"89px"};
    bottom: 0;
    right: 0;
    left: 0;
    background-color: var(--sys-color-surface-overlay);
    z-index: 2;
    .upload-loading-content {
      height: calc(100% - 60px);
      padding-top: 80px;
      color: var(--sys-color-surface-overlay-text);
      .upload-loading-file-name {
        height: 100px;
        word-break: break-word;
        overflow: hidden;
      }
      .upload-loading {
        position: relative;
        height: 146px;
      }
      .upload-loading-btn {
        height: 32px;
        margin-top: 10px;
        text-align: center;
        button.btn-danger {
          background-color: var(--sys-color-error-main);
          border: 0;
        }
      }
    }
  }

  .supported-type-icons svg {
    color: var(--sys-color-primary-main);
  }

  .supported-types {
    font-size: 13px;
  }

  .drag-area-container {
    width: 100%;
    flex: 1
  }
  .drag-area {
    border: 1px dashed var(--sys-color-divider-secondary);
    width: 100%;
    height: 100%;
    user-select: none;
    flex-direction: column;
    justify-content: center;
  }
  .upload-btn {
    border: 1px solid var(--sys-color-divider-secondary);
    color: var(--sys-color-surface-overlay-text);
    background-color: var(--sys-color-primary-text);
    border-radius: 2px;
    line-height: 28px;
    padding-left: 16px;
    padding-right: 16px;
    height: 30px;
    user-select: none;
    max-width: 100%;
  }
  .upload-btn-container {
    line-height: 0;
    width: max-content;
    margin: 0 auto;
  }
  .upload-btn-container:hover {
    .upload-btn {
      background-color: var(--sys-color-action-hover) !important;
    }
  }
  .drag-area-container, .upload-btn-container {
    position: relative;
    display: inline-block;
    z-index: 1;
  }
  .upload-btn-file-input, .drag-area-file-input {
    position: absolute;
    left: 0;
    right: 0;
    top: 0;
    bottom: 0;
    opacity: 0;
  }
  .upload-btn-file-input {
    cursor: pointer;
  }

  .errors-container {
    position: absolute;
    top: ${e?"56px":"89px"};
    left: 0;
    right: 0;
    z-index: 2;
    max-height: 100%;
    overflow-y: auto;
    .jimu-alert-panel-title {
      font-size: 13px;
      font-weight: 400;
    }
    .jimu-alert-panel-left-part {
      flex: 1;
    }
    .jimu-alert-message {
      flex: 1;
      color: var(--sys-color-surface-overlay-text);
    }
    .jimu-alert-action {
      color: var(--sys-color-action-text);
    }
    .collapse-label {
      font-size: 13px;
      .title {
        color: var(--sys-color-surface-overlay-text) !important;
      }
    }
    .collapse-panel-container {
      margin: 0 -30px 0 -28px;
      border-top: 1px solid var(--sys-color-divider-tertiary);
      .jimu-collapsable-action .jimu-btn {
        color: var(--sys-color-action-text);
      }
    }
  }

`;var bt=s(52245),St=s.n(bt);const wt=t=>(0,e.jsx)(o,Object.assign({},t,{src:St()}));var jt=s(26650),It=s.n(jt);const Mt=t=>(0,e.jsx)(o,Object.assign({},t,{src:It()}));var Ct=s(43852),Nt=s.n(Ct);const Tt=t=>(0,e.jsx)(o,Object.assign({},t,{src:Nt()})),{useState:Dt,useEffect:Ot}=t.React,{useSelector:Lt}=t.ReactRedux,Ft=r=>{const{multiDataOptions:o,widgetId:l,doneButtonRef:i,config:n,onFinish:s,onRemove:d,setErrorMsg:c}=r,u=t.hooks.useTranslation(a.defaultMessages),[p,m]=Dt(!1),[v,f]=Dt(!1),h=L(o);Ot(()=>{D(((null==h?void 0:h.filter(e=>!o.some(t=>t.dataSourceJson.id===e.dataSourceJson.id)))||[]).map(e=>e.dataSourceJson.id),l,!1),f(!0);N(o.filter(e=>!(null==h?void 0:h.some(t=>e.dataSourceJson.id===t.dataSourceJson.id))),l,n,!1).catch(e=>{c(u("dataSourceCreateError"))}).finally(()=>{f(!1)})},[l,o,h,c,u,n]);const y=()=>{s(o)},g=u("numSelected",{number:o.length}),x=u(p?"collapse":"expand");return(0,e.jsx)("div",{className:"data-collapse",css:Rt,children:o.length>0&&(0,e.jsxs)("div",{className:"data-container p-4",children:[(0,e.jsxs)("div",{className:"d-flex justify-content-between align-items-center",children:[(0,e.jsxs)("div",{className:"d-flex align-items-center n-selected",role:"group","aria-label":g,children:[(0,e.jsx)("span",{className:"text-truncate",title:g,children:g}),(0,e.jsx)(a.Button,{className:"jimu-outline-inside",type:"tertiary",size:"sm",icon:!0,onClick:()=>{m(!p)},title:x,"aria-label":x,"aria-expanded":p,children:p?(0,e.jsx)(wt,{size:"s",color:"var(--sys-color-surface-overlay-text)"}):(0,e.jsx)(Mt,{size:"s",color:"var(--sys-color-surface-overlay-text)"})})]}),(0,e.jsx)("div",{className:"small-done-btn",children:!p&&(0,e.jsx)(a.Button,{onClick:y,disabled:v,type:"primary",className:"text-truncate w-100 px-2",title:u("done"),ref:i,children:u("done")})})]}),p&&(0,e.jsx)("div",{className:"data-items mt-4",role:"list",children:o.map((a,r)=>(0,e.jsx)(zt,{widgetId:l,isLoading:v,onRemove:d,dsJson:(0,t.Immutable)(a.dataSourceJson)},r))}),p&&(0,e.jsx)("div",{className:"big-done-btn w-100",children:(0,e.jsx)(a.Button,{onClick:y,disabled:v,type:"primary",className:"text-truncate w-100",title:u("done"),"aria-label":u("done"),ref:i,children:u("done")})})]})})};function zt({widgetId:r,dsJson:o,isLoading:l,onRemove:i}){const n=t.hooks.useTranslation(a.defaultMessages),s=t.i18n.getIntl(),d=j(o.id),c=Lt(e=>{var t;return null===(t=e.dataSourcesInfo)||void 0===t?void 0:t[o.id]}),u=c?c.instanceStatus===t.DataSourceStatus.CreateError:!d&&!l,p=c?c.instanceStatus===t.DataSourceStatus.NotCreated:!d&&l,m=`add-data-${r}-collapse-panel-list-item-${o.id}`;return(0,e.jsxs)("div",{className:"d-flex align-items-center justify-content-between w-100 data-item",role:"listitem",children:[(0,e.jsxs)("div",{className:"d-flex align-items-center flex-grow-1 text-truncate",children:[u&&(0,e.jsx)("div",{className:"d-flex justify-content-center align-items-center flex-shrink-0 data-error",children:(0,e.jsx)(a.Alert,{className:"flex-shrink-0",css:t.css`padding-left: 0 !important; padding-right: 0 !important;`,buttonType:"tertiary",form:"tooltip",size:"small",type:"error",text:n("dataSourceCreateError")})}),p&&(0,e.jsx)("div",{className:"d-flex justify-content-center align-items-center flex-shrink-0 data-loading",children:(0,e.jsx)(a.Loading,{type:a.LoadingType.Donut,width:16,height:16})}),!u&&!p&&(0,e.jsx)("div",{className:"d-flex justify-content-center align-items-center flex-shrink-0 data-thumbnail",title:t.dataSourceUtils.getDsTypeString(null==o?void 0:o.type,s),children:(0,e.jsx)(a.Icon,{icon:t.dataSourceUtils.getDsIcon(o),color:"var(--sys-color-primary-text)",size:"12"})}),(0,e.jsx)("div",{className:"flex-grow-1 text-truncate pl-2 data-label",title:o.label||o.sourceLabel,id:m,children:o.label||o.sourceLabel})]}),(0,e.jsx)("div",{className:"d-flex align-items-center flex-shrink-0",children:(0,e.jsx)(a.Button,{className:"jimu-outline-inside",type:"tertiary",size:"sm",icon:!0,onClick:()=>{i(o.id)},title:n("remove"),"aria-label":n("remove"),"aria-describedby":m,children:(0,e.jsx)(Tt,{size:14,color:"var(--sys-color-surface-overlay-text)"})})})]})}const Rt=t.css`
  .data-container {
    position: absolute;
    right: 0;
    left: 0;
    bottom: 0;
    box-shadow: 0px -1px 4px rgba(0, 0, 0, 0.16) !important;
    border: 0 !important;
    background: var(--sys-color-surface-overlay);
    color: var(--sys-color-surface-overlay-text);
    z-index: 10;
    .n-selected {
      font-size: 14px;
      max-width: 130px;
    }
    .data-items {
      max-height: 500px;
      overflow-y: auto;
      overflow-x: hidden;
      .data-thumbnail {
        width:  26px;
        height:  26px;
        background-color: var(--sys-color-info-main);
      }
      .data-loading, .data-error {
        position: relative;
        width: 24px;
        height: 24px;
        border: 1px solid var(--sys-color-info-main);
      }
      .data-label {
        font-size: 13px;
      }
      .data-item {
        height: 26px;
        margin-bottom: 12px;
      }
    }
    .small-done-btn {
      max-width: 90px;
    }
  }
`,At=t.React.memo(r=>{const{isRuntime:o}=r,l=s(o?60073:78304);return(0,e.jsx)("div",{className:(0,t.classNames)("resize-handle d-flex",{"p-1":o}),children:(0,e.jsx)(a.Icon,{icon:l,size:o?10:16,currentColor:!1})})}),{useState:Et,useMemo:kt,useRef:Jt,useCallback:Pt,useEffect:Ut}=t.React,Bt=["search","url","file"],Wt={width:240,height:600},Gt=r=>{const{portalUrl:o,widgetId:l,buttonSize:i,hiddenTabs:n,popperReference:s,nextOrder:d,config:u,onFinish:p,itemCategoriesInfo:m,hidePopper:v,buttonDescribedby:f,displayedItemTypeCategories:h,panelSize:y,onResizeStop:g}=r,[x,b]=Et(!1),[S,w]=Et(null),[j,I]=Et([]),[M,C]=Et([]),[N,T]=Et([]),D=kt(()=>j.concat(M).concat(N).sort((e,t)=>e.order-t.order),[j,M,N]),O=kt(()=>D.length>0?Math.max(...D.map(e=>e.order))+1:d,[D,d]),L=kt(()=>Bt.filter(e=>!(null==n?void 0:n.some(t=>e===t))),[n]),F=t.hooks.useTranslation(a.defaultMessages,t.defaultMessages,c),z=Jt(null),R=t.hooks.useCheckSmallBrowserSizeMode(),[A,k]=Et(!1),J=t.ReactRedux.useSelector(e=>e.appRuntimeInfo.appMode===t.AppMode.Run),P=(0,e.jsx)(At,{isRuntime:J,isResizing:A}),U=J?["bottom-left","bottom-right"]:["top-left","top-right","bottom-left","bottom-right"],B=J?["bottom-left"]:[],W=Jt(null);Ut(()=>{"sm"===i&&(0,t.focusElementInKeyboardMode)(W.current)},[]),Ut(()=>{S&&!z.current&&(z.current=setTimeout(()=>{w(null),z.current=null},5e3))},[S]);const G=e=>{j.some(t=>t.dataSourceJson.id===e)&&I(j.filter(t=>t.dataSourceJson.id!==e)),M.some(t=>t.dataSourceJson.id===e)&&C(M.filter(t=>t.dataSourceJson.id!==e)),N.some(t=>t.dataSourceJson.id===e)&&T(N.filter(t=>t.dataSourceJson.id!==e))},V=e=>{p(e),$()},H=Jt(null),$=Pt(()=>{const e=!x;b(e),e||(I([]),C([]),T([]),W.current&&(0,t.focusElementInKeyboardMode)(W.current))},[x]);Ut(()=>{!R&&v&&x&&$()},[v]);const _=t.ReactRedux.useSelector(e=>e.appRuntimeInfo.currentPageId);t.hooks.useUpdateEffect(()=>{x&&$()},[_]);const K=Jt(null),q=Jt(null),Z=Jt(null),X=null!=y?y:Wt;Ut(()=>{var e,t;q.current=x&&null!==(t=null===(e=H.current)||void 0===e?void 0:e.querySelector(".action-close"))&&void 0!==t?t:null},[x]);const Y=()=>(0,e.jsx)(Ht,{errorMsg:S,translate:F,tabs:L,onFinish:V,onRemove:G,portalUrl:o,widgetId:l,nextOrder:O,multiDataOptions:D,multiDataOptionsFromSearch:j,multiDataOptionsFromUrl:M,multiDataOptionsFromFile:N,setErrorMsg:w,setMultiDataOptionsFromSearch:I,setMultiDataOptionsFromUrl:C,setMultiDataOptionsFromFile:T,itemCategoriesInfo:m,containerRef:K,panelRef:H,doneButtonInCollapseRef:Z,displayedItemTypeCategories:h,config:u});return(0,e.jsxs)("div",{className:"add-data-popper",css:$t,children:["lg"===i&&(0,e.jsx)(a.Button,{type:"primary",className:"flex-grow-1 text-center",onClick:$,"aria-label":F("clickToAddData"),ref:W,title:F("clickToAddData"),"aria-haspopup":"dialog","aria-describedby":f,children:(0,e.jsxs)("div",{className:"w-100 px-2 d-flex align-items-center justify-content-center",children:[(0,e.jsx)(E,{size:"m",className:"mr-2"}),(0,e.jsx)("div",{className:"text-truncate",children:F("clickToAddData")})]})}),"sm"===i&&(0,e.jsx)(a.Button,{type:"primary",className:"d-flex justify-content-center align-items-center small-add-btn",onClick:$,"aria-label":F("clickToAddData"),ref:W,title:F("clickToAddData"),"aria-haspopup":"dialog",children:(0,e.jsx)(E,{size:"m",className:"m-0"})}),R?(0,e.jsx)(a.MobilePanel,{open:x,onClose:$,title:F("addData"),children:Y()}):(0,e.jsx)(a.FloatingPanel,{open:x,reference:s,placement:"right-start",ref:H,css:_t,className:a.FOCUSABLE_CONTAINER_CLASS,"aria-label":F("addData"),headerTitle:F("addData"),headerClassName:"add-data-panel-header",onHeaderClose:$,dragBounds:"body",defaultSize:X,minSize:Wt,resizeHandle:P,resizeHandles:U,transparentResizeHandles:B,onResize:()=>{k(!0)},onResizeStop:e=>{null==g||g(e),k(!1)},onKeyDown:e=>{var a,r;if("Escape"===e.key){if(!(null===(a=H.current)||void 0===a?void 0:a.contains(e.target)))return;if(e.target!==q.current){const a=!!(null===(r=e.target)||void 0===r?void 0:r.closest(".data-item-search")),o=D.length>0,l=a&&o&&Z.current&&!Z.current.disabled?Z.current:q.current;l&&(0,t.focusElementInKeyboardMode)(l)}}},children:Y()})]})},Vt=({tab:t,portalUrl:a,widgetId:r,nextOrder:o,multiDataOptionsFromSearch:l,multiDataOptionsFromUrl:i,multiDataOptionsFromFile:n,setMultiDataOptionsFromSearch:s,setMultiDataOptionsFromUrl:d,setMultiDataOptionsFromFile:c,setErrorMsg:u,itemCategoriesInfo:p,className:m,displayedItemTypeCategories:v,onlyOneTab:f,popperReference:h})=>"search"===t?(0,e.jsx)($,{className:m,portalUrl:a,widgetId:r,onChange:s,nextOrder:o,multiDataOptions:l,itemCategoriesInfo:p,displayedItemTypeCategories:v}):"url"===t?(0,e.jsx)(qe,{className:m,widgetId:r,onChange:d,nextOrder:o,multiDataOptions:i,setErrorMsg:u,popperReference:h}):"file"===t?(0,e.jsx)(ht,{className:m,portalUrl:a,widgetId:r,nextOrder:o,onChange:c,multiDataOptions:n,setErrorMsg:u,onlyOneTab:f}):void 0,Ht=({errorMsg:r,translate:o,tabs:l,onFinish:i,onRemove:n,portalUrl:s,widgetId:d,nextOrder:c,multiDataOptions:u,multiDataOptionsFromSearch:p,multiDataOptionsFromUrl:m,multiDataOptionsFromFile:v,setMultiDataOptionsFromSearch:f,setMultiDataOptionsFromUrl:h,setMultiDataOptionsFromFile:y,setErrorMsg:g,itemCategoriesInfo:x,containerRef:b,panelRef:S,doneButtonInCollapseRef:w,displayedItemTypeCategories:j,config:I})=>(0,e.jsxs)("div",{ref:b,css:t.css`
    width: 100%;
    height: 100%;
    .add-data-popper-content {
      height: ${u.length?"calc(100% - 64px)":"100%"};
    }
    .tab-content {
      overflow: hidden;
    }
    .jimu-nav {
      border-bottom: 1px solid var(--sys-color-divider-secondary);
      .jimu-nav-link {
        &.active, &:hover:not(.active) {
          color: var(--sys-color-primary-main);
        }
        &.active {
          border-color: var(--sys-color-primary-main);
        }
      }
    }
    .multiple-lines-truncate {
      overflow: hidden;
      text-overflow: ellipsis;
      display: -webkit-box;
      -webkit-line-clamp: 3;
      -webkit-box-orient: vertical;
      word-break: break-word;
      word-wrap: break-word;
    }
    .item-selector-search {
      .text-input-prefix {
        svg {
          margin-left: 0 !important;
          color: var(--sys-color-action-input-field-placeholder) !important;
        }
      }
    }
  `,children:[(0,e.jsxs)("div",{className:"add-data-popper-content",children:[l.length>1&&(0,e.jsx)(a.Tabs,{type:"underline",className:"w-100 h-100",fill:!0,defaultValue:l[0],children:l.map((t,r)=>(0,e.jsx)(a.Tab,{id:t,title:o(t),children:(0,e.jsx)(Vt,{tab:t,portalUrl:s,widgetId:d,nextOrder:c,setErrorMsg:g,multiDataOptionsFromSearch:p,multiDataOptionsFromUrl:m,multiDataOptionsFromFile:v,setMultiDataOptionsFromSearch:f,setMultiDataOptionsFromUrl:h,setMultiDataOptionsFromFile:y,itemCategoriesInfo:x,displayedItemTypeCategories:j,onlyOneTab:!1,popperReference:S})},r))}),1===l.length&&(0,e.jsx)("div",{className:"w-100 h-100",children:(0,e.jsx)(Vt,{tab:l[0],portalUrl:s,widgetId:d,nextOrder:c,setErrorMsg:g,multiDataOptionsFromSearch:p,multiDataOptionsFromUrl:m,multiDataOptionsFromFile:v,setMultiDataOptionsFromSearch:f,setMultiDataOptionsFromUrl:h,setMultiDataOptionsFromFile:y,itemCategoriesInfo:x,displayedItemTypeCategories:j,onlyOneTab:!0,popperReference:S})}),r&&(0,e.jsx)(a.Alert,{className:"w-100",css:t.css`position: absolute; top: ${1===l.length?"56px":"89px"}; left: 0; right: 0; z-index: 1;`,closable:!0,form:"basic",onClose:()=>{g(null)},open:!0,text:r,type:"warning",withIcon:!0})]}),(0,e.jsx)(Ft,{multiDataOptions:u,widgetId:d,doneButtonRef:w,config:I,onFinish:i,onRemove:n,setErrorMsg:g})]}),$t=t.css`
  .small-add-btn {
    border-radius: 16px;
    width: 32px;
    height: 32px;
    padding: 0;
    box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.2);
  }
`,_t=t.css`
  background: var(--sys-color-surface-overlay);
  .add-data-panel-header {
    background: var(--sys-color-surface-overlay);
    color: var(--sys-color-surface-overlay-text);
    .title {
      font-family: var(--sys-typography-title1-font-family);
      font-size: var(--sys-typography-title1-font-size);
    }
    .jimu-btn {
      color: var(--sys-color-action-text);
    }
  }
`;var Kt=s(84094),qt=s.n(Kt);const Zt=t=>(0,e.jsx)(o,Object.assign({},t,{src:qt()}));var Xt=s(53356),Yt=s.n(Xt);const Qt=t=>(0,e.jsx)(o,Object.assign({},t,{src:Yt()})),{useLayoutEffect:ea,useState:ta,useRef:aa,useMemo:ra}=t.React,{useSelector:oa}=t.ReactRedux,la=r=>{const{multiDataOptions:o,enableDataAction:l,isLoading:i,onRemoveData:n,onChangeData:s,widgetId:d,disableRenaming:c}=r,u=t.hooks.useTranslation(a.defaultMessages,t.defaultMessages),[p,m]=ta(null),v=aa(null),f=oa(e=>e.dataSourcesInfo),h=L(v),y=t.i18n.getIntl(),g=(0,tt.useTheme)(),x=na(g);ea(()=>{p&&v.current&&(null==h?void 0:h.current)!==v.current&&((0,t.focusElementInKeyboardMode)(v.current),v.current.select())},[v,h,p]);const b=e=>{m((null==p?void 0:p.dataSourceJson.id)===(null==e?void 0:e.dataSourceJson.id)?null:e)};return(0,e.jsx)("ul",{className:"data-list",css:x,children:o.map((r,o)=>{var m;const h=j(r.dataSourceJson.id),g=null==f?void 0:f[r.dataSourceJson.id],x=g?g.instanceStatus===t.DataSourceStatus.CreateError:!h&&!i,S=g?g.instanceStatus===t.DataSourceStatus.NotCreated:!h&&i,w=(null==p?void 0:p.dataSourceJson.id)===r.dataSourceJson.id,I=r.dataSourceJson.label||r.dataSourceJson.sourceLabel,M=t.dataSourceUtils.getDsTypeString(null===(m=r.dataSourceJson)||void 0===m?void 0:m.type,y),C=l&&h;return(0,e.jsxs)("li",{className:(0,t.classNames)("d-flex justify-content-between align-items-center data-item",{"pt-3":0!==o}),"aria-label":`${M} ${I}`,role:"group",children:[(0,e.jsxs)("div",{className:"flex-grow-1 text-truncate d-flex justify-content-start align-items-center",children:[S&&(0,e.jsx)("div",{className:"flex-shrink-0 d-flex justify-content-center align-items-center mr-1 data-item-loading",children:(0,e.jsx)(a.Loading,{type:a.LoadingType.Donut,width:16,height:16})}),(0,e.jsxs)("div",{className:"flex-grow-1 text-truncate d-flex align-items-center",children:[!S&&(0,e.jsx)("div",{className:"flex-shrink-0 d-flex justify-content-center align-items-center data-thumbnail",title:M,children:(0,e.jsx)(a.Icon,{icon:t.dataSourceUtils.getDsIcon((0,t.Immutable)(r.dataSourceJson)),color:"var(--sys-color-primary-text)",size:"12"})}),x&&(0,e.jsx)(a.Alert,{className:"flex-shrink-0 ml-2 mr-1",css:t.css`padding-left: 0 !important; padding-right: 0 !important;`,variant:"text",form:"tooltip",size:"small",type:"error",text:u("dataSourceCreateError")}),(0,e.jsx)("div",{className:(0,t.classNames)("flex-grow-1 text-truncate data-label",{"pl-2":!x}),title:p?"":I,children:w?(0,e.jsx)(a.TextInput,{className:"w-100",size:"sm",defaultValue:I,onAcceptValue:e=>{((e,t)=>{b(e),s(Object.assign(Object.assign({},e),{dataSourceJson:Object.assign(Object.assign({},e.dataSourceJson),{label:t})}))})(r,e)},ref:v}):I})]})]}),(0,e.jsxs)("div",{className:"flex-shrink-0 d-flex justify-content-end align-items-center data-item-operations",children:[!c&&!S&&!x&&(0,e.jsx)(a.Button,{className:"jimu-outline-inside",type:"tertiary",size:"sm",icon:!0,title:u("rename"),"aria-label":u("rename"),onClick:()=>{b(r)},onKeyDown:e=>{"Enter"===e.key&&e.preventDefault()},onKeyUp:e=>{var t;t=r,"Enter"===e.key&&b(t)},children:(0,e.jsx)(Qt,{size:"m"})}),C&&(0,e.jsx)(a.DataActionList,{widgetId:d,dataSets:[{dataSource:h,records:[],name:h.getDataSourceJson().label||h.getDataSourceJson().sourceLabel}],listStyle:a.DataActionListStyle.Dropdown,buttonSize:"sm",buttonType:"tertiary",hideGroupTitle:!0,buttonClassName:"jimu-outline-inside"}),(0,e.jsx)(a.Button,{className:"jimu-outline-inside",type:"tertiary",size:"sm",icon:!0,onClick:()=>{n(r.dataSourceJson.id)},title:u("remove"),"aria-label":u("remove"),children:(0,e.jsx)(Zt,{size:"m"})})]})]},r.dataSourceJson.id)})})},ia=t.css`
  max-height: calc(100% - 35px);
  overflow: auto;

  margin-bottom: 38px;
  padding-left: 0;

  .data-item {
    width: 100%;
    overflow: hidden;
  }
  .data-item-loading {
    position: relative;
    width: 24px;
    height: 24px;
    border: 1px solid var(--sys-color-info-main);
  }
  .data-thumbnail {
    width:  26px;
    height:  26px;
    background-color: var(--sys-color-info-main);
  }
  .data-label {
    font-size: 13px;
    color: var(--sys-color-surface-paper-text);
  }
  .jimu-button-color-error {
    color: var(--sys-color-error-main);
  }
  .data-item-operations {
    .jimu-btn svg {
      color: var(--sys-color-surface-paper-text);
    }
  }
  .jimu-input .input-wrapper {
    color: var(--sys-color-surface-paper-text);
  }
`,na=e=>ra(()=>t.css`
    ${ia}
    .data-item-operations .data-action-dropdown .data-action-button{
      &:focus,
      &:focus-visible {
        outline-offset: -2px;
      }
      border: 0;
    }
  `,[]);const sa=e=>"string"==typeof e&&Object.values($e).includes(e),da=e=>e===$e.WFS||e===$e.WMS||e===$e.WMTS,{useState:ca,useRef:ua,useCallback:pa}=t.React,ma=e=>{const t=ua(!1),[a,r]=ca(!1);return{resume:pa(a=>{e&&!t.current&&(t.current=!0,r(!0),e(a))},[e]),submitted:a}},va=r=>{const o=t.hooks.useTranslation(t.defaultMessages,a.defaultMessages,c),{resume:l,submitted:i}=ma(r.onResume),[n,s]=ca(null);return(0,e.jsxs)("div",{className:"add-data-url-type-selector",css:re,children:[(0,e.jsx)("div",{className:"url-input-label",children:"Select a data type for the URL"}),(0,e.jsx)(a.Select,{size:"sm",value:null!=n?n:"",disabled:i,placeholder:"Select one option","aria-label":"Select a data type for the URL",onChange:(e,t)=>{sa(t)&&s(t)},children:Object.values($e).map(t=>(0,e.jsx)(a.Option,{value:t,children:o(t)},t))}),(0,e.jsx)(ae,{disabled:i||!n,translate:o,onConfirm:()=>{n&&l({resultDescription:`Selected ${o(n)} for the URL.`,stage:"urlType",urlType:n})}})]})},fa=r=>{const{params:o,onResume:l}=r,i="wmtsTileMatrixSetSelector"===o.type?$e.WMTS:o.serviceType,n="wmtsTileMatrixSetSelector"===o.type?o.wmtsLayerId:void 0,s="wmtsTileMatrixSetSelector"===o.type?"wmtsTileMatrixSet":i===$e.WMTS?"wmtsLayer":"serviceLayer",d=t.hooks.useTranslation(t.defaultMessages,a.defaultMessages,c),[u,p]=ca(null),{resume:m,submitted:v}=ma(l),f=e=>{m(Object.assign(Object.assign({resultDescription:`Selected ${e.serviceType} service layer.`,stage:s,urlType:i},n?{wmtsLayerId:n}:{}),{selection:e}))},h={presentation:"chat",url:o.url,translate:d,onError:p,failedToFetchMessage:d("invalidResourceItem")};return(0,e.jsxs)("fieldset",{className:"add-data-service-selector",css:re,disabled:v,children:[u&&(0,e.jsx)("div",{className:"chat-input-error",role:"alert",children:u}),i===$e.WFS&&(0,e.jsx)(me,Object.assign({},h,{onConfirm:e=>{f(Object.assign({serviceType:$e.WFS},e))}})),i===$e.WMS&&(0,e.jsx)(Ie,Object.assign({},h,{onConfirm:e=>{f(Object.assign({serviceType:$e.WMS},e))}})),i===$e.WMTS&&(0,e.jsx)(Ae,Object.assign({},h,{chatStep:n?{type:"matrixSet",layerId:n}:{type:"layer",onConfirm:e=>{m({resultDescription:`Selected WMTS layer: ${e}.`,stage:"wmtsLayer",urlType:$e.WMTS,wmtsLayerId:e})}},onConfirm:e=>{f(Object.assign({serviceType:$e.WMTS},e))}}))]})},ha=t=>{if("urlTypeSelector"===t.params.type)return(0,e.jsx)(va,{params:t.params,onResume:t.onResume,name:t.name},t.params.url);const a="wmtsTileMatrixSetSelector"===t.params.type?t.params.wmtsLayerId:t.params.serviceType;return(0,e.jsx)(fa,{params:t.params,onResume:t.onResume,name:t.name},`${t.params.type}:${t.params.url}:${a}`)};class ya extends t.BaseVersionManager{constructor(){super(...arguments),this.versions=[{version:"1.12.0",description:"Allow to configure curated filter",upgrader:e=>e.disableAddBySearch||e.itemCategoriesInfo?e:e.set("itemCategoriesInfo",J())}]}}const ga=new ya;var xa=function(e,t,a,r){return new(a||(a=Promise))(function(o,l){function i(e){try{s(r.next(e))}catch(e){l(e)}}function n(e){try{s(r.throw(e))}catch(e){l(e)}}function s(e){var t;e.done?o(e.value):(t=e.value,t instanceof a?t:new a(function(e){e(t)})).then(i,n)}s((r=r.apply(e,t||[])).next())})};const{useState:ba,useEffect:Sa,useMemo:wa,useRef:ja,useCallback:Ia}=t.React,Ma=!window.jimuConfig.isInBuilder,Ca=r=>{var o;const{portalUrl:l,id:i,enableDataAction:s=!0,config:d,mutableStateProps:u,builderSupportModules:p}=r,m=(e=>t.React.useMemo(()=>e.disableAddBySearch||e.itemCategoriesInfo?e.itemCategoriesInfo:(0,t.Immutable)(J()),[e.disableAddBySearch,e.itemCategoriesInfo]))(d),v=wa(()=>(null==u?void 0:u.multiDataOptions)||[],[null==u?void 0:u.multiDataOptions]),f=Ia(e=>{t.MutableStoreManager.getInstance().updateStateValue(i,"multiDataOptions",e)},[i]),h=t.hooks.useTranslation(a.defaultMessages,c),[y,g]=ba(!1),x=wa(()=>{const e=[];return d.disableAddBySearch&&e.push("search"),d.disableAddByUrl&&e.push("url"),d.disableAddByFile&&e.push("file"),e},[d.disableAddBySearch,d.disableAddByUrl,d.disableAddByFile]),b=wa(()=>v.length>0?Math.max(...v.map(e=>e.order))+1:0,[v]),S=t.React.useRef(null),w=ja(null),C=null===(o=null==p?void 0:p.jimuForBuilderLib)||void 0===o?void 0:o.getAppConfigAction;Sa(()=>(w.current=new t.indexedDBUtils.IndexedDBCache(i,"add-data","added-data"),Ma&&w.current.init().then(()=>xa(void 0,void 0,void 0,function*(){const e=yield w.current.getAll();e.length>0&&(g(!0),N(e,i,d).catch(e=>{console.error("Failed to create data source",e)}).finally(()=>{g(!1)}),f(e.sort((e,t)=>e.order-t.order)))})).catch(e=>{console.error("Failed to read cache.",e)}),()=>{w.current.close()}),[i,f]);const D=e=>{w.current.initialized()&&w.current.putAll(e.map(e=>({key:e.dataSourceJson.id,value:e}))),g(!0),N(e,i,d).catch(e=>{console.error("Failed to create data source",e)}).finally(()=>{g(!1)}),f(v.concat(e))};t.hooks.useUpdateEffect(()=>{((e,t)=>{T(M(e,t))})(v,d)},[d.disableExport,d.notAllowedExportFormat]);const O=Ia(e=>{if(!window.jimuConfig.isInBuilder||!C||!e)return;const t=null==d?void 0:d.panelSize;if((null==t?void 0:t.width)===e.width&&(null==t?void 0:t.height)===e.height)return;const a=d.set("panelSize",e);C().editWidgetConfig(i,a).exec()},[d,C,i]),L=t.ReactRedux.useSelector(e=>{var t;const a=null==e?void 0:e.widgetsRuntimeInfo;return null===(t=null==a?void 0:a[i])||void 0===t?void 0:t.state}),F=wa(()=>L===t.WidgetState.Closed,[L]),z=`${i}-placeholder`;return(0,e.jsxs)(a.Paper,{className:"widget-add-data jimu-widget d-flex align-items-center justify-content-center",css:Da,ref:S,shape:"none",children:[0===v.length&&(0,e.jsxs)("div",{className:"no-data-placeholder w-100",children:[(0,e.jsx)("div",{className:"no-data-placeholder-icon",children:(0,e.jsx)(n,{size:32})}),(0,e.jsx)("div",{className:"no-data-placeholder-text",id:z,children:(0,e.jsx)("span",{children:d.placeholderText||h("defaultPlaceholderText")})}),(0,e.jsx)("div",{className:"no-data-placeholder-btn",children:(0,e.jsx)(Gt,{buttonSize:"lg",portalUrl:l,widgetId:i,onFinish:D,hiddenTabs:x,popperReference:S,nextOrder:b,config:d,itemCategoriesInfo:m,hidePopper:F,buttonDescribedby:z,displayedItemTypeCategories:d.displayedItemTypeCategories,panelSize:null==d?void 0:d.panelSize,onResizeStop:O})})]}),v.length>0&&(0,e.jsxs)("div",{className:"w-100 h-100 p-4",children:[(0,e.jsx)(la,{multiDataOptions:v,enableDataAction:s,isLoading:y,widgetId:i,disableRenaming:d.disableRenaming,onRemoveData:e=>{w.current.initialized()&&w.current.deleteAll([e]),f(v.filter(t=>t.dataSourceJson.id!==e)),I(i,t.DataSourcesChangeType.Remove,[j(e)])},onChangeData:e=>{w.current.initialized()&&w.current.put(e.dataSourceJson.id,e),g(!0),T([e]).catch(e=>{console.error("Failed to update data source",e)}).finally(()=>{g(!1)}),f(v.map(t=>t.dataSourceJson.id===e.dataSourceJson.id?e:t))}}),(0,e.jsx)("div",{className:"w-100 d-flex justify-content-end add-by-search-samll",children:(0,e.jsx)(Gt,{buttonSize:"sm",portalUrl:l,widgetId:i,onFinish:D,hiddenTabs:x,popperReference:S,nextOrder:b,config:d,itemCategoriesInfo:m,hidePopper:F,displayedItemTypeCategories:d.displayedItemTypeCategories,panelSize:null==d?void 0:d.panelSize,onResizeStop:O})})]})]})},Na=t=>(e=>{if(!e||"object"!=typeof e)return!1;const t=e;if("string"!=typeof t.url||!t.url)return!1;switch(t.type){case"urlTypeSelector":return!0;case"serviceLayerSelector":return da(t.serviceType);case"wmtsTileMatrixSetSelector":return"string"==typeof t.wmtsLayerId&&!!t.wmtsLayerId}return!1})(t.humanInputParams)?(0,e.jsx)(ha,{params:t.humanInputParams,onResume:t.onResume,name:"add-data"}):(0,e.jsx)(Ca,Object.assign({},t));Na.versionManager=ga;const Ta=Na,Da=t.css`
  position: relative;

  .add-by-search-samll {
    position: absolute;
    bottom: 10px;
    right: 15px;
  }

  .no-data-placeholder {
    padding: 8px;
    .no-data-placeholder-text, .no-data-placeholder-icon, .no-data-placeholder-btn{
      display: table;
      margin: 0 auto;
    }
    .no-data-placeholder-text {
      color: var(--sys-color-surface-paper-hint);
      font-size: 0.8125rem;
      margin-top: 1rem;
      text-align: center;
    }
    .no-data-placeholder-icon {
      color: var(--sys-color-surface-paper-hint);
    }
    .no-data-placeholder-btn {
      margin-top: 1rem;
    }
  }
`;function Oa(e){s.p=e}})(),d})())}}});