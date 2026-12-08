System.register(["jimu-core","jimu-core/emotion","jimu-for-builder","jimu-layouts/layout-runtime","jimu-theme","jimu-ui","jimu-ui/advanced/data-source-selector","jimu-ui/advanced/setting-components","jimu-ui/basic/list-tree","jimu-ui/basic/sql-expression-runtime"],function(e,t){var a={},o={},i={},s={},n={},r={},l={},c={},d={},u={};return{setters:[function(e){a.BrowserSizeMode=e.BrowserSizeMode,a.ClauseLogic=e.ClauseLogic,a.ContainerType=e.ContainerType,a.DataSourceComponent=e.DataSourceComponent,a.DataSourceManager=e.DataSourceManager,a.DataSourceTypes=e.DataSourceTypes,a.ErrorBoundary=e.ErrorBoundary,a.Immutable=e.Immutable,a.JimuFieldType=e.JimuFieldType,a.LayoutItemType=e.LayoutItemType,a.MessageActionConnectionType=e.MessageActionConnectionType,a.MessageCarryData=e.MessageCarryData,a.MessageType=e.MessageType,a.PageType=e.PageType,a.React=e.React,a.ReactRedux=e.ReactRedux,a.SqlExpressionMode=e.SqlExpressionMode,a.appConfigUtils=e.appConfigUtils,a.classNames=e.classNames,a.css=e.css,a.dataSourceUtils=e.dataSourceUtils,a.defaultMessages=e.defaultMessages,a.focusElementInKeyboardMode=e.focusElementInKeyboardMode,a.getAppStore=e.getAppStore,a.getMessageTypeLabel=e.getMessageTypeLabel,a.hooks=e.hooks,a.i18n=e.i18n,a.moduleLoader=e.moduleLoader,a.polished=e.polished,a.version=e.version},function(e){o.jsx=e.jsx,o.jsxs=e.jsxs},function(e){i.AppMessageManager=e.AppMessageManager,i.MessageActionGraph=e.MessageActionGraph,i.defaultMessages=e.defaultMessages,i.getAppConfigAction=e.getAppConfigAction},function(e){s.searchUtils=e.searchUtils},function(e){n.getTheme=e.getTheme,n.withTheme=e.withTheme},function(e){r.AdvancedSelect=e.AdvancedSelect,r.Button=e.Button,r.ButtonGroup=e.ButtonGroup,r.Checkbox=e.Checkbox,r.Dropdown=e.Dropdown,r.DropdownButton=e.DropdownButton,r.DropdownItem=e.DropdownItem,r.DropdownMenu=e.DropdownMenu,r.Icon=e.Icon,r.Label=e.Label,r.Modal=e.Modal,r.ModalBody=e.ModalBody,r.ModalFooter=e.ModalFooter,r.ModalHeader=e.ModalHeader,r.PanelHeader=e.PanelHeader,r.Radio=e.Radio,r.Select=e.Select,r.Switch=e.Switch,r.Tooltip=e.Tooltip,r.defaultMessages=e.defaultMessages},function(e){l.DataSourceSelector=e.DataSourceSelector},function(e){c.MessageActionDataSelector=e.MessageActionDataSelector,c.SettingRow=e.SettingRow,c.SettingSection=e.SettingSection,c.SidePopper=e.SidePopper},function(e){d.List=e.List,d.TreeItemActionType=e.TreeItemActionType},function(e){u.getJimuFieldNamesBySqlExpression=e.getJimuFieldNamesBySqlExpression}],execute:function(){e((()=>{var e={62573(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" fill-rule="evenodd" d="M1 3a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H8.5v1.5H12a.5.5 0 0 1 0 1H4a.5.5 0 0 1 0-1h3.5V12H3a2 2 0 0 1-2-2zm2-1h10a1 1 0 0 1 1 1v5.5H2V3a1 1 0 0 1 1-1M2 9.5v.5a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-.5z" clip-rule="evenodd"></path></svg>'},30937(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" fill-rule="evenodd" d="M4.974 2.078c.311-.36.75-.578 1.226-.578h3.6c.476 0 .915.219 1.226.578a2 2 0 0 1 .474 1.307v9.23a2 2 0 0 1-.474 1.307c-.311.36-.75.578-1.226.578H6.2c-.476 0-.915-.219-1.226-.578a2 2 0 0 1-.474-1.307v-9.23a2 2 0 0 1 .474-1.307M6.2 2.5a.63.63 0 0 0-.47.233 1 1 0 0 0-.23.652v9.23a1 1 0 0 0 .23.652c.138.16.31.233.47.233h3.6c.16 0 .332-.073.47-.233a1 1 0 0 0 .23-.652v-9.23a1 1 0 0 0-.23-.652.63.63 0 0 0-.47-.233zm.3 9.5a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 0 1H7a.5.5 0 0 1-.5-.5" clip-rule="evenodd"></path></svg>'},74333(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" fill-rule="evenodd" d="M9.438.994c.213 0 .397.146.44.35q.227 1.084.316 1.852.562.242 1.048.599l1.728-.676a.455.455 0 0 1 .556.188l1.42 2.394a.43.43 0 0 1-.091.547 22 22 0 0 1-1.49 1.194q.03.27.03.552 0 .32-.038.63l1.465 1.12a.43.43 0 0 1 .111.563l-1.42 2.394a.454.454 0 0 1-.53.197 23 23 0 0 1-1.807-.66q-.49.35-1.055.586l-.263 1.794a.446.446 0 0 1-.445.376H6.574a.446.446 0 0 1-.44-.35 21 21 0 0 1-.317-1.853 5.3 5.3 0 0 1-1.047-.598l-1.728.675a.455.455 0 0 1-.556-.187l-1.42-2.395a.43.43 0 0 1 .091-.546q.85-.735 1.49-1.194a5.167 5.167 0 0 1 .008-1.183L1.19 6.243a.43.43 0 0 1-.112-.562l1.42-2.395a.455.455 0 0 1 .531-.196q1.078.35 1.807.66c.324-.233.679-.43 1.056-.587l.262-1.794A.446.446 0 0 1 6.6.994zm-.365 1H6.985l-.28 1.866-.467.19q-.353.144-.672.34l-.207.136-.42.293-.476-.197q-.492-.205-1.169-.433l-.221-.074-1.045 1.719L3.59 6.999l-.06.479a4 4 0 0 0-.021.816l.014.144.058.492-.419.294q-.433.304-.979.746l-.177.145 1.043 1.72 1.845-.703.406.29q.307.219.645.384l.228.103.474.199.059.49q.06.507.19 1.177l.043.219h2.088l.282-1.867.466-.19q.354-.144.672-.34l.207-.136.419-.293.476.198q.495.204 1.17.433l.22.072 1.044-1.718-1.56-1.165.06-.479a4 4 0 0 0 .02-.815l-.013-.144-.06-.492.42-.295a18 18 0 0 0 .98-.746l.176-.146-1.043-1.72-1.844.705-.406-.29a4.5 4.5 0 0 0-.646-.385l-.228-.103-.474-.199-.058-.49q-.049-.405-.14-.916zm-1.067 3a3 3 0 1 1 0 6 3 3 0 0 1 0-6m0 1a2 2 0 1 0 0 4 2 2 0 0 0 0-4" clip-rule="evenodd"></path></svg>'},78447(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" fill-rule="evenodd" d="M3.086 1.586A2 2 0 0 1 4.5 1h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-7a2 2 0 0 1-2-2V3a2 2 0 0 1 .586-1.414M4.5 2a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h7a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1zM6 12.5a.5.5 0 0 1 .5-.5h3a.5.5 0 0 1 0 1h-3a.5.5 0 0 1-.5-.5" clip-rule="evenodd"></path></svg>'},35692(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" d="m1.373 8 2.07-2.071.83.828L2.2 8.828a3.515 3.515 0 0 0 4.97 4.971l2.072-2.071.828.828L8 14.627A4.686 4.686 0 1 1 1.373 8M13.799 7.172l-2.071 2.07.828.83L14.627 8A4.686 4.686 0 1 0 8 1.373l-2.071 2.07.828.83L8.828 2.2a3.515 3.515 0 0 1 4.971 4.97"></path><path fill="#000" d="M5.515 9.657a.586.586 0 0 0 .828.828l4.142-4.142a.586.586 0 0 0-.828-.828z"></path></svg>'},86106(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" d="M15 7.5a.52.52 0 0 1-.516.527H2.976L6.473 11.6a.535.535 0 0 1 0 .746.51.51 0 0 1-.73 0L1 7.5l4.743-4.846a.51.51 0 0 1 .73 0 .535.535 0 0 1 0 .746L2.976 6.973h11.508c.285 0 .516.236.516.527"></path></svg>'},64471(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 12 12"><path fill="#000" d="M9.853 3.897a.5.5 0 0 1 .065.629l-.065.078-3.5 3.5a.5.5 0 0 1-.707 0l-3.5-3.5a.5.5 0 1 1 .707-.707L6 7.043l3.146-3.146.079-.065a.5.5 0 0 1 .628.065"></path></svg>'},24431(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 12 12"><path fill="#000" d="M4.147 2.147a.5.5 0 0 1 .629-.065l.078.065 3.5 3.5a.5.5 0 0 1 0 .707l-3.5 3.5a.5.5 0 1 1-.707-.707L7.293 6 4.147 2.854l-.065-.078a.5.5 0 0 1 .065-.63"></path></svg>'},53356(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" fill-rule="evenodd" d="M11.227 1.312c-.404-.404-1.045-.417-1.432-.03L2.49 8.587l-.48 2.674a.637.637 0 0 0 .73.73l2.673-.48 7.305-7.306c.387-.387.374-1.028-.03-1.431zm-8.114 9.575.32-1.781 4.991-4.992 1.462 1.462-4.992 4.991zm7.473-6.012 1.402-1.4-1.462-1.463-1.401 1.402z" clip-rule="evenodd"></path><path fill="#000" d="M1.5 14a.5.5 0 0 0 0 1h13a.5.5 0 0 0 0-1z"></path></svg>'},55233(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 14"><path fill="#bdbdbd" d="M12.34 0a1 1 0 0 1 .92.606l2.659 6.206a1 1 0 0 1 .081.393V13a1 1 0 0 1-1 1H1a1 1 0 0 1-1-1V7.205a1 1 0 0 1 .046-.299l.035-.094L2.741.606A1 1 0 0 1 3.658 0zM1 7.205V13h14V7.205L12.34 1H3.66zM14 7h-3l-1 2H6L5 7H2l2-5h8zM3.478 6h2.14l1 2h2.764l1-2h2.14l-1.199-3H4.677z"></path></svg>'},51624(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" d="M7.5 0a.5.5 0 0 0-.5.5V7H.5a.5.5 0 0 0 0 1H7v6.5a.5.5 0 0 0 1 0V8h6.5a.5.5 0 0 0 0-1H8V.5a.5.5 0 0 0-.5-.5"></path></svg>'},84094(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" d="M6 6.5a.5.5 0 0 1 1 0v6a.5.5 0 0 1-1 0zM9.5 6a.5.5 0 0 0-.5.5v6a.5.5 0 0 0 1 0v-6a.5.5 0 0 0-.5-.5"></path><path fill="#000" fill-rule="evenodd" d="M11 0H5a1 1 0 0 0-1 1v2H.5a.5.5 0 0 0 0 1h1.6l.81 11.1a1 1 0 0 0 .995.9h8.19a1 1 0 0 0 .995-.9L13.9 4h1.6a.5.5 0 0 0 0-1H12V1a1 1 0 0 0-1-1m0 3V1H5v2zm1.895 1h-9.79l.8 11h8.19z" clip-rule="evenodd"></path></svg>'},93778(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" d="M8.5 11.5h1a.5.5 0 0 1 0 1h-3a.5.5 0 0 1 0-1h1V8H7a.5.5 0 0 1 0-1h1.5zM8 3.5a1 1 0 1 1 0 2 1 1 0 0 1 0-2"></path><path fill="#000" fill-rule="evenodd" d="M8 1a7 7 0 1 1 0 14A7 7 0 0 1 8 1m0 1a6 6 0 1 0 0 12A6 6 0 0 0 8 2" clip-rule="evenodd"></path></svg>'},83708(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 12 12"><path fill="#000" d="M6 8a.75.75 0 1 1 0 1.501.75.75 0 0 1 0-1.5M6 4.5c.524.001.921.47.835.987l-.253 1.52a.591.591 0 0 1-1.164 0l-.253-1.52A.847.847 0 0 1 6 4.501"></path><path fill="#000" fill-rule="evenodd" d="M5.126 1.176a1 1 0 0 1 1.75 0l4.8 8.683a1 1 0 0 1-.875 1.484h-9.6a1 1 0 0 1-.934-1.358l.06-.126zm-3.924 9.167h9.6l-4.8-8.683z" clip-rule="evenodd"></path></svg>'},79244(e){"use strict";e.exports=a},67386(e){"use strict";e.exports=o},4108(e){"use strict";e.exports=i},41496(e){"use strict";e.exports=s},1888(e){"use strict";e.exports=n},14321(e){"use strict";e.exports=r},13089(e){"use strict";e.exports=l},79298(e){"use strict";e.exports=c},98640(e){"use strict";e.exports=d},76117(e){"use strict";e.exports=u}};const t={};function g(a){const o=t[a];if(void 0!==o)return o.exports;const i=t[a]={exports:{}};return e[a](i,i.exports,g),i.exports}g.n=e=>{const t=e&&e.__esModule?()=>e.default:()=>e;return g.d(t,{a:t}),t},g.d=(e,t)=>{if(Array.isArray(t))for(var a=0;a<t.length;){var o=t[a++],i=t[a++];g.o(e,o)?0===i&&a++:0===i?Object.defineProperty(e,o,{enumerable:!0,value:t[a++]}):Object.defineProperty(e,o,{enumerable:!0,get:i})}else for(var o in t)g.o(t,o)&&!g.o(e,o)&&Object.defineProperty(e,o,{enumerable:!0,get:t[o]})},g.o=(e,t)=>Object.prototype.hasOwnProperty.call(e,t),g.r=e=>{Symbol.toStringTag&&Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(e,"__esModule",{value:!0})};let p={};return(()=>{"use strict";g.r(p),g.d(p,{ChangeSectionViewActionSetting:()=>ge,ChooseConnectionType:()=>s,ClearDataFilterActionSetting:()=>re,ClearDataSelectionActionSetting:()=>ne,ExpressModeMessageActionSetting:()=>$t,FilterDataRecordActionSetting:()=>oe,MessageActionList:()=>mt,SelectDataRecordActionSetting:()=>se,messageActionUtils:()=>e});var e={};g.r(e),g.d(e,{ACTION_DATA_SOURCE_TYPES:()=>l,TRIGGER_DATA_SOURCE_TYPES:()=>r,getAppConfig:()=>x,getDsByWidgetId:()=>u,getDsIdsByWidgetId:()=>d,getMapUseDataSourcesByUseMapWidgetIds:()=>y,getMessageCarryData:()=>m,getMessageCarryDataByWidgetId:()=>h,getNewActionItem:()=>f,getNewMessage:()=>c,getWidgetJson:()=>b,initOutputDataSources:()=>v});var t=g(67386),a=g(79244),o=g(14321),i=g(4108);const s=e=>{const{connectionType:s,onUseLayersRelationship:n,onSetCustomFields:r}=e,l=a.hooks.useTranslation(i.defaultMessages);return(0,t.jsxs)(a.React.Fragment,{children:[(0,t.jsxs)(o.Label,{className:"d-flex align-items-center justify-content-start mb-0",onClick:n,children:[(0,t.jsx)(o.Radio,{className:"mr-2",role:"radio",checked:s===a.MessageActionConnectionType.UseLayersRelationship}),l("frameworkAction_UseRelationship")]}),(0,t.jsxs)(o.Label,{className:"d-flex align-items-center mt-3 justify-content-start mb-0",onClick:r,children:[(0,t.jsx)(o.Radio,{className:"mr-2",role:"radio",checked:!s||s===a.MessageActionConnectionType.SetCustomFields}),l("frameworkAction_CustomFields")]})]})};var n=g(1888);const r=(0,a.Immutable)([a.DataSourceTypes.FeatureLayer,a.DataSourceTypes.SceneLayer,a.DataSourceTypes.OrientedImageryLayer,a.DataSourceTypes.ImageryLayer,a.DataSourceTypes.BuildingComponentSubLayer,a.DataSourceTypes.SubtypeGroupLayer,a.DataSourceTypes.SubtypeSublayer,a.DataSourceTypes.KnowledgeGraphLayer,a.DataSourceTypes.KnowledgeGraphSublayer]),l=r.filter(e=>e!==a.DataSourceTypes.KnowledgeGraphLayer),c=(e,t,o)=>{const i={id:a.appConfigUtils.getUniqueId("messageConfig"),messageType:e,actions:[]};return t&&(i.widgetId=t),o&&(i.dataSourceId=o),i};function d(e,t){var o;const i=u(e,t);return(0,a.Immutable)(null!==(o=null==i?void 0:i.map(e=>null==e?void 0:e.mainDataSourceId))&&void 0!==o?o:[])}function u(e,t){var o,i,s;const n=y(e),r=m(e,t),l=null===(i=null===(o=(0,a.getAppStore)().getState())||void 0===o?void 0:o.appStateInBuilder)||void 0===i?void 0:i.appConfig,c=null===(s=null==l?void 0:l.widgets)||void 0===s?void 0:s[e];let d=(null==c?void 0:c.useDataSources)?null==c?void 0:c.useDataSources:n;d=d||(0,a.Immutable)([]);const u=v(null==c?void 0:c.outputDataSources)||(0,a.Immutable)([]),g=null==d?void 0:d.asMutable({deep:!0}).concat(null==u?void 0:u.asMutable({deep:!0}));switch(r){case a.MessageCarryData.OutputDataSource:return u;case a.MessageCarryData.UseDataSource:return d;case a.MessageCarryData.BothDataSource:return(0,a.Immutable)(g)}}function m(e,t){const o=h(e,t);return o||a.MessageCarryData.UseDataSource}function h(e,t){var o,i,s,n;const r=null===(i=null===(o=(0,a.getAppStore)().getState())||void 0===o?void 0:o.appStateInBuilder)||void 0===i?void 0:i.appConfig,l=null===(s=null==r?void 0:r.widgets)||void 0===s?void 0:s[e],c=null===(n=null==l?void 0:l.manifest)||void 0===n?void 0:n.publishMessages;let d=null;return c.forEach(e=>{const a=e;(null==a?void 0:a.messageCarryData)&&(null==a?void 0:a.messageType)===t&&(d=null==a?void 0:a.messageCarryData)}),d}function v(e){var t;const o=null!==(t=null==e?void 0:e.map(e=>({dataSourceId:e,mainDataSourceId:e,rootDataSourceId:null})))&&void 0!==t?t:[];return(0,a.Immutable)(o)}const f=(e,t,o,i,s=!1)=>{const n=null!=e.views;let r;e.id,r=!n&&e.id?(0,a.getAppStore)().getState().appStateInBuilder?(0,a.getAppStore)().getState().appStateInBuilder.appConfig.widgets[e.id].manifest.version:null:a.version;const l=s?null:o,c=s?o:null;let d=S(t,i,l)?null:void 0;if("function"==typeof t.getDefaultMessageActionConfig){const e=s?{dataSourceId:c,type:i}:{widgetId:l,type:i};d=t.getDefaultMessageActionConfig(e)}return{actionId:t.id+"-"+(new Date).getTime().toString(),widgetId:n?null:e.id,messageDataSourceId:c,sectionId:n?e.id:null,messageWidgetId:l,actionName:t.name,config:d,version:r}},S=(e,t,a)=>!!i.AppMessageManager.getInstance().getActionSettingComponentUri(e,t,a);function y(e){const t=[],o=b(e),i=null==o?void 0:o.useMapWidgetIds,s={};return(null==i?void 0:i.length)>0&&i.forEach(e=>{if(e){const a=b(e),o=null==a?void 0:a.useDataSources;o&&o.forEach(e=>{var a;const o=null===(a=null==e?void 0:e.asMutable)||void 0===a?void 0:a.call(e,{deep:!0});o&&o.dataSourceId&&!s[o.dataSourceId]&&(s[o.dataSourceId]=!0,t.push(o))})}}),(0,a.Immutable)(t)}function b(e){var t;if(!e)return null;const a=x();return null===(t=null==a?void 0:a.widgets)||void 0===t?void 0:t[e]}function x(){var e,t,o;return window.jimuConfig.isBuilder?null===(t=null===(e=(0,a.getAppStore)().getState())||void 0===e?void 0:e.appStateInBuilder)||void 0===t?void 0:t.appConfig:null===(o=(0,a.getAppStore)().getState())||void 0===o?void 0:o.appConfig}var I=g(76117);function w(e){var t,o,i;const{widgetId:s,useDataSource:n,messageType:r,arcGISDataSourceTypes:l}=e,c=null===(o=null===(t=(0,a.getAppStore)().getState())||void 0===t?void 0:t.appStateInBuilder)||void 0===o?void 0:o.appConfig,u=null===(i=null==c?void 0:c.widgets)||void 0===i?void 0:i[s],g=function(e,t){var o,i,s;const n=null===(i=null===(o=(0,a.getAppStore)().getState())||void 0===o?void 0:o.appStateInBuilder)||void 0===i?void 0:i.appConfig,r=null===(s=null==n?void 0:n.widgets)||void 0===s?void 0:s[e],l=[],c=a.DataSourceManager.getInstance(),d=y(e),u=(null==r?void 0:r.useDataSources)?null==r?void 0:r.useDataSources:d;return null==u||u.forEach(e=>{const a=c.getDataSource(e.dataSourceId);(null==a?void 0:a.type)!==t.WebMap&&(null==a?void 0:a.type)!==t.WebScene||l.push(e.dataSourceId)}),l.length>0?(0,a.Immutable)(l):null}(s,l),p=function(e,t,o){const i=(null==e?void 0:e.outputDataSources)||[],s=(null==e?void 0:e.useDataSources)||[];if(o)return!1;switch(t){case a.MessageCarryData.OutputDataSource:return 1===(null==i?void 0:i.length);case a.MessageCarryData.UseDataSource:return 1===(null==s?void 0:s.length);case a.MessageCarryData.BothDataSource:return 1===i.length+s.length}}(u,m(s,r),g);return{isReadOnly:p,useDataSources:n&&n.dataSourceId?(0,a.Immutable)([n.asMutable({deep:!0})]):null,fromRootDsIds:g,fromDsIds:g?null:d(s,r)}}function D(e){const{triggerDataSourceId:t,useDataSource:o}=e,i=o&&o.dataSourceId?(0,a.Immutable)([o.asMutable({deep:!0})]):null,s=a.dataSourceUtils.getUseDataSourceByDataSourceId(t),n=(null==s?void 0:s.rootDataSourceId)||(null==s?void 0:s.mainDataSourceId)||t;return{isReadOnly:!0,useDataSources:i,fromRootDsIds:(0,a.Immutable)([n]),fromDsIds:(0,a.Immutable)([t])}}function j(e){var t,o,i,s,n,r,l,c,d,g,p,m,h,v,f,S,b,x;const{widgetId:I,oldUseDataSource:w,dataSourceId:D,messageType:j,arcGISDataSourceTypes:C}=e;if(D)return w;const A=(0,a.getAppStore)().getState().appStateInBuilder.appConfig,T=a.DataSourceManager.getInstance(),M=A.widgets[I],k=y(I),R=(null==M?void 0:M.useDataSources)?null==M?void 0:M.useDataSources:k;let L,N=!1;const O=null===(o=null===(t=T.getDataSource(w.dataSourceId))||void 0===t?void 0:t.getDataSourceJson())||void 0===o?void 0:o.isOutputFromWidget,U=u(I,j),B=(null==U?void 0:U[0])&&(null===(i=null==U?void 0:U[0])||void 0===i?void 0:i.dataSourceId);if(!B)return null;const E=null===(s=T.getDataSource(B))||void 0===s?void 0:s.getDataSourceJson();if(!E||E.type!==C.WebMap&&E.type!==C.WebScene||(N=!0),N){let e=!1;if(M&&R)for(let t=0;t<R.length;t++)if(R[t].dataSourceId===w.rootDataSourceId){e=!0;break}L=e?w:null}else{let e=!1;if(U)for(let t=0;t<(null==U?void 0:U.length);t++){const o=O?null===(r=null===(n=T.getDataSource(w.dataSourceId))||void 0===n?void 0:n.getMainDataSource())||void 0===r?void 0:r.id:w.dataSourceId,i=O?null===(d=null===(c=T.getDataSource(null===(l=null==U?void 0:U[t])||void 0===l?void 0:l.dataSourceId))||void 0===c?void 0:c.getMainDataSource())||void 0===d?void 0:d.id:null===(g=null==U?void 0:U[t])||void 0===g?void 0:g.mainDataSourceId,s=O?null===(h=null===(m=T.getDataSource(null===(p=null==U?void 0:U[t])||void 0===p?void 0:p.dataSourceId))||void 0===m?void 0:m.getMainDataSource())||void 0===h?void 0:h.id:null===(v=null==U?void 0:U[t])||void 0===v?void 0:v.dataSourceId;let u=s===o;if(j===a.MessageType.DataRecordsSelectionChange&&s!==o&&(u=o===i),u){e=!0;break}}L=e?w:1===(null==U?void 0:U.length)?(0,a.Immutable)({dataSourceId:null===(f=null==U?void 0:U[0])||void 0===f?void 0:f.dataSourceId,mainDataSourceId:null===(S=null==U?void 0:U[0])||void 0===S?void 0:S.mainDataSourceId,dataViewId:null===(b=null==U?void 0:U[0])||void 0===b?void 0:b.dataViewId,rootDataSourceId:null===(x=null==U?void 0:U[0])||void 0===x?void 0:x.rootDataSourceId}):null}return L}function C(e){let t;return t=Array.isArray(e)?k(e):M(e),t}function A(e,t){var o,i,s;const n=a.DataSourceManager.getInstance();if(t){const a=null==t?void 0:t.dataSourceId,r=null==t?void 0:t.rootDataSourceId,l=(null===(o=n.getDataSource(a))||void 0===o?void 0:o.getDataSourceJson())||(null===(i=n.getDataSource(r))||void 0===i?void 0:i.getDataSourceJson()),c=(null===(s=null==e?void 0:e.filter(e=>e.dataSourceId===a))||void 0===s?void 0:s.length)>0;return l&&c?t:null}return null}function T(e,t){let a=!1,o=e,i=null==e?void 0:e.actionUseDataSource;return i&&(i=A(t,i),i||(a=!0,o=o.set("actionUseDataSource",null))),{isConfigChange:a,newActionConfig:o}}const M=e=>{var t;const o=null==e?void 0:e.asMutable({deep:!0});let i=[];const s=null==o?void 0:o.actionUseDataSource,n=null==o?void 0:o.messageUseDataSource;if(n&&i.push(n),s){const e=(null==o?void 0:o.sqlExprObj)||null,r=(0,I.getJimuFieldNamesBySqlExpression)((0,a.Immutable)(e))||[],l=(null==s?void 0:s.fields)||[];let c=(0,a.Immutable)(s).set("fields",Array.from(new Set(l.concat(r))));(null==n?void 0:n.dataSourceId)===s.dataSourceId&&(i=[],(null===(t=null==n?void 0:n.fields)||void 0===t?void 0:t.length)>0&&(c=c.set("fields",Array.from(new Set(c.fields.concat(n.fields)))))),i.push(null==c?void 0:c.asMutable({deep:!0}))}return i},k=e=>{const t=null==e?void 0:e.asMutable({deep:!0}),o={};return t.forEach(e=>{M((0,a.Immutable)(e)).forEach(e=>{if(null==o?void 0:o[e.dataSourceId]){let t=o[e.dataSourceId].fields||[];t=t.concat((null==e?void 0:e.fields)||[]),t=Array.from(new Set(t)),o[e.dataSourceId].fields=t}else o[e.dataSourceId]=e})}),Object.keys(o).map(e=>o[e])};var R=function(e,t){var a={};for(var o in e)Object.prototype.hasOwnProperty.call(e,o)&&t.indexOf(o)<0&&(a[o]=e[o]);if(null!=e&&"function"==typeof Object.getOwnPropertySymbols){var i=0;for(o=Object.getOwnPropertySymbols(e);i<o.length;i++)t.indexOf(o[i])<0&&Object.prototype.propertyIsEnumerable.call(e,o[i])&&(a[o[i]]=e[o[i]])}return a};const L=e=>{const o=window.SVG,{className:i,src:s,srcRTL:n}=e,r=R(e,["className","src","srcRTL"]),l=(0,a.classNames)("jimu-icon jimu-icon-component",{"has-rtl-svg":n},i);return o?(0,t.jsx)(o,Object.assign({className:l,src:s,srcRTL:n},r)):(0,t.jsx)("svg",Object.assign({className:l},r))};var N=g(51624),O=g.n(N);const U=e=>(0,t.jsx)(L,Object.assign({},e,{src:O()}));var B=g(53356),E=g.n(B);const F=e=>(0,t.jsx)(L,Object.assign({},e,{src:E()}));var W=g(84094),_=g.n(W);const z=e=>(0,t.jsx)(L,Object.assign({},e,{src:_()}));var P=g(35692),$=g.n(P);const q=e=>(0,t.jsx)(L,Object.assign({},e,{src:$()}));var V=g(93778),H=g.n(V);const G=e=>(0,t.jsx)(L,Object.assign({},e,{src:H()}));function J(e){const{action:t,divider:o,surface:i}=e.sys.color;return a.css`
    color: ${i.paperHint};

    .conditions-content {
      display: flex;
      flex-direction: column;
      gap: 16px;
      min-width: 0;
    }
    .conditions-content > div > label {
      color: ${i.paperHint};
    }
    .condition-title {
      color: ${i.paperText};
    }
    .condition-description {
      font-size: 12px;
      line-height: 18px;
      margin-top: 8px;
    }
    .condition-field-matching, .condition-list {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .condition-logic-row {
      padding: 4px 0;
      gap: 8px;
      font-size: 13px;
      font-weight: 500;
      line-height: 20px;
    }
    .condition-logic {
      display: grid;
      grid-template-columns: auto auto;
      flex-shrink: 0;
      padding: 0;
      border: 0;
      background: transparent;
    }
    .condition-logic .jimu-btn {
      height: 20px;
      min-height: 20px;
      min-width: 0;
      margin: 0;
      padding: 0 4px;
      border: 0;
      border-radius: 0;
      background: transparent;
      font-size: 12px;
      font-weight: 400;
      line-height: 18px;
      color: ${t.disabled.text};
    }
    .condition-logic .jimu-btn:first-of-type {
      border-start-start-radius: 2px;
      border-end-start-radius: 2px;
      box-shadow: inset 1px 0 ${o.secondary}, inset 0 1px ${o.secondary}, inset 0 -1px ${o.secondary};
    }
    .condition-logic .jimu-btn:last-of-type {
      border-start-end-radius: 2px;
      border-end-end-radius: 2px;
      box-shadow: inset -1px 0 ${o.secondary}, inset 0 1px ${o.secondary}, inset 0 -1px ${o.secondary};
    }
    .condition-logic .jimu-btn[aria-pressed='true'] {
      background: ${t.selected.default};
      color: ${t.selected.text};
      box-shadow: none;
    }
    .condition-card {
      padding: 8px;
      border: 1px solid ${o.tertiary};
      border-radius: 2px;
      background: ${i.paper};
      min-width: 0;
    }
    .condition-card .field-selector {
      min-width: 0;
    }
    .condition-field-placeholder {
      color: ${t.inputField.placeholder};
      font-size: 13px;
      line-height: 20px;
    }
    .condition-card-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      min-height: 18px;
      font-size: 12px;
      line-height: 18px;
      color: ${i.paperText};
      margin-bottom: 8px;
    }
    .condition-card-header .jimu-btn {
      width: 20px;
      height: 20px;
      padding: 4px;
      margin: -4px;
    }
    .condition-card-header .icon-btn-sizer {
      width: 12px;
      height: 12px;
      min-width: 12px;
      min-height: 12px;
    }
    .condition-action-field-label {
      color: ${i.paperText};
      font-size: 13px;
      line-height: 20px;
    }
    .condition-connector {
      display: flex;
      align-items: center;
      gap: 4px;
      min-height: 26px;
      font-size: 12px;
      line-height: 18px;
      color: ${i.paperHint};
    }
    .condition-card .condition-connector {
      margin-block: 4px;
    }
    .condition-equality-label {
      display: flex;
      align-items: center;
      gap: 2px;
      min-width: 0;
      text-align: center;
    }
    .condition-equality-label > .jimu-icon {
      flex-shrink: 0;
    }
    .condition-conversion-info, .condition-conversion-info .icon-btn-sizer {
      width: 12px;
      height: 12px;
      min-width: 12px;
      min-height: 12px;
      flex-shrink: 0;
    }
    .condition-connector::before, .condition-connector::after {
      content: '';
      flex: 1;
      border-top: 1px solid ${o.secondary};
    }
    .conditions-divider {
      border-top: 1px solid ${o.secondary};
    }
    .condition-sql {
      margin: 0;
      padding: 8px;
      border-radius: 2px;
      font: 12px/1.6 monospace;
      white-space: pre-wrap;
      overflow-wrap: anywhere;
      color: ${t.inputField.text};
      background: ${t.inputField.default};
    }
    .conditions-summary {
      display: flex;
      align-items: center;
      gap: 4px;
      font-size: 13px;
      font-weight: 400;
      line-height: 20px;
      overflow-wrap: anywhere;
    }
    .conditions-summary .jimu-icon {
      flex: none;
    }
    .conditions-summary > span {
      flex: 1;
      min-width: 0;
    }
  `}function Q(e,t){let a=e.set("fieldConditions",t);if(e.messageUseDataSource){const e=t.map(e=>e.messageField).filter(Boolean);a=a.setIn(["messageUseDataSource","fields"],Array.from(new Set(e)))}if(e.actionUseDataSource){const e=t.map(e=>e.actionField).filter(Boolean);a=a.setIn(["actionUseDataSource","fields"],Array.from(new Set(e)))}return a}function K(e,t){var a,o,i,s;if(Array.isArray(e))return e;const n=(null===(a=e.messageUseDataSource)||void 0===a?void 0:a.dataSourceId)!==(null===(o=null==t?void 0:t.messageUseDataSource)||void 0===o?void 0:o.dataSourceId),r=(null===(i=e.actionUseDataSource)||void 0===i?void 0:i.dataSourceId)!==(null===(s=null==t?void 0:t.actionUseDataSource)||void 0===s?void 0:s.dataSourceId);return n||r?Q(e,[]):e}function Y(e){var o,i;const{config:s,onChange:n,nls:r,components:l}=e,{Button:c,SqlExpressionBuilderPopup:d}=l,[u,g]=a.React.useState(!1),p=!!(null===(i=null===(o=s.sqlExprObj)||void 0===o?void 0:o.parts)||void 0===i?void 0:i.length);return(0,t.jsxs)(a.React.Fragment,{children:[(0,t.jsxs)("div",{children:[(0,t.jsx)("div",{className:"condition-title",children:r("frameworkAction_AdditionalConditions")}),(0,t.jsx)("div",{className:"condition-description",children:r("frameworkAction_AdditionalConditionsDescription")})]}),p&&(0,t.jsxs)("div",{className:"condition-card",children:[(0,t.jsxs)("div",{className:"condition-card-header",children:[(0,t.jsx)("span",{children:r("frameworkAction_SqlExpression")}),(0,t.jsx)(c,{icon:!0,type:"tertiary",size:"sm",title:r("frameworkAction_RemoveExpression"),"aria-label":r("frameworkAction_RemoveExpression"),onClick:()=>{n(s.set("sqlExprObj",null))},children:(0,t.jsx)(z,{size:12})})]}),(0,t.jsx)(a.DataSourceComponent,{useDataSource:s.actionUseDataSource,children:e=>(0,t.jsx)("pre",{className:"condition-sql",children:e?a.dataSourceUtils.getArcGISSQL(s.sqlExprObj,e).displaySQL:s.sqlExprObj.displaySQL})})]}),(0,t.jsxs)(c,{size:"default",className:"w-100",disabled:!s.actionUseDataSource,onClick:()=>{g(!0)},children:[(0,t.jsx)(F,{size:12,className:"mr-1"}),r(p?"frameworkAction_EditExpression":"frameworkAction_AddExpression")]}),(0,t.jsx)(a.DataSourceComponent,{useDataSource:s.actionUseDataSource,children:e=>(0,t.jsx)(d,{dataSource:e,mode:a.SqlExpressionMode.Simple,isOpen:u,toggle:()=>{g(!1)},expression:s.sqlExprObj,onChange:e=>{n(s.set("sqlExprObj",e))}})})]})}function X(e){var i,n;const{config:r,onChange:l,messageType:c,theme:d,nls:u,components:g}=e,{Button:p,Label:m,Switch:h,Alert:v,SettingSection:f,FieldSelector:S}=g,y=a.DataSourceManager.getInstance(),b=a.ReactRedux.useSelector(()=>{var e,t;return null===(t=y.getDataSource(null===(e=r.messageUseDataSource)||void 0===e?void 0:e.dataSourceId))||void 0===t?void 0:t.getSchema()}),x=a.ReactRedux.useSelector(()=>{var e,t;return null===(t=y.getDataSource(null===(e=r.actionUseDataSource)||void 0===e?void 0:e.dataSourceId))||void 0===t?void 0:t.getSchema()}),I=function(e){var t,a,o,i;if(e.fieldConditions)return Array.from(e.fieldConditions);const s=(null===(a=null===(t=e.messageUseDataSource)||void 0===t?void 0:t.fields)||void 0===a?void 0:a[0])||"",n=(null===(i=null===(o=e.actionUseDataSource)||void 0===o?void 0:o.fields)||void 0===i?void 0:i[0])||"";return s||n?[{messageField:s,actionField:n}]:[]}(r),w=void 0===r.fieldConditions&&0===I.length?[{messageField:"",actionField:""}]:I,D=r.fieldConditionsLogic||a.ClauseLogic.And,j=!!r.enabledDataRelationShip,C=function(e){return!(!e.messageUseDataSource||!e.actionUseDataSource||e.messageUseDataSource.mainDataSourceId!==e.actionUseDataSource.mainDataSourceId||!function(e){return!e.messageUseDataSource.rootDataSourceId&&!e.actionUseDataSource.rootDataSourceId||e.messageUseDataSource.rootDataSourceId===e.actionUseDataSource.rootDataSourceId}(e))}(r),A=r.connectionType===a.MessageActionConnectionType.UseLayersRelationship,T=!C&&!A,M=a.dataSourceUtils.getJimuUseDataSourcesRelationship(r.messageUseDataSource,r.actionUseDataSource),k=I.some(e=>e.messageField&&e.actionField),R=function(e,t,a,o){return e?o?t?"frameworkAction_OutputRelationshipAnd":"frameworkAction_OutputRelationship":a?t?"frameworkAction_OutputOr":"frameworkAction_OutputFieldsOr":t?"frameworkAction_OutputAnd":"frameworkAction_OutputFields":t?"frameworkAction_OutputExpression":"frameworkAction_OutputNone"}(j&&(C||A||k),!!(null===(n=null===(i=r.sqlExprObj)||void 0===i?void 0:i.parts)||void 0===n?void 0:n.length),D===a.ClauseLogic.Or&&T,A),L=(e,t,a)=>{const o=w.map((o,i)=>i===e?Object.assign(Object.assign({},o),{[t]:a}):o);l(Q(r,o))},N=e=>{l(Q(r,[]).set("connectionType",e))};return(0,t.jsx)(f,{title:u("frameworkAction_Conditions"),"aria-label":u("frameworkAction_Conditions"),role:"group",css:J(d),children:(0,t.jsxs)("div",{className:"conditions-content",children:[(0,t.jsxs)("div",{children:[(0,t.jsxs)(m,{check:!0,className:"d-flex align-items-center justify-content-between w-100 m-0",children:[(0,t.jsx)("span",{className:"condition-title",children:u("frameworkAction_FieldMatching")}),(0,t.jsx)(h,{checked:j,"aria-label":u("frameworkAction_FieldMatching"),onChange:e=>{l(r.set("enabledDataRelationShip",e.target.checked))}})]}),(0,t.jsx)("div",{className:"condition-description",children:u("frameworkAction_FieldMatchingDescription")})]}),j&&(0,t.jsxs)(a.React.Fragment,{children:[M&&(0,t.jsx)("div",{children:(0,t.jsx)(s,{connectionType:r.connectionType,onUseLayersRelationship:()=>{N(a.MessageActionConnectionType.UseLayersRelationship)},onSetCustomFields:()=>{N(a.MessageActionConnectionType.SetCustomFields)}})}),C&&(0,t.jsx)("div",{className:"condition-card",children:u("frameworkAction_AutoBind")}),T&&(0,t.jsxs)(a.React.Fragment,{children:[w.length>0&&(0,t.jsxs)("div",{className:"condition-field-matching",children:[w.length>1&&(0,t.jsxs)("div",{className:"condition-logic-row d-flex align-items-center justify-content-between",children:[(0,t.jsx)("span",{children:u("frameworkAction_CombineConditions")}),(0,t.jsx)(o.ButtonGroup,{size:"sm",variant:"text",gap:"0px",className:"condition-logic","aria-label":u("frameworkAction_CombineConditions"),children:[a.ClauseLogic.And,a.ClauseLogic.Or].map(e=>(0,t.jsx)(p,{size:"sm",active:D===e,"aria-pressed":D===e,onClick:()=>{l(r.set("fieldConditionsLogic",e))},children:e},e))})]}),(0,t.jsx)("div",{className:"condition-list",children:w.map((e,i)=>{var s,n,c,d;const g=function(e,t){if(!e||!t||e===t)return null;switch(t){case a.JimuFieldType.Number:return"frameworkAction_ConvertToNumber";case a.JimuFieldType.String:return"frameworkAction_ConvertToString";default:return null}}(null===(n=null===(s=null==b?void 0:b.fields)||void 0===s?void 0:s[e.messageField])||void 0===n?void 0:n.type,null===(d=null===(c=null==x?void 0:x.fields)||void 0===c?void 0:c[e.actionField])||void 0===d?void 0:d.type);return(0,t.jsxs)(a.React.Fragment,{children:[i>0&&(0,t.jsx)("div",{className:"condition-connector",children:D}),(0,t.jsxs)("div",{className:"condition-card",children:[(0,t.jsxs)("div",{className:"condition-card-header",children:[(0,t.jsx)("span",{children:u("frameworkAction_TriggerField")}),(0,t.jsx)(p,{icon:!0,type:"tertiary",size:"sm",title:u("frameworkAction_RemoveFieldCondition"),"aria-label":u("frameworkAction_RemoveFieldCondition"),onClick:()=>{(e=>{const t=w.filter((t,a)=>a!==e);l(Q(r,t))})(i)},children:(0,t.jsx)(z,{size:12})})]}),(0,t.jsx)(S,{className:"w-100",isDataSourceDropDownHidden:!0,useDropdown:!0,useDataSources:(0,a.Immutable)([r.messageUseDataSource.asMutable({deep:!0})]),placeholder:u("frameworkAction_TriggerLayerField"),"aria-label":u("frameworkAction_TriggerLayerField"),dropdownProps:{customDropdownButtonContent:e.messageField?void 0:()=>(0,t.jsx)("span",{className:"condition-field-placeholder",children:u("frameworkAction_TriggerLayerField")})},selectedFields:(0,a.Immutable)(e.messageField?[e.messageField]:[]),onChange:e=>{var t;L(i,"messageField",(null===(t=e[0])||void 0===t?void 0:t.jimuName)||"")}}),(0,t.jsx)("div",{className:"condition-connector",children:(0,t.jsxs)("span",{className:"condition-equality-label",children:[(0,t.jsx)(q,{size:12}),u("frameworkAction_ValuesEqual"),g&&(0,t.jsx)(o.Tooltip,{title:u(g),placement:"top",children:(0,t.jsx)(p,{icon:!0,type:"tertiary",size:"sm",className:"condition-conversion-info p-0 jimu-outline-inside","aria-label":u(g),children:(0,t.jsx)(G,{size:12})})})]})}),(0,t.jsx)("div",{className:"condition-action-field-label mb-1",children:u("frameworkAction_ActionField")}),(0,t.jsx)(S,{className:"w-100",isDataSourceDropDownHidden:!0,useDropdown:!0,useDataSources:(0,a.Immutable)([r.actionUseDataSource.asMutable({deep:!0})]),placeholder:u("frameworkAction_ActionLayerField"),"aria-label":u("frameworkAction_ActionLayerField"),dropdownProps:{customDropdownButtonContent:e.actionField?void 0:()=>(0,t.jsx)("span",{className:"condition-field-placeholder",children:u("frameworkAction_ActionLayerField")})},selectedFields:(0,a.Immutable)(e.actionField?[e.actionField]:[]),onChange:e=>{var t;L(i,"actionField",(null===(t=e[0])||void 0===t?void 0:t.jimuName)||"")}})]})]},i)})})]}),(0,t.jsxs)(p,{size:"default",className:"w-100",onClick:()=>{l(Q(r,[...w,{messageField:"",actionField:""}]))},children:[(0,t.jsx)(U,{size:12,className:"mr-1"}),u("frameworkAction_AddFieldCondition")]})]})]}),(0,t.jsx)("div",{className:"conditions-divider"}),(0,t.jsx)(Y,{config:r,onChange:l,nls:u,components:g}),(0,t.jsxs)("div",{className:"conditions-summary",children:[(0,t.jsx)(G,{size:16}),(0,t.jsx)("span",{children:u(R)})]}),c===a.MessageType.DataSourceFilterChange&&(0,t.jsx)(v,{"aria-live":"polite",form:"basic",open:!0,className:"w-100",text:u("actionRecordLimitMessage",{recordLimit:3e3}),type:"warning",withIcon:!1})]})})}const Z=(e,t,o)=>{const i=o?a.dataSourceUtils.getUseDataSourceByDataSourceId(o):null,s=e=>{if(null==e?void 0:e.set){let a=e.set("actionUseDataSource",t);return o&&(a=a.set("messageUseDataSource",i)),a}return Object.assign(Object.assign(Object.assign({},e||{}),{actionUseDataSource:t}),o?{messageUseDataSource:i}:{})};if(Array.isArray(e)){const t=e[0];if(t){const e=s(t);return(0,a.Immutable)([e])}return(0,a.Immutable)([s({})])}return s(e)};function ee(e){const{triggerMessageDescription:t,actionId:o,actionName:s,actionConfig:n,actionUseDataSources:r,actionWidgetId:l,actionSectionId:c}=e,d={},u=(r||[]).filter(e=>!!(null==e?void 0:e.dataSourceId));if(u.forEach(e=>{d[e.dataSourceId]=!1}),0===u.length)return d;const g=null==t?void 0:t.dataSourceId,p=window.jimuConfig.isBuilder?null===(h=null===(m=(0,a.getAppStore)().getState())||void 0===m?void 0:m.appStateInBuilder)||void 0===h?void 0:h.appConfig:null===(v=(0,a.getAppStore)().getState())||void 0===v?void 0:v.appConfig;var m,h,v;if(!p)return d;const f=((e,t)=>{const o=null==t?void 0:t.messageType,i=null==t?void 0:t.widgetId,s=null==t?void 0:t.dataSourceId,n=null==e?void 0:e.messageConfigs;let r=null;if(n){const e=Object.keys(n);for(let t=0;t<e.length;t++){const a=n[e[t]];if(a.messageType===o){const e=!!a.widgetId&&a.widgetId===i,t=!!a.dataSourceId&&a.dataSourceId===s;if(e||t){r=a;break}}}}if(r&&(r.actions||(r=r.set("actions",[]))),!r){const e=a.appConfigUtils.getUniqueId("messageConfig");r=(0,a.Immutable)({id:e,messageType:o,dataSourceId:s,widgetId:i,actions:[]})}return r})(p,t),S=new i.MessageActionGraph(p),y=`${o||s}-loop-candidate`;return u.forEach(e=>{const o=(0,a.Immutable)({actionId:y,widgetId:l||null,messageDataSourceId:(null==t?void 0:t.dataSourceId)||null,sectionId:c||null,messageWidgetId:(null==t?void 0:t.widgetId)||null,actionName:s,config:Z(n,e,g),version:""});d[e.dataSourceId]=!!S.checkLoopWithCandidateAction(f,o)}),d}const te=e=>{const{DataSourceSelector:o,types:i,useDataSources:s,onChange:n,widgetId:r,isMultiple:l,closeDataSourceListOnChange:c,hideDataView:d,sidePopperPosition:u,hideDs:g,enableLoopCheck:p=!1,actionName:m,actionId:h,actionConfig:v,messageType:f,messageWidgetId:S,triggerDataSourceId:y,actionWidgetId:b,actionSectionId:x,dataSources:I,dataSourcesInfo:w}=e,[D,j]=a.React.useState({}),C=a.React.useRef({});a.React.useEffect(()=>{C.current=D},[D]);const A=a.React.useCallback(e=>{var t,a;const o=null===(t=null==e?void 0:e.getMainDataSource)||void 0===t?void 0:t.call(e),i=null===(a=null==e?void 0:e.getRootDataSource)||void 0===a?void 0:a.call(e);return{dataSourceId:null==e?void 0:e.id,mainDataSourceId:(null==o?void 0:o.id)||(null==e?void 0:e.id),rootDataSourceId:null==i?void 0:i.id}},[]),T=a.React.useCallback(e=>{var t;const a=(null===(t=null==i?void 0:i.asMutable)||void 0===t?void 0:t.call(i,{deep:!1}))||i||[];return!Array.isArray(a)||0===a.length||a.includes(e)},[i]),M=a.React.useCallback((e=!1)=>{var t;const o=a.DataSourceManager.getInstance(),i=((null===(t=null==o?void 0:o.getDataSourcesAsArray)||void 0===t?void 0:t.call(o))||[]).filter(e=>{var t,a;return!(null===(a=null===(t=null==e?void 0:e.getDataSourceJson)||void 0===t?void 0:t.call(e))||void 0===a?void 0:a.isOutputFromWidget)});e&&(C.current={});const s=e?{}:Object.assign({},C.current),n=[];i.forEach(e=>{(null==e?void 0:e.id)&&T(e.type)&&void 0===s[e.id]&&n.push(A(e))});const r=ee({triggerMessageDescription:{messageType:f,widgetId:y?null:S,dataSourceId:y||null},actionId:h,actionName:m,actionConfig:v,actionWidgetId:b,actionSectionId:x,actionUseDataSources:n});Object.assign(s,r),(e||n.length>0)&&(C.current=s,j(s))},[A,T,f,y,S,h,m,v,b,x]),k=a.React.useCallback(e=>{if(null==e?void 0:e.isOutputFromWidget)return!1;if(!(null==e?void 0:e.id))return!1;const t=D[e.id];return void 0===t||t},[D]);a.React.useEffect(()=>{p&&M(!0)},[p,M]),a.React.useEffect(()=>{p&&M()},[p,M,I,w]);const R=a.React.useCallback(e=>!!(null==g?void 0:g(e))||!!p&&k(e),[p,g,k]);return(0,t.jsx)(o,{isMultiple:l,types:i,useDataSources:s,closeDataSourceListOnChange:c,hideAddDataButton:!0,hideTypeDropdown:!0,mustUseDataSource:!0,hideDs:R,onChange:n,widgetId:r,hideDataView:d,sidePopperPosition:u,enableToSelectOutputDsFromSelf:!0})};class ae extends a.React.PureComponent{constructor(e){super(e),this.actionName="filter data record action",this.modalStyle={position:"absolute",top:"0",bottom:"0",width:"259px",height:"auto",borderRight:"",borderBottom:"",paddingBottom:"1px"},this.getInitConfig=()=>{var e,t,o,i,s;const{messageWidgetId:n,messageType:r,config:l,dataSourceId:c}=this.props,d=a.DataSourceManager.getInstance();let g=null,p=!0;const m=this.getMessageUseDataSource();if(c&&!m)g=(0,a.Immutable)(a.dataSourceUtils.getUseDataSourceByDataSourceId(c));else if(m)g=j({widgetId:n,oldUseDataSource:m,dataSourceId:c,messageType:r,arcGISDataSourceTypes:a.DataSourceTypes});else{const l=u(n,r);if((null==l?void 0:l[0])&&1===(null==l?void 0:l.length)){const n=null===(e=d.getDataSource(null==l?void 0:l[0].dataSourceId))||void 0===e?void 0:e.getDataSourceJson();g=!n||n.type!==a.DataSourceTypes.WebMap&&n.type!==a.DataSourceTypes.WebScene?(0,a.Immutable)({dataSourceId:null===(t=null==l?void 0:l[0])||void 0===t?void 0:t.dataSourceId,mainDataSourceId:null===(o=null==l?void 0:l[0])||void 0===o?void 0:o.mainDataSourceId,dataViewId:null===(i=null==l?void 0:l[0])||void 0===i?void 0:i.dataViewId,rootDataSourceId:null===(s=null==l?void 0:l[0])||void 0===s?void 0:s.rootDataSourceId}):null}}const h=Array.isArray(l)?null==l?void 0:l[0]:l;if(void 0!==(null==h?void 0:h.enableQueryWithCurrentExtent)&&(p=h.enableQueryWithCurrentExtent),r===a.MessageType.ExtentChange){if(Array.isArray(l))return null==l?void 0:l.map(e=>this.getInitActionConfigItem(g,p,e));return[l?this.getInitActionConfigItem(g,p,l):this.getInitActionConfigItem(g,p,null)]}return this.getInitActionConfigItem(g,p,l)},this.getInitActionConfigItem=(e,t,a)=>{const{useDataSources:o}=this.props,i=A(o,null==a?void 0:a.actionUseDataSource);return{messageUseDataSource:e,actionUseDataSource:i,sqlExprObj:(null==i?void 0:i.dataSourceId)?a.sqlExprObj:null,enableQueryWithCurrentExtent:t}},this.onSettingChange=e=>{const t=C(e=K(e,this.props.config));this.props.onSettingChange({actionId:this.props.actionId,config:e,useDataSources:t})},this.handleTriggerLayerChange=e=>{let t=this.props.config;if(Array.isArray(t))t=null==t?void 0:t.map(t=>t=t.set("messageUseDataSource",(null==e?void 0:e[0])||null));else if(t=t.set("messageUseDataSource",(null==e?void 0:e[0])||null),0===e.length)t=t.set("connectionType",null);else{t=a.dataSourceUtils.getJimuUseDataSourcesRelationship(null==e?void 0:e[0],this.props.config.actionUseDataSource)?t.set("connectionType",a.MessageActionConnectionType.UseLayersRelationship):t.set("connectionType",null)}this.onSettingChange(t)},this.handleActionLayerChange=e=>{let t=this.props.config;if(Array.isArray(t)){const o={messageUseDataSource:this.getMessageUseDataSource(),actionUseDataSource:null,sqlExprObj:null,enableQueryWithCurrentExtent:!0,enabledDataRelationShip:!0};if(0===(null==e?void 0:e.length))t=(0,a.Immutable)([o]);else{const i=null==e?void 0:e.map(e=>Object.assign(Object.assign({},o),{actionUseDataSource:e}));t=(0,a.Immutable)(i)}}else if(t=t.set("actionUseDataSource",(null==e?void 0:e[0])||null).set("sqlExprObj",null),0===e.length)t=t.set("connectionType",null);else{t=a.dataSourceUtils.getJimuUseDataSourcesRelationship(this.props.config.messageUseDataSource,null==e?void 0:e[0])?t.set("connectionType",a.MessageActionConnectionType.UseLayersRelationship):t.set("connectionType",null)}this.onSettingChange(t)},this.handleActionConditionsChange=(e,t)=>{const{config:o}=this.props;let i=o;if(Array.isArray(o)&&1===(null==o?void 0:o.length)){const o=i[0].set(e,t);i=(0,a.Immutable)([o])}else i=o.set(e,t);this.onSettingChange(i)},this.switchEnabledQueryWithCurrentExtent=e=>{this.handleActionConditionsChange("enableQueryWithCurrentExtent",e)},this.checkIsDisableDataView=e=>{var t,o,i,s;if(this.props.messageType===a.MessageType.DataRecordsSelectionChange)return!0;const n=null===(o=null===(t=(0,a.getAppStore)().getState())||void 0===t?void 0:t.appStateInBuilder)||void 0===o?void 0:o.appConfig,r=null===(i=null==n?void 0:n.widgets)||void 0===i?void 0:i[e];if(r){return"Map"===(null===(s=null==r?void 0:r.manifest)||void 0===s?void 0:s.label)}return!1},this.checkIsShowFrameworkActionConditions=()=>{var e;return!(window.isExpressBuilder||!(null===(e=this.props.config)||void 0===e?void 0:e.actionUseDataSource)||!this.props.config.messageUseDataSource||Array.isArray(this.props.config))},this.getMessageUseDataSource=()=>{var e;const{config:t}=this.props;return Array.isArray(t)?null===(e=t[0])||void 0===e?void 0:e.messageUseDataSource:null==t?void 0:t.messageUseDataSource},this.checkIsNotRenderActionSetting=()=>{const{Button:e,Icon:t,Switch:a,Collapse:o,SettingSection:i,SettingRow:s,FieldSelector:n,DataSourceSelector:r,SqlExpressionBuilderPopup:l}=this.state;return!(e&&t&&a&&o&&i&&s&&n&&r&&l)},this.nls=(e,t)=>{const o=Object.assign({},i.defaultMessages,a.defaultMessages);return this.props.intl.formatMessage({id:e,defaultMessage:o[e]},t)},this.renderFrameworkActionConditions=()=>(0,t.jsx)(X,{config:this.props.config,onChange:this.onSettingChange,messageType:this.props.messageType,theme:this.props.theme,nls:this.nls,components:this.state}),this.renderFrameworkConditionsWhenQueryByExtent=()=>{const{Switch:e,SettingSection:a,Label:o}=this.state,i=this.props.config;let s,n;return Array.isArray(i)?(s=null==i?void 0:i[0],n=i.length>1||s.enableQueryWithCurrentExtent):(s=i,n=s.enableQueryWithCurrentExtent),(0,t.jsx)(a,{title:this.nls("frameworkAction_Conditions"),"aria-label":this.nls("frameworkAction_Conditions"),role:"group",css:J(this.props.theme),children:(0,t.jsxs)("div",{className:"conditions-content",children:[(0,t.jsx)("div",{children:(0,t.jsxs)(o,{check:!0,className:"d-flex align-items-center justify-content-between w-100 m-0",children:[(0,t.jsx)("span",{children:this.nls("frameworkAction_QueryByExtent")}),(0,t.jsx)(e,{checked:n,"aria-label":this.nls("frameworkAction_QueryByExtent"),onChange:e=>{this.switchEnabledQueryWithCurrentExtent(e.target.checked)}})]})}),(0,t.jsx)("div",{className:"conditions-divider"}),(0,t.jsx)(Y,{config:s,nls:this.nls,components:this.state,onChange:e=>{this.handleActionConditionsChange("sqlExprObj",e.sqlExprObj)}})]})})},this.getActionbactionUseDataSource=()=>{const{config:e}=this.props,t=[];return Array.isArray(e)?e.forEach(e=>{(null==e?void 0:e.actionUseDataSource)&&t.push(null==e?void 0:e.actionUseDataSource)}):(null==e?void 0:e.actionUseDataSource)&&t.push(null==e?void 0:e.actionUseDataSource),t},this.checkIsShowConditions=()=>{let e;return e=!Array.isArray(this.props.config)||1===this.props.config.length,!window.isExpressBuilder&&e},this.modalStyle.borderRight="1px solid black",this.modalStyle.borderBottom="1px solid black",this.state={isShowLayerList:!1,currentLayerType:null}}componentDidMount(){a.moduleLoader.loadModules(["jimu-ui","jimu-ui/advanced/setting-components","jimu-ui/advanced/data-source-selector","jimu-ui/advanced/sql-expression-builder"]).then(e=>{this.setState({Button:e[0].Button,Label:e[0].Label,Icon:e[0].Icon,Switch:e[0].Switch,Collapse:e[0].Collapse,Alert:e[0].Alert,SettingSection:e[1].SettingSection,SettingRow:e[1].SettingRow,FieldSelector:e[2].FieldSelector,DataSourceSelector:e[2].DataSourceSelector,SqlExpressionBuilderPopup:e[3].SqlExpressionBuilderPopup},()=>{let e=this.getInitConfig(),t=this.props.config;t=this.props.messageType===a.MessageType.ExtentChange?(0,a.Immutable)(e):t.set("messageUseDataSource",e.messageUseDataSource).set("actionUseDataSource",e.actionUseDataSource).set("sqlExprObj",e.sqlExprObj),this.onSettingChange(t)})})}componentDidUpdate(e,t){const{useDataSources:a,config:o}=this.props;if(e.config&&o){const e=function(e,t){let a=!1,o=e;if(Array.isArray(e))o=e.map(e=>{const o=T(e,t);return o.isConfigChange?(a=!0,o.newActionConfig):e});else{const i=T(e,t);i.isConfigChange&&(a=!0,o=i.newActionConfig)}return{isConfigChange:a,newActionConfig:o}}(o,a);(null==e?void 0:e.isConfigChange)&&this.onSettingChange(e.newActionConfig)}}getStyle(e){return a.css`
      .setting-header {
        padding: ${a.polished.rem(10)} ${a.polished.rem(16)} ${a.polished.rem(0)} ${a.polished.rem(16)}
      }

    `}render(){const{SettingSection:e,DataSourceSelector:o}=this.state,{messageWidgetId:i,messageType:s,dataSourceId:n}=this.props;if(this.checkIsNotRenderActionSetting())return null;const c=this.getMessageUseDataSource(),d=n?D({triggerDataSourceId:n,useDataSource:c}):w({widgetId:i,useDataSource:c,messageType:s,arcGISDataSourceTypes:a.DataSourceTypes}),u=this.getActionbactionUseDataSource(),g=n?"left":"right",p=(!n||s!==a.MessageType.DataSourceFilterChange)&&this.checkIsDisableDataView(this.props.messageWidgetId);return this.props.messageType===a.MessageType.ExtentChange?(0,t.jsxs)("div",{css:this.getStyle(this.props.theme),children:[(0,t.jsx)(e,{title:this.nls("frameworkAction_ActionLayer"),"aria-label":this.nls("frameworkAction_ActionLayer"),role:"group",children:(0,t.jsx)(te,{DataSourceSelector:o,isMultiple:!0,types:l,useDataSources:(0,a.Immutable)(u),enableLoopCheck:!0,actionName:this.actionName,actionId:this.props.actionId,actionConfig:this.props.config,messageType:this.props.messageType,messageWidgetId:this.props.messageWidgetId,triggerDataSourceId:this.props.dataSourceId,actionWidgetId:this.props.widgetId,actionSectionId:this.props.sectionId,dataSources:this.props.dataSources,dataSourcesInfo:this.props.dataSourcesInfo,onChange:this.handleActionLayerChange,widgetId:this.props.widgetId})}),this.checkIsShowConditions()&&this.renderFrameworkConditionsWhenQueryByExtent()]}):(0,t.jsxs)("div",{css:this.getStyle(this.props.theme),children:[(0,t.jsx)(e,{title:this.nls("messageAction_TriggerData"),"aria-label":this.nls("messageAction_TriggerData"),role:"group",children:(0,t.jsx)(o,{types:r,useDataSources:d.useDataSources,fromRootDsIds:d.fromRootDsIds,fromDsIds:d.fromDsIds,closeDataSourceListOnChange:!0,disableRemove:()=>d.isReadOnly,disableDataSourceList:d.isReadOnly,hideAddDataButton:!0,hideTypeDropdown:!0,mustUseDataSource:!0,onChange:this.handleTriggerLayerChange,widgetId:this.props.messageWidgetId,disableDataView:!n,hideDataView:p,sidePopperPosition:g,enableToSelectOutputDsFromSelf:!0})}),(0,t.jsx)(e,{title:this.nls("frameworkAction_ActionLayer"),"aria-label":this.nls("frameworkAction_ActionLayer"),role:"group",children:(0,t.jsx)(te,{DataSourceSelector:o,isMultiple:Array.isArray(this.props.config),types:l,useDataSources:(0,a.Immutable)(u),closeDataSourceListOnChange:!0,enableLoopCheck:!0,actionName:this.actionName,actionId:this.props.actionId,actionConfig:this.props.config,messageType:this.props.messageType,messageWidgetId:this.props.messageWidgetId,triggerDataSourceId:this.props.dataSourceId,actionWidgetId:this.props.widgetId,actionSectionId:this.props.sectionId,dataSources:this.props.dataSources,dataSourcesInfo:this.props.dataSourcesInfo,onChange:this.handleActionLayerChange,widgetId:this.props.widgetId,sidePopperPosition:g})}),this.checkIsShowFrameworkActionConditions()&&this.renderFrameworkActionConditions()]})}}ae.defaultProps={config:(0,a.Immutable)({messageUseDataSource:null,actionUseDataSource:null,sqlExprObj:null,enabledDataRelationShip:!0,enableQueryWithCurrentExtent:!0})};const oe=a.ReactRedux.connect(e=>({dataSources:e.appStateInBuilder&&e.appStateInBuilder.appConfig&&e.appStateInBuilder.appConfig.dataSources,dataSourcesInfo:e.appStateInBuilder&&e.appStateInBuilder.dataSourcesInfo}))((0,n.withTheme)(ae));class ie extends a.React.PureComponent{constructor(e){super(e),this.actionName="select data record action",this.modalStyle={position:"absolute",top:"0",bottom:"0",width:"259px",height:"auto",borderRight:"",borderBottom:"",paddingBottom:"1px"},this.getInitConfig=()=>{var e,t,o,i,s;const{messageWidgetId:n,messageType:r,config:l,dataSourceId:c,useDataSources:d}=this.props,g=a.DataSourceManager.getInstance();let p=null;const m=A(d,null==l?void 0:l.actionUseDataSource);if(c&&!this.props.config.messageUseDataSource)p=(0,a.Immutable)(a.dataSourceUtils.getUseDataSourceByDataSourceId(c));else if(this.props.config.messageUseDataSource)p=j({widgetId:n,oldUseDataSource:this.props.config.messageUseDataSource,dataSourceId:c,messageType:r,arcGISDataSourceTypes:a.DataSourceTypes});else{const l=u(n,r);if((null==l?void 0:l[0])&&1===(null==l?void 0:l.length)){const n=null===(e=g.getDataSource(null==l?void 0:l[0].dataSourceId))||void 0===e?void 0:e.getDataSourceJson();p=!n||n.type!==a.DataSourceTypes.WebMap&&n.type!==a.DataSourceTypes.WebScene?(0,a.Immutable)({dataSourceId:null===(t=null==l?void 0:l[0])||void 0===t?void 0:t.dataSourceId,mainDataSourceId:null===(o=null==l?void 0:l[0])||void 0===o?void 0:o.mainDataSourceId,dataViewId:null===(i=null==l?void 0:l[0])||void 0===i?void 0:i.dataViewId,rootDataSourceId:null===(s=null==l?void 0:l[0])||void 0===s?void 0:s.rootDataSourceId}):null}}return m&&m.dataSourceId?{messageUseDataSource:p,actionUseDataSource:m,sqlExprObj:this.props.config.sqlExprObj}:{messageUseDataSource:p,actionUseDataSource:m,sqlExprObj:null}},this.onSettingChange=e=>{const t=C(e=K(e,this.props.config));this.props.onSettingChange({actionId:this.props.actionId,config:e,useDataSources:t})},this.handleTriggerLayerChange=e=>{e&&e.length>0?this.handleTriggerLayerSelected(e[0]):this.handleRemoveLayerForTriggerLayer()},this.handleActionLayerChange=e=>{e&&e.length>0?this.handleActionLayerSelected(e[0]):this.handleRemoveLayerForActionLayer()},this.handleTriggerLayerSelected=e=>{let t=this.props.config.set("messageUseDataSource",e);t=a.dataSourceUtils.getJimuUseDataSourcesRelationship(e,this.props.config.actionUseDataSource)?t.set("connectionType",a.MessageActionConnectionType.UseLayersRelationship):t.set("connectionType",null),this.onSettingChange(t)},this.handleActionLayerSelected=e=>{let t=this.props.config.set("actionUseDataSource",e).set("sqlExprObj",null);t=a.dataSourceUtils.getJimuUseDataSourcesRelationship(this.props.config.messageUseDataSource,e)?t.set("connectionType",a.MessageActionConnectionType.UseLayersRelationship):t.set("connectionType",null),this.onSettingChange(t)},this.handleRemoveLayerForTriggerLayer=()=>{const e=this.props.config.set("messageUseDataSource",null).set("connectionType",null);this.onSettingChange(e)},this.handleRemoveLayerForActionLayer=()=>{const e=this.props.config.set("actionUseDataSource",null).set("sqlExprObj",null).set("connectionType",null);this.onSettingChange(e)},this.nls=(e,t)=>{const o=Object.assign({},i.defaultMessages,a.defaultMessages);return this.props.intl.formatMessage({id:e,defaultMessage:o[e]},t)},this.modalStyle.borderRight="1px solid black",this.modalStyle.borderBottom="1px solid black",this.state={isShowLayerList:!1,currentLayerType:null}}componentDidMount(){a.moduleLoader.loadModules(["jimu-ui","jimu-ui/advanced/setting-components","jimu-ui/advanced/data-source-selector","jimu-ui/advanced/sql-expression-builder"]).then(e=>{this.setState({Button:e[0].Button,Label:e[0].Label,Icon:e[0].Icon,Switch:e[0].Switch,Collapse:e[0].Collapse,Alert:e[0].Alert,SettingSection:e[1].SettingSection,SettingRow:e[1].SettingRow,FieldSelector:e[2].FieldSelector,DataSourceSelector:e[2].DataSourceSelector,SqlExpressionBuilderPopup:e[3].SqlExpressionBuilderPopup},()=>{const e=this.getInitConfig(),t=this.props.config.set("messageUseDataSource",e.messageUseDataSource).set("actionUseDataSource",e.actionUseDataSource).set("sqlExprObj",e.sqlExprObj);this.onSettingChange(t)})})}getStyle(e){return a.css`
      .setting-header {
        padding: ${a.polished.rem(10)} ${a.polished.rem(16)} ${a.polished.rem(0)} ${a.polished.rem(16)}
      }
    `}render(){const{Button:e,Icon:o,Switch:i,Collapse:s,SettingSection:n,SettingRow:c,FieldSelector:d,DataSourceSelector:u,SqlExpressionBuilderPopup:g}=this.state,{messageWidgetId:p,messageType:m,config:h,dataSourceId:v}=this.props;if(!(e&&o&&i&&s&&n&&c&&d&&u&&g))return null;const f=v?D({triggerDataSourceId:v,useDataSource:h.messageUseDataSource}):w({widgetId:p,useDataSource:h.messageUseDataSource,messageType:m,arcGISDataSourceTypes:a.DataSourceTypes}),S=v?"left":"right",y=!(v&&m===a.MessageType.DataSourceFilterChange);return(0,t.jsxs)("div",{css:this.getStyle(this.props.theme),children:[(0,t.jsx)(n,{role:"group",title:this.nls("messageAction_TriggerData"),"aria-label":this.nls("messageAction_TriggerData"),children:(0,t.jsx)(u,{types:r,useDataSources:f.useDataSources,fromRootDsIds:f.fromRootDsIds,fromDsIds:f.fromDsIds,closeDataSourceListOnChange:!0,disableRemove:()=>f.isReadOnly,disableDataSourceList:f.isReadOnly,hideAddDataButton:!0,hideTypeDropdown:!0,mustUseDataSource:!0,onChange:this.handleTriggerLayerChange,widgetId:this.props.messageWidgetId,hideDataView:y,sidePopperPosition:S,enableToSelectOutputDsFromSelf:!0})}),(0,t.jsx)(n,{role:"group",title:this.nls("frameworkAction_ActionLayer"),"aria-label":this.nls("frameworkAction_ActionLayer"),children:(0,t.jsx)(te,{DataSourceSelector:u,types:l,useDataSources:this.props.config.actionUseDataSource?(0,a.Immutable)([this.props.config.actionUseDataSource]):(0,a.Immutable)([]),closeDataSourceListOnChange:!0,enableLoopCheck:!0,actionName:this.actionName,actionId:this.props.actionId,actionConfig:this.props.config,messageType:this.props.messageType,messageWidgetId:this.props.messageWidgetId,triggerDataSourceId:this.props.dataSourceId,actionWidgetId:this.props.widgetId,actionSectionId:this.props.sectionId,dataSources:this.props.dataSources,dataSourcesInfo:this.props.dataSourcesInfo,onChange:this.handleActionLayerChange,widgetId:this.props.widgetId,hideDataView:!0,sidePopperPosition:S})}),this.props.config&&this.props.config.actionUseDataSource&&this.props.config.messageUseDataSource&&(0,t.jsx)(X,{config:h,onChange:this.onSettingChange,messageType:m,theme:this.props.theme,nls:this.nls,components:this.state})]})}}ie.defaultProps={config:(0,a.Immutable)({messageUseDataSource:null,actionUseDataSource:null,sqlExprObj:null,enabledDataRelationShip:!0})};const se=a.ReactRedux.connect(e=>({dataSources:e.appStateInBuilder&&e.appStateInBuilder.appConfig&&e.appStateInBuilder.appConfig.dataSources,dataSourcesInfo:e.appStateInBuilder&&e.appStateInBuilder.dataSourcesInfo}))((0,n.withTheme)(ie));function ne(e){const{actionId:o,config:s,messageType:n,messageWidgetId:r,onSettingChange:l,widgetId:c,dataSourceId:d}=e,g=a.hooks.useTranslation(Object.assign({},i.defaultMessages,a.defaultMessages)),[p,m]=a.React.useState({SettingSection:null,SettingRow:null,DataSourceSelector:null,Label:null,Radio:null,dsTypes:[]}),h=a.React.useCallback(()=>{var e;if(d)return[a.dataSourceUtils.getUseDataSourceByDataSourceId(d)];const t=u(r,n);return(null===(e=null==t?void 0:t.asMutable)||void 0===e?void 0:e.call(t,{deep:!0}))||[]},[r,n,d]),v=a.React.useMemo(()=>!(!s||!Object.prototype.hasOwnProperty.call(s,"useAllData")&&!Object.prototype.hasOwnProperty.call(s,"useDataSources")),[s]),f=a.React.useMemo(()=>s&&Object.prototype.hasOwnProperty.call(s,"useAllData")?!!s.useAllData:!s||!Object.prototype.hasOwnProperty.call(s,"useDataSources"),[s]),S=a.React.useCallback(()=>v&&null!=(null==s?void 0:s.useDataSources)?s.useDataSources:h(),[v,null==s?void 0:s.useDataSources,h]),y=a.React.useMemo(()=>S(),[S]),b=a.React.useCallback(e=>{const t=e||[];l({actionId:o,config:(0,a.Immutable)({useAllData:!1,useDataSources:t}),useDataSources:t})},[o,l]),x=a.React.useCallback(()=>{l({actionId:o,config:(0,a.Immutable)({useAllData:!0,useDataSources:[]}),useDataSources:[]})},[o,l]),I=a.React.useCallback(()=>{const e=h();l({actionId:o,config:(0,a.Immutable)({useAllData:!1,useDataSources:e}),useDataSources:e})},[o,h,l]);a.React.useEffect(()=>{a.moduleLoader.loadModules(["jimu-ui/advanced/setting-components","jimu-ui/advanced/data-source-selector","jimu-core","jimu-ui"]).then(e=>{const t=e[2],a=e[3];m({SettingSection:e[0].SettingSection,SettingRow:e[0].SettingRow,DataSourceSelector:e[1].DataSourceSelector,Label:a.Label,Radio:a.Radio,dsTypes:[t.AllDataSourceTypes.FeatureLayer,t.AllDataSourceTypes.SceneLayer,t.AllDataSourceTypes.OrientedImageryLayer,t.AllDataSourceTypes.ImageryLayer,t.AllDataSourceTypes.BuildingComponentSubLayer,t.AllDataSourceTypes.SubtypeGroupLayer,t.AllDataSourceTypes.SubtypeSublayer,t.AllDataSourceTypes.KnowledgeGraphLayer,t.AllDataSourceTypes.KnowledgeGraphSublayer]})})},[]),a.React.useEffect(()=>{p.SettingSection&&p.DataSourceSelector&&(v||l({actionId:o,config:(0,a.Immutable)({useAllData:!0,useDataSources:[]}),useDataSources:[]}))},[o,v,null==s?void 0:s.useDataSources,null==s?void 0:s.useAllData,l,p.SettingSection,p.SettingRow,p.DataSourceSelector,p.Label,p.Radio,S]);const{SettingSection:w,SettingRow:D,DataSourceSelector:j,Label:C,Radio:A,dsTypes:T}=p;return w&&D&&j&&C&&A?(0,t.jsxs)(w,{role:"group","aria-label":g("frameworkAction_ActionLayer"),style:{borderBottom:"none"},children:[(0,t.jsx)(D,{children:(0,t.jsxs)(C,{check:!0,centric:!0,className:"justify-content-start",children:[(0,t.jsx)(A,{name:"clearDataSelectionUseAllData",style:{cursor:"pointer"},value:"all",className:"mr-2",checked:f,onClick:x}),g("allDataWithoutCount")]})}),(0,t.jsx)(D,{children:(0,t.jsxs)(C,{check:!0,centric:!0,className:"justify-content-start",children:[(0,t.jsx)(A,{name:"clearDataSelectionUseCustomData",style:{cursor:"pointer"},value:"custom",className:"mr-2",checked:!f,onClick:I}),g("customizeOption")]})}),!f&&(0,t.jsx)(D,{children:(0,t.jsx)(j,{isMultiple:!0,types:(0,a.Immutable)(T),useDataSources:(0,a.Immutable)(y),closeDataSourceListOnChange:!0,hideAddDataButton:!0,hideTypeDropdown:!0,hideDataView:!0,mustUseDataSource:!0,onChange:b,widgetId:c,enableToSelectOutputDsFromSelf:!0,sidePopperPosition:d?"left":"right"})})]}):null}function re(e){const{actionId:o,config:s,messageType:n,messageWidgetId:r,onSettingChange:l,widgetId:c,dataSourceId:d}=e,g=a.hooks.useTranslation(Object.assign({},i.defaultMessages,a.defaultMessages)),[p,m]=a.React.useState({SettingSection:null,SettingRow:null,DataSourceSelector:null,Label:null,Radio:null,dsTypes:[]}),h=a.React.useCallback(()=>{var e;if(d)return[a.dataSourceUtils.getUseDataSourceByDataSourceId(d)];const t=u(r,n);return(null===(e=null==t?void 0:t.asMutable)||void 0===e?void 0:e.call(t,{deep:!0}))||[]},[r,n,d]),v=a.React.useMemo(()=>!(!s||!Object.prototype.hasOwnProperty.call(s,"useAllData")&&!Object.prototype.hasOwnProperty.call(s,"useDataSources")),[s]),f=a.React.useMemo(()=>s&&Object.prototype.hasOwnProperty.call(s,"useAllData")?!!s.useAllData:!s||!Object.prototype.hasOwnProperty.call(s,"useDataSources"),[s]),S=a.React.useCallback(()=>v&&null!=(null==s?void 0:s.useDataSources)?s.useDataSources:h(),[v,null==s?void 0:s.useDataSources,h]),y=a.React.useMemo(()=>S(),[S]),b=a.React.useCallback(e=>{const t=e||[];l({actionId:o,config:(0,a.Immutable)({useAllData:!1,useDataSources:t}),useDataSources:t})},[o,l]),x=a.React.useCallback(()=>{l({actionId:o,config:(0,a.Immutable)({useAllData:!0,useDataSources:[]}),useDataSources:[]})},[o,l]),I=a.React.useCallback(()=>{const e=h();l({actionId:o,config:(0,a.Immutable)({useAllData:!1,useDataSources:e}),useDataSources:e})},[o,h,l]);a.React.useEffect(()=>{a.moduleLoader.loadModules(["jimu-ui/advanced/setting-components","jimu-ui/advanced/data-source-selector","jimu-core","jimu-ui"]).then(e=>{const t=e[2],a=e[3];m({SettingSection:e[0].SettingSection,SettingRow:e[0].SettingRow,DataSourceSelector:e[1].DataSourceSelector,Label:a.Label,Radio:a.Radio,dsTypes:[t.AllDataSourceTypes.FeatureLayer,t.AllDataSourceTypes.SceneLayer,t.AllDataSourceTypes.OrientedImageryLayer,t.AllDataSourceTypes.ImageryLayer,t.AllDataSourceTypes.BuildingComponentSubLayer,t.AllDataSourceTypes.SubtypeGroupLayer,t.AllDataSourceTypes.SubtypeSublayer,t.AllDataSourceTypes.KnowledgeGraphLayer,t.AllDataSourceTypes.KnowledgeGraphSublayer]})})},[]),a.React.useEffect(()=>{p.SettingSection&&p.DataSourceSelector&&(v||l({actionId:o,config:(0,a.Immutable)({useAllData:!0,useDataSources:[]}),useDataSources:[]}))},[o,v,null==s?void 0:s.useDataSources,null==s?void 0:s.useAllData,l,p.SettingSection,p.SettingRow,p.DataSourceSelector,p.Label,p.Radio,S]);const{SettingSection:w,SettingRow:D,DataSourceSelector:j,Label:C,Radio:A,dsTypes:T}=p;return w&&D&&j&&C&&A?(0,t.jsxs)(w,{role:"group","aria-label":g("frameworkAction_ActionLayer"),style:{borderBottom:"none"},children:[(0,t.jsx)(D,{children:(0,t.jsxs)(C,{check:!0,centric:!0,className:"justify-content-start",children:[(0,t.jsx)(A,{name:"clearDataFilterUseAllData",style:{cursor:"pointer"},value:"all",className:"mr-2",checked:f,onClick:x}),g("allDataWithoutCount")]})}),(0,t.jsx)(D,{children:(0,t.jsxs)(C,{check:!0,centric:!0,className:"justify-content-start",children:[(0,t.jsx)(A,{name:"clearDataFilterUseCustomData",style:{cursor:"pointer"},value:"custom",className:"mr-2",checked:!f,onClick:I}),g("customizeOption")]})}),!f&&(0,t.jsx)(D,{children:(0,t.jsx)(j,{isMultiple:!0,types:(0,a.Immutable)(T),useDataSources:(0,a.Immutable)(y),closeDataSourceListOnChange:!0,hideAddDataButton:!0,hideTypeDropdown:!0,mustUseDataSource:!0,onChange:b,widgetId:c,enableToSelectOutputDsFromSelf:!0,sidePopperPosition:d?"left":"right"})})]}):null}var le=g(79298),ce=g(13089);const de=(0,a.Immutable)([a.DataSourceTypes.FeatureLayer,a.DataSourceTypes.SceneLayer,a.DataSourceTypes.BuildingComponentSubLayer,a.DataSourceTypes.ImageryLayer,a.DataSourceTypes.OrientedImageryLayer,a.DataSourceTypes.SubtypeGroupLayer,a.DataSourceTypes.SubtypeSublayer]);class ue extends a.React.PureComponent{constructor(e){var t,o;super(e),this.getDefaultView=()=>{var e;const{views:t,sectionId:o}=this.props;return(null===(e=(0,a.getAppStore)().getState().appStateInBuilder)||void 0===e?void 0:e.appConfig).sections[o].defaultView||t[0]},this.handleViewChange=(e,t)=>{var a,o,i;this.props.onSettingChange({actionId:this.props.actionId,config:{sectionId:this.props.sectionId,useDataSources:null!==(o=null===(a=this.props.config)||void 0===a?void 0:a.useDataSources)&&void 0!==o?o:[],resetToDefaultView:(null===(i=this.props.config)||void 0===i?void 0:i.resetToDefaultView)||!1,viewId:t}})},this.handleUseAllData=()=>{var e,t;this.setState({useCustomData:!1}),this.props.onSettingChange({actionId:this.props.actionId,config:{sectionId:this.props.sectionId,viewId:(null===(e=this.props.config)||void 0===e?void 0:e.viewId)||this.getDefaultView(),resetToDefaultView:(null===(t=this.props.config)||void 0===t?void 0:t.resetToDefaultView)||!1,useDataSources:[]}})},this.handleDataChange=e=>{var t,a;this.props.onSettingChange({actionId:this.props.actionId,config:{sectionId:this.props.sectionId,viewId:(null===(t=this.props.config)||void 0===t?void 0:t.viewId)||this.getDefaultView(),resetToDefaultView:(null===(a=this.props.config)||void 0===a?void 0:a.resetToDefaultView)||!1,useDataSources:(null==e?void 0:e.length)>0?e:[]}})},this.handleResetToDefaultViewChange=(e,t)=>{var a,o,i;this.props.onSettingChange({actionId:this.props.actionId,config:{sectionId:this.props.sectionId,viewId:(null===(a=this.props.config)||void 0===a?void 0:a.viewId)||this.getDefaultView(),resetToDefaultView:t,useDataSources:null!==(i=null===(o=this.props.config)||void 0===o?void 0:o.useDataSources)&&void 0!==i?i:[]}})},this.state={useCustomData:(null===(o=null===(t=this.props.config)||void 0===t?void 0:t.useDataSources)||void 0===o?void 0:o.length)>0}}render(){var e,i;const{views:s,config:n,messageWidgetId:r,dataSourceId:l}=this.props,c=null===(e=(0,a.getAppStore)().getState().appStateInBuilder)||void 0===e?void 0:e.appConfig,d=(null==n?void 0:n.viewId)||this.getDefaultView(),u=(null==n?void 0:n.resetToDefaultView)||!1,g=null!=l,p=(0,a.Immutable)([a.dataSourceUtils.getUseDataSourceByDataSourceId(l)]);return c&&(null==s?void 0:s.length)>0?(0,t.jsxs)("div",{children:[(0,t.jsxs)(le.SettingSection,{title:this.props.intl.formatMessage({id:"messageAction_TriggerData"}),children:[!g&&(0,t.jsx)(le.SettingRow,{children:(0,t.jsxs)("div",{children:[(0,t.jsx)("div",{children:(0,t.jsxs)(o.Label,{check:!0,centric:!0,className:"justify-content-start",children:[(0,t.jsx)(o.Radio,{name:"useAllData",style:{cursor:"pointer"},value:"all",className:"mr-2",checked:!this.state.useCustomData,onClick:this.handleUseAllData}),this.props.intl.formatMessage({id:"allDataWithoutCount"})]})}),(0,t.jsx)("div",{className:"mt-2",children:(0,t.jsxs)(o.Label,{check:!0,centric:!0,className:"justify-content-start",children:[(0,t.jsx)(o.Radio,{name:"useCustomData",style:{cursor:"pointer"},value:"custom",className:"mr-2",checked:this.state.useCustomData,onClick:()=>{this.setState({useCustomData:!0})}}),this.props.intl.formatMessage({id:"custom"})]})})]})}),(this.state.useCustomData||g)&&(0,t.jsxs)(le.SettingRow,{flow:"wrap",children:[!g&&(0,t.jsx)(le.MessageActionDataSelector,{messageWidgetId:r,messageType:a.MessageType.DataRecordsSelectionChange,types:de,useDataSources:(0,a.Immutable)(null!==(i=null==n?void 0:n.useDataSources)&&void 0!==i?i:[]),onChange:this.handleDataChange}),g&&(0,t.jsx)(ce.DataSourceSelector,{types:de,fromDsIds:(0,a.Immutable)([l]),useDataSources:p,disableDataSourceList:g,mustUseDataSource:!0,isMultiple:!0,isMultipleDataView:!0,hideAddDataButton:!0,hideDataView:!0,hideTypeDropdown:!0,enableToSelectOutputDsFromSelf:!0,disableSelection:()=>!0,disableRemove:()=>!0})]})]}),(0,t.jsxs)(le.SettingSection,{title:this.props.intl.formatMessage({id:"messageAction_ChangeView"}),children:[(0,t.jsx)(le.SettingRow,{children:(0,t.jsx)(o.Select,{value:d,onChange:this.handleViewChange,children:s.map(e=>{const a=c.views[e];return(0,t.jsx)("option",{value:e,children:a.label||e},e)})})}),(0,t.jsx)(le.SettingRow,{children:(0,t.jsxs)(o.Label,{centric:!0,children:[(0,t.jsx)(o.Checkbox,{"aria-label":this.props.intl.formatMessage({id:"resetToDefaultView"}),checked:u,onChange:this.handleResetToDefaultViewChange}),(0,t.jsx)("span",{className:"ml-2",children:this.props.intl.formatMessage({id:"resetToDefaultView"})})]})})]})]}):null}}const ge=a.ReactRedux.connect((e,t)=>{var a,o;const{sectionId:i}=t,s=null===(a=e.appStateInBuilder)||void 0===a?void 0:a.appConfig,n=null===(o=null==s?void 0:s.sections)||void 0===o?void 0:o[i];return n?{views:n.views}:{views:null}})(ue);var pe,me=g(41496);!function(e){e.Small="SMALL",e.Medium="MEDIUM",e.Large="LARGE",e.Pending="PENDING"}(pe||(pe={}));const he=[a.MessageType.DataRecordsSelectionChange,a.MessageType.DataSourceFilterChange],ve=(e,t,a)=>a?i.AppMessageManager.getInstance().getFilteredActions(e,void 0,t):i.AppMessageManager.getInstance().getFilteredActions(e,t),fe=(e,t,o=!1)=>{var s,n,r,l;const c=(0,i.getAppConfigAction)().appConfig,d=null===(s=null==c?void 0:c.widgets)||void 0===s?void 0:s[e];if(!d&&!o)return(0,a.Immutable)([]);const u=o?he:null===(n=null==d?void 0:d.manifest)||void 0===n?void 0:n.publishMessages,g=a.i18n.getIntl(),p=[];if(u)for(let e=0;e<u.length;e++){let o=!1;if(t)for(let a=0;a<t.length;a++){const i=(null===(r=u[e])||void 0===r?void 0:r.messageType)?null===(l=u[e])||void 0===l?void 0:l.messageType:u[e];if(t[a].messageType===i){o=!0;break}}if(!o){const t=u[e],o=(null==t?void 0:t.messageType)||t;p.push({messageType:o,messageLabel:(0,a.getMessageTypeLabel)(o,g)})}}return(0,a.Immutable)(p)},Se=(e,t,o=!1,s=!1,n="widgetId",r)=>{const l=[],c=[];let d=[];const u=[],g=(0,i.getAppConfigAction)().appConfig,p=null!=r?r:ve(e,t,s),m=function(e){const t=new Set;for(const o of e)o.sectionId?t.add(a.LayoutItemType.Section):o.widgetId&&t.add(a.LayoutItemType.Widget);const o=new Map;for(const e of t){const t=(0,a.getAppStore)().getState().appStateInBuilder.browserSizeMode;o.set(e,new Set(Te(e)[t]||[]))}return o}(p);for(let i=0;i<p.length;i++){const s=p[i].widgetId,r=p[i].sectionId;if(s||r){const d=r||s,h=!!r,v=h?a.LayoutItemType.Section:a.LayoutItemType.Widget,f=m.get(v).has(d),S=xe(e,t,p[i],h,n).includes(d)&&o;if(!u.includes(d)&&(f||S))if(u.push(d),h){const e=g.sections[r];!e||"widgetId"===n&&e.id===t||c.push(e)}else{const e=g.widgets[s];if(e){if("widgetId"===n&&e.id===t)continue;l.push(e)}}}else{d=[{uri:p[i].id,label:"Framework"}]}}return{widgetTargets:l,sectionTargets:c,frameWorkTargets:d}};function ye(e){(null==e?void 0:e.actions)&&e.actions.forEach(t=>{const a=i.AppMessageManager.getInstance().getAction(t.widgetId,t.actionName);a&&a.onRemoveListen(e.messageType,e.widgetId,e.dataSourceId)})}function be(e,t){const a=i.AppMessageManager.getInstance().getAllActions();let o=null,s=null;for(let t=0;t<a.length;t++)if(e.actionId.includes(a[t].id)){o=a[t];break}return o&&(s=i.AppMessageManager.getInstance().getActionSettingComponentUri(o,t,e.messageWidgetId)),s}function xe(e,t,a,o,s="widgetId"){var n;const r=o?a.sectionId:a.widgetId;if(!r)return[];const l=null===(n=(0,i.getAppConfigAction)().appConfig)||void 0===n?void 0:n.messageConfigs,c=[];return Object.keys(l).forEach(i=>{const n=l[i];if(!(null==n?void 0:n.manageByWidget)&&(null==n?void 0:n[s])===t&&e===(null==n?void 0:n.messageType)){((null==n?void 0:n.actions)||[]).forEach(e=>{(o?e.sectionId:e.widgetId)===r&&c.push(r||(null==a?void 0:a.name))})}}),c}const Ie=(e,t,a,o=!1,i)=>{const s=[],n=[];e.id;const r=null!=i?i:ve(a,t,o);for(let t=0;t<r.length;t++){const a=r[t];(!n.includes(a.name)&&!e.id&&!a.widgetId&&!a.sectionId||e.id&&r[t].widgetId===e.id||e.id&&r[t].sectionId===e.id)&&(n.push(r[t].name),s.push(r[t]))}return s},we=(e,t,a=!1,o=!1,i="widgetId")=>{const s=ve(e,t,o),n=Se(e,t,a,o,i,s),r=a=>({targets:a,actions:Ie(a,t,e,o,s)});return{widgetTargets:n.widgetTargets.map(r),sectionTargets:n.sectionTargets.map(r),frameWorkTargets:n.frameWorkTargets.map(r)}},De=(e,t)=>{const a=e=>e.filter(e=>!t||e.actions.some(e=>e.name===t.name)).map(e=>e.targets);return{widgetTargets:a(e.widgetTargets),sectionTargets:a(e.sectionTargets),frameWorkTargets:a(e.frameWorkTargets)}};const je=(e,t,a)=>{const{useDataSources:o,config:i,actionId:s}=e;if(function(e,t){var a;const o=Ce(e,t)||[],i=Ce(t,e)||[];return(null===(a=o.concat(i))||void 0===a?void 0:a.length)>0}(null==a?void 0:a.config,i)&&s===(null==a?void 0:a.actionId)){const e=Object.assign([],t.actions);let n=null;for(let t=0;t<e.length;t++)if(e[t].actionId===s&&e[t].widgetId===a.widgetId){e[t]=e[t].set("config",i).set("useDataSources",o),n=e[t];break}return{action:n,message:t=t.set("actions",e)}}},Ce=(e,t)=>{const a=[],o=(e,t,i)=>{for(const s in e){const n=e[s],r=null==t?void 0:t[s],l=i?`${i}.${s}`:s;"object"==typeof n&&"object"==typeof r?o(n,r,l):n!==r&&a.push(l)}};return o(e,t,""),a};function Ae(e,t){const o=t||e,i=[],s=Te(!!t?a.LayoutItemType.Section:a.LayoutItemType.Widget),n=(0,a.getAppStore)().getState().appStateInBuilder.browserSizeMode,r=s[n];if(!(null==r?void 0:r.includes(o)))for(const e in s){const t=s[e];e!==n&&t.includes(o)&&i.push(e)}return o&&!Object.values(s).some(e=>e.includes(o))&&0===(null==i?void 0:i.length)&&i.push(pe.Pending),i}function Te(e=a.LayoutItemType.Widget){const t={SMALL:[],MEDIUM:[],LARGE:[]},o=Me(a.ContainerType.Page,e),i=Me(a.ContainerType.Dialog,e),s=Me(a.ContainerType.Header,e),n=Me(a.ContainerType.Footer,e);for(const e in t){const a=o[e].concat(i[e]).concat(s[e]).concat(n[e]);t[e]=a}return t}function Me(e,t=a.LayoutItemType.Widget){const o=(0,a.getAppStore)().getState().appStateInBuilder,i=null==o?void 0:o.appConfig,s=function(e){const t=(0,a.getAppStore)().getState().appStateInBuilder,o=null==t?void 0:t.appConfig,i=(null==o?void 0:o.pages)||{},s=(null==o?void 0:o.dialogs)||{};let n;switch(e){case a.ContainerType.Page:n=i;break;case a.ContainerType.Dialog:n=s;break;case a.ContainerType.Header:n={header:(null==o?void 0:o.header)||{}};break;case a.ContainerType.Footer:n={footer:(null==o?void 0:o.footer)||{}}}return n}(e),n={SMALL:[],MEDIUM:[],LARGE:[]};if(!s)return n;for(const o in s){const r=s[o];if(e===a.ContainerType.Page&&(!(null==r?void 0:r.layout)||(null==r?void 0:r.type)!==a.PageType.Normal))continue;const l=(null==r?void 0:r.layout)||{};for(const a in l){const o={type:e,id:null==r?void 0:r.id},s=me.searchUtils.getContentsInContainerRecursive(i,o,t,a);let l=(null==n?void 0:n[a])||[];l=l.concat(s),n[a]=l}}return n}const ke=e=>({key:e.dataSourceId?"dataSourceId":"widgetId",id:e.dataSourceId||e.widgetId,isFrameworkMessage:!!e.dataSourceId}),Re=(e,t)=>`${e.key}:${e.id}:${t}`,Le=e=>e.label||e.name,Ne=(e,t)=>{var a,o,s,n,r;const l=e.widgetId?(0,i.getAppConfigAction)().appConfig.widgets[e.widgetId]:null,c=null===(o=null===(a=null==l?void 0:l.manifest)||void 0===a?void 0:a.i18nMessages)||void 0===o?void 0:o[`_action_${e.actionName}_label`];if(c)return c;const d=null===(r=null===(n=null===(s=null==l?void 0:l.manifest)||void 0===s?void 0:s.messageActions)||void 0===n?void 0:n.find(t=>t.name===e.actionName))||void 0===r?void 0:r.label;if(d)return d;const u=null!=t?t:i.AppMessageManager.getInstance().getAllActions().find(t=>e.actionId.includes(t.id));return(null==u?void 0:u.label)||e.actionName},Oe=(e,t,a)=>{const o=null==a?void 0:a[e.actionId];if(o)return o;const i=t.find(t=>t.name===e.actionName);return i||(e.actionName?void 0:t.filter(t=>e.actionId===t.id||e.actionId.startsWith(`${t.id}-`)).sort((e,t)=>t.id.length-e.id.length)[0])},Ue=e=>!(e.widgetId||e.sectionId)||0===Ae(e.widgetId,e.sectionId).length,Be={[a.MessageType.ButtonClick]:"message_ButtonClickTip",[a.MessageType.DataSourcesChange]:"message_DataSourcesChangeTip",[a.MessageType.DataSourceFilterChange]:"message_DataSourceFilterChangeTip",[a.MessageType.ExtentChange]:"message_ExtentChangeTip",[a.MessageType.LocationChange]:"message_LocationChangeTip",[a.MessageType.DataRecordSetChange]:"message_DataRecordSetChangeTip",[a.MessageType.DataRecordsSelectionChange]:"message_DataRecordsSelectionChangeTip",[a.MessageType.ViewChange]:"message_ViewChangeTip"},Ee=(e,t)=>{const a=e.label||e.label||"Framework";return t?`${a} (${t})`:a},Fe=(e,t,o=(0,i.getAppConfigAction)().appConfig)=>{var s,n,r;const l=(0,a.getAppStore)().getState();return((e,t,o,i,s)=>{const n=new Map,r=new Map,l={id:"widgets-other",label:(null==i?void 0:i("targetWidgets"))||"Widgets",options:[]};for(const e of Object.keys(t.pages||{})){const i=me.searchUtils.getContentsInContainerRecursive(t,{type:a.ContainerType.Page,id:e},a.LayoutItemType.Widget,o);for(const a of i)r.has(a)||r.set(a,{id:e,label:t.pages[e].label})}e.widgetTargets.forEach(e=>{var t;const a=r.get(e.id);a?(n.has(a.id)||n.set(a.id,{id:a.id,label:a.id===s&&null!==(t=null==i?void 0:i("currentPage"))&&void 0!==t?t:a.label,options:[]}),n.get(a.id).options.push({target:e,label:Ee(e,a.id===s?void 0:a.label)})):l.options.push({target:e,label:Ee(e)})});const c=Array.from(n.values());if(l.options.length&&c.push(l),e.sectionTargets.length&&c.push({id:"sections",label:(null==i?void 0:i("targetSections"))||"Sections",options:e.sectionTargets.map(e=>({target:e,label:Ee(e)}))}),e.frameWorkTargets.length){const t=(null==i?void 0:i("actionFramework"))||"Data";c.push({id:"framework",label:t,showHeader:!1,options:e.frameWorkTargets.map(e=>({target:e,label:t}))})}return c})(e,o,(null===(s=l.appStateInBuilder)||void 0===s?void 0:s.browserSizeMode)||a.BrowserSizeMode.Large,t,null===(r=null===(n=l.appStateInBuilder)||void 0===n?void 0:n.appRuntimeInfo)||void 0===r?void 0:r.currentPageId)},We=(e,t,a,o,i=[])=>{var s,n,r;let l,c=o("chooseTarget");const d=e.widgetId||e.sectionId;let u;d?(l=e.widgetId?null===(s=null==a?void 0:a.widgets)||void 0===s?void 0:s[d]:null===(n=null==a?void 0:a.sections)||void 0===n?void 0:n[d],l&&(c=((e,t)=>{for(const a of e){const e=a.options.find(e=>e.target.id===t);if(e)return e.label}return null})(i,d)||Ee(l))):e.actionName&&(c=o("actionFramework"));try{u=null===(r=null==t?void 0:t.getCustomTargetLabel)||void 0===r?void 0:r.call(t,e.config)}catch(e){u=void 0}return"string"==typeof u&&(c=u),{target:l,targetLabel:c,customTargetLabel:u}};var _e=g(98640),ze=g(64471),Pe=g.n(ze);const $e=e=>(0,t.jsx)(L,Object.assign({},e,{src:Pe()}));var qe=g(24431),Ve=g.n(qe);const He=e=>(0,t.jsx)(L,Object.assign({},e,{src:Ve()})),Ge=()=>a.css`
  .action-selector-list {
    min-width: 200px;
    max-width: 100vw;
    max-height: 200px;
    margin-block: 4px;
    overflow-y: auto;
    .jimu-dropdown-item:not(.jimu-dropdown-item-divider) {
      padding: 4px 8px;
      min-height: 26px;
    }
    .no-data-label {
      margin: 4px 8px;
      font-style: italic;
      opacity: 0.75;
    }
  }
`,Je=e=>a.css`
  &.modal-dialog {
    width: 480px;
    max-width: calc(100% - 32px);
    margin-inline: auto;
  }
  .modal-content {
    border: 0;
  }
  .modal-header, .modal-body {
    padding-inline: 20px;
  }
  .modal-header {
    color: ${e.ref.palette.neutral[1e3]};
    .modal-title {
      font-size: ${a.polished.rem(16)};
    }
  }
  .message-enable-description {
    font-size: ${a.polished.rem(13)};
    color: ${e.ref.palette.neutral[1e3]};
  }
  .message-enable-conflicts {
    max-height: ${a.polished.rem(160)};
    overflow-y: auto;
    background-color: ${e.ref.palette.neutral[300]};
    color: ${e.ref.palette.neutral[1100]};
    font-size: ${a.polished.rem(14)};
    li + li {
      margin-top: ${e.sys.spacing(2)};
    }
  }
  .message-enable-conflict-list {
    margin: 0;
    padding-inline-start: ${e.sys.spacing(4)};
    list-style-type: disc;
    &.message-enable-conflict-single {
      padding-inline-start: 0;
      list-style-type: none;
    }
  }
  .message-enable-conflict-row {
    display: flex;
    align-items: center;
    min-width: 0;
  }
  .message-enable-action-label, .message-enable-target-label {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .message-enable-target-label {
    display: flex;
    align-items: center;
    svg,
    svg * {
      color: ${e.ref.palette.neutral[1100]} !important;
      fill: ${e.ref.palette.neutral[1100]} !important;
    }
  }
  .message-enable-target-icon {
    flex-shrink: 0;
    margin-inline-end: 4px;
  }
  .message-enable-conflict-separator {
    flex-shrink: 0;
    white-space: pre;
  }
  .modal-footer {
    padding-top: 0;
    padding-bottom: 20px;
  }
`,Qe=({actions:e,selectedActionId:i,onSelect:s,label:n,formatMessage:r,addButton:l=!1,disabled:c=!1})=>{const d=a.React.useId(),u=a.React.useRef(null),[g,p]=a.React.useState(),m=a.hooks.useTranslation(o.defaultMessages),h=r(l?"addAction":"selectAction");return(0,t.jsx)("div",{className:"action-selector",children:(0,t.jsx)("div",{className:l?"add-action-select":"action-card-select",children:(0,t.jsxs)(o.Dropdown,{ref:u,size:"sm",fluid:!0,disabled:c,activeIcon:!0,menuItemCheckMode:"singleCheck","aria-label":h,toggle:()=>{var e;p(null===(e=u.current)||void 0===e?void 0:e.clientWidth)},children:[(0,t.jsx)(o.DropdownButton,{className:"action-selector-button",role:"combobox",title:n,"aria-label":h,"aria-controls":d,arrow:!l,children:(0,t.jsxs)("span",{className:l?"add-action-button-content d-flex align-items-center justify-content-center text-truncate w-100":"d-flex align-items-center text-truncate",children:[l&&(0,t.jsx)("span",{className:"add-action-icon mr-1",children:(0,t.jsx)(U,{size:"s"})}),(0,t.jsx)("span",{className:"text-truncate",children:n})]})}),(0,t.jsx)(o.DropdownMenu,{id:d,appendToBody:!0,strategy:"fixed",style:{minWidth:g},css:Ge(),children:(0,t.jsxs)("div",{className:"action-selector-list",children:[e.map(e=>(0,t.jsx)(o.DropdownItem,{active:e.id===i,disabled:c,onClick:()=>{c||e.id===i||s(e.id)},children:e.label},e.id)),!e.length&&(0,t.jsx)("div",{className:"no-data-label",role:"alert",children:m("noData")})]})})]})})})};var Ke=g(83708),Ye=g.n(Ke);const Xe=e=>(0,t.jsx)(L,Object.assign({},e,{src:Ye()})),Ze=e=>e.id||e.uri,et=({groups:e,selectedTarget:i,customTargetLabel:s,onSelect:n,label:r,formatMessage:l,disabled:c=!1})=>{const d=a.React.useId(),u=a.React.useRef(null),[g,p]=a.React.useState(),m=a.hooks.useTranslation(o.defaultMessages),h=l("selectTarget"),v=i?Ze(i):void 0,f=a.React.useMemo(()=>{const e=null==i?void 0:i.icon;return"string"==typeof e?e:null==e?void 0:e.svg},[i]);return(0,t.jsx)("div",{className:"action-selector",children:(0,t.jsx)("div",{className:"action-card-select",children:(0,t.jsxs)(o.Dropdown,{ref:u,size:"sm",fluid:!0,disabled:c,activeIcon:!0,menuItemCheckMode:"singleCheck","aria-label":h,toggle:()=>{var e;p(null===(e=u.current)||void 0===e?void 0:e.clientWidth)},children:[(0,t.jsx)(o.DropdownButton,{className:"action-selector-button",role:"combobox",title:r,"aria-label":h,"aria-controls":d,children:s?(0,t.jsx)("span",{className:"custom-target-label d-flex align-items-center text-truncate",children:s}):(0,t.jsxs)("span",{className:"d-flex align-items-center text-truncate",children:[f&&(0,t.jsx)(o.Icon,{icon:f,size:16,className:"mr-2 flex-shrink-0"}),(0,t.jsx)("span",{className:"text-truncate",children:r})]})}),(0,t.jsx)(o.DropdownMenu,{id:d,appendToBody:!0,strategy:"absolute",autoUpdate:!0,hideOptions:!1,style:{minWidth:g},css:Ge(),children:(0,t.jsxs)("div",{className:"action-selector-list",children:[e.map((i,s)=>{var r;return(0,t.jsxs)(a.React.Fragment,{children:[(null===(r=i.showHeader)||void 0===r||r)&&(0,t.jsxs)(a.React.Fragment,{children:[e.slice(0,s).some(e=>{var t;return null===(t=e.showHeader)||void 0===t||t||e.options.length>0})&&(0,t.jsx)(o.DropdownItem,{divider:!0}),(0,t.jsx)(o.DropdownItem,{header:!0,children:i.label})]}),i.options.map(e=>{const a=Ze(e.target),i=e.target.label;return(0,t.jsx)(o.DropdownItem,{active:a===v,disabled:c,onClick:()=>{c||a===v||n(e.target)},children:i||e.label},a)})]},i.id)}),!e.length&&(0,t.jsx)("div",{className:"no-data-label",role:"alert",children:m("noData")})]})})]})})})},tt=({action:e,isFrameworkAction:a,disabled:i=!1,selectedActionId:s,selectedTarget:n,customTargetLabel:r,availableActions:l,targetGroups:c,targetLabel:d,actionLabel:u,formatMessage:g,onChangeAction:p,onSelectTarget:m,onRemove:h})=>{const v=!e.actionId||!e.actionName,f=g("messageActionIncomplete");let S=u||e.actionName;if(!s)try{S=Ne(e)}catch(t){S=e.actionName}const y=null!=a?a:!!n&&!n.id&&"uri"in n,b=y&&null===r,x=y?!b:!!n;return(0,t.jsx)("div",{className:`action-card flex-grow-1${v?" action-card-incomplete":""}${i?" action-card-disabled":""}`,tabIndex:-1,"data-action-item-id":e.actionId,onClick:e=>{var t,a;(i||(null===(a=(t=e.target).closest)||void 0===a?void 0:a.call(t,".action-selector-button")))&&e.stopPropagation()},children:(0,t.jsxs)("div",{className:"action-row d-flex align-items-center",children:[(0,t.jsxs)("div",{className:"action-main flex-grow-1","aria-disabled":i,children:[(0,t.jsx)(Qe,{disabled:i,actions:l,selectedActionId:s,onSelect:p,label:S,formatMessage:g}),(0,t.jsxs)("div",{className:"action-target-row d-flex align-items-center"+(y||x?" pl-2":""),children:[x&&(0,t.jsx)("span",{className:"action-target-prefix flex-shrink-0",children:g("messageActionTarget")}),y?b?(0,t.jsxs)(o.Button,{className:"action-configure-data",size:"sm",disabled:i,children:[(0,t.jsx)(F,{size:16}),(0,t.jsx)("span",{className:"text-truncate",children:g("messageActionConfigureData")})]}):(0,t.jsx)("div",{className:"action-card-target-label text-truncate",children:r||d}):(0,t.jsx)("div",{className:"action-target-select",children:(0,t.jsx)(et,{groups:c,selectedTarget:n,customTargetLabel:r,onSelect:m,label:d,formatMessage:g,disabled:i||!s})})]})]}),(0,t.jsxs)("div",{className:"action-card-tools d-flex align-items-start",children:[!i&&v&&(0,t.jsx)(o.Tooltip,{title:f,placement:"top",showArrow:!0,children:(0,t.jsx)(o.Button,{className:"action-warning-icon",type:"tertiary",size:"sm",icon:!0,"aria-label":f,onClick:e=>{e.stopPropagation()},children:(0,t.jsx)(Xe,{size:12,color:"var(--sys-color-warning-main)"})})}),(0,t.jsx)(o.Button,{className:"action-close-button",type:"tertiary",size:"sm",icon:!0,title:g("actionDelete"),"aria-label":g("actionDelete"),onClick:e=>{e.stopPropagation(),h()},children:(0,t.jsx)(z,{size:12})})]})]})})},at=e=>{const{message:i,enabled:s,expanded:n,availableActions:r,selectedActionId:l}=e,c=(e=>(0,a.getMessageTypeLabel)(e.messageType,a.i18n.getIntl()))(i),d=a.React.useMemo(()=>i.actions.filter(e=>Ue(e)),[i.actions]),u=d.length>0,g=u?n:s,p=a.React.useMemo(()=>new Map(d.map(e=>[e.actionId,e])),[d]),m=a.React.useMemo(()=>((e,t)=>{const a=Be[e];return a?t(a):null})(i.messageType,e.formatMessage),[i.messageType,e.formatMessage]),h=m?`${i.id}-message-tip`:void 0;return(0,t.jsxs)("section",{className:`message-card${g?" message-card-expanded":""}${s?"":" message-card-disabled"}`,"aria-label":c,children:[(0,t.jsxs)("div",{className:"message-header d-flex align-items-center py-2 pr-2"+(u?" message-header-expandable":""),onClick:t=>{u&&!t.target.closest(".message-header-button, .message-info-icon, .message-header-switch")&&e.onToggleExpanded()},children:[(0,t.jsxs)("div",{className:"message-label-wrapper d-flex align-items-center flex-grow-1",children:[(0,t.jsxs)(o.Button,{className:"message-header-button justify-content-start flex-grow-1",type:"tertiary",size:"sm",title:c,disabled:!u,"aria-expanded":g,"aria-describedby":h,onClick:e.onToggleExpanded,disableHoverEffect:!0,disableRipple:!0,children:[(0,t.jsx)("span",{className:"message-disclosure d-inline-flex flex-shrink-0","aria-hidden":"true",children:u&&(g?(0,t.jsx)($e,{size:"s"}):(0,t.jsx)(He,{autoFlip:!0,size:"s"}))}),(0,t.jsx)("span",{className:"message-header-label text-left",children:c})]}),m&&(0,t.jsx)("span",{id:h,className:"sr-only",children:m})]}),(0,t.jsxs)("div",{className:"message-header-controls d-flex align-items-center flex-shrink-0",children:[m&&(0,t.jsx)(o.Tooltip,{title:m,placement:"top",showArrow:!0,children:(0,t.jsx)("span",{className:"message-info-icon d-inline-flex flex-shrink-0",tabIndex:0,"aria-label":m,onClick:e=>{e.stopPropagation()},children:(0,t.jsx)(G,{size:"m",color:"var(--sys-color-surface-paper-hint)"})})}),(0,t.jsx)(o.Switch,{className:"message-header-switch flex-shrink-0",checked:s,"aria-label":e.formatMessage("enableMessage",{message:c}),onChange:t=>{e.onToggleEnabled(t.target.checked)}})]})]}),g&&(0,t.jsxs)("div",{className:"message-body p-2",children:[(0,t.jsx)("div",{className:"message-actions-title mb-1",children:e.formatMessage("actions")}),!!d.length&&(0,t.jsx)("div",{className:"message-actions-list",children:(0,t.jsx)(_e.List,{size:"sm",itemsJson:d.asMutable().map(e=>({itemStateDetailContent:e.actionId,itemStateChecked:s&&e.actionId===l,itemKey:e.actionId})),dndEnabled:s,onUpdateItem:t=>{if(s&&t.updateType===_e.TreeItemActionType.HandleDidDrop){const[,a]=t.itemJsons,o=a.map(e=>e.itemKey),s=((e,t)=>{const a=e.asMutable(),o=a.filter(Ue),i=new Map(o.map(e=>[e.actionId,e]));if(t.length!==o.length||!t.every(e=>i.has(e))||new Set(t).size!==t.length)return a;let s=0;return a.map(e=>Ue(e)?i.get(t[s++]):e)})(i.actions,o);e.onReorder(s)}},overrideItemBlockInfo:()=>({name:_e.TreeItemActionType.RenderOverrideItem,children:[{name:_e.TreeItemActionType.RenderOverrideItemDroppableContainer,children:[{name:_e.TreeItemActionType.RenderOverrideItemDraggableContainer,children:[{name:_e.TreeItemActionType.RenderOverrideItemBody,children:[...s?[{name:_e.TreeItemActionType.RenderOverrideItemDragHandle}]:[],{name:_e.TreeItemActionType.RenderOverrideItemMainLine}]}]}]}]}),renderOverrideItemMainLine:(a,o)=>{const i=o.props.itemJsons[0].itemStateDetailContent,n=p.get(i);return n?(a=>{const o=e.getActionState(a);return(0,t.jsx)(tt,{action:a,disabled:!s,isFrameworkAction:o.isFrameworkAction,selectedActionId:o.selectedActionId,selectedTarget:o.selectedTarget,customTargetLabel:o.customTargetLabel,availableActions:r,targetGroups:o.targetGroups,targetLabel:o.targetLabel,actionLabel:o.actionLabel,formatMessage:e.formatMessage,onChangeAction:t=>{e.onChangeAction(a,t)},onSelectTarget:t=>{o.selectedActionId&&e.onSelectTarget(a,t)},onRemove:()=>{e.onRemoveAction(a)}})})(n):null},onClickItemBody:(t,a)=>{const o=a.props.itemJsons[0].itemStateDetailContent,i=p.get(o);s&&i&&e.onSelectAction(i)}})}),(0,t.jsx)("div",{className:"mt-2",children:(0,t.jsx)(Qe,{disabled:!s,actions:r,onSelect:e.onAddAction,label:e.formatMessage("addAction"),formatMessage:e.formatMessage,addButton:!0})})]})]})},ot=a.React.memo(e=>{const{configured:o,expanded:i,formatMessage:s,message:n,onAddOrChangeAction:r,onCompleteAction:l,onRemoveAction:c,onReorder:d,onSelectAction:u,onToggleEnabled:g,onToggleExpanded:p,owner:m,appConfig:h,selectedActionId:v}=e,f=a.React.useMemo(()=>((e,t)=>void 0===e.enable?t:e.enable)(n,o),[n,o]),S=a.React.useMemo(()=>{let e,t;return o=>{var i,s,r;const l="widgetId"===m.key?null===(r=null===(s=null===(i=o.appStateInBuilder)||void 0===i?void 0:i.appConfig)||void 0===s?void 0:s.widgets)||void 0===r?void 0:r[m.id]:void 0;if(!t||(null==l?void 0:l.useDataSources)!==(null==e?void 0:e.useDataSources)||(null==l?void 0:l.outputDataSources)!==(null==e?void 0:e.outputDataSources)){const o=we(n.messageType,m.id,!1,m.isFrameworkMessage,m.key);e=l,t&&(c=t,d=o,["widgetTargets","sectionTargets","frameWorkTargets"].every(e=>c[e].length===d[e].length&&c[e].every((t,o)=>{const i=d[e][o];return a.ReactRedux.shallowEqual(t.targets,i.targets)&&t.actions.length===i.actions.length&&t.actions.every((e,t)=>e===i.actions[t])})))||(t=o)}var c,d;return t}},[h,n.messageType,m.id,m.isFrameworkMessage,m.key]),y=a.ReactRedux.useSelector(S),b=a.React.useMemo(()=>Array.from(new Set(n.actions.flatMap(e=>(e.useDataSources||[]).flatMap(e=>[e.dataSourceId,e.mainDataSourceId,e.rootDataSourceId].filter(Boolean))))),[n.actions]),x=a.ReactRedux.useSelector(e=>{var t;const a=(null===(t=e.appStateInBuilder)||void 0===t?void 0:t.dataSourcesInfo)||e.dataSourcesInfo;return{actions:n.actions,instanceStatuses:b.map(e=>{var t;return null===(t=null==a?void 0:a[e])||void 0===t?void 0:t.instanceStatus})}},(e,t)=>e.actions===t.actions&&a.ReactRedux.shallowEqual(e.instanceStatuses,t.instanceStatuses)),I=a.React.useMemo(()=>(e=>{const t=[],a=[];return[...e.widgetTargets,...e.sectionTargets,...e.frameWorkTargets].forEach(e=>{e.actions.forEach(e=>{a.includes(e.name)||(a.push(e.name),t.push(e))})}),t})(y),[y]),w=a.React.useMemo(()=>I.map(e=>({id:e.id,name:e.name,label:Le(e)})),[I]),D=a.React.useMemo(()=>x.actions.reduce((e,t)=>{const a=Oe(t,I),o=De(y,a),i=a?Fe(o,s,h):[],{target:n,targetLabel:r,customTargetLabel:l}=We(t,a,h,s,i),c=t.widgetId||t.sectionId||!t.actionName?n:o.frameWorkTargets[0];return e[t.actionId]={isFrameworkAction:a?!a.widgetId&&!a.sectionId:void 0,selectedActionId:null==a?void 0:a.id,selectedTarget:c,customTargetLabel:l,targetGroups:i,targetLabel:r,actionLabel:a?Le(a):void 0},e},{}),[h,I,s,x,y]),j=a.React.useCallback(e=>D[e.actionId],[D]),C=a.React.useCallback(e=>{g(n,e)},[n,g]),A=a.React.useCallback(()=>{p(n)},[n,p]),T=a.React.useCallback(e=>{r(n,null,e)},[n,r]),M=a.React.useCallback((e,t)=>{r(n,e,t)},[n,r]),k=a.React.useCallback((e,t)=>{const a=Oe(e,I);a&&l(n,e,a.id,t)},[I,n,l]),R=a.React.useCallback(e=>{c(n,e)},[n,c]),L=a.React.useCallback(e=>{d(n,e)},[n,d]);return(0,t.jsx)(at,{message:n,enabled:f,expanded:i,availableActions:w,selectedActionId:v,formatMessage:s,getActionState:j,onToggleEnabled:C,onToggleExpanded:A,onAddAction:T,onChangeAction:M,onSelectTarget:k,onRemoveAction:R,onReorder:L,onSelectAction:u})});class it extends a.React.PureComponent{constructor(e){super(e),this.settingLoadId=0,this.getActionSettingClass=()=>{const{action:e,message:t}=this.props,a=be(e,t.messageType),o=e.actionId,s=++this.settingLoadId;i.AppMessageManager.getInstance().loadActionSettingClass(e,a).then(e=>{s===this.settingLoadId&&o===this.props.action.actionId&&this.setState({settingClass:e})})},this.onSettingChange=e=>{const t=je(e,this.props.message,this.state.cacheActionJson);if(t){const{action:e,message:a}=t;(null==e?void 0:e.config)&&(this.setState({cacheActionJson:this.state.cacheActionJson.set("config",e.config).set("useDataSources",e.useDataSources)}),this.props.onUpdateAction(a,e,!1))}},this.onDisableDoneBtn=e=>{this.setState({isDisableDoneBtn:e})},this.renderActionSetting=()=>{var e,o;const i=this.state.settingClass;return i?(0,t.jsx)(a.ErrorBoundary,{children:(0,t.jsx)(i,{actionId:this.state.cacheActionJson.actionId,widgetId:this.props.action.widgetId,messageWidgetId:this.props.widgetId,dataSourceId:this.state.cacheActionJson.messageDataSourceId,sectionId:this.props.action.sectionId,config:this.state.cacheActionJson.config||void 0,useDataSources:null===(o=null===(e=this.state.cacheActionJson)||void 0===e?void 0:e.asMutable({deep:!0}))||void 0===o?void 0:o.useDataSources,messageType:this.props.message.messageType,onSettingChange:this.onSettingChange,onDisableDoneBtn:this.onDisableDoneBtn})}):(0,t.jsx)("div",{className:"p-4",children:this.props.formatMessage("actionSettingLoading")})},this.state={settingClass:null,cacheActionJson:this.props.action,isDisableDoneBtn:!1}}componentDidMount(){this.getActionSettingClass()}componentDidUpdate(e){this.props.action!==e.action?(this.setState({cacheActionJson:this.props.action}),this.getActionSettingClass()):this.props.message.messageType!==e.message.messageType&&this.getActionSettingClass()}componentWillUnmount(){this.settingLoadId+=1}style(){return a.css`
      & { overflow-y: auto; }
      &.disable-setting { filter: grayscale(100%); }
      .disable-setting-mask { top: 0; bottom: 0; z-index: 1; }
    `}render(){const{disableActionSetting:e,action:o,message:i}=this.props,s=be(o,i.messageType);return(0,t.jsxs)("div",{className:(0,a.classNames)("setting-container h-100",e?"disable-setting position-relative":""),css:this.style(),children:[s?this.renderActionSetting():(0,t.jsx)("div",{children:"\xa0\xa0No widget"}),(0,t.jsx)("div",{className:"w-100",style:{height:"50px"}}),e&&(0,t.jsx)("div",{className:"disable-setting-mask position-absolute w-100"})]})}}var st=g(86106),nt=g.n(st);const rt=e=>(0,t.jsx)(L,Object.assign({},e,{src:nt()}));var lt;!function(e){e.MessageChoose="MESSAGECHOOSE",e.TargetChoose="TARGETCHOOSE",e.ActionChoose="ACTIONCHOOSE",e.ActionSetting="ACTIONSETTING"}(lt||(lt={}));class ct extends a.React.PureComponent{getStyle(e){var t,o;return a.css`
      .setting-header {
        padding: ${a.polished.rem(16)} ${a.polished.rem(16)} ${a.polished.rem(0)} ${a.polished.rem(16)}
      }
      .panel-header title{
        max-height: 198px;
      }
      .setting-title {
        font-size: ${a.polished.rem(16)};
        color: ${null===(o=null===(t=null==e?void 0:e.ref.palette)||void 0===t?void 0:t.neutral)||void 0===o?void 0:o[1e3]}
      }
      .back-setting {
        padding: 0;
        &:hover {
          svg {
            color: var(--ref-palette-black) !important;
          }
        }
      }
    `}render(){var e;return(0,t.jsxs)("div",{className:"w-100 h-100",css:this.getStyle(this.props.theme),children:[(0,t.jsxs)("div",{role:"group","aria-label":this.props.title,className:"w-100 d-flex align-items-center justify-content-between setting-header border-0",children:[(null===(e=this.props.Routes)||void 0===e?void 0:e.length)>1&&!this.props.hideBackArrow&&(0,t.jsx)(o.Button,{type:"tertiary",size:"sm",icon:!0,className:"d-flex align-items-center h-100 back-setting mr-2",style:{cursor:"pointer"},"aria-label":this.props.formatMessage("actionBack"),title:this.props.formatMessage("actionBack"),onClick:this.props.onBack,children:(0,t.jsx)(rt,{autoFlip:!0})}),(0,t.jsx)(o.PanelHeader,{level:1,className:"flex-grow-1 p-0",showClose:!0,onClose:this.props.onClose,title:this.props.title})]}),this.props.children]})}}const dt=(0,n.withTheme)(ct),ut=e=>{const{appConfig:s,actions:n,theme:r,formatMessage:l,onCancel:c,onContinue:d}=e,u=a.React.useId(),g=1===n.length,p=Fe({widgetTargets:Object.values(s.widgets||{}),sectionTargets:Object.values(s.sections||{}),frameWorkTargets:[]},l,s);return(0,t.jsxs)(o.Modal,{isOpen:!0,centered:!0,scrollable:!0,toggle:c,labelledBy:u,css:Je(r),children:[(0,t.jsx)(o.ModalHeader,{className:"py-4",id:u,toggle:c,children:l("messageActionLoopDetected")}),(0,t.jsx)(o.ModalBody,{children:(0,t.jsxs)("div",{className:"px-2",children:[(0,t.jsx)("p",{className:"message-enable-description",children:l(g?"messageEnableLoopConflict":"messageEnableLoopConflicts")}),(0,t.jsx)("div",{className:"message-enable-conflicts px-2 py-4",children:(0,t.jsx)("ul",{className:"message-enable-conflict-list"+(g?" message-enable-conflict-single":""),children:n.map(e=>{var n;const r=i.AppMessageManager.getInstance().getAction(e.widgetId,e.actionName),c=Ne(e,r),{target:d,targetLabel:u,customTargetLabel:g}=We(e,r,s,l,p),m="string"==typeof(null==d?void 0:d.icon)?d.icon:null===(n=null==d?void 0:d.icon)||void 0===n?void 0:n.svg;return(0,t.jsx)("li",{children:(0,t.jsxs)("div",{className:"message-enable-conflict-row",children:[(0,t.jsx)("span",{className:"message-enable-action-label",title:c,children:c}),(0,t.jsx)("span",{className:"message-enable-conflict-separator",children:" \u2014 "}),(0,t.jsx)("div",{className:"message-enable-target-label",children:a.React.isValidElement(g)?g:(0,t.jsxs)(a.React.Fragment,{children:[m&&(0,t.jsx)(o.Icon,{icon:m,size:13,className:"message-enable-target-icon","aria-hidden":!0}),(0,t.jsx)("span",{className:"text-truncate",title:u,children:g||u})]})})]})},e.actionId)})})})]})}),(0,t.jsx)(o.ModalFooter,{children:(0,t.jsxs)("div",{className:"d-flex justify-content-end mt-2",children:[(0,t.jsx)(o.Button,{className:"mr-2",type:"primary",onClick:d,children:l("continue")}),(0,t.jsx)(o.Button,{onClick:c,children:l("cancel")})]})})]})},gt=(e,t,a)=>{const o=e.actions.map(e=>e.actionId===t.actionId?a:e);return e.set("actions",o)},pt=new Map,mt=e=>{var o;const{dataSourceId:s,messageConfigs:n,widgetId:r}=e,l=(0,i.getAppConfigAction)().appConfig,d=a.React.useMemo(()=>ke({dataSourceId:s,widgetId:r}),[s,r]),u=a.React.useRef(new Map),g=a.React.useMemo(()=>((e,t=new Map)=>{const o=ke(e),i=Object.keys(e.messageConfigs||{}).map(t=>e.messageConfigs[t]).filter(e=>(null==e?void 0:e[o.key])===o.id),s=i.filter(e=>!e.manageByWidget),n=new Map(s.map(e=>[e.messageType,e])),r=new Set(i.filter(e=>e.manageByWidget).map(e=>e.messageType));return fe(e.widgetId,void 0,o.isFrameworkMessage).filter(e=>n.has(e.messageType)||!r.has(e.messageType)).map(i=>{const s=n.get(i.messageType);if(s)return n.delete(i.messageType),t.delete(Re(o,i.messageType)),s;const r=Re(o,i.messageType),l=t.get(r);if(l)return l;const d=(0,a.Immutable)(Object.assign(Object.assign({},c(i.messageType,e.widgetId,e.dataSourceId)),{enable:!1}));return t.set(r,d),d}).asMutable().concat(Array.from(n.values()))})({dataSourceId:s,messageConfigs:n,widgetId:r},u.current),[l,s,n,r]),[p,m]=a.React.useState(()=>Object.fromEntries(g.map(e=>[e.id,pt.get(e.id)||!1]))),[h,v]=a.React.useState(),[S,y]=a.React.useState(),[b,x]=a.React.useState(),I=a.React.useRef(0),w=a.React.useRef(null);a.React.useEffect(()=>{b&&b.appConfig!==l&&x(void 0)},[l,b]);const D=a.React.useCallback(e=>{m(t=>{const a=e(t);return Object.entries(a).forEach(([e,t])=>{pt.set(e,t)}),a})},[]);a.React.useEffect(()=>{var e;if(!h)return;const t=Array.from((null===(e=w.current)||void 0===e?void 0:e.querySelectorAll("[data-action-item-id]"))||[]).find(e=>e.dataset.actionItemId===h);(0,a.focusElementInKeyboardMode)(t)},[h,e.messageConfigs]);const j=a.React.useCallback(t=>Object.keys(e.messageConfigs||{}).some(a=>{var o;return(null===(o=e.messageConfigs[a])||void 0===o?void 0:o.id)===t.id}),[e.messageConfigs]),C=a.React.useCallback(e=>{j(e)?(0,i.getAppConfigAction)().editMessage(e).exec():(0,i.getAppConfigAction)().addMessage(e).exec()},[j]),A=a.React.useCallback(e=>we(e.messageType,d.id,!1,d.isFrameworkMessage,d.key),[d.id,d.isFrameworkMessage,d.key]),T=a.React.useCallback(e=>(I.current+=1,(0,a.Immutable)({actionId:`${e.id}-${Date.now()}-${I.current}`,messageDataSourceId:d.isFrameworkMessage?d.id:void 0,messageWidgetId:d.isFrameworkMessage?null:d.id,actionName:"",config:void 0,version:a.version})),[d.id,d.isFrameworkMessage]),M=a.React.useCallback(e=>i.AppMessageManager.getInstance().getAllActions().find(t=>t.id===e),[]),k=a.React.useCallback((e,t,o,i)=>{const s=M(o);if(!t||!s||!i)return;const n=(0,a.Immutable)(f(i,s,d.id,e.messageType,d.isFrameworkMessage)).set("actionId",t.actionId),r=gt(e,t,n);C(r),v(n.actionId),y(n.actionId)},[M,d.id,d.isFrameworkMessage,C]),R=a.React.useCallback((e,t,a)=>{D(t=>Object.assign(Object.assign({},t),{[e.id]:!0}));const o=M(a);if(!o)return;if(y(void 0),null==t?void 0:t.actionName){const a=i.AppMessageManager.getInstance().getAction(null==t?void 0:t.widgetId,null==t?void 0:t.actionName);null==a||a.onRemoveListen(e.messageType,e.widgetId,e.dataSourceId)}const s=T(o),n=t?gt(e,t,s):e.set("actions",e.actions.concat(s));C(n),v(s.actionId);const r=De(A(e),o),l=[...r.widgetTargets,...r.sectionTargets,...r.frameWorkTargets];1===l.length&&k(n,s,o.id,l[0])},[k,T,M,A,C,D]),L=g.find(e=>e.actions.some(e=>e.actionId===S)),N=null==L?void 0:L.actions.find(e=>e.actionId===S),O=a.React.useCallback(()=>{var e;const t=Array.from((null===(e=w.current)||void 0===e?void 0:e.querySelectorAll("[data-action-item-id]"))||[]).find(e=>e.dataset.actionItemId===S);(0,a.focusElementInKeyboardMode)(t),y(void 0),v(void 0)},[S]),U=a.React.useCallback(e=>{S&&e.target===e.currentTarget&&O()},[O,S]),B=!!S&&!!L&&!!(null==N?void 0:N.actionName)&&(null===(o=L.enable)||void 0===o||o)&&!!be(N,L.messageType),E=a.React.useCallback((e,t)=>{if(t){const t=(0,i.getAppConfigAction)().appConfig,a=((e,t)=>{var a;if(!(null===(a=t.actions)||void 0===a?void 0:a.length))return[];const o=e.setIn(["messageConfigs",t.id],t.set("enable",!0)),s=new i.MessageActionGraph(o),n=[];return t.actions.forEach(e=>{s.checkLoop(t.id,e.actionId)&&n.push(e)}),n})(t,e);if(a.length)return void x({appConfig:t,message:e,actions:a})}C(e.set("enable",t)),D(a=>Object.assign(Object.assign({},a),{[e.id]:t})),t||(null==L?void 0:L.id)!==e.id||O()},[O,C,null==L?void 0:L.id,D]),F=a.React.useCallback(()=>{x(void 0)},[]),W=a.React.useCallback(()=>{if(!b||b.appConfig!==(0,i.getAppConfigAction)().appConfig)return void x(void 0);const{message:e,actions:t}=b,a=new Set(t.map(e=>e.actionId));ye(e.set("actions",t)),C(e.set("actions",e.actions.filter(e=>!a.has(e.actionId))).set("enable",!0)),a.has(h)&&v(void 0),a.has(S)&&y(void 0),D(t=>Object.assign(Object.assign({},t),{[e.id]:!0})),x(void 0)},[S,b,C,h,D]),_=a.React.useCallback(e=>{D(t=>Object.assign(Object.assign({},t),{[e.id]:!t[e.id]}))},[D]),z=a.React.useCallback((e,t)=>{const a=i.AppMessageManager.getInstance().getAction(t.widgetId,t.actionName);null==a||a.onRemoveListen(e.messageType,e.widgetId,e.dataSourceId),C(e.set("actions",e.actions.filter(e=>e.actionId!==t.actionId))),h===t.actionId&&v(void 0),S===t.actionId&&y(void 0)},[S,C,h]),P=a.React.useCallback((e,t)=>{C(e.set("actions",t))},[C]),$=a.React.useCallback(e=>{v(e.actionId),y(e.actionId)},[]);return(0,t.jsxs)("div",{ref:w,className:"full-mode-message-action-setting h-100 pt-3",css:(q=e.theme,a.css`
  &.full-mode-message-action-setting {
    overflow-y: auto;
    color: ${q.sys.color.surface.paperText};
  }
  .message-action-description {
    font-size: var(--sys-typography-label3-font-size);
    font-weight: var(--sys-typography-label3-font-weight);
    line-height: ${a.polished.rem(18)};
    color: var(--sys-color-surface-paper-hint);
  }
  .message-card, .action-setting-card {
    background: var(--sys-color-surface-paper);
  }
  .message-card {
    margin-bottom: 16px;
    box-shadow: inset 0 0 0 1px var(--sys-color-divider-tertiary);
    border-radius: 2px;
  }
  .message-card-expanded {
    background: var(--sys-color-surface-paper);
    border: 1px solid var(--sys-color-divider-secondary);
    box-shadow: none;
    .message-header {
      margin-inline: -1px;
      box-shadow: inset 0 -1px 0 var(--sys-color-divider-secondary);
    }
  }
  .message-header {
    gap: 16px;
    padding-inline-start: 2px;
    cursor: default;
    &.message-header-expandable {
      cursor: pointer;
    }
  }
  .message-info-icon {
    cursor: default;
  }
  .message-header-controls {
    gap: 4px;
  }
  .message-header, .action-row {
    min-height: 26px;
  }
  .message-label-wrapper {
    min-width: 0;
  }
  .message-header-button {
    flex: 0 1 auto;
    min-width: 0;
    max-width: 100%;
    padding: 0;
    border: 0 !important;
    font-size: var(--sys-typography-title3-font-size);
    font-weight: var(--sys-typography-title3-font-weight);
    line-height: ${a.polished.rem(20)};
    &:disabled {
      color: var(--sys-color-surface-paper-hint);
      opacity: 1;
    }
    &:not(:disabled),
    &:not(:disabled):hover,
    &:not(:disabled):focus,
    &:not(:disabled):active,
    &:not(:disabled)[aria-expanded='true'] {
      color: var(--sys-color-surface-paper-text) !important;
    }
    &:not(:disabled):hover {
      background-color: transparent !important;
    }
  }
  .message-disclosure {
    width: 12px;
    height: 12px;
    color: var(--sys-color-action-text);
    opacity: 0.65;
    svg {
      margin: 0;
    }
  }
  .message-header-button:not(:disabled):hover .message-disclosure {
    opacity: 1;
  }
  .message-card-disabled .message-disclosure {
    color: var(--sys-color-action-disabled-text);
    opacity: 1;
  }
  .message-header-label {
    flex: 1 1 auto;
    min-width: 0;
    white-space: normal;
    overflow-wrap: anywhere;
  }
  .message-actions-title {
    color: var(--ref-palette-neutral-900);
    font-size: var(--sys-typography-label2-font-size);
    font-weight: 600;
    line-height: ${a.polished.rem(20)};
  }
  .message-body .jimu-tree-item__body {
    background-color: var(--sys-color-action-default) !important;
    &:hover {
      background-color: var(--sys-color-action-hover) !important;
    }
  }
  .message-body .jimu-tree-item_focused-true .jimu-tree-item__body {
    background-color: var(--sys-color-action-default) !important;
    &:after {
      border-inline-start: 2px solid var(--sys-color-action-selected);
      pointer-events: none;
    }
  }
  .message-actions-list .jimu-tree,
  .message-actions-list .jimu-tree-main {
    overflow: visible;
  }
  .message-actions-list .jimu-tree-item {
    padding-top: 4px;
    &:first-of-type {
      padding-top: 0;
    }
  }
  .message-body .message-actions-list .jimu-tree-item__droppable {
    border: 0;
  }
  .message-body .message-actions-list .jimu-tree-item__drag-handle {
    position: absolute;
    inset-inline-start: 1px;
    top: 50%;
    transform: translateY(-50%);
    width: 6px;
    height: 16px;
    padding: 0;
    justify-content: center;
    z-index: 1;
  }
  .message-body .jimu-tree-item__body:focus-within .jimu-tree-item__drag-handle {
    opacity: 1;
  }
  .message-body .message-actions-list [data-dndzone-draggable='true'][data-dndon-dragging='true'] {
    opacity: 1;
    z-index: 2;
    .jimu-tree-item__drag-handle {
      opacity: 1;
    }
  }
  .action-card-tools {
    position: absolute;
    top: 8px;
    inset-inline-end: 8px;
    gap: 8px;
  }
  .action-close-button, .action-warning-icon {
    width: 12px;
    height: 12px;
    padding: 0;
    border: 0;
    .icon-btn-sizer {
      width: 12px;
      height: 12px;
      min-width: 12px;
      min-height: 12px;
    }
  }
  .action-close-button {
    width: 20px;
    height: 20px;
    padding: 4px;
    margin: -4px;
    opacity: 0;
    pointer-events: none;
    &:not(:hover):not(:focus):not(:active) {
      color: var(--sys-color-surface-paper-hint);
    }
  }
  .action-warning-icon {
    position: relative;
    inset-inline-start: 20px;
  }
  .message-body .jimu-tree-item__body:hover .action-close-button,
  .message-body .jimu-tree-item__body:focus-within .action-close-button {
    opacity: 1;
    pointer-events: auto;
  }
  .message-body .jimu-tree-item__body:hover .action-warning-icon,
  .message-body .jimu-tree-item__body:focus-within .action-warning-icon {
    inset-inline-start: 0;
  }
  @media (hover: none) {
    .action-close-button {
      opacity: 1;
      pointer-events: auto;
    }
    .action-warning-icon {
      inset-inline-start: 0;
    }
  }
  .action-warning-icon:hover,
  .action-warning-icon:focus,
  .action-warning-icon:active {
    background-color: transparent !important;
  }
  .message-body .jimu-tree-item__body,
  .message-body .jimu-tree-item__main-line,
  .message-body [data-dndzone-draggable='true'],
  .message-body [data-dndzone-droppable='true'],
  .action-card,
  .action-row,
  .action-main {
    min-width: 0;
  }
  .message-body .jimu-tree-item__body {
    width: 100%;
    flex-flow: row nowrap !important;
    position: relative;
    border: 0 !important;
    border-radius: 2px;
    &:focus-visible {
      outline: 2px solid var(--sys-color-primary-main);
      outline-offset: -2px;
    }
  }
  .message-body .jimu-tree-item__main-line {
    overflow: hidden;
  }
  .action-row {
    flex-wrap: nowrap;
    gap: 4px;
  }
  .action-main {
    overflow: hidden;
    padding-inline-end: 20px;
  }
  .action-card-incomplete .action-main {
    padding-inline-end: 40px;
  }
  .action-close-button,
  .action-warning-icon,
  .message-body .jimu-tree-item__drag-handle {
    flex-shrink: 0;
  }
  .custom-target-label, .action-card-target-label {
    color: var(--sys-color-surface-paper-text);
    svg,
    svg * {
      color: var(--sys-color-surface-paper-text) !important;
      fill: var(--sys-color-surface-paper-text) !important;
    }
  }
  .action-target-row {
    min-width: 0;
    min-height: 26px;
    gap: 0;
  }
  .action-target-prefix {
    color: var(--ref-palette-neutral-900);
    font-weight: var(--sys-typography-title3-font-weight);
  }
  .action-target-select {
    display: flex;
    min-width: 0;
  }
  .action-card-target-label {
    min-width: 0;
    margin-inline-start: 8px;
  }
  .action-configure-data {
    display: flex;
    align-items: center;
    gap: 4px;
    width: auto;
    max-width: 100%;
    min-width: 0;
    height: 26px;
    margin-inline-start: -4px;
    padding: 3px 4px;
    border: 0;
    border-radius: 2px;
    background-color: transparent;
    color: var(--sys-color-surface-paper-text);
    font-size: 13px;
    line-height: 20px;
    &:not(:disabled):not(.disabled):hover {
      color: var(--sys-color-surface-paper-text);
      background-color: rgba(128, 128, 128, 0.20);
      border-color: transparent;
    }
    .jimu-icon {
      flex-shrink: 0;
      margin: 0;
    }
    span.text-truncate {
      flex: 1;
      min-width: 0;
      text-align: start;
    }
  }
  .action-card {
    position: relative;
    width: 100%;
    padding: 8px 4px;
    font-size: var(--sys-typography-label2-font-size);
    line-height: ${a.polished.rem(20)};
  }
  .message-card-disabled .message-body .jimu-tree-item__body {
    background-color: var(--sys-color-action-disabled-default) !important;
    cursor: default;
    &:after {
      border: 0;
    }
  }
  .action-card-disabled {
    .jimu-dropdown-button-caret {
      display: none;
    }
  }
  .action-selector {
    display: flex;
    min-width: 0;
    max-width: 100%;
  }
  .action-selector-button {
    padding-block: 0;
    font-family: var(--sys-typography-input-field-font-family);
    font-size: 13px;
    font-weight: var(--sys-typography-input-field-font-weight);
    line-height: ${a.polished.rem(20)};
    border-radius: var(--sys-shape-input-field);
  }
  .action-card-select {
    width: auto;
    max-width: calc(100% - 8px);
    margin-inline: 4px;
    display: inline-flex;
    .jimu-dropdown {
      max-width: 100%;
      min-width: 0;
    }
    .dropdown-button-content {
      min-width: 0;
    }
    .jimu-dropdown-button-caret {
      width: 8px;
      height: 8px;
      margin: 0;
      margin-inline-start: 4px;
      flex-shrink: 0;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      svg {
        width: 8px;
        height: 8px;
        margin: 0;
      }
    }
    .action-selector-button {
      width: auto;
      max-width: 100%;
      height: 26px;
      padding-inline: 4px;
      color: var(--sys-color-surface-paper-text);
      background-color: transparent;
      border-color: transparent;
      &:disabled, &.disabled {
        color: var(--sys-color-surface-paper-text);
        background-color: transparent;
        border-color: transparent;
        opacity: 1;
      }
      &:not(:disabled):not(.disabled):hover {
        color: var(--sys-color-surface-paper-text);
        /* No corresponding theme variable exists yet; intentionally use this RGBA value for now. */
        background-color: rgba(128, 128, 128, 0.20);
        border-color: transparent;
      }
      &:not(:disabled):not(.disabled)[aria-expanded='true'] {
        color: var(--sys-color-surface-paper-text);
        background-color: transparent;
        border-color: var(--sys-color-action-selected);
      }
    }
  }
  .add-action-select {
    width: 100%;
    .dropdown-button-content {
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
    }
    .action-selector-button {
      width: 100%;
      height: 26px;
      justify-content: center;
      color: var(--sys-color-action-text);
      background-color: var(--sys-color-action-default);
      border: 1px solid transparent;
      border-radius: 2px;
      &:disabled, &.disabled {
        color: var(--sys-color-action-disabled-text);
        background-color: var(--sys-color-action-disabled-default);
        border-color: transparent;
        opacity: 1;
      }
      &:not(:disabled):hover {
        background-color: var(--sys-color-action-hover);
        border-color: transparent;
      }
      &:not(:disabled)[aria-expanded='true'] {
        background-color: var(--sys-color-action-default);
        border-color: var(--sys-color-action-selected);
      }
    }
  }
  .add-action-icon { display: inline-flex; width: 20px; height: 20px; padding: 4px; flex-shrink: 0; align-items: center; justify-content: center; }
  .add-action-icon svg { margin: 0; }
`),onClick:U,children:[(0,t.jsx)("p",{className:"message-action-description mb-4",children:e.formatMessage("messageActionDescription")}),g.map(a=>(0,t.jsx)(ot,{message:a,configured:j(a),expanded:!!p[a.id],owner:d,appConfig:l,selectedActionId:h,formatMessage:e.formatMessage,onToggleEnabled:E,onToggleExpanded:_,onAddOrChangeAction:R,onCompleteAction:k,onRemoveAction:z,onReorder:P,onSelectAction:$},a.id)),B&&!e.pageId&&(0,t.jsx)(le.SidePopper,{isOpen:!0,position:e.dataSourceId?"left":"right",toggle:O,trigger:w.current,children:(0,t.jsx)("div",{className:"action-setting-panel bg-default border-color-gray-400",css:a.css`
  width: 259px;
  height: 100%;
  min-height: 0;
  overflow: hidden;

  > div {
    display: flex;
    flex-direction: column;
    min-height: 0;
  }
  .setting-header {
    flex: 0 0 auto;
  }
  .action-setting-card {
    flex: 1 1 0;
    min-height: 0;
    overflow: hidden;
  }
`,children:(0,t.jsx)(dt,{formatMessage:e.formatMessage,title:e.formatMessage("actionSet"),onClose:O,children:(0,t.jsx)("div",{className:"action-setting-card h-100",tabIndex:-1,"data-action-setting-id":N.actionId,onClick:e=>{e.stopPropagation()},children:(0,t.jsx)(it,{widgetId:d.id,message:L,action:N,disableActionSetting:!1,formatMessage:e.formatMessage,onUpdateAction:e=>{C(e)}},N.actionId)})})})}),b&&(0,t.jsx)(ut,{appConfig:b.appConfig,actions:b.actions,theme:e.theme,formatMessage:e.formatMessage,onCancel:F,onContinue:W})]});var q};var ht=g(74333),vt=g.n(ht);const ft=e=>(0,t.jsx)(L,Object.assign({},e,{src:vt()})),{useState:St,useEffect:yt,useRef:bt}=a.React,xt=e=>{const s=a.hooks.useTranslation(o.defaultMessages),n=bt({}),{widgetId:r,message:l,settingClassUri:c,sidePopperTrigger:d,actionId:u,closePanel:g,onMessageChanged:p}=e,[m,h]=St({}),[v,f]=St(null);yt(()=>{if(u&&l){const e=l.actions||[],t=null==e?void 0:e.filter(e=>e.actionId===u)[0];f(t)}},[l,u]),yt(()=>{c&&(null==v?void 0:v.actionId)&&S(v,c)},[c,v]);const S=(e,t)=>{!n.current[t]&&t&&i.AppMessageManager.getInstance().loadActionSettingClass(e,t).then(e=>{n.current[t]=e,h(n.current)})},y=a.hooks.useEventCallback(e=>{const t=je(e,l,v);if(t){const{action:e,message:a}=t;(null==e?void 0:e.config)&&(f(e),p(a))}});return(0,t.jsx)("div",{children:(()=>{var e;const a=m[c];return a&&v&&u?(0,t.jsx)(le.SidePopper,{isOpen:!!(m[c]&&c&&l),position:"right",toggle:g,trigger:d,children:(0,t.jsx)("div",{className:"bg-default border-color-gray-400",children:(0,t.jsx)(dt,{formatMessage:s,hideBackArrow:!0,title:s("actionSet"),onClose:g,children:l&&(0,t.jsx)(a,{actionId:v.actionId,widgetId:v.widgetId,messageWidgetId:r,config:v.config,useDataSources:null===(e=null==v?void 0:v.asMutable({deep:!0}))||void 0===e?void 0:e.useDataSources,messageType:l.messageType,onSettingChange:y})})})}):null})()})};var It=g(62573),wt=g.n(It);const Dt=e=>(0,t.jsx)(L,Object.assign({},e,{src:wt()}));var jt=g(78447),Ct=g.n(jt);const At=e=>(0,t.jsx)(L,Object.assign({},e,{src:Ct()}));var Tt=g(30937),Mt=g.n(Tt);const kt=e=>(0,t.jsx)(L,Object.assign({},e,{src:Mt()}));var Rt=g(55233),Lt=g.n(Rt);const Nt=e=>(0,t.jsx)(L,Object.assign({},e,{src:Lt()})),Ot=e=>{const i=a.hooks.useTranslation(o.defaultMessages),{actionWidgetId:s,size:n,sectionIdOfAction:r}=e,[l,c]=a.React.useState([]);return a.React.useEffect(()=>{const e=s||r?Ae(s,r):[];c(e)},[s,r]),(0,t.jsxs)("div",{className:"flex-grow-1 d-flex align-items-center",children:[l.includes(pe.Pending)&&(0,t.jsx)(o.Tooltip,{placement:"top",css:a.css`max-width: 300px;`,title:i("actionWidgetPending"),children:(0,t.jsx)(o.Button,{className:"p-0 jimu-outline-inside","aria-label":i("actionWidgetPending"),type:"tertiary",icon:!0,children:(0,t.jsx)(Nt,{size:n||12,className:"ml-1"})})}),l.includes(pe.Large)&&(0,t.jsx)(o.Tooltip,{placement:"top",css:a.css`max-width: 300px;`,title:i("actionWidgetInLarge"),children:(0,t.jsx)(o.Button,{className:"p-0 jimu-outline-inside","aria-label":i("actionWidgetInLarge"),type:"tertiary",icon:!0,children:(0,t.jsx)(Dt,{size:n||12,className:"ml-1"})})}),l.includes(pe.Medium)&&(0,t.jsx)(o.Tooltip,{placement:"top",css:a.css`max-width: 300px;`,title:i("actionWidgetInMedium"),children:(0,t.jsx)(o.Button,{className:"p-0 jimu-outline-inside","aria-label":i("actionWidgetInMedium"),type:"tertiary",icon:!0,children:(0,t.jsx)(At,{size:n||12,className:"ml-1"})})}),l.includes(pe.Small)&&(0,t.jsx)(o.Tooltip,{placement:"top",css:a.css`max-width: 300px;`,title:i("actionWidgetInSmall"),children:(0,t.jsx)(o.Button,{className:"p-0 jimu-outline-inside","aria-label":i("actionWidgetInSmall"),type:"tertiary",icon:!0,children:(0,t.jsx)(kt,{size:n||12,className:"ml-1"})})})]})},{useState:Ut,useEffect:Bt,useRef:Et}=a.React;var Ft;!function(e){e.WIDGET="widget",e.SECTION="section",e.FRAMEWORK="framework"}(Ft||(Ft={}));const Wt=a.css`
  .disable-advance-selector .jimu-dropdown-button {
    background: var(--sys-color-action-disabled) !important;
    color: var(--sys-color-action-disabled-text) !important;
  }
  .hide-border {
    border-color: transparent;
    opacity: 0;
  }
  .no-available-action-con {
    color: var(--sys-color-action-disabled-text) !important;
  }
`,_t=e=>{const s=a.hooks.useTranslation(o.defaultMessages),n=a.ReactRedux.useSelector(e=>e.appStateInBuilder.widgetsClassStatus),r=Et(null),l=Et(!1),d=Et(null),{widgetId:u,publishMessageItem:g,messages:p,sidePopperTrigger:m}=e,h=a.ReactRedux.useSelector(e=>{var t,a,o;return null===(o=null===(a=null===(t=e.appStateInBuilder.appConfig)||void 0===t?void 0:t.widgets)||void 0===a?void 0:a[u])||void 0===o?void 0:o.useMapWidgetIds}),v=a.ReactRedux.useSelector(e=>{var t,a,o;return null===(o=null===(a=null===(t=e.appStateInBuilder.appConfig)||void 0===t?void 0:t.widgets)||void 0===a?void 0:a[u])||void 0===o?void 0:o.useDataSources}),S=a.ReactRedux.useSelector(e=>{var t,a,o;return null===(o=null===(a=null===(t=e.appStateInBuilder.appConfig)||void 0===t?void 0:t.widgets)||void 0===a?void 0:a[u])||void 0===o?void 0:o.outputDataSources}),[y,b]=Ut(null),[x,I]=Ut(null),[w,D]=Ut(null),[j,C]=Ut({}),[A,T]=Ut(null),[M,k]=Ut(!1),[R,L]=Ut(0);Bt(()=>{const e=E(p,g.messageType);T((0,a.Immutable)(e)),r.current=(0,a.Immutable)(e)},[p,g]),Bt(()=>{U(g.messageType,u)},[g.messageType,u,n,M,h,v,S]),Bt(()=>{N(S)},[S]),Bt(()=>{l.current=!1,L(R+1)},[u]),Bt(()=>{if(!l.current){const e=(null==A?void 0:A.actions)||[],t=(null==e?void 0:e.length)>0;k(t),t&&(l.current=!0)}},[A]);const N=e=>{O(e)?U(g.messageType,u):(clearTimeout(d.current),d.current=setTimeout(()=>{N(e)},1e3))},O=e=>{let t=!0;const o=a.DataSourceManager.getInstance();return null==e||e.forEach(e=>{o.getDataSource(e)||(t=!1)}),t},U=(e,t)=>{const a=Se(e,t,!0),{widgetTargets:o,frameWorkTargets:i,sectionTargets:s}=a;b(o),D(i),I(s)},B=e=>{(0,i.getAppConfigAction)().addMessage(e).exec()},E=(e,t)=>{let a;return Object.keys(e).forEach(o=>{var i,s;(null===(i=e[o])||void 0===i?void 0:i.messageType)===t&&(a=null===(s=e[o])||void 0===s?void 0:s.asMutable({deep:!0}))}),a},F=a.hooks.useEventCallback((e,t,a)=>{var o;const i=(null===(o=r.current)||void 0===o?void 0:o.actions)||[];return(null==i?void 0:i.filter(o=>a===Ft.WIDGET?o.actionName===e&&t.id===o.widgetId:a===Ft.SECTION?o.actionName===e&&t.id===o.sectionId:o.actionName===e))[0]}),W=e=>i.AppMessageManager.getInstance().getActionSettingComponentUri(e,g.messageType,u),_=(e,t,a)=>{let o;return null==e||e.forEach(e=>{var i;(null===(i=F(e.name,t,a))||void 0===i?void 0:i.actionId)&&(o=o?`${o}, ${e.label}`:e.label)}),o||s("none")},z=()=>{C(null)},P=a.hooks.useEventCallback((e,t,a,o)=>{const i=(null==j?void 0:j.actionSettingUri)?null:e,s=(null==j?void 0:j.actionId)?null:t,n=(null==j?void 0:j.action)?null:a;C({actionSettingUri:i,actionId:s,action:n}),(null==o?void 0:o.stopPropagation)&&o.stopPropagation()}),$=(e,t)=>{let a=null,o=null;return t!==Ft.SECTION?a=null==e?void 0:e.id:o=null==e?void 0:e.id,{targetWidgetId:a,targetSectionId:o}},q=(e,a)=>{const o=V(e,a),{targetWidgetId:i,targetSectionId:s}=$(e,a);return(0,t.jsxs)("div",{className:"d-flex align-items-center",children:[(0,t.jsx)("div",{className:"pr-1",children:o}),(0,t.jsx)(Ot,{actionWidgetId:i,sectionIdOfAction:s,size:12})]})},V=(e,t)=>(null==e?void 0:e.id)?null==e?void 0:e.label:s("data"),H=(e,i=0,s)=>{const n=Ie(e,u,g.messageType),{targetWidgetId:r,targetSectionId:l}=$(e,s),c=(null==e?void 0:e.id)?Ae(r,l):null;if(0===n.length)return null;const d=Q(n,e,s);if((null==c?void 0:c.length)>0)return null;const p=V(e,s);return(0,t.jsx)(le.SettingRow,{label:q(e,s),className:"w-100",flow:"wrap",children:(0,t.jsx)(o.AdvancedSelect,{className:(0,a.classNames)({"disable-advance-selector":(null==c?void 0:c.length)>0}),size:"sm",sortList:!1,selectedValues:d,isMultiple:!0,strategy:"absolute",hideSearchInput:!0,hideBottomTools:!0,"aria-label":p,title:_(n,e,s),customDropdownButtonContent:()=>_(n,e,s),version:R,onChange:t=>{G(t,n,e,s)},staticValues:K(n,e,s)})},i)},G=(e,t,o,i)=>{var s;const n=Q(t,o,i).map(e=>e.value),d=(null==e?void 0:e.map(e=>e.value))||[],p=null==d?void 0:d.filter(e=>!n.includes(e)),m=null==n?void 0:n.filter(e=>!d.includes(e)),h=null==t?void 0:t.filter(e=>m.includes(e.name));if(0===(null==p?void 0:p.length)&&0===(null==m?void 0:m.length))return;let v,S,y,b=null===(s=r.current)||void 0===s?void 0:s.asMutable({deep:!0});if(b||(b=c(g.messageType,u),r.current=(0,a.Immutable)(b)),(null==m?void 0:m.length)>0){z();let e=(null==b?void 0:b.actions)||[];e=null==e?void 0:e.filter(e=>!(null==m?void 0:m.includes(e.actionName))),b.actions=e,J(h)}(null==p?void 0:p.length)>0&&p.forEach(e=>{const a=null==t?void 0:t.filter(t=>t.name===e)[0],i=f(o,a,u,g.messageType);b.actions.push(i),y=W(a),v=a,S=i.actionId}),v&&y&&P(y,S,v),l.current=!0,B((0,a.Immutable)(b))},J=e=>{e.forEach(e=>{const t=i.AppMessageManager.getInstance().getAction(e.widgetId,e.name);t&&t.onRemoveListen(A.messageType,A.widgetId,A.dataSourceId)})},Q=(e,t,a)=>{const o=[];return null==e||e.forEach(e=>{var i;(null===(i=F(e.name,t,a))||void 0===i?void 0:i.actionId)&&o.push({value:e.name,label:e.label})}),o},K=(e=[],t,a)=>{const{targetWidgetId:o,targetSectionId:i}=$(t,a),s=(null==t?void 0:t.id)?Ae(o,i):null;return null==e?void 0:e.map((e,o)=>({value:e.name,label:e.label,disabled:(null==s?void 0:s.length)>0,render:i=>Y(e,o,t,a)}))},Y=a.hooks.useEventCallback((e,a,o,i)=>{const n=W(e),r=F(e.name,o,i),l=n&&(null==r?void 0:r.actionId);return(0,t.jsxs)("div",{className:"d-flex align-items-center flex-grow-1",children:[(0,t.jsx)("div",{className:"flex-grow-1 d-flex align-items-center",children:(0,t.jsx)("div",{className:"flex-grow-1 text-left",children:e.label})}),l&&(0,t.jsx)("div",{className:"px-2 settings-icon py-0",title:s("settings"),onClick:t=>{P(n,null==r?void 0:r.actionId,e,t)},children:(0,t.jsx)(ft,{size:"s"})})]},`${e.label}-${a}`)}),X=(e,t,a)=>((null==e?void 0:e.length)||0)+((null==t?void 0:t.length)||0)+((null==a?void 0:a.length)||0)>0,Z=(e,t)=>{if(t)k(!0);else{let e=r.current;ye(r.current),e=null==e?void 0:e.set("actions",[]),k(!1),e&&B(e)}};return(0,t.jsx)("div",{className:"w-100 h-100",css:Wt,children:X(w,y,x)&&(0,t.jsxs)("div",{className:"w-100 h-100",children:[(0,t.jsx)("div",{className:(0,a.classNames)("top-line-con",{"hide-border":!M}),children:(0,t.jsx)(le.SettingRow,{bottomLine:!0})}),(0,t.jsxs)(le.SettingSection,{title:(e=>(0,t.jsxs)(o.Label,{check:!0,className:"d-flex align-items-center",children:[(0,t.jsx)("div",{className:"flex-grow-1 text-truncate",title:g.messageLabel,children:g.messageLabel}),(0,t.jsx)(o.Switch,{checked:e,"aria-describedby":"noAvailableActions",onChange:Z})]}))(M),role:"group","aria-label":g.messageLabel,className:(0,a.classNames)("w-100 h-100",{"clear-padding-bottom":!M}),children:[M&&(0,t.jsxs)("div",{className:"w-100 h-100",children:[(null==w?void 0:w.length)>0&&(null==w?void 0:w.map((e,t)=>H(e,t,Ft.FRAMEWORK))),(null==y?void 0:y.length)>0&&(null==y?void 0:y.map((e,t)=>H(e,t,Ft.WIDGET))),(null==x?void 0:x.length)>0&&(null==x?void 0:x.map((e,t)=>H(e,t,Ft.SECTION))),!X(w,y,x)&&(0,t.jsx)(le.SettingRow,{children:(0,t.jsx)("div",{className:"no-available-action-con",id:"noAvailableActions",children:s("noAvailableActions")})})]}),(0,t.jsx)(xt,{widgetId:u,action:null==j?void 0:j.action,actionId:null==j?void 0:j.actionId,settingClassUri:null==j?void 0:j.actionSettingUri,onMessageChanged:B,sidePopperTrigger:m,message:A,closePanel:z})]})]})})},{useState:zt,useEffect:Pt}=a.React,$t=e=>{const i=(0,n.getTheme)(),s=a.hooks.useTranslation(o.defaultMessages),r=a.ReactRedux.useSelector(e=>{var t;return null===(t=e.appStateInBuilder.appConfig)||void 0===t?void 0:t.messageConfigs}),{sidePopperTrigger:l,widgetId:c,supportMessageAction:d}=e,[u,g]=zt(null),[p,m]=zt(null),h=a.css`
    .message-action-con {
      border-top: 1px solid ${i.sys.color.divider.tertiary};
      border-bottom: none;
    }
    .top-line-con {
      padding: 0 ${a.polished.rem(16)};
      .bottom-line {
        margin: 0;
        padding: 0;
      }
    }
    .clear-padding-top {
      padding-top: 0;
    }
    .clear-padding-bottom {
      padding-bottom: 0;
    }
    .clear-top-padding {
      padding-top: 0;
      padding-bottom: 0;
    }
    .action-item-dropdown-button:not(:disabled), button.action-item-dropdown-button:hover {
      background: ${i.ref.palette.secondary[200]} !important;
      border-color: transparent !important;
    }
  `;return Pt(()=>{const e=((e,t)=>{const a=[],o=Object.keys(e);if(o.length>0)for(let i=0;i<o.length;i++)e[o[i]]&&!e[o[i]].manageByWidget&&e[o[i]].widgetId===t&&a.push(e[o[i]]);return a})(r,c);g(e)},[r,c]),Pt(()=>{const e=fe(c);m(e)},[c]),(0,t.jsx)("div",{className:"w-100 h-100",css:h,role:"group","aria-label":s("messageAction"),children:d&&(0,t.jsxs)("div",{className:"w-100 h-100 message-action-con",children:[(0,t.jsx)(le.SettingSection,{title:s("messageAction"),className:"w-100 message-action-con"}),(0,t.jsx)("div",{className:"jimu-widget message-setting",children:null==p?void 0:p.map((e,a)=>(0,t.jsx)(_t,{widgetId:c,theme:i,messages:u,publishMessageItem:e,sidePopperTrigger:l},a))})]})})}})(),p})())}}});