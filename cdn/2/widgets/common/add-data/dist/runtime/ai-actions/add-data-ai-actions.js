System.register(["jimu-core","jimu-ui/basic/item-selector","jimu-core/emotion","jimu-ui","jimu-ai","jimu-ui/basic/copy-button"],function(e,t){var r={},o={},a={},i={},n={},l={};return{setters:[function(e){r.AIContext=e.AIContext,r.DataSourceManager=e.DataSourceManager,r.DataSourceTypes=e.DataSourceTypes,r.DataSourcesChangeMessage=e.DataSourcesChangeMessage,r.DataSourcesChangeType=e.DataSourcesChangeType,r.ExportFormat=e.ExportFormat,r.Immutable=e.Immutable,r.MessageManager=e.MessageManager,r.MutableStoreManager=e.MutableStoreManager,r.OutputType=e.OutputType,r.React=e.React,r.ReactRedux=e.ReactRedux,r.ServiceManager=e.ServiceManager,r.SupportedItemTypes=e.SupportedItemTypes,r.SupportedLayerServiceTypes=e.SupportedLayerServiceTypes,r.css=e.css,r.dataSourceUtils=e.dataSourceUtils,r.esri=e.esri,r.getAppStore=e.getAppStore,r.i18n=e.i18n,r.indexedDBUtils=e.indexedDBUtils,r.loadArcGISJSAPIModule=e.loadArcGISJSAPIModule,r.loadArcGISJSAPIModules=e.loadArcGISJSAPIModules,r.portalUrlUtils=e.portalUrlUtils,r.requestUtils=e.requestUtils},function(e){o.ItemTypeCategory=e.ItemTypeCategory},function(){},function(){},function(e){n.HumanInputNames=e.HumanInputNames,n.NodeInterrupt=e.NodeInterrupt,n.zod=e.zod},function(){}],execute:function(){e((()=>{var e={82809(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" d="m6.036 12.157 8.01-8.01a.5.5 0 1 1 .707.707l-8.01 8.01a1 1 0 0 1-1.415 0L1.146 8.682a.5.5 0 1 1 .708-.707z"></path></svg>'},12004(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" fill-rule="evenodd" d="M12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0m-1.27 4.936a6.5 6.5 0 1 1 .707-.707l4.136 4.137a.5.5 0 1 1-.707.707z" clip-rule="evenodd"></path></svg>'},44501(e){"use strict";e.exports=n},79244(e){"use strict";e.exports=r},67386(e){"use strict";e.exports=a},14321(e){"use strict";e.exports=i},48407(e){"use strict";e.exports=l},56340(e){"use strict";e.exports=o}};const t={};function s(r){const o=t[r];if(void 0!==o)return o.exports;const a=t[r]={exports:{}};return e[r](a,a.exports,s),a.exports}s.d=(e,t)=>{if(Array.isArray(t))for(var r=0;r<t.length;){var o=t[r++],a=t[r++];s.o(e,o)?0===a&&r++:0===a?Object.defineProperty(e,o,{enumerable:!0,value:t[r++]}):Object.defineProperty(e,o,{enumerable:!0,get:a})}else for(var o in t)s.o(t,o)&&!s.o(e,o)&&Object.defineProperty(e,o,{enumerable:!0,get:t[o]})},s.o=(e,t)=>Object.prototype.hasOwnProperty.call(e,t),s.r=e=>{Symbol.toStringTag&&Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(e,"__esModule",{value:!0})},s.p="";let d={};return(()=>{"use strict";s.p=window.jimuConfig.baseUrl})(),(()=>{"use strict";s.r(d),s.d(d,{addDataByItemId:()=>ae,addDataByUrl:()=>Ke,getActions:()=>nt,getContext:()=>it,removeData:()=>Ze,renameAddedData:()=>Qe,searchAndAddData:()=>ot});var e=s(79244);const t={_widgetLabel:"Add Data",_ai_action_addDataByItemId_label:"Add data by item ID",_ai_action_searchAndAddData_label:"Search and add data",_ai_action_addDataByUrl_label:"Add data by URL",_ai_action_renameAddedData_label:"Rename added data",_ai_action_removeData_label:"Remove data",urlType:"Type",arcgisUrl:"ArcGIS Server Web Service",csvUrl:"CSV Layer",geojsonUrl:"GeoJSON Layer",kmlUrl:"KML Layer",wfsUrl:"WFS OGC Web Service",wmsUrl:"WMS OGC Web Service",wmtsUrl:"WMTS OGC Web Service",dropOrBrowse:"Drop or browse",defaultPlaceholderText:"There is currently no added data.",dropOrBrowseToUpload:"Drop or browse to upload",upload:"Upload",notSupportedFileTypeError:"The file type of {fileName} is not supported.",failedToUploadError:"The file {fileName} cannot be successfully uploaded.",corruptedShapefileError:"There was an issue reading the shapefile. It may be corrupted or incomplete.",exceedMaxSizeError:"The file size of {fileName} exceeds the maximum limit.",exceedMaxRecordsError:"The number of records in {fileName} exceeds the maximum threshold.",exceedMaxFileNumberError:"The number of files exceeds the allowed limit.",cannotBeAddedError:"{layerName} cannot be added. Support for adding this type is not yet available.",supportedTypesHint:"Supported formats: Shapefile, CSV, KML, GeoJSON, GPX, FGDB.",fileIsUploading:"{fileName} is being uploaded",filesAreUploading:"{number} files are being uploaded",clickToAddData:"Add data",sampleUrl:"Sample URL",selectLayerToAdd:"Select a layer to add",selectTileMatrixSet:"Select tile matrix set",fileHasNoValidData:"The file {fileName} does not contain any valid data.",multiFilesNotSupportedFileTypeError:"Unsupported type: The file type for {number} file(s) is not supported.",multiFilesFailedToUploadError:"Upload failed: Unable to upload {number} file(s).",multiFilesCorruptedShapefileError:"Corrupted shapefiles: {number} file(s) are corrupted.",multiFilesExceedMaxRecordsError:"Too many records: The limit for {number} file(s) has been exceeded.",multiFilesExceedMaxSizeError:"File size too large: The limit of {number} file(s) has been exceeded.",multiFilesHasNoValidData:"Invalid data: No valid data found for {number} file(s).",confirmZipType:"Confirm data type for ZIP files",fileGeodatabase:"File geodatabase"};var r=s(56340);s(67386);const o=t=>(null==t?void 0:t.type)===e.DataSourceTypes.WMTS&&!!(null==t?void 0:t.wmtsLayerId)&&!!(null==t?void 0:t.wmtsTileMatrixSetId),a=(e,t)=>Object.assign(Object.assign({},e),{sourceLabel:t.sourceLabel||e.sourceLabel,wmtsLayerId:t.wmtsLayerId,wmtsTileMatrixSetId:t.wmtsTileMatrixSetId});var i=function(e,t,r,o){return new(r||(r=Promise))(function(a,i){function n(e){try{s(o.next(e))}catch(e){i(e)}}function l(e){try{s(o.throw(e))}catch(e){i(e)}}function s(e){var t;e.done?a(e.value):(t=e.value,t instanceof r?t:new r(function(e){e(t)})).then(n,l)}s((o=o.apply(e,t||[])).next())})},n=function(e,t){var r={};for(var o in e)Object.prototype.hasOwnProperty.call(e,o)&&t.indexOf(o)<0&&(r[o]=e[o]);if(null!=e&&"function"==typeof Object.getOwnPropertySymbols){var a=0;for(o=Object.getOwnPropertySymbols(e);a<o.length;a++)t.indexOf(o[a])<0&&Object.prototype.propertyIsEnumerable.call(e,o[a])&&(r[o[a]]=e[o[a]])}return r};const l=new Map,c=new Map,u=e=>{if(!e||"object"!=typeof e)return!1;const t=e;return!!t.layerDefinition&&!!t.featureSet},p=e=>{var t;if(!(null===(t=null==e?void 0:e.isDataSourceSet)||void 0===t?void 0:t.call(e)))return;const r=e.getDataSourceJson(),o=null==r?void 0:r.childDataSourceJsons;o&&e.getChildDataSources().forEach(e=>{const t=e.jimuChildId,r=t?o[t]:null,a=Array.isArray(null==r?void 0:r.data)?r.data[0]:null,i=(u(a)?a:null)||c.get(e.id),n=c.has(e.id);i&&((null==r?void 0:r.isDataInDataSourceInstance)||n)&&y(e,i)})},y=(e,t)=>{var r,o,a;if(!e)return;const i=t||c.get(e.id)||(Array.isArray(null===(o=null===(r=null==e?void 0:e.getDataSourceJson)||void 0===r?void 0:r.call(e))||void 0===o?void 0:o.data)?e.getDataSourceJson().data[0]:null);if(!u(i))return;const n=e;if("function"!=typeof n.setLayerDefinition||"function"!=typeof n.setSourceRecords)return;n.setLayerDefinition(i.layerDefinition),i.popupInfo&&"function"==typeof n.setPopupInfo&&n.setPopupInfo(i.popupInfo);const l=((null===(a=i.featureSet)||void 0===a?void 0:a.features)||[]).map(e=>{return n.buildRecord((t=e)?Object.assign(Object.assign({},t),{attributes:Object.assign({},t.attributes||{}),geometry:t.geometry?Object.assign(Object.assign({},t.geometry),{spatialReference:t.geometry.spatialReference?Object.assign({},t.geometry.spatialReference):t.geometry.spatialReference}):t.geometry}):t);var t});n.setSourceRecords(l)},f=(t,r)=>i(void 0,void 0,void 0,function*(){const[o,a,n,l,s]=r,d={FeatureLayer:a,Graphic:n,Field:l,jsonUtils:s},p=(null==t?void 0:t.childDataSourceJsons)||{},y=yield Promise.all(Object.entries(p).map(t=>i(void 0,[t],void 0,function*([t,o]){if(!o)return null;const a=t||(null==o?void 0:o.layerId)||(null==o?void 0:o.id);if((null==o?void 0:o.type)===e.DataSourceTypes.GroupLayer||(null==o?void 0:o.childDataSourceJsons)){const e=yield f(o,r);return e&&a&&(e.id=a),e}const i=c.get(o.id)||(Array.isArray(null==o?void 0:o.data)?o.data[0]:null);if(!u(i))return null;const n=o.label||o.sourceLabel;return((e,t,r,o)=>{var a,i,n;const{FeatureLayer:l,Graphic:s,Field:d,jsonUtils:c}=e,u=null==t?void 0:t.layerDefinition,p=null==t?void 0:t.featureSet;if(!u)return null;const y=null===(a=null==u?void 0:u.drawingInfo)||void 0===a?void 0:a.renderer;return new l({id:o,source:(null===(i=null==p?void 0:p.features)||void 0===i?void 0:i.map(e=>s.fromJSON(e)))||[],objectIdField:null==u?void 0:u.objectIdField,fields:null===(n=null==u?void 0:u.fields)||void 0===n?void 0:n.map(e=>d.fromJSON(e)),sourceJSON:u,title:(null==u?void 0:u.name)||r,renderer:y?c.fromJSON(y):void 0})})(d,i,n,a)}))),m=y.filter(Boolean);return new o({title:(null==t?void 0:t.label)||(null==t?void 0:t.sourceLabel),layers:m})}),m=t=>i(void 0,void 0,void 0,function*(){const r=yield(0,e.loadArcGISJSAPIModules)(["esri/layers/GroupLayer","esri/layers/FeatureLayer","esri/Graphic","esri/layers/support/Field","esri/renderers/support/jsonUtils"]);return f(t.getDataSourceJson(),r)}),v=t=>i(void 0,void 0,void 0,function*(){var r,o,a,n;if(!(null===(r=null==t?void 0:t.isDataSourceSet)||void 0===r?void 0:r.call(t)))return;const s=t.getDataSourceJson();if((null==s?void 0:s.type)!==e.DataSourceTypes.GroupLayer||(null==s?void 0:s.url)||(null==s?void 0:s.itemId))return;const d=l.get(t.id)||(e=>{const t=null==e?void 0:e.childDataSourceJsons;if(!t)return null;const r=[],o=e=>{Object.values(e).forEach(e=>{if(null==e?void 0:e.childDataSourceJsons)return void o(e.childDataSourceJsons);const t=Array.isArray(null==e?void 0:e.data)?e.data[0]:null;(null==t?void 0:t.layerDefinition)&&(null==t?void 0:t.featureSet)&&r.push({layerDefinition:t.layerDefinition,featureSet:t.featureSet,popupInfo:t.popupInfo})})};return o(t),r.length?{layers:r}:null})(s),c=t;((e,t)=>{var r;null===(r=e.setItemInfo)||void 0===r||r.call(e,{type:"Feature Collection",typeKeywords:1===t?["Singlelayer"]:[]})})(c,(null===(o=null==d?void 0:d.layers)||void 0===o?void 0:o.length)||t.getChildDataSources().length);const u=yield m(t);if(!u)return;null===(n=(a=c).setJimuChildIdAsLayerId)||void 0===n||n.call(a,u,c),c.layer=u,c.createJSAPILayerByDataSource=()=>m(t).then(e=>{var t,r;return null===(r=(t=c).setJimuChildIdAsLayerId)||void 0===r||r.call(t,e,c),e});const f="__exb_kml_child_ds_hydrate_patched__",h=c;if(!h[f]&&"function"==typeof h.createChildDataSourceById){const t=h.createChildDataSourceById.bind(c);h[f]=!0,h.createChildDataSourceById=(...r)=>i(void 0,void 0,void 0,function*(){var o,a;const i=yield t(...r),n=null===(o=null==i?void 0:i.getDataSourceJson)||void 0===o?void 0:o.call(i);return(null===(a=null==i?void 0:i.isDataSourceSet)||void 0===a?void 0:a.call(i))&&(null==n?void 0:n.type)===e.DataSourceTypes.GroupLayer&&!(null==n?void 0:n.url)&&!(null==n?void 0:n.itemId)?(yield v(i),p(i)):y(i),p(c),i})}});var h=function(e,t,r,o){return new(r||(r=Promise))(function(a,i){function n(e){try{s(o.next(e))}catch(e){i(e)}}function l(e){try{s(o.throw(e))}catch(e){i(e)}}function s(e){var t;e.done?a(e.value):(t=e.value,t instanceof r?t:new r(function(e){e(t)})).then(n,l)}s((o=o.apply(e,t||[])).next())})};function S(t){return e.DataSourceManager.getInstance().getDataSource(t)}function g(t,r,o){const a=new e.DataSourcesChangeMessage(t,r,o);e.MessageManager.getInstance().publishMessage(a)}const b=(t,r)=>t.map(t=>{const o=Object.assign({},t.dataSourceJson);return o.disableExport=r.disableExport,o.disableExport||(o.exportOptions={formats:Object.values(e.ExportFormat).filter(e=>{var t;return!(null===(t=r.notAllowedExportFormat)||void 0===t?void 0:t.includes(e))})}),Object.assign(Object.assign({},t),{dataSourceJson:o})}),x=t=>{var r;const o=t.getDataSourceJson(),a=null===(r=t.getAllChildDataSources)||void 0===r?void 0:r.call(t);(null==a?void 0:a.length)>0&&a.forEach(t=>{const r=t.getDataSourceJson(),a=("function"==typeof(null==r?void 0:r.without)?r.without("data"):r).set("disableExport",o.disableExport).set("exportOptions",o.exportOptions);e.DataSourceManager.getInstance().updateDataSourceByDataSourceJson(t,a)})};function w(t,r,a){return h(this,arguments,void 0,function*(t,r,a,i=!0){if(!t||0===t.length)return Promise.resolve([]);let s,d,y,f,m;if(t.some(e=>e.restLayer)){const t=yield(0,e.loadArcGISJSAPIModules)(["esri/layers/FeatureLayer","esri/Graphic","esri/layers/support/Field","esri/renderers/support/jsonUtils"]);s=t[0],d=t[1],y=t[2],f=t[3]}const S=b(t,a);S.some(e=>o(e.dataSourceJson))&&(m=yield(0,e.loadArcGISJSAPIModule)("esri/layers/WMTSLayer"));const w=[],I=S.map(t=>{var r,a,i,p,v,h,S;if(t.restLayer&&s&&d&&y&&f){const o=null===(a=null===(r=t.restLayer.layerDefinition)||void 0===r?void 0:r.drawingInfo)||void 0===a?void 0:a.renderer,n={id:t.dataSourceJson.id,dataSourceJson:(0,e.Immutable)(t.dataSourceJson),layer:new s({source:(null===(p=null===(i=t.restLayer.featureSet)||void 0===i?void 0:i.features)||void 0===p?void 0:p.map(e=>d.fromJSON(e)))||[],objectIdField:null===(v=t.restLayer.layerDefinition)||void 0===v?void 0:v.objectIdField,fields:null===(S=null===(h=t.restLayer.layerDefinition)||void 0===h?void 0:h.fields)||void 0===S?void 0:S.map(e=>y.fromJSON(e)),sourceJSON:t.restLayer.layerDefinition,title:t.dataSourceJson.label||t.dataSourceJson.sourceLabel,renderer:o?f.fromJSON(o):void 0})};return w.push(n),n}const g=t.dataSourceJson,{dataSourceJson:b,itemData:x}=(e=>{const t=null==e?void 0:e.childDataSourceJsons;if(!t)return{dataSourceJson:e,itemData:null};const r=[],o=e=>{const t={};return Object.keys(e).forEach(a=>{const i=e[a];if(null==i?void 0:i.childDataSourceJsons)return void(t[a]=Object.assign(Object.assign({},i),{childDataSourceJsons:o(i.childDataSourceJsons)}));const l=Array.isArray(null==i?void 0:i.data)?i.data[0]:null;if(u(l)&&(r.push({layerDefinition:l.layerDefinition,featureSet:l.featureSet,popupInfo:l.popupInfo}),(null==i?void 0:i.id)&&c.set(i.id,l)),i){const{data:e}=i,r=n(i,["data"]);t[a]=r}}),t},a=o(t);if(!r.length)return{dataSourceJson:e,itemData:null};const i={layers:r};return(null==e?void 0:e.id)&&l.set(e.id,i),{dataSourceJson:Object.assign(Object.assign({},e),{childDataSourceJsons:a}),itemData:i}})(g),I=m&&o(b)?((e,t)=>new e({url:t.url,title:t.label||t.sourceLabel,activeLayer:{id:t.wmtsLayerId,tileMatrixSetId:t.wmtsTileMatrixSetId}}))(m,b):null;return{id:b.id,dataSourceJson:(0,e.Immutable)(b),itemData:x,layer:I}});return yield Promise.allSettled(w.filter(e=>e.layer).map(e=>h(this,void 0,void 0,function*(){var t;const r=null===(t=e.layer.sourceJSON)||void 0===t?void 0:t.capabilities;r&&(yield e.layer.load(),e.layer.sourceJSON.capabilities=r)}))),Promise.allSettled(I.map(t=>h(this,void 0,void 0,function*(){const r=yield e.DataSourceManager.getInstance().createDataSource(t),o=t.dataSourceJson;return(null==o?void 0:o.type)===e.DataSourceTypes.GroupLayer&&(null==o?void 0:o.childDataSourceJsons)&&!(null==o?void 0:o.url)&&!(null==o?void 0:o.itemId)&&(yield v(r)),r.isDataSourceSet()&&!r.areChildDataSourcesCreated()&&(yield r.childDataSourcesReady()),r}))).then(e=>e.filter(e=>"fulfilled"===e.status).map(e=>e.value)).then(o=>h(this,void 0,void 0,function*(){return o.forEach(e=>{p(e)}),yield Promise.allSettled(o.map(e=>v(e))),o.forEach(e=>{x(e)}),i&&o.length>0&&g(r,e.DataSourcesChangeType.Create,o),o.length<t.length?Promise.reject(new Error("Failed to create some data source.")):o}))})}function I(t){return h(this,void 0,void 0,function*(){return t&&0!==t.length?Promise.resolve().then(()=>{t.forEach(t=>{const r=S(t.dataSourceJson.id);r&&(e.DataSourceManager.getInstance().updateDataSourceByDataSourceJson(r,(0,e.Immutable)(t.dataSourceJson)),x(r))})}):Promise.resolve()})}function T(e,t){return`add-data-${e}-${t}-${(new Date).getTime()}`}function D(t,r){return h(this,void 0,void 0,function*(){var o,a,i,n;if(1===((null==r?void 0:r.layers)||[]).concat((null==r?void 0:r.tables)||[]).length&&(1===(null===(o=null==r?void 0:r.layers)||void 0===o?void 0:o.length)&&(null===(i=null===(a=null==r?void 0:r.layers)||void 0===a?void 0:a[0])||void 0===i?void 0:i.type)===e.SupportedLayerServiceTypes.FeatureLayer||1===(null===(n=null==r?void 0:r.tables)||void 0===n?void 0:n.length))){const o=function(e,t){var r;return`${e}/${(null===(r=((null==t?void 0:t.layers)||[]).concat((null==t?void 0:t.tables)||[])[0])||void 0===r?void 0:r.id)||0}`}(t,r);return{url:o,layerDefinition:yield e.ServiceManager.getInstance().fetchServiceInfo(o).then(e=>e.definition)}}return null})}s(14321);var L=function(e,t,r,o){return new(r||(r=Promise))(function(a,i){function n(e){try{s(o.next(e))}catch(e){i(e)}}function l(e){try{s(o.throw(e))}catch(e){i(e)}}function s(e){var t;e.done?a(e.value):(t=e.value,t instanceof r?t:new r(function(e){e(t)})).then(n,l)}s((o=o.apply(e,t||[])).next())})};const M=e.dataSourceUtils.dataSourceJsonCreator,{useMemo:A,useState:U}=e.React,{useSelector:j}=e.ReactRedux,C=(0,e.Immutable)([e.SupportedItemTypes.FeatureService,e.SupportedItemTypes.MapService,e.SupportedItemTypes.SceneService,e.SupportedItemTypes.KnowledgeGraphLayer,e.SupportedItemTypes.FeatureCollection,e.SupportedItemTypes.ImageService,e.SupportedItemTypes.VectorTileService,e.SupportedItemTypes.CSV,e.SupportedItemTypes.GeoJSON,e.SupportedItemTypes.KML,e.SupportedItemTypes.WFS,e.SupportedItemTypes.WMS,e.SupportedItemTypes.WMTS,e.SupportedItemTypes.GroupLayer]);function J(t,r){return L(this,void 0,void 0,function*(){var o,a,i;try{if(!r)return Promise.resolve(null);if(r.type===e.SupportedItemTypes.FeatureService&&r.url&&/^(http(s)?:)?\/\//.test(r.url)){const n=r.url.split("?")[0].replace(/^http:/,"https:").replace(/\/$/,""),l=yield e.ServiceManager.getInstance().fetchServiceInfo(n).then(e=>e.definition);let s,d;const c={itemId:r.id,portalUrl:r.portalUrl};if(e.dataSourceUtils.isSupportedSingleArcGISLayerService(r.url))s=r.url,d=l;else{const e=((null==l?void 0:l.layers)||[]).concat((null==l?void 0:l.tables)||[]),t=yield D(n,l);t&&(s=t.url,d=t.layerDefinition,c.sourceLabel=r.title||(null===(o=e[0])||void 0===o?void 0:o.name))}if(s&&d)return null===(i=null===(a=M.createDataSourceJsonByLayerDefinition(t,d,s))||void 0===a?void 0:a.merge(c))||void 0===i?void 0:i.asMutable({deep:!0})}return Promise.resolve(M.createDataSourceJsonByItemInfo(t,r,r.portalUrl).asMutable({deep:!0}))}catch(e){return console.error("Failed to create data source",e),Promise.resolve(null)}})}e.css`
  position: relative;
`;var O=function(e,t,r,o){return new(r||(r=Promise))(function(a,i){function n(e){try{s(o.next(e))}catch(e){i(e)}}function l(e){try{s(o.throw(e))}catch(e){i(e)}}function s(e){var t;e.done?a(e.value):(t=e.value,t instanceof r?t:new r(function(e){e(t)})).then(n,l)}s((o=o.apply(e,t||[])).next())})};const F=t=>{var r,o,a;return null===(a=null===(o=null===(r=(0,e.getAppStore)().getState().appConfig)||void 0===r?void 0:r.widgets)||void 0===o?void 0:o[t])||void 0===a?void 0:a.config},R=t=>{var r,o,a;return(null===(a=null===(o=null===(r=(0,e.getAppStore)().getState().appConfig)||void 0===r?void 0:r.widgets)||void 0===o?void 0:o[t])||void 0===a?void 0:a.label)||"Add Data"},W=t=>e.MutableStoreManager.getInstance().getStateValue([t,"multiDataOptions"])||[],$=(t,r)=>{e.MutableStoreManager.getInstance().updateStateValue(t,"multiDataOptions",r)},P=e=>e.length>0?Math.max(...e.map(e=>e.order))+1:0,E=e=>({status:"failed",description:e}),N=e=>e.dataSourceJson.label||e.dataSourceJson.sourceLabel||e.dataSourceJson.id,G=(t,r)=>({status:"completed",description:r,output:{type:e.OutputType.DATA_SOURCE,payload:t.dataSourceJson.id}}),B=e=>({addedData:W(e).map(e=>({dataSourceId:e.dataSourceJson.id,label:N(e)}))}),_=(t,r)=>O(void 0,void 0,void 0,function*(){var o;if(null===(o=window.jimuConfig)||void 0===o?void 0:o.isInBuilder)return;const a=new e.indexedDBUtils.IndexedDBCache(t,"add-data","added-data");try{yield a.init(),yield a.put(r.dataSourceJson.id,r)}catch(e){console.warn("Failed to persist Add Data AI action state.",e)}finally{a.close()}}),k=(t,r)=>O(void 0,void 0,void 0,function*(){var o;if(null===(o=window.jimuConfig)||void 0===o?void 0:o.isInBuilder)return;const a=new e.indexedDBUtils.IndexedDBCache(t,"add-data","added-data");try{yield a.init(),yield a.delete(r)}catch(e){console.warn("Failed to remove persisted Add Data AI action state.",e)}finally{a.close()}}),z=(e,t,r)=>O(void 0,void 0,void 0,function*(){S(r.dataSourceJson.id)||(yield w([r],e,t))}),V=(e,t,r)=>O(void 0,void 0,void 0,function*(){return yield z(e,t,r),$(e,W(e).concat(r)),yield _(e,r),G(r,`Added ${N(r)} to ${R(e)}.`)});var q=function(e,t,r,o){return new(r||(r=Promise))(function(a,i){function n(e){try{s(o.next(e))}catch(e){i(e)}}function l(e){try{s(o.throw(e))}catch(e){i(e)}}function s(e){var t;e.done?a(e.value):(t=e.value,t instanceof r?t:new r(function(e){e(t)})).then(n,l)}s((o=o.apply(e,t||[])).next())})};const K=(e,t,r)=>q(void 0,void 0,void 0,function*(){const o=W(e).find(e=>e.dataSourceJson.itemId===r);if(!o)return null;try{return yield z(e,t,o),G(o,`${N(o)} is already added to ${R(e)}.`)}catch(e){return console.error("Failed to restore existing Add Data source.",e),E(`Failed to restore portal item ${r}.`)}}),H=(e,t,o)=>q(void 0,void 0,void 0,function*(){const a=yield K(e,t,o.id);if(a)return a;if(!C.some(e=>e===o.type))return E(`Portal item ${o.id} has unsupported type ${o.type||"unknown"}.`);if(!((e,t)=>{const o=t.displayedItemTypeCategories;if(!o)return!0;const a=new Set((e.typeKeywords||[]).map(e=>e.toLowerCase())),i=e=>a.has(e.toLowerCase());return o.some(t=>{switch(t){case r.ItemTypeCategory.KnowledgeGraph:return"Knowledge Graph Layer"===e.type;case r.ItemTypeCategory.FeatureLayer:return["Feature Collection","Feature Service","WFS"].includes(e.type)&&!i("Table");case r.ItemTypeCategory.TileLayer:return["WMTS","Map Service","Vector Tile Service"].includes(e.type)&&(i("Hosted")||i("Tiled"));case r.ItemTypeCategory.MapImageLayer:return["Map Service","WMS"].includes(e.type)&&!i("Hosted")&&!i("Tiled")&&"Web Map"!==e.type&&"Web Mapping Application"!==e.type&&"Shapefile"!==e.type;case r.ItemTypeCategory.ImageryLayer:return"Image Service"===e.type&&!i("Elevation 3D Layer")&&!i("Tiled Imagery");case r.ItemTypeCategory.SceneLayer:return"Scene Service"===e.type;case r.ItemTypeCategory.TiledImageryLayer:return"Image Service"===e.type&&i("Tiled Imagery");case r.ItemTypeCategory.ElevationLayer:return"Image Service"===e.type&&i("Elevation 3D Layer");case r.ItemTypeCategory.Table:return i("Table");case r.ItemTypeCategory.LayerFiles:return["CSV","Shapefile","GeoJson"].includes(e.type)&&!i("Explorer Maps")&&!i("Map Documents");case r.ItemTypeCategory.GroupLayer:return["Group Layer","Feature Collection"].includes(e.type)&&!i("Singlelayer");case r.ItemTypeCategory.OrientedImageryLayer:return"Feature Service"===e.type&&i("OrientedImageryLayer");default:return!1}})})(o,t))return E(`Portal item ${o.id} is excluded by this Add Data widget's selected data types.`);try{const r=W(e),a=P(r),i=yield J(T(e,a),o);return i?yield V(e,t,{dataSourceJson:i,order:a}):E(`Could not create a data source from portal item ${o.id}.`)}catch(e){return console.error("Failed to add portal item.",e),E(`Failed to add portal item ${o.id}.`)}});var Z=s(44501);const X=Z.zod.object({itemId:Z.zod.string().trim().min(1).describe("The exact portal item ID to add.")}).strict(),Q=Z.zod.object({}).strict(),Y=Z.zod.object({url:Z.zod.string().trim().min(1).describe("The exact user-provided URL to add. Do not invent or substitute a URL.")}).strict(),ee=Z.zod.object({dataSourceId:Z.zod.string().trim().min(1).describe("The exact data source ID of data added by this Add Data widget."),newLabel:Z.zod.string().trim().min(1).describe("The new non-empty label for the added data.")}).strict(),te=Z.zod.object({dataSourceId:Z.zod.string().trim().min(1).describe("The exact data source ID of data added by this Add Data widget.")}).strict();var re=function(e,t,r,o){return new(r||(r=Promise))(function(a,i){function n(e){try{s(o.next(e))}catch(e){i(e)}}function l(e){try{s(o.throw(e))}catch(e){i(e)}}function s(e){var t;e.done?a(e.value):(t=e.value,t instanceof r?t:new r(function(e){e(t)})).then(n,l)}s((o=o.apply(e,t||[])).next())})};const oe=(t,r)=>re(void 0,void 0,void 0,function*(){const o=yield e.requestUtils.requestWrapper(r,o=>e.esri.restPortal.getItem(t,{portal:e.portalUrlUtils.getPortalRestUrl(r),authentication:o}));return o?Object.assign(Object.assign({},o),{portalUrl:r}):null});function ae(t,r){return re(this,void 0,void 0,function*(){const o=F(t);if(!o)return E(`Could not find configuration for Add Data widget ${t}.`);const a=r.itemId.trim(),i=yield K(t,o,a);if(i)return i;const n=(0,e.getAppStore)().getState().portalUrl;if(!n)return E("The current portal URL is unavailable.");try{const e=yield oe(a,n);return e?yield H(t,o,e):E(`Could not find portal item ${a}.`)}catch(e){return console.error("Failed to add data by item ID.",e),E(`Failed to add portal item ${a}.`)}})}ae.schema=X,ae.description=(e,t)=>`Create one additional runtime data source in ${t} from a previously unavailable portal item, using the exact item ID supplied by the user. Do not use this action to add or re-add an existing data source as a map layer; use the Map widget's addToMap action instead.`;s(48407);s(12004);s(82809);e.css`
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
`;const{useState:ie,useMemo:ne,useRef:le,useEffect:se,useCallback:de}=e.React;e.css`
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
`;const{useState:ce,useMemo:ue,useRef:pe,useEffect:ye,useCallback:fe}=e.React;e.css`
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
`;const{useState:me,useMemo:ve,useRef:he,useEffect:Se,useCallback:ge}=e.React;e.css`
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
`;var be=function(e,t,r,o){return new(r||(r=Promise))(function(a,i){function n(e){try{s(o.next(e))}catch(e){i(e)}}function l(e){try{s(o.throw(e))}catch(e){i(e)}}function s(e){var t;e.done?a(e.value):(t=e.value,t instanceof r?t:new r(function(e){e(t)})).then(n,l)}s((o=o.apply(e,t||[])).next())})};const xe=e.dataSourceUtils.dataSourceJsonCreator;var we;!function(e){e.NotSupportedType="addDataErrorNotSupported",e.FailedToFetch="invalidResourceItem",e.CannotBeAdded="cannotBeAddedError"}(we||(we={}));const{useState:Ie,useMemo:Te,useRef:De,useEffect:Le,useCallback:Me}=e.React;var Ae;!function(e){e.ArcGISWebService="arcgisUrl",e.WMS="wmsUrl",e.WMTS="wmtsUrl",e.WFS="wfsUrl",e.KML="kmlUrl",e.CSV="csvUrl",e.GeoJSON="geojsonUrl"}(Ae||(Ae={}));Ae.ArcGISWebService,Ae.WMS,Ae.WMTS,Ae.WFS,Ae.KML,Ae.CSV,Ae.GeoJSON;function Ue(t,r){if(!t||!r)return!0;const o=je(t);return!!o&&(r!==Ae.ArcGISWebService?/^https:\/\//.test(o):e.dataSourceUtils.isSupportedArcGISService(o)||Ce(o))}function je(e){var t;return null!==(t=null==e?void 0:e.trim())&&void 0!==t?t:""}function Ce(e){return!(!e||!/^https:\/\//.test(e))&&/\/content\/items\/.+\/resources\/styles\/root.json/.test(e)}const Je={[Ae.CSV]:e.DataSourceTypes.CSV,[Ae.GeoJSON]:e.DataSourceTypes.GeoJSON,[Ae.KML]:e.DataSourceTypes.KML,[Ae.WFS]:e.DataSourceTypes.WFS,[Ae.WMS]:e.DataSourceTypes.WMS,[Ae.WMTS]:e.DataSourceTypes.WMTS};function Oe(t,r,o,i){return be(this,void 0,void 0,function*(){const n=je(r);if(!n||!o)return Promise.reject(new Error("Need URL."));if(r=n.replace(/^http:/,"https:"),Object.keys(Je).some(e=>e===o)){const e=o===Ae.WFS?i:null,n={id:t,type:Je[o],sourceLabel:(null==e?void 0:e.layerName)||r.split("?")[0].split("/").filter(e=>!!e).reverse()[0],url:r,query:null==e?void 0:e.query,layerId:null==i?void 0:i.layerId};return o===Ae.WMTS&&(null==i?void 0:i.wmtsLayerId)&&(null==i?void 0:i.wmtsTileMatrixSetId)?a(n,i):n}return o===Ae.ArcGISWebService?Ce(r=r.split("?")[0])?function(t,r){return be(this,void 0,void 0,function*(){if(!t||!r)return Promise.reject(new Error(we.NotSupportedType));const o=t.match(new RegExp("(?<portalUrl>.+)content/items/.+/resources/styles/root.json")).groups.portalUrl,a=t.match(new RegExp(".+/content/items/(?<itemId>.+)/resources/styles/root.json")).groups.itemId,i=yield e.requestUtils.requestWrapper(o,t=>e.esri.restPortal.getItem(a,{portal:o,authentication:t}));return"Vector Tile Service"!==i.type?Promise.reject(new Error(we.NotSupportedType)):{id:r,type:e.DataSourceTypes.VectorTileService,sourceLabel:i.title,url:t,itemId:a,portalUrl:o.replace("/sharing/rest/","")}})}(r,t):function(t,r){return be(this,void 0,void 0,function*(){if(!t||!r)return Promise.reject(new Error(we.NotSupportedType));const o=yield e.ServiceManager.getInstance().fetchServiceInfo(t).then(e=>e.definition);let a=t,i=o;if(e.dataSourceUtils.isSupportedWholeArcGISService(t)&&xe.getDataSourceTypeFromArcGISWholeServiceUrl(t)===e.DataSourceTypes.FeatureService){const e=t.split("?")[0].replace(/^http:/,"https:").replace(/\/$/,""),r=yield D(e,o);r&&(a=r.url,i=r.layerDefinition)}return function(e,t,r){var o;const a=null===(o=xe.createDataSourceJsonByLayerDefinition(e,r,t))||void 0===o?void 0:o.asMutable({deep:!0});if(a)return a;throw new Error(we.FailedToFetch)}(r,a,i)})}(r,t):Promise.reject(new Error(we.NotSupportedType))})}e.css`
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
`;const Fe=e=>e===Ae.WFS||e===Ae.WMS||e===Ae.WMTS,Re=e=>{if(!e||"object"!=typeof e)return!1;const t=e;return"wmtsLayer"===t.stage&&t.urlType===Ae.WMTS&&(!0===t.cancelled||"string"==typeof t.wmtsLayerId&&!!t.wmtsLayerId)},We=e=>{if(!e||"object"!=typeof e)return!1;const t=e;return"wmtsTileMatrixSet"===t.stage&&t.urlType===Ae.WMTS&&"string"==typeof t.wmtsLayerId&&!!t.wmtsLayerId},$e=e=>!!e&&"object"==typeof e&&"urlType"===e.stage&&(e=>"string"==typeof e&&Object.values(Ae).includes(e))(e.urlType),Pe=e=>!!e&&"object"==typeof e&&"serviceLayer"===e.stage&&Fe(e.urlType),Ee=(e,t)=>{if(!e||"object"!=typeof e)return!1;const r=e;if(r.serviceType!==t)return!1;switch(t){case Ae.WFS:return"string"==typeof r.layerName&&!!r.layerName&&"number"==typeof r.maxRecordCount&&Number.isFinite(r.maxRecordCount);case Ae.WMS:return"string"==typeof r.layerId&&!!r.layerId;case Ae.WMTS:return"string"==typeof r.wmtsLayerId&&!!r.wmtsLayerId&&"string"==typeof r.wmtsTileMatrixSetId&&!!r.wmtsTileMatrixSetId}return!1};var Ne=function(e,t,r,o){return new(r||(r=Promise))(function(a,i){function n(e){try{s(o.next(e))}catch(e){i(e)}}function l(e){try{s(o.throw(e))}catch(e){i(e)}}function s(e){var t;e.done?a(e.value):(t=e.value,t instanceof r?t:new r(function(e){e(t)})).then(n,l)}s((o=o.apply(e,t||[])).next())})};const Ge=(e,t)=>{const r=je(e).replace(/^http:/,"https:").replace(/\/$/,"");return t===Ae.ArcGISWebService?r.split("?")[0]:r},Be=(e,t)=>`${e}:addDataByUrl:${t}:urlType`,_e=(e,t,r)=>`${e}:addDataByUrl:${t}:serviceLayer:${r}`,ke=(e,t,r)=>`${e}:addDataByUrl:${t}:wmtsTileMatrixSet:${encodeURIComponent(r)}`,ze=(e,t)=>{const r={id:e,agentId:"aiActions",render:{name:"add-data",uri:"widgets/common/add-data/",params:Object.assign({},t)}};return new Z.NodeInterrupt(r)},Ve=(e,t,r)=>W(e).find(e=>((e,t,r)=>{const o=Ge(e,r),a=Ge(t,r);return!!o&&o===a})(e.dataSourceJson.url,t,r)),qe=(e,t,r)=>Ne(void 0,void 0,void 0,function*(){try{return yield z(e,t,r),G(r,`${N(r)} is already added to ${R(e)}.`)}catch(e){return console.error("Failed to restore existing Add Data source.",e),E("Failed to restore the existing data source from the provided URL.")}});function Ke(t,r,o){return Ne(this,void 0,void 0,function*(){var a,i;const n=F(t);if(!n)return E(`Could not find configuration for Add Data widget ${t}.`);const l=je(r.url),s=Be(t,l),d=null==o?void 0:o.humanInput;if(!d){const e=Ve(t,l);if(e)return yield qe(t,n,e);throw ze(s,{type:"urlTypeSelector",url:l})}let c,u;if(d.id===s){if("urlType"===(null===(a=d.payload)||void 0===a?void 0:a.stage)&&(null===(i=d.payload)||void 0===i?void 0:i.cancelled))return{status:"completed",description:"Cancelled adding data from the provided URL."};if(!$e(d.payload))return E("Select a data type for the provided URL before adding it.");if(c=d.payload.urlType,!Ue(l,c))return E(`The URL is not valid for the selected ${c.replace("Url","")} data type.`);const e=Ve(t,l,c);if(e)return yield qe(t,n,e);if(Fe(c))throw ze(_e(t,l,c),{type:"serviceLayerSelector",serviceType:c,url:l})}else{const e=d.payload;if(Re(e)){if(d.id!==_e(t,l,Ae.WMTS))throw ze(s,{type:"urlTypeSelector",url:l});if(e.cancelled)return{status:"completed",description:"Cancelled adding data from the provided URL."};if(!Ue(l,Ae.WMTS)||!e.wmtsLayerId)return E("The WMTS layer selection is invalid.");throw ze(ke(t,l,e.wmtsLayerId),{type:"wmtsTileMatrixSetSelector",url:l,wmtsLayerId:e.wmtsLayerId})}const r=We(e);if(!Pe(e)&&!r)throw ze(s,{type:"urlTypeSelector",url:l});c=e.urlType;const o=r?ke(t,l,e.wmtsLayerId):_e(t,l,c);if(d.id!==o)throw ze(s,{type:"urlTypeSelector",url:l});if(e.cancelled)return{status:"completed",description:"Cancelled adding data from the provided URL."};if(!Ue(l,c))return E(`The URL is not valid for the selected ${c.replace("Url","")} data type.`);const a=Ve(t,l,c);if(a)return yield qe(t,n,a);const i=e.selection;if(!Ee(i,c))return E(`The ${c.replace("Url","").toUpperCase()} layer selection is invalid.`);if(r&&(i.serviceType!==Ae.WMTS||i.wmtsLayerId!==e.wmtsLayerId))return E("The WMTS matrix set does not belong to the selected layer.");if(i.serviceType===Ae.WFS){const e="wfs-laye-option";u={layerName:i.layerName,maxRecordCount:i.maxRecordCount,query:{id:e,label:e,maximum:i.maxRecordCount}}}else u=i.serviceType===Ae.WMS?{layerId:i.layerId}:i}try{const r=W(t),o=P(r),a=yield Oe(T(t,o),l,c,u);return a?a.type===e.DataSourceTypes.GroupLayer?E(`The URL resolves to group layer ${a.sourceLabel||a.id}, which cannot be added by URL.`):yield V(t,n,{dataSourceJson:a,order:o}):E("Could not create a data source from the provided URL.")}catch(e){return console.error("Failed to add data by URL.",e),E("Failed to add data from the provided URL.")}})}Ke.schema=Y,Ke.description=(e,t)=>`To add data by URL to ${t}, call this action with just the user-provided URL.`;var He=function(e,t,r,o){return new(r||(r=Promise))(function(a,i){function n(e){try{s(o.next(e))}catch(e){i(e)}}function l(e){try{s(o.throw(e))}catch(e){i(e)}}function s(e){var t;e.done?a(e.value):(t=e.value,t instanceof r?t:new r(function(e){e(t)})).then(n,l)}s((o=o.apply(e,t||[])).next())})};function Ze(t,r){return He(this,void 0,void 0,function*(){const o=r.dataSourceId.trim(),a=W(t),i=a.find(e=>e.dataSourceJson.id===o);if(!i)return yield k(t,o),{status:"completed",description:`Data source ${o} is already absent from ${R(t)}.`};const n=S(o);return $(t,a.filter(e=>e.dataSourceJson.id!==o)),yield k(t,o),n&&g(t,e.DataSourcesChangeType.Remove,[n]),{status:"completed",description:n?`Removed ${N(i)} from ${R(t)}.`:`Removed ${N(i)} from ${R(t)}; its runtime data source was already absent.`}})}Ze.schema=te,Ze.description=(e,t)=>`Remove one entry from ${t}, including its persisted Add Data state and widget-level data-source association. This action is idempotent: a missing entry or runtime data source is already removed and completes successfully. Do not use this action to remove a layer from a map. For a dynamically added map layer, use the Map widget's removeRuntimeLayers action with the data source ID from context.`;var Xe=function(e,t,r,o){return new(r||(r=Promise))(function(a,i){function n(e){try{s(o.next(e))}catch(e){i(e)}}function l(e){try{s(o.throw(e))}catch(e){i(e)}}function s(e){var t;e.done?a(e.value):(t=e.value,t instanceof r?t:new r(function(e){e(t)})).then(n,l)}s((o=o.apply(e,t||[])).next())})};function Qe(e,t){return Xe(this,void 0,void 0,function*(){const r=t.dataSourceId.trim(),o=W(e).find(e=>e.dataSourceJson.id===r);if(!o)return E(`Could not find data source ${r} in ${R(e)}.`);const a=Object.assign(Object.assign({},o),{dataSourceJson:Object.assign(Object.assign({},o.dataSourceJson),{label:t.newLabel.trim()})});try{return yield I([a]),$(e,W(e).map(e=>e.dataSourceJson.id===r?a:e)),yield _(e,a),G(a,`Renamed ${r} to ${a.dataSourceJson.label}.`)}catch(e){return console.error("Failed to rename Add Data source.",e),E(`Failed to rename data source ${r}.`)}})}Qe.schema=ee,Qe.description=(e,t)=>`Rename one data source that was added by ${t}. Use the exact data source ID from context.`;var Ye=function(e,t,r,o){return new(r||(r=Promise))(function(a,i){function n(e){try{s(o.next(e))}catch(e){i(e)}}function l(e){try{s(o.throw(e))}catch(e){i(e)}}function s(e){var t;e.done?a(e.value):(t=e.value,t instanceof r?t:new r(function(e){e(t)})).then(n,l)}s((o=o.apply(e,t||[])).next())})};const et=e=>`${e}:searchAndAddData:itemSelector`,tt=e=>{const t={id:et(e),agentId:"aiActions",render:{name:Z.HumanInputNames.ItemSelector,params:{description:"Select one portal item to add.",search:"",isMultiple:!1,itemTypes:C.asMutable()}}};return new Z.NodeInterrupt(t)},rt=e=>{var t;const r=(e=>{var t;return null!==(t=null==e?void 0:e.payload)&&void 0!==t?t:e})(e),o=null!==(t=null==r?void 0:r.selectedItem)&&void 0!==t?t:Array.isArray(null==r?void 0:r.selectedItems)?r.selectedItems[0]:null;if(!o||"object"!=typeof o)return null;const a=o;return"string"==typeof a.id&&a.id&&"string"==typeof a.type&&a.type&&"string"==typeof a.portalUrl&&a.portalUrl?a:null};function ot(e,t,r){return Ye(this,void 0,void 0,function*(){const t=F(e);if(!t)return E(`Could not find configuration for Add Data widget ${e}.`);const o=null==r?void 0:r.humanInput;if(!o||o.id!==et(e))throw tt(e);const a=rt(o.payload);return a?yield H(e,t,a):E("Select one valid portal item before adding it.")})}ot.schema=Q,ot.description=(e,t)=>`Open a blank portal item selector so the user can enter search terms and select one item to add to ${t} as a runtime data source. Use this action when the requested portal item is not already available and the user has not supplied an exact item ID or URL. This can be the first step of a compound request such as finding a feature layer and adding it to a map; after this action, use the Map widget's addToMap action with the resulting data source. If the requested data source already exists, use addToMap directly instead.`;const at=(r,o)=>{const a=`_ai_action_${o}_label`;return e.i18n.getIntl(r,"runtime").formatMessage({id:a,defaultMessage:t[a]})};function it(e){return B(e)}function nt(t){const r=F(t);if(!r)return[];const o=R(t),a=[];return r.disableAddBySearch||(a.push({name:"addDataByItemId",label:at(t,"addDataByItemId"),description:ae.description(t,o),fn:ae}),a.push({name:"searchAndAddData",label:at(t,"searchAndAddData"),description:ot.description(t,o),fn:ot})),r.disableAddByUrl||a.push({name:"addDataByUrl",label:at(t,"addDataByUrl"),description:Ke.description(t,o),fn:Ke}),r.disableRenaming||a.push({name:"renameAddedData",label:at(t,"renameAddedData"),description:Qe.description(t,o),fn:Qe,useContext:[e.AIContext.DataSource]}),a.push({name:"removeData",label:at(t,"removeData"),description:Ze.description(t,o),fn:Ze,useContext:[e.AIContext.DataSource]}),a}})(),d})())}}});