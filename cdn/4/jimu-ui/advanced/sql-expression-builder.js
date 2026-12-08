System.register(["jimu-core","jimu-core/emotion","jimu-theme","jimu-ui","jimu-ui/advanced/data-source-selector","jimu-ui/basic/sql-expression-runtime"],function(e,s){var t={},a={},i={},l={},r={},o={};return{setters:[function(e){t.CONSTANTS=e.CONSTANTS,t.ClauseCascade=e.ClauseCascade,t.ClauseDisplayType=e.ClauseDisplayType,t.ClauseLabelDisplay=e.ClauseLabelDisplay,t.ClauseLogic=e.ClauseLogic,t.ClauseSourceType=e.ClauseSourceType,t.ClauseType=e.ClauseType,t.DataSourceTypes=e.DataSourceTypes,t.Immutable=e.Immutable,t.JimuFieldType=e.JimuFieldType,t.QueryScope=e.QueryScope,t.React=e.React,t.ReactResizeDetector=e.ReactResizeDetector,t.SqlExpressionMode=e.SqlExpressionMode,t.SqlQuerySortOrder=e.SqlQuerySortOrder,t.classNames=e.classNames,t.css=e.css,t.dataSourceUtils=e.dataSourceUtils,t.defaultMessages=e.defaultMessages,t.focusElementInKeyboardMode=e.focusElementInKeyboardMode,t.getAppStore=e.getAppStore,t.injectIntl=e.injectIntl,t.lodash=e.lodash,t.polished=e.polished,t.uuidv1=e.uuidv1},function(e){a.jsx=e.jsx,a.jsxs=e.jsxs},function(e){i.registerStyles=e.registerStyles,i.withStyles=e.withStyles,i.withTheme=e.withTheme},function(e){l.AdvancedButtonGroup=e.AdvancedButtonGroup,l.Badge=e.Badge,l.Button=e.Button,l.Checkbox=e.Checkbox,l.Dropdown=e.Dropdown,l.DropdownButton=e.DropdownButton,l.DropdownItem=e.DropdownItem,l.DropdownMenu=e.DropdownMenu,l.Icon=e.Icon,l.Label=e.Label,l.Modal=e.Modal,l.ModalBody=e.ModalBody,l.ModalFooter=e.ModalFooter,l.ModalHeader=e.ModalHeader,l.Option=e.Option,l.Popper=e.Popper,l.QueryScopeContext=e.QueryScopeContext,l.Radio=e.Radio,l.Select=e.Select,l.TextInput=e.TextInput,l.Tooltip=e.Tooltip,l.defaultMessages=e.defaultMessages},function(e){r.FieldSelector=e.FieldSelector},function(e){o.ClauseInputEditor=e.ClauseInputEditor,o.InputEditorRender=e.InputEditorRender,o.SqlExpressionSizeMode=e.SqlExpressionSizeMode,o.getCamelCase=e.getCamelCase,o.getClauseArrayByChange=e.getClauseArrayByChange,o.getClauseDefaultLabel=e.getClauseDefaultLabel,o.getClauseLabel=e.getClauseLabel,o.getDefaultClauseSet=e.getDefaultClauseSet,o.getDefaultClauseValObj=e.getDefaultClauseValObj,o.getDefaultGroupExpression=e.getDefaultGroupExpression,o.getDefaultSingleClause=e.getDefaultSingleClause,o.getDisplayTypes=e.getDisplayTypes,o.getInputEditorListByOperatorAndSourceType=e.getInputEditorListByOperatorAndSourceType,o.getOperatorsByShortType=e.getOperatorsByShortType,o.isAskForValueSupportedByOperatorAndSourceType=e.isAskForValueSupportedByOperatorAndSourceType,o.isCaseSensitiveSupportedByOperatorAndSourceType=e.isCaseSensitiveSupportedByOperatorAndSourceType,o.isSqlExpressionValid=e.isSqlExpressionValid}],execute:function(){e((()=>{var e={18180(e,s,t){const a={"./style_date_picker.svg":68815,"./style_date_picker_rtl.svg":33684,"./style_date_time_picker.svg":9483,"./style_date_time_picker_rtl.svg":70568,"./style_double_date_picker.svg":90453,"./style_double_date_picker_rtl.svg":31042,"./style_double_date_time_picker.svg":86185,"./style_double_date_time_picker_rtl.svg":20542,"./style_multiple_expanded_list.svg":71481,"./style_multiple_expanded_list_rtl.svg":61582,"./style_multiple_pill_wrap_selector.svg":80581,"./style_multiple_pill_wrap_selector_rtl.svg":19282,"./style_multiple_select.svg":64349,"./style_multiple_select_rtl.svg":13322,"./style_simple_expanded_list.svg":79439,"./style_simple_expanded_list_rtl.svg":18900,"./style_simple_select.svg":74643,"./style_simple_select_rtl.svg":66096,"./style_unique_pill_wrap_selector.svg":38698,"./style_unique_pill_wrap_selector_rtl.svg":25753};function i(e){const s=l(e);return t(s)}function l(e){if(!t.o(a,e)){const s=new Error("Cannot find module '"+e+"'");throw s.code="MODULE_NOT_FOUND",s}return a[e]}i.keys=function(){return Object.keys(a)},i.resolve=l,e.exports=i,i.id=18180},11141(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" fill-rule="evenodd" d="M8 1C4.15 1 1 4.15 1 8s3.15 7 7 7 7-3.15 7-7-3.15-7-7-7m1.167 11.667H6.834v-2.334h2.333zm-2.333-4.5V3.333h2.333v4.834z" clip-rule="evenodd"></path></svg>'},65425(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" fill-rule="evenodd" d="M9.839 2.748c-.807-1.294-2.871-1.294-3.678 0L.274 13.163C-.517 14.432.499 16 2.113 16h11.774c1.614 0 2.63-1.568 1.839-2.837zM7 6a1 1 0 0 1 2 0v4a1 1 0 1 1-2 0zm0 7a1 1 0 1 1 2 0 1 1 0 0 1-2 0" clip-rule="evenodd"></path></svg>'},9320(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" data-auto-flip="true" viewBox="0 0 16 16"><path fill="#000" fill-rule="evenodd" d="M2.5 3a.5.5 0 0 0 0 1h2a.5.5 0 0 0 0-1zm0 3a.5.5 0 0 0 0 1h2a.5.5 0 0 0 0-1zM2 9.5a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 0 1h-2a.5.5 0 0 1-.5-.5m.5 2.5a.5.5 0 0 0 0 1h2a.5.5 0 0 0 0-1zM7 3.5a.5.5 0 0 1 .5-.5h6a.5.5 0 0 1 0 1h-6a.5.5 0 0 1-.5-.5M7.5 6a.5.5 0 0 0 0 1h6a.5.5 0 0 0 0-1zM7 9.5a.5.5 0 0 1 .5-.5h6a.5.5 0 0 1 0 1h-6a.5.5 0 0 1-.5-.5m.5 2.5a.5.5 0 0 0 0 1h6a.5.5 0 0 0 0-1z" clip-rule="evenodd"></path></svg>'},71604(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" data-auto-flip="true" viewBox="0 0 16 16"><path fill="#000" fill-rule="evenodd" d="M2.5 3a.5.5 0 0 0 0 1h3a.5.5 0 0 0 0-1zm0 3a.5.5 0 0 0 0 1h11a.5.5 0 0 0 0-1zM2 12.5a.5.5 0 0 1 .5-.5h11a.5.5 0 0 1 0 1h-11a.5.5 0 0 1-.5-.5M2.5 9a.5.5 0 0 0 0 1h3a.5.5 0 0 0 0-1z" clip-rule="evenodd"></path></svg>'},74333(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" fill-rule="evenodd" d="M9.438.994c.213 0 .397.146.44.35q.227 1.084.316 1.852.562.242 1.048.599l1.728-.676a.455.455 0 0 1 .556.188l1.42 2.394a.43.43 0 0 1-.091.547 22 22 0 0 1-1.49 1.194q.03.27.03.552 0 .32-.038.63l1.465 1.12a.43.43 0 0 1 .111.563l-1.42 2.394a.454.454 0 0 1-.53.197 23 23 0 0 1-1.807-.66q-.49.35-1.055.586l-.263 1.794a.446.446 0 0 1-.445.376H6.574a.446.446 0 0 1-.44-.35 21 21 0 0 1-.317-1.853 5.3 5.3 0 0 1-1.047-.598l-1.728.675a.455.455 0 0 1-.556-.187l-1.42-2.395a.43.43 0 0 1 .091-.546q.85-.735 1.49-1.194a5.167 5.167 0 0 1 .008-1.183L1.19 6.243a.43.43 0 0 1-.112-.562l1.42-2.395a.455.455 0 0 1 .531-.196q1.078.35 1.807.66c.324-.233.679-.43 1.056-.587l.262-1.794A.446.446 0 0 1 6.6.994zm-.365 1H6.985l-.28 1.866-.467.19q-.353.144-.672.34l-.207.136-.42.293-.476-.197q-.492-.205-1.169-.433l-.221-.074-1.045 1.719L3.59 6.999l-.06.479a4 4 0 0 0-.021.816l.014.144.058.492-.419.294q-.433.304-.979.746l-.177.145 1.043 1.72 1.845-.703.406.29q.307.219.645.384l.228.103.474.199.059.49q.06.507.19 1.177l.043.219h2.088l.282-1.867.466-.19q.354-.144.672-.34l.207-.136.419-.293.476.198q.495.204 1.17.433l.22.072 1.044-1.718-1.56-1.165.06-.479a4 4 0 0 0 .02-.815l-.013-.144-.06-.492.42-.295a18 18 0 0 0 .98-.746l.176-.146-1.043-1.72-1.844.705-.406-.29a4.5 4.5 0 0 0-.646-.385l-.228-.103-.474-.199-.058-.49q-.049-.405-.14-.916zm-1.067 3a3 3 0 1 1 0 6 3 3 0 0 1 0-6m0 1a2 2 0 1 0 0 4 2 2 0 0 0 0-4" clip-rule="evenodd"></path></svg>'},22646(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" fill-rule="evenodd" d="M15 2H1v5h14zm-1 1v3H2V3zM5 4H3v1h2zM1 9h14v5H1zm13 4v-3H2v3zm-9-2H3v1h2z" clip-rule="evenodd"></path></svg>'},11740(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" data-auto-flip="true" viewBox="0 0 16 16"><path fill="#000" d="M1.5 3a.5.5 0 0 0 0 1h4a.5.5 0 0 0 0-1zM1 6.5a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5M1.5 9a.5.5 0 0 0 0 1h10a.5.5 0 0 0 0-1zM1.5 12a.5.5 0 0 0 0 1h13a.5.5 0 0 0 0-1z"></path></svg>'},73824(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" data-auto-flip="true" viewBox="0 0 16 16"><path fill="#000" d="M1.5 13a.5.5 0 0 1 0-1h4a.5.5 0 0 1 0 1zM1 9.5a.5.5 0 0 0 .5.5h7a.5.5 0 0 0 0-1h-7a.5.5 0 0 0-.5.5M1.5 7a.5.5 0 0 1 0-1h10a.5.5 0 0 1 0 1zM1.5 4a.5.5 0 0 1 0-1h13a.5.5 0 0 1 0 1z"></path></svg>'},43852(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" d="m8.745 8 6.1 6.1a.527.527 0 1 1-.745.746L8 8.746l-6.1 6.1a.527.527 0 1 1-.746-.746l6.1-6.1-6.1-6.1a.527.527 0 0 1 .746-.746l6.1 6.1 6.1-6.1a.527.527 0 0 1 .746.746z"></path></svg>'},38403(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" fill-rule="evenodd" d="M1.5 11a.5.5 0 0 0 .5-.5V2h8.5a.5.5 0 0 0 0-1H2a1 1 0 0 0-1 1v8.5a.5.5 0 0 0 .5.5M5 4h9a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1m0 1v9h9V5z" clip-rule="evenodd"></path></svg>'},51624(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" d="M7.5 0a.5.5 0 0 0-.5.5V7H.5a.5.5 0 0 0 0 1H7v6.5a.5.5 0 0 0 1 0V8h6.5a.5.5 0 0 0 0-1H8V.5a.5.5 0 0 0-.5-.5"></path></svg>'},38776(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" d="M1.102 12.833H0L4.268 3h.976l4.24 9.833H8.368L7.28 10.25H2.176zm1.45-3.5h4.352L4.728 4.111zM14.996 8.639q0-.847-.447-1.264-.446-.417-1.297-.417-.586 0-1.087.209a2.6 2.6 0 0 0-.851.555l-.53-.625q.405-.402 1.06-.666a4.1 4.1 0 0 1 1.506-.264q.53 0 .99.152.46.14.81.431.348.292.543.736t.195 1.042v2.847q0 .376.028.778.029.402.084.68h-.85a7 7 0 0 1-.07-.514 5 5 0 0 1-.028-.541h-.028q-.447.653-1.018.944-.558.278-1.353.278-.377 0-.781-.111a2.2 2.2 0 0 1-.726-.333 2.05 2.05 0 0 1-.544-.612q-.209-.375-.209-.916 0-.75.377-1.18.39-.446 1.032-.654.642-.222 1.464-.277.837-.07 1.73-.07zm-.28.944q-.585 0-1.185.056-.585.041-1.074.194a2 2 0 0 0-.78.417q-.307.277-.307.736 0 .348.125.583.14.236.363.39.223.138.488.208.279.055.558.055.502 0 .892-.166.391-.18.656-.473.265-.305.404-.694.14-.389.14-.82v-.486z"></path></svg>'},68815(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 68 48"><path fill="#363636" fill-rule="evenodd" d="M4 15.5A1.5 1.5 0 0 1 5.5 14h57a1.5 1.5 0 0 1 1.493 1.355L64 15.5v27a1.5 1.5 0 0 1-1.5 1.5h-57A1.5 1.5 0 0 1 4 42.5zm59 0a.5.5 0 0 0-.5-.5h-57a.5.5 0 0 0-.5.5v27a.5.5 0 0 0 .5.5h57a.5.5 0 0 0 .5-.5z" clip-rule="evenodd"></path><path fill="#363636" d="M8 18h4v4H8zM38 18h4v4h-4zM33 18h1v22h-1zM14 18h4v4h-4zM44 18h4v4h-4zM20 18h4v4h-4zM50 18h4v4h-4zM26 18h4v4h-4zM56 18h4v4h-4zM8 30h4v4H8zM38 30h4v4h-4zM14 30h4v4h-4zM44 30h4v4h-4zM50 30h4v4h-4zM20 30h4v4h-4zM26 30h4v4h-4zM56 30h4v4h-4zM8 36h4v4H8zM38 36h4v4h-4zM14 36h4v4h-4zM44 36h4v4h-4zM20 36h4v4h-4zM8 24h4v4H8zM38 24h4v4h-4z"></path><path fill="#6a6a6a" d="M14 24h4v4h-4z"></path><path fill="#363636" d="M44 24h4v4h-4zM20 24h4v4h-4zM50 24h4v4h-4zM26 24h4v4h-4zM56 24h4v4h-4z"></path><rect width="60" height="8" x="4" y="4" fill="#6a6a6a" rx="1"></rect><path fill="#181818" d="M7 7h54v2H7z"></path></svg>'},33684(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 68 48"><path fill="#363636" fill-rule="evenodd" d="M64 15.5a1.5 1.5 0 0 0-1.5-1.5h-57a1.5 1.5 0 0 0-1.493 1.355L4 15.5v27A1.5 1.5 0 0 0 5.5 44h57a1.5 1.5 0 0 0 1.5-1.5zm-59 0a.5.5 0 0 1 .5-.5h57a.5.5 0 0 1 .5.5v27a.5.5 0 0 1-.5.5h-57a.5.5 0 0 1-.5-.5z" clip-rule="evenodd"></path><path fill="#363636" d="M60 18h-4v4h4zM30 18h-4v4h4zM35 18h-1v22h1zM54 18h-4v4h4zM24 18h-4v4h4zM48 18h-4v4h4zM18 18h-4v4h4zM42 18h-4v4h4zM12 18H8v4h4zM60 30h-4v4h4zM30 30h-4v4h4zM54 30h-4v4h4zM24 30h-4v4h4zM18 30h-4v4h4zM48 30h-4v4h4zM42 30h-4v4h4zM12 30H8v4h4zM60 36h-4v4h4zM30 36h-4v4h4zM54 36h-4v4h4zM24 36h-4v4h4zM48 36h-4v4h4zM60 24h-4v4h4zM30 24h-4v4h4z"></path><path fill="#6a6a6a" d="M54 24h-4v4h4z"></path><path fill="#363636" d="M24 24h-4v4h4zM48 24h-4v4h4zM18 24h-4v4h4zM42 24h-4v4h4zM12 24H8v4h4z"></path><rect width="60" height="8" fill="#6a6a6a" rx="1" transform="matrix(-1 0 0 1 64 4)"></rect><path fill="#181818" d="M61 7H7v2h54z"></path></svg>'},9483(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 68 48"><path fill="#363636" fill-rule="evenodd" d="M4 15.5A1.5 1.5 0 0 1 5.5 14h57a1.5 1.5 0 0 1 1.493 1.355L64 15.5v27a1.5 1.5 0 0 1-1.5 1.5h-57A1.5 1.5 0 0 1 4 42.5zm59 0a.5.5 0 0 0-.5-.5h-57a.5.5 0 0 0-.5.5v27a.5.5 0 0 0 .5.5h57a.5.5 0 0 0 .5-.5z" clip-rule="evenodd"></path><path fill="#363636" d="M8 18h4v4H8zM38 18h4v4h-4zM33 18h1v22h-1zM14 18h4v4h-4zM44 18h4v4h-4zM20 18h4v4h-4zM50 18h4v4h-4zM26 18h4v4h-4zM56 18h4v4h-4zM8 30h4v4H8zM38 30h4v4h-4zM14 30h4v4h-4zM20 30h4v4h-4zM26 30h4v4h-4zM8 36h4v4H8zM38 36h4v4h-4zM14 36h4v4h-4zM20 36h4v4h-4zM8 24h4v4H8zM38 24h4v4h-4z"></path><path fill="#6a6a6a" d="M14 24h4v4h-4z"></path><path fill="#363636" d="M44 24h4v4h-4z"></path><path fill="#6a6a6a" fill-rule="evenodd" d="M54.5 41a6.5 6.5 0 1 1 0-13 6.5 6.5 0 1 1 0 13m0-11.782a5.281 5.281 0 1 0 0 10.562 5.281 5.281 0 0 0 0-10.562m0 5.891h2.64a.605.605 0 0 0 .61-.609.61.61 0 0 0-.61-.609H55.11v-3.048a.608.608 0 1 0-1.218 0V34.5c0 .338.273.61.609.61" clip-rule="evenodd"></path><path fill="#363636" d="M20 24h4v4h-4zM26 24h4v4h-4z"></path><rect width="60" height="8" x="4" y="4" fill="#6a6a6a" rx="1"></rect><path fill="#181818" d="M7 7h34v2H7zM44 7h17v2H44z"></path></svg>'},70568(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 68 48"><path fill="#363636" fill-rule="evenodd" d="M64 15.5a1.5 1.5 0 0 0-1.5-1.5h-57a1.5 1.5 0 0 0-1.493 1.355L4 15.5v27A1.5 1.5 0 0 0 5.5 44h57a1.5 1.5 0 0 0 1.5-1.5zm-59 0a.5.5 0 0 1 .5-.5h57a.5.5 0 0 1 .5.5v27a.5.5 0 0 1-.5.5h-57a.5.5 0 0 1-.5-.5z" clip-rule="evenodd"></path><path fill="#363636" d="M60 18h-4v4h4zM30 18h-4v4h4zM35 18h-1v22h1zM54 18h-4v4h4zM24 18h-4v4h4zM48 18h-4v4h4zM18 18h-4v4h4zM42 18h-4v4h4zM12 18H8v4h4zM60 30h-4v4h4zM30 30h-4v4h4zM54 30h-4v4h4zM48 30h-4v4h4zM42 30h-4v4h4zM60 36h-4v4h4zM30 36h-4v4h4zM54 36h-4v4h4zM48 36h-4v4h4zM60 24h-4v4h4zM30 24h-4v4h4z"></path><path fill="#6a6a6a" d="M54 24h-4v4h4z"></path><path fill="#363636" d="M24 24h-4v4h4z"></path><path fill="#6a6a6a" fill-rule="evenodd" d="M13.5 41a6.5 6.5 0 1 0 0-13 6.5 6.5 0 1 0 0 13m0-11.782a5.281 5.281 0 1 1 0 10.562 5.281 5.281 0 0 1 0-10.562m.11 5.891h2.639a.605.605 0 0 0 .61-.609.61.61 0 0 0-.61-.609h-2.03v-3.048a.608.608 0 1 0-1.219 0V34.5c0 .338.273.61.61.61" clip-rule="evenodd"></path><path fill="#363636" d="M48 24h-4v4h4zM42 24h-4v4h4z"></path><rect width="60" height="8" fill="#6a6a6a" rx="1" transform="matrix(-1 0 0 1 64 4)"></rect><path fill="#181818" d="M61 7H27v2h34zM24 7H7v2h17z"></path></svg>'},90453(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 68 48"><path fill="#363636" fill-rule="evenodd" d="M4 15.5A1.5 1.5 0 0 1 5.5 14h57a1.5 1.5 0 0 1 1.493 1.355L64 15.5v27a1.5 1.5 0 0 1-1.5 1.5h-57A1.5 1.5 0 0 1 4 42.5zm59 0a.5.5 0 0 0-.5-.5h-57a.5.5 0 0 0-.5.5v27a.5.5 0 0 0 .5.5h57a.5.5 0 0 0 .5-.5z" clip-rule="evenodd"></path><path fill="#363636" d="M8 18h4v4H8z"></path><path fill="#6a6a6a" d="M38 18h4v4h-4z"></path><path fill="#363636" d="M33 18h1v22h-1zM14 18h4v4h-4z"></path><path fill="#6a6a6a" d="M44 18h4v4h-4z"></path><path fill="#363636" d="M20 18h4v4h-4z"></path><path fill="#6a6a6a" d="M50 18h4v4h-4z"></path><path fill="#363636" d="M26 18h4v4h-4z"></path><path fill="#6a6a6a" d="M56 18h4v4h-4z"></path><path fill="#363636" d="M8 30h4v4H8zM38 30h4v4h-4zM14 30h4v4h-4zM44 30h4v4h-4zM20 30h4v4h-4zM50 30h4v4h-4zM26 30h4v4h-4zM56 30h4v4h-4zM8 36h4v4H8zM38 36h4v4h-4z"></path><path fill="#6a6a6a" d="M14 36h4v4h-4z"></path><path fill="#363636" d="M44 36h4v4h-4z"></path><path fill="#6a6a6a" d="M20 36h4v4h-4z"></path><path fill="#363636" d="M8 24h4v4H8z"></path><path fill="#6a6a6a" d="M38 24h4v4h-4z"></path><path fill="#363636" d="M14 24h4v4h-4z"></path><path fill="#6a6a6a" d="M44 24h4v4h-4z"></path><path fill="#363636" d="M20 24h4v4h-4zM50 24h4v4h-4zM26 24h4v4h-4zM56 24h4v4h-4z"></path><rect width="28" height="8" x="4" y="4" fill="#6a6a6a" rx="1"></rect><rect width="28" height="8" x="36" y="4" fill="#6a6a6a" rx="1"></rect><path fill="#181818" d="M7 7h22v2H7zM39 7h22v2H39z"></path></svg>'},31042(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 68 48"><path fill="#363636" fill-rule="evenodd" d="M64 15.5a1.5 1.5 0 0 0-1.5-1.5h-57a1.5 1.5 0 0 0-1.493 1.355L4 15.5v27A1.5 1.5 0 0 0 5.5 44h57a1.5 1.5 0 0 0 1.5-1.5zm-59 0a.5.5 0 0 1 .5-.5h57a.5.5 0 0 1 .5.5v27a.5.5 0 0 1-.5.5h-57a.5.5 0 0 1-.5-.5z" clip-rule="evenodd"></path><path fill="#363636" d="M60 18h-4v4h4z"></path><path fill="#6a6a6a" d="M30 18h-4v4h4z"></path><path fill="#363636" d="M35 18h-1v22h1zM54 18h-4v4h4z"></path><path fill="#6a6a6a" d="M24 18h-4v4h4z"></path><path fill="#363636" d="M48 18h-4v4h4z"></path><path fill="#6a6a6a" d="M18 18h-4v4h4z"></path><path fill="#363636" d="M42 18h-4v4h4z"></path><path fill="#6a6a6a" d="M12 18H8v4h4z"></path><path fill="#363636" d="M60 30h-4v4h4zM30 30h-4v4h4zM54 30h-4v4h4zM24 30h-4v4h4zM48 30h-4v4h4zM18 30h-4v4h4zM42 30h-4v4h4zM12 30H8v4h4zM60 36h-4v4h4zM30 36h-4v4h4z"></path><path fill="#6a6a6a" d="M54 36h-4v4h4z"></path><path fill="#363636" d="M24 36h-4v4h4z"></path><path fill="#6a6a6a" d="M48 36h-4v4h4z"></path><path fill="#363636" d="M60 24h-4v4h4z"></path><path fill="#6a6a6a" d="M30 24h-4v4h4z"></path><path fill="#363636" d="M54 24h-4v4h4z"></path><path fill="#6a6a6a" d="M24 24h-4v4h4z"></path><path fill="#363636" d="M48 24h-4v4h4zM18 24h-4v4h4zM42 24h-4v4h4zM12 24H8v4h4z"></path><rect width="28" height="8" fill="#6a6a6a" rx="1" transform="matrix(-1 0 0 1 64 4)"></rect><rect width="28" height="8" fill="#6a6a6a" rx="1" transform="matrix(-1 0 0 1 32 4)"></rect><path fill="#181818" d="M61 7H39v2h22zM29 7H7v2h22z"></path></svg>'},86185(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 68 48"><path fill="#363636" fill-rule="evenodd" d="M4 15.5A1.5 1.5 0 0 1 5.5 14h57a1.5 1.5 0 0 1 1.493 1.355L64 15.5v27a1.5 1.5 0 0 1-1.5 1.5h-57A1.5 1.5 0 0 1 4 42.5zm59 0a.5.5 0 0 0-.5-.5h-57a.5.5 0 0 0-.5.5v27a.5.5 0 0 0 .5.5h57a.5.5 0 0 0 .5-.5z" clip-rule="evenodd"></path><path fill="#363636" d="M8 18h4v4H8z"></path><path fill="#6a6a6a" d="M38 18h4v4h-4z"></path><path fill="#363636" d="M33 18h1v22h-1zM14 18h4v4h-4z"></path><path fill="#6a6a6a" d="M44 18h4v4h-4z"></path><path fill="#363636" d="M20 18h4v4h-4z"></path><path fill="#6a6a6a" d="M50 18h4v4h-4z"></path><path fill="#363636" d="M26 18h4v4h-4z"></path><path fill="#6a6a6a" d="M56 18h4v4h-4z"></path><path fill="#363636" d="M8 30h4v4H8zM38 30h4v4h-4zM14 30h4v4h-4zM20 30h4v4h-4zM26 30h4v4h-4zM8 36h4v4H8zM38 36h4v4h-4z"></path><path fill="#6a6a6a" d="M14 36h4v4h-4zM20 36h4v4h-4z"></path><path fill="#363636" d="M8 24h4v4H8z"></path><path fill="#6a6a6a" d="M38 24h4v4h-4z"></path><path fill="#363636" d="M14 24h4v4h-4z"></path><path fill="#6a6a6a" d="M44 24h4v4h-4z"></path><path fill="#6a6a6a" fill-rule="evenodd" d="M54.5 41a6.5 6.5 0 1 1 0-13 6.5 6.5 0 1 1 0 13m0-11.782a5.281 5.281 0 1 0 0 10.562 5.281 5.281 0 0 0 0-10.562m0 5.891h2.64a.605.605 0 0 0 .61-.609.61.61 0 0 0-.61-.609H55.11v-3.048a.608.608 0 1 0-1.218 0V34.5c0 .338.273.61.609.61" clip-rule="evenodd"></path><path fill="#363636" d="M20 24h4v4h-4zM26 24h4v4h-4z"></path><rect width="28" height="8" x="4" y="4" fill="#6a6a6a" rx="1"></rect><rect width="28" height="8" x="36" y="4" fill="#6a6a6a" rx="1"></rect><path fill="#181818" d="M7 7h13v2H7zM39 7h13v2H39zM22 7h7v2h-7zM54 7h7v2h-7z"></path></svg>'},20542(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 68 48"><path fill="#363636" fill-rule="evenodd" d="M64 15.5a1.5 1.5 0 0 0-1.5-1.5h-57a1.5 1.5 0 0 0-1.493 1.355L4 15.5v27A1.5 1.5 0 0 0 5.5 44h57a1.5 1.5 0 0 0 1.5-1.5zm-59 0a.5.5 0 0 1 .5-.5h57a.5.5 0 0 1 .5.5v27a.5.5 0 0 1-.5.5h-57a.5.5 0 0 1-.5-.5z" clip-rule="evenodd"></path><path fill="#363636" d="M60 18h-4v4h4z"></path><path fill="#6a6a6a" d="M30 18h-4v4h4z"></path><path fill="#363636" d="M35 18h-1v22h1zM54 18h-4v4h4z"></path><path fill="#6a6a6a" d="M24 18h-4v4h4z"></path><path fill="#363636" d="M48 18h-4v4h4z"></path><path fill="#6a6a6a" d="M18 18h-4v4h4z"></path><path fill="#363636" d="M42 18h-4v4h4z"></path><path fill="#6a6a6a" d="M12 18H8v4h4z"></path><path fill="#363636" d="M60 30h-4v4h4zM30 30h-4v4h4zM54 30h-4v4h4zM48 30h-4v4h4zM42 30h-4v4h4zM60 36h-4v4h4zM30 36h-4v4h4z"></path><path fill="#6a6a6a" d="M54 36h-4v4h4zM48 36h-4v4h4z"></path><path fill="#363636" d="M60 24h-4v4h4z"></path><path fill="#6a6a6a" d="M30 24h-4v4h4z"></path><path fill="#363636" d="M54 24h-4v4h4z"></path><path fill="#6a6a6a" d="M24 24h-4v4h4z"></path><path fill="#6a6a6a" fill-rule="evenodd" d="M13.5 41a6.5 6.5 0 1 0 0-13 6.5 6.5 0 1 0 0 13m0-11.782a5.281 5.281 0 1 1 0 10.562 5.281 5.281 0 0 1 0-10.562m.11 5.891h2.639a.605.605 0 0 0 .61-.609.61.61 0 0 0-.61-.609h-2.03v-3.048a.608.608 0 1 0-1.219 0V34.5c0 .338.273.61.61.61" clip-rule="evenodd"></path><path fill="#363636" d="M48 24h-4v4h4zM42 24h-4v4h4z"></path><rect width="28" height="8" fill="#6a6a6a" rx="1" transform="matrix(-1 0 0 1 64 4)"></rect><rect width="28" height="8" fill="#6a6a6a" rx="1" transform="matrix(-1 0 0 1 32 4)"></rect><path fill="#181818" d="M61 7H48v2h13zM29 7H16v2h13zM46 7h-7v2h7zM14 7H7v2h7z"></path></svg>'},71481(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 68 48"><path fill="#181818" d="M0 0h68v48H0z"></path><path fill="#363636" d="M63 10c.552 0 1 .508 1 1.134v31.732c0 .626-.448 1.134-1 1.134H5c-.552 0-1-.508-1-1.134V11.134C4 10.508 4.448 10 5 10zM5 42.866h58V11.134H5z"></path><path fill="#6a6a6a" d="M16 28h44v2H16zM16 36h44v2H16zM4 4h28v3H4z"></path><path fill="#999" d="m13.055 27.16-2.662 2.623-1.448-1.433a.56.56 0 0 0-.783 0 .546.546 0 0 0 0 .776l1.733 1.715c.117.116.325.168.498.158.173.007.381-.046.494-.157l2.951-2.906a.547.547 0 0 0 0-.776.56.56 0 0 0-.783 0M13.055 35.16l-2.662 2.623-1.448-1.433a.56.56 0 0 0-.783 0 .546.546 0 0 0 0 .776l1.733 1.716c.117.115.325.167.498.157.173.007.381-.046.494-.157l2.951-2.907a.547.547 0 0 0 0-.775.56.56 0 0 0-.783 0"></path><path fill="#6a6a6a" d="M58.204 14.01A2 2 0 0 1 60 16v4l-.01.204a2 2 0 0 1-1.786 1.785L58 22H10a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h48zM10 15a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h48a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1zm.414 1.414a1.998 1.998 0 0 1 3.135 2.428l1.108 1.108-.707.707-1.108-1.108a1.998 1.998 0 0 1-2.428-3.135M32 19H16v-2h16zm-19.465-1.879a1 1 0 1 0-1.414 1.415 1 1 0 0 0 1.414-1.415"></path></svg>'},61582(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 68 48"><path fill="#181818" d="M0 0h68v48H0z"></path><path fill="#363636" d="M63 10c.552 0 1 .508 1 1.134v31.732c0 .626-.448 1.134-1 1.134H5c-.552 0-1-.508-1-1.134V11.134C4 10.508 4.448 10 5 10zM5 42.866h58V11.134H5z"></path><path fill="#6a6a6a" d="M8 28h44v2H8zM8 36h44v2H8zM36 4h28v3H36z"></path><path fill="#999" d="m59.055 27.16-2.662 2.623-1.448-1.433a.56.56 0 0 0-.784 0 .546.546 0 0 0 0 .776l1.734 1.715c.117.116.325.168.498.158.173.007.381-.046.494-.157l2.952-2.906a.547.547 0 0 0 0-.776.56.56 0 0 0-.784 0M59.055 35.16l-2.662 2.623-1.448-1.433a.56.56 0 0 0-.784 0 .546.546 0 0 0 0 .776l1.734 1.716c.117.115.325.167.498.157.173.007.381-.046.494-.157l2.952-2.907a.547.547 0 0 0 0-.775.56.56 0 0 0-.784 0"></path><path fill="#6a6a6a" d="M58.204 14.01A2 2 0 0 1 60 16v4l-.01.204a2 2 0 0 1-1.786 1.785L58 22H10a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h48zM10 15a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h48a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1zm43.586 1.414a1.998 1.998 0 0 1 3.135 2.428l1.107 1.108-.707.707-1.107-1.108a1.998 1.998 0 0 1-2.428-3.135M51 19H35v-2h16zm4.707-1.879a1 1 0 1 0-1.414 1.415 1 1 0 0 0 1.414-1.415"></path></svg>'},80581(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 68 48"><rect width="15" height="8" x="32" y="24" fill="#363636" rx="1"></rect><rect width="15" height="8" x="49" y="24" fill="#363636" rx="1"></rect><rect width="26" height="8" x="4" y="24" fill="#363636" rx="1"></rect><rect width="19" height="8" x="4" y="4" fill="#6a6a6a" rx="1"></rect><rect width="34" height="8" x="4" y="14" fill="#6a6a6a" rx="1"></rect><rect width="15" height="8" x="45" y="4" fill="#363636" rx="1"></rect><rect width="18" height="8" x="25" y="4" fill="#6a6a6a" rx="1"></rect><rect width="24" height="8" x="40" y="14" fill="#363636" rx="1"></rect><rect width="24" height="8" x="4" y="34" fill="#363636" rx="1"></rect></svg>'},19282(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 68 48"><rect width="15" height="8" fill="#363636" rx="1" transform="matrix(-1 0 0 1 36 24)"></rect><rect width="15" height="8" fill="#363636" rx="1" transform="matrix(-1 0 0 1 19 24)"></rect><rect width="26" height="8" fill="#363636" rx="1" transform="matrix(-1 0 0 1 64 24)"></rect><rect width="19" height="8" fill="#6a6a6a" rx="1" transform="matrix(-1 0 0 1 64 4)"></rect><rect width="34" height="8" fill="#6a6a6a" rx="1" transform="matrix(-1 0 0 1 64 14)"></rect><rect width="15" height="8" fill="#363636" rx="1" transform="matrix(-1 0 0 1 23 4)"></rect><rect width="18" height="8" fill="#6a6a6a" rx="1" transform="matrix(-1 0 0 1 43 4)"></rect><rect width="24" height="8" fill="#363636" rx="1" transform="matrix(-1 0 0 1 28 14)"></rect><rect width="24" height="8" fill="#363636" rx="1" transform="matrix(-1 0 0 1 64 34)"></rect></svg>'},64349(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 68 48"><path fill="#363636" fill-rule="evenodd" d="M64 15a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v28a1 1 0 0 0 1 1h58a1 1 0 0 0 1-1zM5 15h58v28H5z" clip-rule="evenodd"></path><path fill="#6a6a6a" d="M16 20h44v2H16zM13.055 19.16l-2.662 2.623-1.448-1.433a.56.56 0 0 0-.783 0 .546.546 0 0 0 0 .776l1.733 1.715c.117.116.325.168.498.158.173.007.381-.046.494-.157l2.951-2.906a.547.547 0 0 0 0-.776.56.56 0 0 0-.783 0M13.055 27.16l-2.662 2.623-1.448-1.433a.56.56 0 0 0-.783 0 .546.546 0 0 0 0 .776l1.733 1.715c.117.116.325.168.498.158.173.007.381-.046.494-.157l2.951-2.906a.547.547 0 0 0 0-.776.56.56 0 0 0-.783 0M13.055 35.16l-2.662 2.623-1.448-1.433a.56.56 0 0 0-.783 0 .546.546 0 0 0 0 .776l1.733 1.716c.117.115.325.167.498.157.173.007.381-.046.494-.157l2.951-2.907a.547.547 0 0 0 0-.775.56.56 0 0 0-.783 0M16 28h44v2H16zM16 36h44v2H16z"></path><rect width="60" height="8" x="4" y="4" fill="#6a6a6a" rx="2"></rect><path fill="#181818" fill-rule="evenodd" d="M55 6h6l-3 4z" clip-rule="evenodd"></path><path fill="#181818" d="M7 7h46v2H7z"></path></svg>'},13322(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 68 48"><path fill="#363636" fill-rule="evenodd" d="M64 15a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v28a1 1 0 0 0 1 1h58a1 1 0 0 0 1-1zM5 15h58v28H5z" clip-rule="evenodd"></path><path fill="#6a6a6a" d="M52 20H8v2h44zM59.055 19.16l-2.662 2.623-1.448-1.433a.56.56 0 0 0-.784 0 .546.546 0 0 0 0 .776l1.734 1.715c.117.116.325.168.498.158.173.007.381-.046.494-.157l2.952-2.906a.547.547 0 0 0 0-.776.56.56 0 0 0-.784 0M59.055 27.16l-2.662 2.623-1.448-1.433a.56.56 0 0 0-.784 0 .546.546 0 0 0 0 .776l1.734 1.715c.117.116.325.168.498.158.173.007.381-.046.494-.157l2.952-2.906a.547.547 0 0 0 0-.776.56.56 0 0 0-.784 0M59.055 35.16l-2.662 2.623-1.448-1.433a.56.56 0 0 0-.784 0 .546.546 0 0 0 0 .776l1.734 1.716c.117.115.325.167.498.157.173.007.381-.046.494-.157l2.952-2.907a.547.547 0 0 0 0-.775.56.56 0 0 0-.784 0M52 28H8v2h44zM52 36H8v2h44z"></path><rect width="60" height="8" fill="#6a6a6a" rx="2" transform="matrix(-1 0 0 1 64 4)"></rect><path fill="#181818" fill-rule="evenodd" d="M13 6H7l3 4z" clip-rule="evenodd"></path><path fill="#181818" d="M61 7H15v2h46z"></path></svg>'},79439(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 68 48"><path fill="#181818" d="M0 0h68v48H0z"></path><path fill="#363636" d="M63 10c.552 0 1 .508 1 1.134v31.732c0 .626-.448 1.134-1 1.134H5c-.552 0-1-.508-1-1.134V11.134C4 10.508 4.448 10 5 10zM5 42.866h58V11.134H5z"></path><path fill="#6a6a6a" d="M16 28h44v2H16zM4 4h28v3H4z"></path><path fill="#999" d="m13.055 27.16-2.662 2.623-1.448-1.433a.56.56 0 0 0-.783 0 .546.546 0 0 0 0 .776l1.733 1.715c.117.116.325.168.498.158.173.007.381-.046.494-.157l2.951-2.906a.547.547 0 0 0 0-.776.56.56 0 0 0-.783 0"></path><path fill="#363636" d="M16 36h44v2H16z"></path><path fill="#6a6a6a" d="M58.204 14.01A2 2 0 0 1 60 16v4l-.01.204a2 2 0 0 1-1.786 1.785L58 22H10a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h48zM10 15a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h48a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1zm.414 1.414a1.998 1.998 0 0 1 3.135 2.428l1.108 1.108-.707.707-1.108-1.108a1.998 1.998 0 0 1-2.428-3.135M32 19H16v-2h16zm-19.465-1.879a1 1 0 1 0-1.414 1.415 1 1 0 0 0 1.414-1.415"></path></svg>'},18900(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 68 48"><path fill="#181818" d="M0 0h68v48H0z"></path><path fill="#363636" d="M63 10c.552 0 1 .508 1 1.134v31.732c0 .626-.448 1.134-1 1.134H5c-.552 0-1-.508-1-1.134V11.134C4 10.508 4.448 10 5 10zM5 42.866h58V11.134H5z"></path><path fill="#6a6a6a" d="M8 28h44v2H8z"></path><path fill="#363636" d="M8 36h44v2H8z"></path><path fill="#6a6a6a" d="M36 4h28v3H36z"></path><path fill="#999" d="m59.055 27.16-2.662 2.623-1.448-1.433a.56.56 0 0 0-.784 0 .546.546 0 0 0 0 .776l1.734 1.715c.117.116.325.168.498.158.173.007.381-.046.494-.157l2.952-2.906a.547.547 0 0 0 0-.776.56.56 0 0 0-.784 0"></path><path fill="#6a6a6a" d="M58.204 14.01A2 2 0 0 1 60 16v4l-.01.204a2 2 0 0 1-1.786 1.785L58 22H10a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h48zM10 15a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h48a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1zm43.586 1.414a1.998 1.998 0 0 1 3.135 2.428l1.107 1.108-.707.707-1.107-1.108a1.998 1.998 0 0 1-2.428-3.135M51 19H35v-2h16zm4.707-1.879a1 1 0 1 0-1.414 1.415 1 1 0 0 0 1.414-1.415"></path></svg>'},74643(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 68 48"><path fill="#363636" fill-rule="evenodd" d="M64 15a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v28a1 1 0 0 0 1 1h58a1 1 0 0 0 1-1zM5 15h58v28H5z" clip-rule="evenodd"></path><path fill="#6a6a6a" d="M16 20h44v2H16z"></path><path fill="#999" d="m13.055 19.16-2.662 2.623-1.448-1.433a.56.56 0 0 0-.783 0 .546.546 0 0 0 0 .776l1.733 1.715c.117.116.325.168.498.158.173.007.381-.046.494-.157l2.951-2.906a.547.547 0 0 0 0-.776.56.56 0 0 0-.783 0"></path><path fill="#363636" d="M16 28h44v2H16zM16 36h44v2H16z"></path><rect width="60" height="8" x="4" y="4" fill="#6a6a6a" rx="2"></rect><path fill="#181818" fill-rule="evenodd" d="M55 6h6l-3 4z" clip-rule="evenodd"></path><path fill="#181818" d="M7 7h46v2H7z"></path></svg>'},66096(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 68 48"><path fill="#363636" fill-rule="evenodd" d="M4 15a1 1 0 0 1 1-1h58a1 1 0 0 1 1 1v28a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1zm59 0H5v28h58z" clip-rule="evenodd"></path><path fill="#6a6a6a" d="M52 20H8v2h44z"></path><path fill="#999" d="m59.055 19.16-2.662 2.623-1.448-1.433a.56.56 0 0 0-.784 0 .546.546 0 0 0 0 .776l1.734 1.715c.117.116.325.168.498.158.173.007.381-.046.494-.157l2.952-2.906a.547.547 0 0 0 0-.776.56.56 0 0 0-.784 0"></path><path fill="#363636" d="M52 28H8v2h44zM52 36H8v2h44z"></path><rect width="60" height="8" fill="#6a6a6a" rx="2" transform="matrix(-1 0 0 1 64 4)"></rect><path fill="#181818" fill-rule="evenodd" d="M13 6H7l3 4z" clip-rule="evenodd"></path><path fill="#181818" d="M61 7H15v2h46z"></path></svg>'},38698(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 68 48"><rect width="15" height="8" x="32" y="24" fill="#363636" rx="1"></rect><rect width="15" height="8" x="49" y="24" fill="#363636" rx="1"></rect><rect width="26" height="8" x="4" y="24" fill="#363636" rx="1"></rect><rect width="19" height="8" x="4" y="4" fill="#6a6a6a" rx="1"></rect><rect width="34" height="8" x="4" y="14" fill="#363636" rx="1"></rect><rect width="15" height="8" x="45" y="4" fill="#363636" rx="1"></rect><rect width="18" height="8" x="25" y="4" fill="#363636" rx="1"></rect><rect width="24" height="8" x="40" y="14" fill="#363636" rx="1"></rect><rect width="24" height="8" x="4" y="34" fill="#363636" rx="1"></rect></svg>'},25753(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 68 48"><rect width="15" height="8" fill="#363636" rx="1" transform="matrix(-1 0 0 1 36 24)"></rect><rect width="15" height="8" fill="#363636" rx="1" transform="matrix(-1 0 0 1 19 24)"></rect><rect width="26" height="8" fill="#363636" rx="1" transform="matrix(-1 0 0 1 64 24)"></rect><rect width="19" height="8" fill="#6a6a6a" rx="1" transform="matrix(-1 0 0 1 64 4)"></rect><rect width="34" height="8" fill="#363636" rx="1" transform="matrix(-1 0 0 1 64 14)"></rect><rect width="15" height="8" fill="#363636" rx="1" transform="matrix(-1 0 0 1 23 4)"></rect><rect width="18" height="8" fill="#363636" rx="1" transform="matrix(-1 0 0 1 43 4)"></rect><rect width="24" height="8" fill="#363636" rx="1" transform="matrix(-1 0 0 1 28 14)"></rect><rect width="24" height="8" fill="#363636" rx="1" transform="matrix(-1 0 0 1 64 34)"></rect></svg>'},79244(e){"use strict";e.exports=t},67386(e){"use strict";e.exports=a},1888(e){"use strict";e.exports=i},14321(e){"use strict";e.exports=l},13089(e){"use strict";e.exports=r},76117(e){"use strict";e.exports=o}};const s={};function n(t){const a=s[t];if(void 0!==a)return a.exports;const i=s[t]={exports:{}};return e[t](i,i.exports,n),i.exports}n.n=e=>{const s=e&&e.__esModule?()=>e.default:()=>e;return n.d(s,{a:s}),s},n.d=(e,s)=>{if(Array.isArray(s))for(var t=0;t<s.length;){var a=s[t++],i=s[t++];n.o(e,a)?0===i&&t++:0===i?Object.defineProperty(e,a,{enumerable:!0,value:s[t++]}):Object.defineProperty(e,a,{enumerable:!0,get:i})}else for(var a in s)n.o(s,a)&&!n.o(e,a)&&Object.defineProperty(e,a,{enumerable:!0,get:s[a]})},n.o=(e,s)=>Object.prototype.hasOwnProperty.call(e,s),n.r=e=>{Symbol.toStringTag&&Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(e,"__esModule",{value:!0})};let h={};return(()=>{"use strict";n.r(h),n.d(h,{GroupSqlExpressionBuilderPopup:()=>be,SqlExpressionBuilder:()=>oe,SqlExpressionBuilderPopup:()=>de,_GroupSqlExpressionBuilderPopup:()=>Me,_SqlExpressionBuilder:()=>re,_SqlExpressionBuilderPopup:()=>pe});var e={};n.r(e),n.d(e,{GroupSqlExpressionBuilder:()=>r,InputEditorTypeSelector:()=>l,SqlExpressionBuilder:()=>t,SqlExpressionClause:()=>a,SqlExpressionClauseSet:()=>i});var s=n(79244);function t(e){return s.css`
    &.use-scroll{
      height: 100%;
      .sql-expression-builder{
          height: 100%;
          .sql-expression-container{
            height: 100%;
            .builder-btn-container{
              padding-right: 2px;
            }
            .sql-expression-list{
              padding-right: 2px;
              max-height: calc(100vh - 255px);
              height: calc(100% - 36px);
              overflow-y: auto;
              min-height: 55px; // ensure the no-data-tip can be displayed without scrollbar

              > div:first-child .sql-expression-set {
                margin-top: 6px;
              }
            }
          }
      }
    }

    .sql-expression-builder {
      padding: 14px 5px 5px 5px;
      .no-data-tip{
        text-align: center;
        margin: 2rem auto 0;
        opacity: 0.7;
      }

      .sql-expression-container {
        display: flex;
        flex-direction: column;
        gap: 20px;

        .sql-expression-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
      }

      .builder-btn-container{
        display: flex;
        .add-button-container{
          margin-left: auto;
        }
      }
      .add-button-container{
        display: flex;
      }
    }

    &.small-mode,
    &.medium-mode{
      .sql-expression-builder .sql-expression-clause{
        display: block;
        .clause-controllers-container{
          width: 100%;
          margin-left: 0;
        }
        .clause-style-container{
          .input-editor.is-sql-builder {
            width: ${`calc(100% - ${window.jimuConfig.isBuilder?32:40}px)!important`};
          }
        }
      }
    }

    &.small-mode{ /* 350px */
      .sql-expression-builder{
        padding: 0;
        .sql-expression-container{
          min-width: 300px;
          overflow-x: auto;
          overflow-y: hidden;
          gap: 15px;

          .sql-expression-list {
            gap: 16px;
            > div:first-child > .sql-expression-single,
            > div:first-child .sql-expression-set {
              margin-top: 12px;
            }
          }
          .sql-expression-single{
            padding: 0.25rem 1rem 0.5rem 1rem;
            .clause-main-container{
              display: block !important;

              .clause-field-and-operator{
                margin: 0.5rem 0 !important;
                justify-content: space-between;
                .clause-field-container {
                  margin: 0;
                  width: calc(60% - 0.25rem);
                }
                .clause-operator-container{
                  margin: 0;
                  width: calc(40% - 0.25rem);
                }
              }
              .clause-style-container{
                width: 100%;
                margin: 0.5rem 0 !important;
              }
              .source-type-selector {
                margin-left: 0 !important;
              }
            }
          }
          .sql-expression-set{
            .btn-container{
              padding: 0.75rem 1rem 0.5rem 1rem;
            }
            .sql-expression-single{
              margin-bottom: 0;
            }
          }
        }
      }
    }
    &.medium-mode{ /* 350px - 614px */
      .sql-expression-builder{
        .clause-field-container,
        .clause-operator-container{
          width: 123px;
        }
        .clause-style-container{
          width: calc(100% - 270px);
        }
      }
    }
    &.large-mode{ /* 915px */
      .sql-expression-builder{
        .clause-field-container,
        .clause-operator-container{
          width: 150px;
        }
        .clause-style-container{
          width: 380px;
        }
      }
    }

  `}function a(e){const t=e.theme;return s.css`
    .sql-expression-single {
      padding: 12px;
      margin-bottom: 0;
      border: ${window.jimuConfig.isBuilder?"0px":"1px"} solid ${t.sys.color.divider.secondary};
      border-top: 1px solid ${t.sys.color.divider.secondary};
      background-color: ${window.jimuConfig.isBuilder?t.sys.color.surface.paper:"transparent"};
      border-radius: ${window.jimuConfig.isBuilder?"0px":t.sys.shape.shape2};

      .sql-expression-clause{
        display: flex;
        align-items: center;
        .clause-main-container{
          display: flex;
          align-items: center;
          .clause-field-and-operator{
            display: flex;
            gap: 8px;
          }
          .clause-style-container{
            display: flex;
            flex-grow: 1;
            align-items: center;
            .source-type-selector{
              margin: 0 8px;
              .jimu-btn{
                &.jimu-dropdown-button-icon-dot .icon-btn-sizer:after {
                  border-top: 2px solid #fff;
                }
                .jimu-icon {
                  color: #fff !important;
                }
              }
            }
          }
        }

        .clause-controllers-container{
          width: 150px;
          margin-left: 16px;
          margin-right: 0;
          .case-sensitive-btn, .more-input-setting-btn, .duplicate-btn, .delete-btn{
            margin: 0 2px;
            .jimu-badge-badge {
              border-color: ${t.ref.palette.black};
            }
          }
          .case-sensitive-btn.disabled, .case-sensitive-btn.disabled:hover, .case-sensitive-btn:disabled:hover{
            border: none;
          }
          .case-sensitive-btn:disabled .jimu-icon, .more-input-setting-btn:disabled .jimu-icon{
            opacity: 0.5;
          }
          .more-input-setting-btn-active,
          .dropdown-active {
            background-color: ${t.sys.color.primary.main} !important;
            color: ${t.ref.palette.black} !important;
          }

          .case-sensitive-btn,
          .more-input-setting-btn,
          .duplicate-btn,
          .delete-btn{
            border-radius: 4px;
          }
        }
      }

      .ask-for-value-container{
        margin-top: 1.5rem;
        margin-left: 8px;
        .ask-for-value-radio{
          display: flex;
          margin: 10px 0;
        }
        .ask-for-value-options{
          display: flex;
          margin-left: 20px;
          margin-right: 20px;
          .ask-for-value-item{
            .ask-for-value-item-label{
              color: ${t.sys.color.surface.paperHint};
              margin-bottom: 3px;
            }
          }
          .ask-for-value-middle-item{
            margin: 0 0.1rem;
          }
          .use-label-input {
            margin-left: 0.5rem;
            width: 25%;
          }
        }
      }

      &.for-group-filter {
        border-top: none;
        .sql-expression-clause {
          .clause-main-container .clause-style-container .source-type-selector {
            margin-left: 0;
          }
          .clause-controllers-container {
            width: unset;
            margin: 0;
          }
        }
        .ask-for-value-container {
          .ask-for-value-radio-selector {
            display: block !important;
            .ask-for-value-middle-item {
              width: 100%;
              .style-type-selector {
                width: 100%;
                .style-button {
                  width: 100%;
                  button {
                    width: 100%;
                  }
                }
              }
            }
          }
          .ask-for-value-options {
            display: block;
            flex-direction: column;
            margin-right: 0;
            .ask-for-value-item {
              display: block;
            }
            .use-label-input {
              margin-left: 1.5rem;
              margin-top: 0.5rem;
              width: auto;
            }
          }
        }
      }
    }
  `}function i(e){const t=e.theme;return s.css`
    .sql-expression-set {
      border: ${window.jimuConfig.isBuilder?"0px":"1px"} solid ${t.sys.color.divider.secondary};
      border-top: 1px solid ${t.sys.color.divider.secondary};
      background-color: ${window.jimuConfig.isBuilder?t.sys.color.surface.paper:"transparent"};
      border-radius: ${window.jimuConfig.isBuilder?"0px":t.sys.shape.shape2};

      .btn-container{
        position: relative;
        display: flex;
        justify-content: space-between;
        padding: 12px 12px 8px 12px;

        .jimu-btn{
          font-size: 12px;
        }

        .and-or-container{
          margin: 0;
        }

        .set-badge {
          position: absolute;
          top: -6px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 0;
          padding: 0px 6px;
          font-size: 12px;
          font-weight: 400;
          color: ${window.jimuConfig.isBuilder?t.sys.color.surface.paperHint:"inherit"};
          background: linear-gradient(
            to bottom,
            var(--clause-set-badge-bg, ${t.sys.color.surface.paper}) 0%,
            var(--clause-set-badge-bg, ${t.sys.color.surface.paper}) 40%,
            transparent 40%,
            transparent 100%
          );
          border-radius: 6px 6px 0 0;
          user-select: none;

            &::before {
              content: "";
              position: absolute;
              inset: 0;
              border-radius: inherit;
              padding: 1px;
              background:linear-gradient(
                  180deg,
                  ${s.polished.rgba(t.sys.color.divider.secondary,1)} 0%,
                  ${s.polished.rgba(t.sys.color.divider.secondary,.5)} 40%,
                  ${s.polished.rgba(t.sys.color.divider.secondary,.22)} 50%,
                  transparent 60%,
                  transparent 100%
                );
              mask:
                linear-gradient(#000 0 0) content-box,
                linear-gradient(#000 0 0);
              mask-composite: exclude;
              pointer-events: none;
            }
          }
      }

      .sql-expression-single{
        margin: 0;
        border: 0 !important;
        border-top: 1px solid ${window.jimuConfig.isBuilder?t.sys.color.surface.background:t.sys.color.divider.secondary} !important;
        border-radius: 0 !important;
        background-color: transparent !important;
      }
    }

  `}const l=e=>{const t=e.theme;return s.css`
    .style-button{
    }
    .style-warning{
      color: ${t.sys.color.warning.main};
    }
    .style-popper{
      .style-popper-content{
        width: 180px;
        display: flex;
        flex-wrap: wrap;
        padding: 10px;
        max-height: 300px;
        height: auto;
        overflow: auto;

        .style-item{
          margin: 5px;
          padding: 0;
          background-color: ${t.ref.palette.white};

          &.active {
            outline: 2px solid ${t.sys.color.action.selected.default};
          }
        }
      }

    }
  `};function r(e){const t=e.theme;return s.css`
    .group-sql-expression-builder {

      margin: 0.875rem;
      margin-bottom: 0;
      .no-data-tip{
        text-align: center;
        margin: 2rem auto 0;
        opacity: 0.7;
      }
      .content-container {
        min-height: 425px;
        .fields-container {
          width: 623px;
          .fields-container-label {
            font-size: 16px;
            font-weight: 500;
            color: ${t.sys.color.surface.backgroundText};
          }
          .type-label {
            font-size: 14px;
            font-weight: 500;
            color: ${t.sys.color.surface.backgroundHint};
          }
          .main-field {
            padding-right: 0.75rem;
            margin-bottom: 1.5rem;
          }
          .field-list {
            padding-right: 0.75rem;
            max-height: calc(100vh - 380px);
            overflow-y: auto;
          }
          .field-item {
            background-color: ${t.sys.color.surface.paper};
            padding: 13px 12px;
            margin-bottom: 0.5rem;
            .data-field-container {
              .data-source-selector {
                width: 240px;
                position: relative;
                .data-source-selector-inner {
                  width: 100%;
                  position: absolute;
                  top: -6px;
                  margin-left: 0.25rem;
                  .main-ds-label {
                    color: ${t.sys.color.surface.paperText};
                  }
                  .view-ds-label {
                    margin-top: 0.125rem;
                    font-size: 12px;
                    color: ${t.sys.color.surface.paperHint};
                  }
                }
              }
              .field-selector {
                width: 206px;
              }
              .and-or-container {
                width: 75px;
              }
            }
            .case-sensitive-container {
              width: 120px;
              display: flex;
              justify-content: end;
              .case-sensitive-btn {
                overflow: visible;
              }
              .case-sensitive-btn, .more-input-setting-btn, .duplicate-btn, .delete-btn{
                .jimu-badge-badge {
                  border-color: ${t.ref.palette.black};
                }
              }
              .case-sensitive-btn.disabled, .case-sensitive-btn.disabled:hover, .case-sensitive-btn:disabled:hover{
                background-color: ${t.sys.color.action.disabled.default};
                border: none;
              }
              .case-sensitive-btn:disabled .jimu-icon {
                opacity: 0.5;
              }
              .jimu-badge-badge:not(.jimu-badge-badge-color-primary) {
                top: -2px;
              }
            }
          }
        }
        .clause-container {
          width: 239px;
          margin-top: 42px;
          margin-left: 0.75rem;
          padding-left: ${s.polished.rem(19)};
          border-left: 2px solid ${t.sys.color.divider.secondary};
          .clause-container-label {
            font-size: 14px;
            font-weight: 600;
            margin-bottom: -0.5rem;
            color: ${t.sys.color.surface.backgroundHint};
          }
          .sql-expression-single.for-group-filter {
            padding-top: 10px;
            padding-left: 0;
            padding-right: 0;
            background-color: transparent;
            .clause-main-container {
              display: block;
              width: 100%;
              .clause-operator-container {
                width: 100%;
                margin: 0;
              }
              .clause-style-container {
                margin: 0;
                margin-top: 0.75rem;
                .input-editor {
                  width: calc(100% - 35px) !important;
                }
              }
            }
            .ask-for-value-container {
              margin-left: 0;
              margin-right: 0;
            }
          }
        }
      }
    }
  `}var o=n(1888),p=n(67386),d=n(14321),c=n(13089),u=n(76117);class g extends s.React.PureComponent{constructor(){super(...arguments),this.i18nMessage=e=>this.props.intl.formatMessage({id:e,defaultMessage:d.defaultMessages[e]}),this.onChange=e=>{this.props&&this.props.onChange(e.target.value)}}render(){const e=this.props.list?this.props.list:this.props.value?[this.props.value]:[];return(0,p.jsx)(d.Select,{size:window.jimuConfig.isBuilder?"sm":"default","aria-label":this.i18nMessage("operatorSelector"),value:this.props.value||"",onChange:this.onChange,children:e.map((e,s)=>{const t=this.i18nMessage((0,u.getCamelCase)(e));return(0,p.jsx)("option",{value:e,label:t,children:t},s)})})}}const v=(0,s.injectIntl)(g);var m=function(e,s){var t={};for(var a in e)Object.prototype.hasOwnProperty.call(e,a)&&s.indexOf(a)<0&&(t[a]=e[a]);if(null!=e&&"function"==typeof Object.getOwnPropertySymbols){var i=0;for(a=Object.getOwnPropertySymbols(e);i<a.length;i++)s.indexOf(a[i])<0&&Object.prototype.propertyIsEnumerable.call(e,a[i])&&(t[a[i]]=e[a[i]])}return t};const x=e=>{const t=window.SVG,{className:a,src:i,srcRTL:l}=e,r=m(e,["className","src","srcRTL"]),o=(0,s.classNames)("jimu-icon jimu-icon-component",{"has-rtl-svg":l},a);return t?(0,p.jsx)(t,Object.assign({className:o,src:i,srcRTL:l},r)):(0,p.jsx)("svg",Object.assign({className:o},r))};var f=n(22646),y=n.n(f);const M=e=>(0,p.jsx)(x,Object.assign({},e,{src:y()}));class b extends s.React.PureComponent{constructor(e){super(e),this.i18nMessage=e=>this.props.intl.formatMessage({id:e,defaultMessage:d.defaultMessages[e]}),this.onTypeSelect=e=>{e!==this.props.sourceType&&this.props.onSelect(e)},this.toggle=()=>{this.setState({isOpen:!this.state.isOpen})},this.state={isOpen:!1}}render(){const{list:e,sourceType:t,hideFieldType:a=!1}=this.props;return(0,p.jsx)("div",{className:"source-type-selector",children:(0,p.jsxs)(d.Dropdown,{menuRole:"listbox",activeIcon:!0,"aria-label":this.i18nMessage("sourceType"),children:[(0,p.jsx)(d.DropdownButton,{icon:!0,arrow:!1,dot:!0,size:window.jimuConfig.isBuilder?"sm":"default",type:"primary","data-toggle":"dropdown",onClick:this.toggle,title:this.i18nMessage("sourceType"),children:(0,p.jsx)(M,{className:"text-default dropdown-icon"})}),(0,p.jsxs)(d.DropdownMenu,{showArrow:!0,strategy:"fixed",appendToBody:!window.jimuConfig.isBuilder,children:[(0,p.jsx)(d.DropdownItem,{header:!0,children:this.i18nMessage("sourceType")}),e&&Object.keys(e).map((e,i)=>a&&e===s.ClauseSourceType.Field?null:(0,p.jsx)(d.DropdownItem,{onClick:()=>{this.onTypeSelect(e)},active:t===e,children:this.i18nMessage((0,u.getCamelCase)(e))},i))]})]})})}}const S=(0,s.injectIntl)(b);var C=n(11141),w=n.n(C);const z=e=>(0,p.jsx)(x,Object.assign({},e,{src:w()}));class j extends s.React.PureComponent{constructor(e){super(e),this.i18nMessage=e=>this.props.intl.formatMessage({id:e,defaultMessage:d.defaultMessages[e]}),this.onTypeSelect=(e,t)=>{if(e.stopPropagation(),e.nativeEvent.stopImmediatePropagation(),t!==this.state.inputEditorType){if([u.ClauseInputEditor.UniquePillWrapSelector,u.ClauseInputEditor.MultiplePillWrapSelector].includes(t))if(this.props.codedValues)this.changeValueOptionByInputType(t,this.props.codedValues.length);else{const e={where:"(1=1)",returnGeometry:!1,outFields:[this.props.fieldName],returnDistinctValues:!0};this.props.dataSource.queryCount(e,{scope:s.QueryScope.InConfigView,widgetId:"check_count"}).then(e=>{this.changeValueOptionByInputType(t,e.count)})}else this.changeValueOptionByInputType(t)}else this.setState({isWarningShown:!1})},this.changeValueOptionByInputType=(e,t)=>{if(t&&t>20)this.setState({isWarningShown:!0});else{this.setState({inputEditorType:e});s.lodash.debounce(()=>{this.props.onSelect(e),this.toggle()},200)()}},this.toggle=()=>{if(this.state.isOpen){s.lodash.debounce(()=>{(0,s.focusElementInKeyboardMode)(this.styleBtnRef)},200)()}this.setState({isWarningShown:!1,isOpen:!this.state.isOpen})},this.getWarningDOM=()=>this.state.isWarningShown&&(0,p.jsxs)("div",{className:"style-warning ml-2",role:"alert","aria-live":"polite",children:[(0,p.jsx)(z,{className:"mr-2"}),this.i18nMessage("invalidStyleWarning")]}),this.rtl=(0,s.getAppStore)().getState().appContext.isRTL?"_rtl":"",this.state={isOpen:!1,isWarningShown:!1,inputEditorType:this.props.inputEditorType}}componentDidUpdate(e,s){e.inputEditorType!==this.props.inputEditorType&&this.setState({inputEditorType:this.props.inputEditorType})}render(){return(0,p.jsxs)("div",{className:(0,s.classNames)(" style-type-selector align-items-center",this.props.className,{"d-flex":!this.props.isForGroupFilter}),children:[this.props.isForGroupFilter&&(0,p.jsx)("div",{className:"mb-1",children:this.getWarningDOM()}),(0,p.jsx)("div",{className:"style-button",children:(0,p.jsx)(d.Button,{ref:e=>{this.styleBtnRef=e},size:"sm",className:"pl-4 pr-4 text-nowrap",type:"primary",onClick:this.toggle,"aria-label":this.i18nMessage("chooseStyle"),children:this.i18nMessage("chooseStyle")})}),!this.props.isForGroupFilter&&this.getWarningDOM(),(0,p.jsx)(d.Popper,{strategy:"fixed",disablePortal:!0,reference:this.styleBtnRef,open:this.state.isOpen,toggle:this.toggle,arrowOptions:!0,className:this.props.className,flipOptions:!0,children:(0,p.jsx)("div",{className:"style-popper",children:(0,p.jsx)("div",{className:"style-popper-content",children:this.props.list.map((e,t)=>{const a=this.i18nMessage((0,u.getCamelCase)(e));return(0,p.jsx)(d.Tooltip,{title:a,placement:"bottom",children:(0,p.jsx)(d.Button,{icon:!0,type:"tertiary","aria-label":a,onClick:s=>{this.onTypeSelect(s,e)},className:(0,s.classNames)("style-item",{active:this.state.inputEditorType===e}),children:(0,p.jsx)(d.Icon,{className:"thumbnail",width:68,height:48,currentColor:!1,icon:n(18180)(`./style_${e.toLowerCase()}${this.rtl}.svg`)})})},t)})})})})]})}}const O=(0,o.withStyles)((0,s.injectIntl)(j),"InputEditorTypeSelector");var T=n(74333),k=n.n(T);const N=e=>(0,p.jsx)(x,Object.assign({},e,{src:k()}));var B=n(38403),L=n.n(B);const F=e=>(0,p.jsx)(x,Object.assign({},e,{src:L()}));var A=n(43852),V=n.n(A);const H=e=>(0,p.jsx)(x,Object.assign({},e,{src:V()}));var D=n(38776),_=n.n(D);const q=e=>(0,p.jsx)(x,Object.assign({},e,{src:_()}));var E=n(9320),I=n.n(E);const R=e=>{var s;return(0,p.jsx)(x,Object.assign({},e,{src:I(),autoFlip:null===(s=e.autoFlip)||void 0===s||s}))};var P=n(71604),U=n.n(P);const $=e=>{var s;return(0,p.jsx)(x,Object.assign({},e,{src:U(),autoFlip:null===(s=e.autoFlip)||void 0===s||s}))};var G=n(11740),W=n.n(G);const Q=e=>{var s;return(0,p.jsx)(x,Object.assign({},e,{src:W(),autoFlip:null===(s=e.autoFlip)||void 0===s||s}))};var J=n(73824),K=n.n(J);const X=e=>{var s;return(0,p.jsx)(x,Object.assign({},e,{src:K(),autoFlip:null===(s=e.autoFlip)||void 0===s||s}))},Y=[s.ClauseSourceType.SingleSelectFromUnique,s.ClauseSourceType.MultipleSelectFromUnique];class Z extends s.React.PureComponent{constructor(e){super(e),this.getFieldObj=()=>{const e=this.props.dataSource.getSchema().fields;this.fieldObj=this.props.clause.jimuFieldName?(0,s.Immutable)(e[this.props.clause.jimuFieldName]):null},this._updateTwoStates=(e,s,t)=>{this._updateCaseSensitiveState(e,s),this._updateAskForValueState(e,s),t&&this.setState({rerender:!this.state.rerender})},this.i18nMessage=e=>this.props.intl.formatMessage({id:e,defaultMessage:d.defaultMessages[e]}),this.isCascadeSupported=()=>!this.props.isForGroupFilter&&Y.includes(this.props.clause.valueOptions.sourceType),this.isSortSupported=()=>Y.includes(this.props.clause.valueOptions.sourceType)||this.props.clause.valueOptions.sourceType===s.ClauseSourceType.UserInput&&this.codedValues,this.isEmptyOptionHiddenSupported=()=>this.props.clause.valueOptions.sourceType===s.ClauseSourceType.SingleSelectFromUnique||this.props.clause.valueOptions.sourceType===s.ClauseSourceType.UserInput&&this.codedValues,this.getOperatorsByField=e=>{let s=[];return e&&e.type&&(s=(0,u.getOperatorsByShortType)(e.type,e.esriType)),s},this.deleteClause=()=>{this.props.onChange(null)},this.toggleCaseSensitive=()=>{this.onChanged({caseSensitive:!this.props.clause.caseSensitive})},this.duplicateClause=()=>{this.props.onChange(this.props.clause,!0)},this.toggleValueLabelPanel=()=>{this.setState({isValueLabelPanelShown:!this.state.isValueLabelPanelShown})},this.getLabel=(e=this.props.clause)=>{let s="";if(e.operator){const t=this.i18nMessage((0,u.getCamelCase)(e.operator));s=(0,u.getClauseLabel)(e,this.fieldObj,t,this.props.isForGroupFilter)}return s},this.onAskForValueOptsChange=e=>{const s=Object.assign({},this.props.clause.askForValueOptions,e);this.onChanged({askForValueOptions:s})},this.onLabelAccept=(e,t)=>{const a=this.i18nMessage((0,u.getCamelCase)(this.props.clause.operator)),i=(0,u.getClauseDefaultLabel)(this.props.clause,this.fieldObj,a,this.props.isForGroupFilter);if(e=e.trim(),t){if(""===e||e===i){this.setState({displayLabel:i});return void s.lodash.debounce(()=>{this.onChanged({displayLabel:null})},200)()}this.setState({displayLabel:e}),this.onChanged({displayLabel:e})}else{const s=e===i?null:e;this.onAskForValueOptsChange({label:s})}},this.onLabelChange=e=>{this.setState({displayLabel:e.target.value})},this.setValueLabelStatus=e=>{let t={displayType:e,askForValueOptions:null,displayLabel:null};if(e===s.ClauseDisplayType.UseAskForValue)t.askForValueOptions=this.getAskForValueOptions();else{const e=this.props.clause.valueOptions,s=this.displayTypeList[e.sourceType][0];if(e.inputEditor!==s){const e=Object.assign({},this.props.clause.valueOptions,{inputEditor:s});t=Object.assign({},t,{valueOptions:e})}}this.onChanged(t)},this.setDisplayLabelCheckbox=e=>{let t=s.ClauseDisplayType.None,a=null;e&&(t=s.ClauseDisplayType.UseLabel,a=this.getLabel(Object.assign({},this.props.clause,{displayType:s.ClauseDisplayType.UseLabel}))),this.setState({displayLabel:a}),this.setValueLabelStatus(t)},this.getAskForValueOptions=(e=!1)=>({label:null,display:s.ClauseLabelDisplay.Block,hint:"",cascade:e||this.isCascadeSupported()?s.ClauseCascade.None:null}),this.onFieldChange=e=>{const t=e[0];if(!t)return;this.fieldObj=(0,s.Immutable)(t);const a=this._updateOptionsByField(t);this._updateTwoStates(this.operatorList[0],a.sourceType),this.onChanged({jimuFieldName:t.jimuName,operator:this.operatorList[0],caseSensitive:!1,displayType:s.ClauseDisplayType.None,askForValueOptions:null,displayLabel:null,valueOptions:a})},this._updateOptionsByField=(e,s)=>(this.operatorList=this.getOperatorsByField(e),s=s||this.operatorList[0],this._updateOptionsByOperator(e,s,e.jimuName)),this.onOperatorChange=e=>{const t=this._updateOptionsByOperator(this.fieldObj,e,this.fieldObj.jimuName);this._updateTwoStates(e,t.sourceType);const a=this.shouldOpenAskForValueAutomatically(t.sourceType);this.onChanged({operator:e,caseSensitive:!1,displayType:a?s.ClauseDisplayType.UseAskForValue:s.ClauseDisplayType.None,askForValueOptions:a?this.getAskForValueOptions(a):null,displayLabel:null,valueOptions:t})},this._updateOptionsByOperator=(e,s,t)=>{const a=(0,u.getDisplayTypes)(this.props.mode,e,s,this.props.dataSource,t);return this.displayTypeList=a.displayTypes,this.displayTypeListAtRuntime=a.displayTypesAtRuntime,this.codedValues=a.codedValues,(0,u.getDefaultClauseValObj)(a.defaultSourceType,a.defaultInputEditorType)},this.onValueOptsChange=e=>{e.inputEditor!==this.props.clause.valueOptions.inputEditor&&(e.inputEditor=this.props.clause.valueOptions.inputEditor),this.onChanged({valueOptions:e})},this.isUniqueOrMultipleOnOutputDS=e=>{const t=this.props.dataSource.getDataSourceJson().isOutputFromWidget,a=[s.ClauseSourceType.SingleSelectFromUnique,s.ClauseSourceType.MultipleSelectFromUnique].includes(e);return t&&a},this.isOutputDsAndNoCodedValuesWhenUniqueOrMultiple=e=>this.isUniqueOrMultipleOnOutputDS(e)&&!this.codedValues,this.isPredefinedClause=e=>e===s.ClauseSourceType.SingleSelectFromPredefined||e===s.ClauseSourceType.MultipleSelectFromPredefined,this.shouldOpenAskForValueAutomatically=e=>this.isPredefinedClause(e)||this.isUniqueOrMultipleOnOutputDS(e),this._resetToDefaultDateInputEditor=e=>{var t;return this.props.mode===s.SqlExpressionMode.All&&this.fieldObj.type===s.JimuFieldType.Date&&e===s.ClauseSourceType.UserInput&&!!(null===(t=this.fieldObj.fieldFormat)||void 0===t?void 0:t.timeStyle)},this.onSourceTypeSelect=e=>{let t="";Object.keys(this.displayTypeList).some(s=>s===e&&(t=this.displayTypeList[s][0],this._resetToDefaultDateInputEditor(s)&&(t=this.displayTypeList[s][1]),!0)),this._updateAskForValueState(this.props.clause.operator,e);const a=(0,u.getDefaultClauseValObj)(e,t),i=this.shouldOpenAskForValueAutomatically(e);this.onChanged({valueOptions:a,displayType:i?s.ClauseDisplayType.UseAskForValue:s.ClauseDisplayType.None,askForValueOptions:i?this.getAskForValueOptions(i):null,displayLabel:null})},this.showInputEditorTypeSelector=e=>{let t=this.state.supportAskForValue&&e.displayType===s.ClauseDisplayType.UseAskForValue&&this.displayTypeList&&this.getInputTypeList(e).length>1&&!this.isOutputDsAndNoCodedValuesWhenUniqueOrMultiple(e.valueOptions.sourceType);return[s.JimuFieldType.DateOnly,s.JimuFieldType.TimeOnly].includes(e.operator)&&(t=t&&(e.valueOptions.inputEditor===u.ClauseInputEditor.SimpleSelect||e.valueOptions.inputEditor===u.ClauseInputEditor.UniquePillWrapSelector)),t},this.getInputTypeValue=e=>{const{sourceType:t,inputEditorAtRuntime:a}=e.valueOptions;return t===s.ClauseSourceType.SingleSelectFromPredefined?a||u.ClauseInputEditor.SimpleSelect:t===s.ClauseSourceType.MultipleSelectFromPredefined?a||u.ClauseInputEditor.MultipleSelect:e.valueOptions.inputEditor},this.getInputTypeList=e=>{const{sourceType:s}=e.valueOptions;return this.displayTypeListAtRuntime[s]||this.displayTypeList[s]},this.getInputTypeCodedValues=e=>{const{sourceType:s,value:t}=e.valueOptions;return this.isPredefinedClause(s)?t||[]:this.codedValues},this.onInputTypeSelect=e=>{const{sourceType:s,inputEditor:t}=this.props.clause.valueOptions;let a;a=this.isPredefinedClause(s)?{inputEditor:t,inputEditorAtRuntime:e}:{inputEditor:e},this.onChanged({valueOptions:Object.assign({},this.props.clause.valueOptions,a)})},this.getValueOptions=()=>{const e=this.props.clause.valueOptions;if(this.displayTypeList&&this.displayTypeList[e.sourceType]){const t=this.displayTypeList[e.sourceType][0];if((this.fieldObj.type===s.JimuFieldType.Date||this.fieldObj.type===s.JimuFieldType.DateOnly)&&e.sourceType===s.ClauseSourceType.UserInput)return e;if(e.inputEditor!==t)return Object.assign({},e,{inputEditor:t})}return e},this.getControllers=(e,t)=>{const{mode:a,isHosted:i}=this.props,l=!i&&t&&e.caseSensitive;return(0,p.jsxs)("div",{className:"clause-controllers-container d-flex justify-content-end",children:[this.state.supportCaseSensitive&&(0,p.jsx)(d.Button,{className:"case-sensitive-btn",onClick:this.toggleCaseSensitive,icon:!0,size:"sm",variant:"text",color:"inherit",disabled:!(!i&&t),title:this.i18nMessage("caseSensitive"),"aria-label":this.i18nMessage("caseSensitive"),"aria-pressed":l,children:(0,p.jsx)(d.Badge,{dot:!0,color:"primary",hideBadge:!l,children:(0,p.jsx)(q,{})})}),a===s.SqlExpressionMode.All&&(0,p.jsx)(d.Button,{variant:"text",color:"inherit",onClick:this.toggleValueLabelPanel,icon:!0,size:"sm",className:(0,s.classNames)("more-input-setting-btn",{"more-input-setting-btn-active":this.state.isValueLabelPanelShown}),title:this.i18nMessage("moreInputSettings"),"aria-label":this.i18nMessage("moreInputSettings"),"aria-pressed":e.displayType!==s.ClauseDisplayType.None,"aria-expanded":this.state.isValueLabelPanelShown,children:(0,p.jsx)(d.Badge,{dot:!0,color:"primary",hideBadge:e.displayType===s.ClauseDisplayType.None,children:(0,p.jsx)(N,{})})}),a!==s.SqlExpressionMode.Restricted&&(0,p.jsxs)(s.React.Fragment,{children:[(0,p.jsx)(d.Button,{variant:"text",color:"inherit",onClick:this.duplicateClause,icon:!0,size:"sm",className:"duplicate-btn",title:this.i18nMessage("duplicate"),"aria-label":this.i18nMessage("duplicate"),children:(0,p.jsx)(F,{})}),(0,p.jsx)(d.Button,{variant:"text",color:"inherit",onClick:this.deleteClause,icon:!0,size:"sm",className:"delete-btn",title:this.i18nMessage("deleteClause"),"aria-label":this.i18nMessage("deleteClause"),children:(0,p.jsx)(H,{})})]})]})},this.isPredefinedWithNoValues=e=>{var s;return this.isPredefinedClause(e.valueOptions.sourceType)&&(!e.valueOptions.value||0===(null===(s=e.valueOptions.value)||void 0===s?void 0:s.length))},this.onChanged=e=>{let s=Object.assign({},this.props.clause,e),t=!0;if(this.isPredefinedWithNoValues(s)?t=!1:null!==s.askForValueOptions||s.operator.includes("BLANK")||(t=!(null===s.valueOptions.value||s.valueOptions.value.filter(e=>null===e||null===(null==e?void 0:e.value)).length>0)),t!==s.valueOptions.isValid){const e=(0,u.getDefaultClauseValObj)(s.valueOptions.sourceType,s.valueOptions.inputEditor,s.valueOptions.value,t);s=Object.assign({},s,{valueOptions:e})}this.props.onChange(s)},this._isMounted=!1,this.getFieldObj(),this.codedValues=this.props.clause&&this.fieldObj?this.getCodedValues():null,this.state={rerender:!1,displayLabel:this.getLabel(),supportCaseSensitive:!1,supportAskForValue:!1,isValueLabelPanelShown:this.props.isForGroupFilter}}getCodedValues(){return(0,u.getInputEditorListByOperatorAndSourceType)(this.props.clause.operator,this.props.clause.valueOptions.sourceType,this.props.dataSource,this.fieldObj.jimuName).codedValues}componentDidMount(){this._isMounted=!1,this.props.clause.operator&&(this._updateOptionsByField(this.fieldObj,this.props.clause.operator),this._updateTwoStates(this.props.clause.operator,this.props.clause.valueOptions.sourceType,!0))}componentDidUpdate(e,s){var t,a;if(this._isMounted)return;const i=this.props.clause.jimuFieldName!==e.clause.jimuFieldName,l=this.props.clause.operator!==e.clause.operator;if(i&&(this.getFieldObj(),this.operatorList=this.getOperatorsByField(this.fieldObj)),i||l){const e=(0,u.getDisplayTypes)(this.props.mode,this.fieldObj,this.props.clause.operator,this.props.dataSource,this.fieldObj.jimuName);this.displayTypeList=e.displayTypes,this.displayTypeListAtRuntime=e.displayTypesAtRuntime,this.codedValues=e.codedValues,this._updateTwoStates(this.props.clause.operator,this.props.clause.valueOptions.sourceType,!0)}else(null===(t=this.props.clause.valueOptions)||void 0===t?void 0:t.value)!==(null===(a=e.clause.valueOptions)||void 0===a?void 0:a.value)&&null===this.props.clause.displayLabel&&this.setState({displayLabel:this.getLabel()})}componentWillMount(){this._isMounted=!0}_updateCaseSensitiveState(e,s){const t=(0,u.isCaseSensitiveSupportedByOperatorAndSourceType)(e,s);this.setState({supportCaseSensitive:t})}_updateAskForValueState(e,s){const t=(0,u.isAskForValueSupportedByOperatorAndSourceType)(e,s);this.setState({supportAskForValue:t})}render(){var e,t,a,i,l;const{clause:r,className:o="",sizeMode:n,dataSource:h,isForGroupFilter:g=!1}=this.props,{sortType:m="VALUE",sortOrder:x=s.SqlQuerySortOrder.Asc,isEmptyOptionHidden:f}=r.askForValueOptions||{},y=this.getLabel(),M=!r.operator||!r.operator.includes("BLANK"),b=this.shouldOpenAskForValueAutomatically(null===(e=r.valueOptions)||void 0===e?void 0:e.sourceType);return(0,p.jsx)("div",{className:o,children:(0,p.jsxs)("div",{className:(0,s.classNames)("sql-expression-single",{"for-group-filter":g}),children:[(0,p.jsxs)("div",{className:"sql-expression-clause",children:[n!==u.SqlExpressionSizeMode.Large&&!g&&this.getControllers(r,M),(0,p.jsxs)("div",{className:"w-100 clause-main-container",children:[(0,p.jsxs)("div",{className:"clause-field-and-operator",children:[!g&&(0,p.jsx)("div",{className:"clause-field-container",children:(0,p.jsx)(c.FieldSelector,{dataSources:[h],useDefault:!0,onChange:this.onFieldChange,selectedFields:this.fieldObj?(0,s.Immutable)([this.fieldObj.jimuName]):null,hiddenFields:h.type===s.DataSourceTypes.SubtypeSublayer?(0,s.Immutable)([h.getLayerDefinition().subtypeField]):null,isDataSourceDropDownHidden:!0,useDropdown:!0,dropdownProps:{size:window.jimuConfig.isBuilder?"sm":"default"}})}),(0,p.jsx)("div",{className:"clause-operator-container",children:(0,p.jsx)(v,{onChange:this.onOperatorChange,value:r.operator,list:this.operatorList})})]}),(0,p.jsxs)("div",{className:"clause-style-container",children:[M&&(0,p.jsx)(S,{onSelect:this.onSourceTypeSelect,list:this.displayTypeList,sourceType:r.valueOptions.sourceType,hideFieldType:g}),M&&(0,p.jsx)(u.InputEditorRender,{"aria-label":this.i18nMessage("values"),sortType:m,sortOrder:x,onChange:this.onValueOptsChange,dataSource:h,codedValues:this.codedValues,valueOptions:this.getValueOptions(),fieldObj:this.fieldObj,runtime:!window.jimuConfig.isBuilder,isFromBuilder:!0,isSmallSize:n===u.SqlExpressionSizeMode.Small,isEmptyOptionHidden:f})]}),n===u.SqlExpressionSizeMode.Large&&this.getControllers(r,M)]})]}),this.state.isValueLabelPanelShown&&(0,p.jsxs)("div",{className:"ask-for-value-container",children:[(0,p.jsx)("div",{className:"ask-for-value-radio d-flex mr-5",children:(0,p.jsxs)(d.Label,{check:!0,centric:!0,children:[(0,p.jsx)(d.Radio,{style:{cursor:"pointer"},className:"mr-2 align-text-bottom",onChange:e=>{this.setValueLabelStatus(s.ClauseDisplayType.None)},checked:r.displayType!==s.ClauseDisplayType.UseAskForValue,disabled:b}),this.i18nMessage("unAskForValues")]})}),r.displayType!==s.ClauseDisplayType.UseAskForValue&&(0,p.jsxs)("div",{className:"ask-for-value-options align-items-center mt-2",children:[(0,p.jsxs)(d.Label,{check:!0,centric:!0,children:[(0,p.jsx)(d.Checkbox,{style:{cursor:"pointer"},className:"mr-2",checked:r.displayType===s.ClauseDisplayType.UseLabel,onChange:e=>{this.setDisplayLabelCheckbox(e.target.checked)}}),this.i18nMessage("displayLabel")]}),r.displayType===s.ClauseDisplayType.UseLabel&&(0,p.jsx)("div",{className:"use-label-input",children:(0,p.jsx)(d.TextInput,{size:"sm",type:"text","aria-label":this.i18nMessage("displayLabel"),value:this.state.displayLabel,onChange:this.onLabelChange,onAcceptValue:e=>{this.onLabelAccept(e,!0)}})})]}),(0,p.jsxs)("div",{className:"ask-for-value-radio-selector d-flex align-items-center",children:[this.state.supportAskForValue&&(0,p.jsx)("div",{className:"ask-for-value-radio d-flex",children:(0,p.jsxs)(d.Label,{check:!0,centric:!0,children:[(0,p.jsx)(d.Radio,{style:{cursor:"pointer"},className:"mr-2 align-text-bottom",onChange:()=>{this.setValueLabelStatus(s.ClauseDisplayType.UseAskForValue)},checked:r.displayType===s.ClauseDisplayType.UseAskForValue,disabled:b}),this.i18nMessage("askForValues")]})}),this.showInputEditorTypeSelector(r)&&(0,p.jsx)("div",{className:"ask-for-value-item ask-for-value-middle-item pl-6",children:(0,p.jsx)(O,{fieldName:null===(t=this.fieldObj)||void 0===t?void 0:t.name,dataSource:h,isForGroupFilter:!0,codedValues:this.getInputTypeCodedValues(r),inputEditorType:this.getInputTypeValue(r),list:this.getInputTypeList(r),onSelect:this.onInputTypeSelect})})]}),this.state.supportAskForValue&&r.displayType===s.ClauseDisplayType.UseAskForValue&&(0,p.jsxs)("div",{className:"ask-for-value-options-container",children:[(0,p.jsxs)("div",{className:"ask-for-value-options",children:[(0,p.jsxs)(d.Label,{className:(0,s.classNames)("ask-for-value-item p-1",{"col-md-3":!g}),children:[(0,p.jsx)("div",{className:"ask-for-value-item-label",children:this.i18nMessage("label")}),(0,p.jsxs)("div",{className:"d-flex",children:[(0,p.jsx)(d.TextInput,{size:"sm",type:"text",style:{width:"calc(100% - 55px)"},defaultValue:y,onChange:e=>{this.onLabelAccept(e.target.value)}}),(0,p.jsxs)(d.AdvancedButtonGroup,{role:"radiogroup","aria-label":this.i18nMessage("labelPosition"),className:"label-display-buttons pl-1",children:[(0,p.jsx)(d.Button,{onClick:()=>{this.onAskForValueOptsChange({display:s.ClauseLabelDisplay.Block})},icon:!0,size:"sm",disabled:""===y,title:this.i18nMessage("inlineLabel"),"aria-label":this.i18nMessage("inlineLabel"),active:(null===(a=r.askForValueOptions)||void 0===a?void 0:a.display)===s.ClauseLabelDisplay.Block,children:(0,p.jsx)($,{autoFlip:!0})}),(0,p.jsx)(d.Button,{onClick:()=>{this.onAskForValueOptsChange({display:s.ClauseLabelDisplay.Inline})},icon:!0,size:"sm",disabled:""===y,title:this.i18nMessage("separateLabel"),"aria-label":this.i18nMessage("separateLabel"),active:!(null===(i=r.askForValueOptions)||void 0===i?void 0:i.display)||(null===(l=r.askForValueOptions)||void 0===l?void 0:l.display)===s.ClauseLabelDisplay.Inline,children:(0,p.jsx)(R,{autoFlip:!0})})]})]})]}),(0,p.jsxs)(d.Label,{className:(0,s.classNames)("ask-for-value-item ask-for-value-middle-item p-1",{"col-md-3":!g}),children:[(0,p.jsx)("div",{className:"ask-for-value-item-label",children:this.i18nMessage("hint")}),(0,p.jsx)(d.TextInput,{type:"text",defaultValue:r.askForValueOptions?r.askForValueOptions.hint:"",size:"sm",onBlur:e=>{this.onAskForValueOptsChange({hint:e.target.value})}})]}),this.isCascadeSupported()&&(0,p.jsxs)(d.Label,{className:(0,s.classNames)("ask-for-value-item p-1",{"col-md-3":!g}),children:[(0,p.jsx)("div",{className:"ask-for-value-item-label text-truncate",title:this.i18nMessage("cascade"),children:this.i18nMessage("cascade")}),(0,p.jsxs)(d.Select,{size:"sm",value:r.askForValueOptions?r.askForValueOptions.cascade:s.ClauseCascade.None,onChange:e=>{this.onAskForValueOptsChange({cascade:e.target.value})},children:[(0,p.jsx)("option",{value:s.ClauseCascade.None,children:this.i18nMessage("noneCascadeTip")},0),(0,p.jsx)("option",{value:s.ClauseCascade.Previous,children:this.i18nMessage("previousCascadeTip")},1),(0,p.jsx)("option",{value:s.ClauseCascade.All,children:this.i18nMessage("allCascadeTip")},2)]})]}),this.isSortSupported()&&(0,p.jsxs)("div",{className:(0,s.classNames)("ask-for-value-item p-1",{"col-md-3":!g}),children:[(0,p.jsx)("div",{className:"ask-for-value-item-label text-truncate",title:this.i18nMessage("sortBy"),children:this.i18nMessage("sortBy")}),(0,p.jsxs)("div",{className:"d-flex",children:[(0,p.jsxs)(d.Select,{size:"sm",value:m,"aria-label":this.i18nMessage("sortBy"),onChange:e=>{this.onAskForValueOptsChange({sortType:e.target.value})},children:[(0,p.jsx)("option",{value:"VALUE",children:this.i18nMessage("value")},0),this.codedValues&&(0,p.jsx)("option",{value:"LABEL",children:this.i18nMessage("label")},1)]}),(0,p.jsx)(d.Button,{icon:!0,size:"sm",className:"pl-1",title:this.i18nMessage(x===s.SqlQuerySortOrder.Asc?"ascending":"descending"),"aria-label":this.i18nMessage(x===s.SqlQuerySortOrder.Asc?"ascending":"descending"),onClick:()=>{this.onAskForValueOptsChange({sortOrder:x===s.SqlQuerySortOrder.Asc?s.SqlQuerySortOrder.Desc:s.SqlQuerySortOrder.Asc})},children:x===s.SqlQuerySortOrder.Asc?(0,p.jsx)(Q,{autoFlip:!0}):(0,p.jsx)(X,{autoFlip:!0})})]})]})]}),this.isEmptyOptionHiddenSupported()&&(0,p.jsx)("div",{className:(0,s.classNames)("ask-for-value-options pl-1",{"mt-2":g}),children:(0,p.jsxs)(d.Label,{check:!0,centric:!0,children:[(0,p.jsx)(d.Checkbox,{style:{cursor:"pointer"},className:"mr-2",checked:!f,onChange:e=>{this.onAskForValueOptsChange({isEmptyOptionHidden:!e.target.checked})}}),this.i18nMessage("showAllOption")]})})]})]})]})})}}const ee=(0,o.withStyles)((0,s.injectIntl)(Z),"SqlExpressionClause");var se=n(51624),te=n.n(se);const ae=e=>(0,p.jsx)(x,Object.assign({},e,{src:te()}));class ie extends s.React.PureComponent{constructor(e){super(e),this.i18nMessage=e=>this.props.intl.formatMessage({id:e,defaultMessage:d.defaultMessages[e]}),this.addClause=e=>{e.__id=(0,s.uuidv1)(),this.onChange({parts:this.props.clauseSet.parts.concat(e)})},this.duplicateClauseSet=()=>{this.props.onChange(this.props.clauseSet,!0)},this.deleteClauseSet=()=>{this.props.onChange(null)},this.changeAndOR=e=>{this.onChange({logicalOperator:e})},this.onClauseChange=(e,t,a)=>{if(a)return void this.addClause(e.asMutable({deep:!0}));const i=this.props.clauseSet.parts,l={};null===e&&2===i.length&&(l.logicalOperator=s.ClauseLogic.And),2===i.length&&2===i.filter(e=>""===e.jimuFieldName).length?(l.parts=(0,u.getClauseArrayByChange)(i,e,"clause_set_clause_0"),e.__id=e.__id+"-2",l.parts=(0,u.getClauseArrayByChange)(l.parts,e,"clause_set_clause_1")):l.parts=(0,u.getClauseArrayByChange)(i,e,t),0!==l.parts.length?this.onChange(l):this.props.onChange(null)},this.onChange=e=>{const s=Object.assign({},this.props.clauseSet,e);this.props.onChange(s)},this.LogicalOperator=null}render(){const{logicalOperator:e,parts:t}=this.props.clauseSet,a=t||(0,s.Immutable)([]);return(0,p.jsx)("div",{className:this.props.className?this.props.className:"",children:0===a.length?null:(0,p.jsxs)("div",{className:"sql-expression-set",children:[(0,p.jsxs)("div",{className:"btn-container "+(a.length<2?"justify-content-end":"justify-content-between"),children:[a.length<2?null:(0,p.jsxs)(d.AdvancedButtonGroup,{role:"radiogroup","aria-label":this.i18nMessage("logicalOperators"),className:"and-or-container",children:[(0,p.jsx)(d.Button,{active:e===s.ClauseLogic.And,onClick:()=>{this.changeAndOR(s.ClauseLogic.And)},size:"sm",children:this.i18nMessage("and")}),(0,p.jsx)(d.Button,{active:e===s.ClauseLogic.Or,onClick:()=>{this.changeAndOR(s.ClauseLogic.Or)},className:"ml-0",size:"sm",children:this.i18nMessage("or")})]}),(0,p.jsx)("div",{className:"set-badge",children:this.i18nMessage("clauseSet")}),this.props.mode!==s.SqlExpressionMode.Restricted&&(0,p.jsxs)("div",{className:"add-button-container",children:[(0,p.jsx)(d.Button,{variant:"text",color:"inherit",onClick:e=>{this.addClause((0,u.getDefaultSingleClause)())},className:"mr-1",icon:!0,size:"sm",title:this.i18nMessage("addClause"),"aria-label":this.i18nMessage("addClause"),children:(0,p.jsx)(ae,{})}),(0,p.jsx)(d.Button,{variant:"text",color:"inherit",onClick:e=>{this.duplicateClauseSet()},className:"mr-1",icon:!0,size:"sm",title:this.i18nMessage("duplicate"),"aria-label":this.i18nMessage("duplicate"),children:(0,p.jsx)(F,{})}),(0,p.jsx)(d.Button,{variant:"text",color:"inherit",onClick:this.deleteClauseSet,icon:!0,size:"sm",title:this.i18nMessage("deleteClauseSet"),"aria-label":this.i18nMessage("deleteClauseSet"),children:(0,p.jsx)(H,{})})]})]}),a.map((e,s)=>(0,p.jsx)(ee,{clause:e,isHosted:this.props.isHosted,mode:this.props.mode,sizeMode:this.props.sizeMode,dataSource:this.props.dataSource,onChange:(e,t)=>{this.onClauseChange(e,"clause_set_clause_"+s,t)}},e.__id))]})})}}const le=(0,o.withStyles)((0,s.injectIntl)(ie),"SqlExpressionClauseSet");class re extends s.React.PureComponent{constructor(e){var t;super(e),this.sqlExpressionListConRef=s.React.createRef(),this.sqlExpressionBuilderRef=s.React.createRef(),this.getDataSource=()=>{const e=this.props.dataSource;return e.dataViewId===s.CONSTANTS.SELECTION_DATA_VIEW_ID?e.getMainDataSource():e},this.i18nMessage=e=>this.props.intl.formatMessage({id:e,defaultMessage:d.defaultMessages[e]}),this.getRenderedBackgroundColor=e=>{let s=e;for(;s;){const e=window.getComputedStyle(s).backgroundColor;if(e&&"transparent"!==e&&"rgba(0, 0, 0, 0)"!==e)return e;s=s.parentElement}return window.getComputedStyle(document.body).backgroundColor||"transparent"},this.applyClauseSetBadgeBackground=()=>{if(window.jimuConfig.isBuilder)return;const e=this.sqlExpressionBuilderRef.current;if(!e)return;const s=this.getRenderedBackgroundColor(e);e.style.setProperty("--clause-set-badge-bg",s)},this.addClauseByType=(e,t)=>{t||(t=e?(0,u.getDefaultSingleClause)():(0,u.getDefaultClauseSet)(),t=this.getPartsArray((0,s.Immutable)([t]),"add")[0]);const a=this.state.partsArray.concat(t);this.setState({partsArray:a});const i=a.length<2?{parts:a,logicalOperator:s.ClauseLogic.And}:{parts:a};this.onChange(i)},this.changeAndOR=e=>{this.onChange({logicalOperator:e})},this.onClauseChange=(e,t,a)=>{if(a){const t=this.getPartsArray((0,s.Immutable)([e]),"update")[0];return void this.addClauseByType(e.type===s.ClauseType.Single,t)}const i=(0,u.getClauseArrayByChange)(this.state.partsArray.asMutable({deep:!0}),e,t);this.setState({partsArray:(0,s.Immutable)(i)}),this.onChange({parts:i})},this.onChange=e=>{let t=this.props.expression||(0,s.Immutable)({logicalOperator:s.ClauseLogic.And,parts:[]});if(e.parts){const a=this.getPartsArray((0,s.Immutable)(e.parts),"remove");t=t.set("parts",a)}e.logicalOperator&&(t=t.set("logicalOperator",e.logicalOperator));const a=s.dataSourceUtils.getArcGISSQL(t,this.getDataSource());a.sql===t.sql&&a.displaySQL===t.displaySQL||(t=t.set("sql",a.sql).set("displaySQL",a.displaySQL)),this.props.onChange&&this.props.onChange(t)},this.getPartsArray=(e,t)=>{const a=e.map(e=>{var a;if((e=this._getNewClauseOrClauseSet(e,t).clause).type===s.ClauseType.Set){let s=!1;const i=null===(a=e.parts)||void 0===a?void 0:a.map(e=>{const a=this._getNewClauseOrClauseSet(e,t);return s=a.isUpdated||s,a.clause});s&&(e=e.set("parts",i))}return e});return a},this._getNewClauseOrClauseSet=(e,t)=>{let a=!0;return"remove"===t?e=s.Immutable.without(e,"__id"):"update"===t?e=s.Immutable.set(e,"__id",(0,s.uuidv1)()):e.__id?a=!1:e=s.Immutable.set(e,"__id",(0,s.uuidv1)()),{clause:e,isUpdated:a}},this.onResize=({width:e,height:s})=>{let t=u.SqlExpressionSizeMode.Medium;e<600?t=u.SqlExpressionSizeMode.Small:e>900&&(t=u.SqlExpressionSizeMode.Large),this.setState({sizeMode:t})},this.toggle=()=>{this.setState({isOpen:!this.state.isOpen})};const a=this.getDataSource();a&&(this.isHosted=s.dataSourceUtils.isAGOLHostedService(a.url)),this.state={sizeMode:u.SqlExpressionSizeMode.Large,isOpen:!1,partsArray:this.getPartsArray((null===(t=this.props.expression)||void 0===t?void 0:t.parts)||(0,s.Immutable)([]),"add")}}componentDidMount(){this.applyClauseSetBadgeBackground()}componentDidUpdate(e){const{forceUpdateExpression:t=!1,expression:a}=this.props;t&&e.expression!==a&&this.setState({partsArray:this.getPartsArray((null==a?void 0:a.parts)||(0,s.Immutable)([]),"add")})}render(){var e;const{sizeMode:t,partsArray:a}=this.state,i=(null===(e=this.props.expression)||void 0===e?void 0:e.logicalOperator)||s.ClauseLogic.And,l=this.props.mode?this.props.mode:s.SqlExpressionMode.All,r=this.getDataSource();return(0,p.jsx)("div",{className:(0,s.classNames)(this.props.className,"use-scroll",{"small-mode":t===u.SqlExpressionSizeMode.Small,"medium-mode":t===u.SqlExpressionSizeMode.Medium,"large-mode":t===u.SqlExpressionSizeMode.Large}),children:(0,p.jsx)(d.QueryScopeContext.Provider,{value:{scope:this.props.queryScope||s.QueryScope.InConfigView,widgetId:this.props.widgetId},children:(0,p.jsx)("div",{style:this.props.style,className:"sql-expression-builder",ref:this.sqlExpressionBuilderRef,children:r&&r.getSchema().fields?(0,p.jsxs)("div",{className:"sql-expression-container",children:[l!==s.SqlExpressionMode.Restricted&&(0,p.jsxs)("div",{className:"builder-btn-container",style:{justifyContent:a.length<2?"flex-end":"space-between"},children:[a.length<2?null:(0,p.jsxs)(d.AdvancedButtonGroup,{role:"radiogroup","aria-label":this.i18nMessage("logicalOperators"),className:"and-or-container",children:[(0,p.jsx)(d.Button,{active:i===s.ClauseLogic.And,onClick:()=>{this.changeAndOR(s.ClauseLogic.And)},size:t===u.SqlExpressionSizeMode.Small&&window.jimuConfig.isBuilder?"sm":"default",className:(0,s.classNames)("ml-0",{"jimu-outline-inside":t===u.SqlExpressionSizeMode.Small}),children:this.i18nMessage("and")}),(0,p.jsx)(d.Button,{onClick:()=>{this.changeAndOR(s.ClauseLogic.Or)},active:i===s.ClauseLogic.Or,size:t===u.SqlExpressionSizeMode.Small&&window.jimuConfig.isBuilder?"sm":"default",className:(0,s.classNames)("ml-0",{"jimu-outline-inside":t===u.SqlExpressionSizeMode.Small}),children:this.i18nMessage("or")})]}),t===u.SqlExpressionSizeMode.Small?(0,p.jsxs)(d.Dropdown,{activeIcon:!0,children:[(0,p.jsxs)(d.DropdownButton,{arrow:!1,type:"default","data-toggle":"dropdown",size:window.jimuConfig.isBuilder?"sm":"default","a11y-description":0===a.length?this.i18nMessage("noClauseTip"):"",className:"jimu-outline-inside",onClick:this.toggle,children:[(0,p.jsx)(ae,{className:"dropdown-icon"}),this.i18nMessage("add")]}),(0,p.jsxs)(d.DropdownMenu,{alignment:"end",appendToBody:!1,children:[(0,p.jsx)(d.DropdownItem,{"aria-label":this.i18nMessage("clause"),onClick:()=>{this.addClauseByType(!0)},children:this.i18nMessage("clause")}),(0,p.jsx)(d.DropdownItem,{"aria-label":this.i18nMessage("clauseSet"),onClick:()=>{this.addClauseByType()},children:this.i18nMessage("clauseSet")})]})]}):(0,p.jsxs)("div",{className:"add-button-container",children:[(0,p.jsxs)(d.Button,{className:"pl-6 pr-6","aria-label":this.i18nMessage("addClause"),"aria-describedby":"no-clause-tip",onClick:()=>{this.addClauseByType(!0)},children:[(0,p.jsx)(ae,{className:"mr-1"}),this.i18nMessage("addClause")]}),(0,p.jsxs)(d.Button,{className:"ml-2 pl-6 pr-6","aria-label":this.i18nMessage("addClauseSet"),onClick:()=>{this.addClauseByType()},children:[(0,p.jsx)(ae,{className:"mr-1"}),this.i18nMessage("addClauseSet")]})]})]}),(0,p.jsxs)("div",{className:"sql-expression-list",ref:this.sqlExpressionListConRef,children:[(0,p.jsx)(s.ReactResizeDetector,{targetRef:this.sqlExpressionListConRef,handleWidth:!0,handleHeight:!0,onResize:this.onResize}),0===a.length?(0,p.jsx)("div",{className:"no-data-tip",id:"no-clause-tip",children:this.props.noClauseMessage||this.i18nMessage("noClauseTip")}):a.map((e,a)=>e.type===s.ClauseType.Single?(0,p.jsx)(ee,{clause:e,isHosted:this.isHosted,mode:l,sizeMode:t,dataSource:r,onChange:(e,s)=>{this.onClauseChange(e,"clause_"+a,s)}},e.__id):(0,p.jsx)(le,{clauseSet:e,isHosted:this.isHosted,mode:l,sizeMode:t,dataSource:r,onChange:(e,s)=>{this.onClauseChange(e,"clause_set_"+a,s)}},e.__id))]})]}):(0,p.jsx)("div",{className:"no-data-tip",children:this.i18nMessage("noDataTip")})})})})}}const oe=(0,o.withStyles)((0,s.injectIntl)(re),"SqlExpressionBuilder"),ne=oe;var he=function(e,s){var t={};for(var a in e)Object.prototype.hasOwnProperty.call(e,a)&&s.indexOf(a)<0&&(t[a]=e[a]);if(null!=e&&"function"==typeof Object.getOwnPropertySymbols){var i=0;for(a=Object.getOwnPropertySymbols(e);i<a.length;i++)s.indexOf(a[i])<0&&Object.prototype.propertyIsEnumerable.call(e,a[i])&&(t[a[i]]=e[a[i]])}return t};class pe extends s.React.PureComponent{constructor(e){super(e),this.externalDsStyle={maxWidth:"960px"},this.handleToggle=e=>{var t;if(void 0===e)return void(0,s.focusElementInKeyboardMode)(null===(t=this.headerRef.parentElement)||void 0===t?void 0:t.nextSibling);this.setState({isOpen:!1});const{toggle:a,isOpen:i}=this.props;void 0!==i&&a&&a(e)},this.handleOkBtn=()=>{(0,u.isSqlExpressionValid)(this.state.expression)?this.handleToggle(!0):this.setState({isValid:!1})},this.handleCancelBtn=()=>{this.setState({isValid:!0,expression:this.props.expression}),this.handleToggle(!1)},this.onModalClose=()=>{this.props.expression!==this.state.expression&&this.props.onChange&&this.props.onChange(this.state.expression)},this.i18nMessage=e=>{const{intl:s}=this.props;return s?s.formatMessage({id:e,defaultMessage:d.defaultMessages[e]}):""},this.onChange=e=>{this.setState({isValid:!0,expression:e})},this.state={isValid:!0,isOpen:!!e.isOpen,expression:this.props.expression}}componentDidUpdate(e,s){this.props.expression!==e.expression&&this.setState({expression:this.props.expression})}render(){let{isOpen:e}=this.props;e=void 0===e?this.state.isOpen:e;const t=this.props.intl.formatMessage({id:"ok",defaultMessage:s.defaultMessages.ok}),a=this.props.intl.formatMessage({id:"cancel",defaultMessage:s.defaultMessages.cancel}),i=this.props,{expression:l}=i,r=he(i,["expression"]);return(0,p.jsxs)(d.Modal,{onClosed:this.onModalClose,backdrop:"static",centered:!0,isOpen:e,toggle:()=>{this.handleToggle(void 0)},className:"sql-expression-builder-modal",contentClassName:"border-0 h-100",style:this.externalDsStyle,returnfocusafterclose:"true",size:"lg",children:[(0,p.jsx)(d.ModalHeader,{tag:"h4",toggle:this.handleCancelBtn,children:(0,p.jsx)("span",{ref:e=>{this.headerRef=e},children:this.i18nMessage("sqlExpressionBuilder")})}),(0,p.jsx)(d.ModalBody,{children:(0,p.jsx)(ne,Object.assign({},r,{expression:this.state.expression,noScrollForList:!0,onChange:this.onChange}))}),(0,p.jsx)(d.ModalFooter,{children:(0,p.jsxs)("div",{className:"m-0 w-100 d-block",children:[!this.state.isValid&&(0,p.jsxs)("div",{role:"alert","aria-live":"polite",style:{color:this.props.theme.sys.color.error.main,fontSize:this.props.theme.sys.spacing(4),marginTop:"-32px",marginBottom:"8px"},children:[(0,p.jsx)(z,{color:this.props.theme.sys.color.error.main,className:"mr-2"}),this.i18nMessage("sqlExprIncomplete")]}),(0,p.jsxs)("div",{className:"d-flex",children:[(0,p.jsx)(d.Button,{"aria-label":t,type:"primary",onClick:this.handleOkBtn,className:"ml-auto mr-2",style:{minWidth:"64px"},children:t}),(0,p.jsx)(d.Button,{"aria-label":a,type:"secondary",onClick:this.handleCancelBtn,style:{minWidth:"64px"},children:a})]})]})})]})}}const de=(0,o.withTheme)((0,s.injectIntl)(pe));var ce=n(65425),ue=n.n(ce);const ge=e=>(0,p.jsx)(x,Object.assign({},e,{src:ue()}));class ve extends s.React.PureComponent{constructor(e){super(e),this.i18nMessage=e=>this.props.intl.formatMessage({id:e,defaultMessage:d.defaultMessages[e]}),this.toggleCaseSensitive=()=>{const{clause:e}=this.props,s=Object.assign({},e,{caseSensitive:!e.caseSensitive});this.onChanged({clause:s})},this.onFieldChange=e=>{const{dataSources:t,logicalOperator:a}=this.props,i=this.showClauseLogic(e)?a:s.ClauseLogic.And,l={fieldList:e.map(e=>e.jimuName),logicalOperator:i};t&&(l.mainField=e[0]),this.onChanged(l)},this.changeAndOR=e=>{this.onChanged({logicalOperator:e})},this.onDataSourceChanged=e=>{this.onChanged({dataSourceId:e.target.value})},this.onChanged=e=>{const{dataSource:s,selectedFieldList:t,logicalOperator:a}=this.props,i=Object.assign({},{dataSourceId:s.id,fieldList:t,logicalOperator:a},e);this.props.onChange(i)},this.showClauseLogic=e=>(null==e?void 0:e.length)>(this.props.dataSources?2:1),this.getDsLabels=e=>{const s={main:e.getLabel(),view:this.i18nMessage("default")};return e.isDataView&&(s.main=e.getMainDataSource().getLabel(),s.view="selection"===e.dataViewId?this.i18nMessage("selectionDataView"):e.getLabel()),s},this._isMounted=!1,this.isHosted=s.dataSourceUtils.isAGOLHostedService(this.props.dataSource.url),this.state={supportCaseSensitive:this.supportCaseSensitive()}}componentDidMount(){this._isMounted=!1}componentDidUpdate(e,s){if(e.mainField!==this.props.mainField){const e=this.supportCaseSensitive();this.setState({supportCaseSensitive:e})}}componentWillMount(){this._isMounted=!0}supportCaseSensitive(){const{clause:e}=this.props;return(0,u.isCaseSensitiveSupportedByOperatorAndSourceType)(e.operator,e.valueOptions.sourceType)}render(){const{className:e="",clause:t,isMainDsHosted:a,logicalOperator:i,dataSources:l,dataSource:r,fieldTypes:o,disabledFields:n,selectedFieldList:h}=this.props,u=!t.operator||!t.operator.includes("BLANK"),g=a||!u,v=!a&&u&&t.caseSensitive,m=!a&&t.caseSensitive&&this.isHosted,x=this.getDsLabels(r);return(0,p.jsxs)("div",{className:(0,s.classNames)("field-item w-100 d-flex justify-content-between",e),children:[(0,p.jsxs)("div",{className:"data-field-container d-flex",children:[(0,p.jsx)("div",{className:"data-source-selector p-0",children:l?(0,p.jsx)(d.Select,{size:"sm",value:r.id,onChange:this.onDataSourceChanged,title:`${x.main} | ${x.view}`,children:l.map(e=>{const s=this.getDsLabels(e);return(0,p.jsx)(d.Option,{value:e.id,active:e.id===r.id,title:`${s.main} | ${s.view}`,children:(0,p.jsx)("div",{className:"text-truncate",children:`${s.main} | ${s.view}`})},e.id)})}):(0,p.jsxs)("div",{className:"data-source-selector-inner",title:x.main+" | "+x.view,children:[(0,p.jsx)("div",{className:"main-ds-label text-truncate",children:x.main}),(0,p.jsx)("div",{className:"view-ds-label",children:x.view})]})}),(0,p.jsx)("div",{className:"field-selector ml-4 d-flex",children:(0,p.jsx)(c.FieldSelector,{dataSources:[r],types:o,onChange:this.onFieldChange,isMultiple:!l,disabledFields:n,selectedFields:(0,s.Immutable)(h),isDataSourceDropDownHidden:!0,useMultiDropdownBottomTools:!0,useDropdown:!0,dropdownProps:{size:window.jimuConfig.isBuilder?"sm":"default"}})}),(0,p.jsx)("div",{className:"and-or-container ml-4",children:this.showClauseLogic(this.props.selectedFieldList)&&(0,p.jsxs)(d.AdvancedButtonGroup,{role:"radiogroup","aria-label":this.i18nMessage("logicalOperators"),size:"sm",children:[(0,p.jsx)(d.Button,{active:i===s.ClauseLogic.And,onClick:()=>{this.changeAndOR(s.ClauseLogic.And)},size:"sm",children:this.i18nMessage("and")}),(0,p.jsx)(d.Button,{active:i===s.ClauseLogic.Or,onClick:()=>{this.changeAndOR(s.ClauseLogic.Or)},className:"ml-0",size:"sm",children:this.i18nMessage("or")})]})})]}),(0,p.jsx)("div",{className:"case-sensitive-container",children:this.state.supportCaseSensitive&&(0,p.jsx)(s.React.Fragment,{children:l?(0,p.jsx)(d.Button,{className:"case-sensitive-btn",type:"tertiary",icon:!0,size:"sm",title:this.i18nMessage("caseSensitive"),"aria-label":this.i18nMessage("caseSensitive"),"aria-pressed":v,disabled:g,onClick:this.toggleCaseSensitive,children:(0,p.jsx)(d.Badge,{dot:!0,color:"primary",hideBadge:!v,children:(0,p.jsx)(q,{})})}):(0,p.jsx)(s.React.Fragment,{children:m&&(0,p.jsx)(d.Tooltip,{title:this.i18nMessage("hostedDoesNotSupportCaseSensitiveQuery"),placement:"bottom",children:(0,p.jsx)("div",{children:(0,p.jsx)(d.Button,{className:"case-sensitive-btn",type:"tertiary",icon:!0,size:"sm","aria-pressed":v,disabled:!0,children:(0,p.jsx)(d.Badge,{badgeClassName:"border-0",badgeContent:(0,p.jsx)(ge,{color:"var(--sys-color-warning-main)",size:"s"}),children:(0,p.jsx)(q,{})})})})})})})})]})}}const me=(0,s.injectIntl)(ve);class xe extends s.React.PureComponent{constructor(e){super(e),this.i18nMessage=e=>this.props.intl.formatMessage({id:e,defaultMessage:d.defaultMessages[e]}),this.getDataSources=()=>{let e=[...this.props.dataSources];return this.props.expression&&(e=this.props.expression.asMutable({deep:!0}).map(e=>this.props.dataSources.find(s=>s.id===e.dataSourceId))),e},this.getGroupExpression=e=>{const{expression:s}=this.props;return s||(0,u.getDefaultGroupExpression)(e)},this.getMainFieldObject=e=>{const t=this.dataSources[0].getSchema().fields,a=Object.keys(t).filter(s=>s===e.jimuFieldName)[0];return(0,s.Immutable)(t[a])},this.onMainFieldItemChange=e=>{let t;if(e.dataSourceId!==this.state.expression[0].dataSourceId){const s=[...this.dataSources],a=s.findIndex(s=>s.id===e.dataSourceId);s.unshift(s.splice(a,1)[0]),t=(0,u.getDefaultGroupExpression)(s),this.dataSources=s,this.mainField=this.getMainFieldObject(t[0].clause)}else e.mainField?(this.mainField=e.mainField,t=(0,u.getDefaultGroupExpression)(this.dataSources,this.mainField)):(t=(0,s.Immutable)([...this.state.expression]),t=t.setIn(["0","clause","caseSensitive"],e.clause.caseSensitive));this.setState({expression:t})},this.onFieldItemChange=(e,t)=>{0===t&&(e.clause=this.state.expression[0].clause);const a=[...this.state.expression];a.splice(t,1,e),this.setState({expression:(0,s.Immutable)(a)})},this.onClauseChange=e=>{const t=Object.assign({},this.state.expression[0].asMutable({deep:!0}),{clause:e}),a=[...this.state.expression];a.splice(0,1,t),this.setState({expression:(0,s.Immutable)(a)})},this.dataSources=this.getDataSources();const t=this.getGroupExpression(this.dataSources);this.mainField=this.getMainFieldObject(t[0].clause),this.state={expression:t}}componentDidUpdate(e,s){s.expression!==this.state.expression&&this.props.onChange(this.state.expression)}render(){var e;const{className:t,style:a}=this.props,{expression:i}=this.state,l=s.dataSourceUtils.isAGOLHostedService(this.dataSources[0].url);return(0,p.jsx)("div",{className:t,children:(0,p.jsx)(d.QueryScopeContext.Provider,{value:{scope:s.QueryScope.InConfigView},children:(0,p.jsx)("div",{style:a,className:"group-sql-expression-builder",children:0===(null===(e=this.dataSources)||void 0===e?void 0:e.length)?(0,p.jsx)("div",{className:"no-data-tip",children:this.i18nMessage("noDataTip")}):(0,p.jsxs)("div",{className:"content-container d-flex",children:[(0,p.jsxs)("div",{className:"fields-container",children:[(0,p.jsx)(d.Label,{className:"fields-container-label mb-5",children:this.i18nMessage("addFields")}),(0,p.jsxs)("div",{className:"main-field w-100",children:[(0,p.jsx)(d.Label,{className:"type-label",children:this.i18nMessage("mainField")}),(0,p.jsx)(me,{dataSources:this.dataSources,dataSource:this.dataSources[0],isMainDsHosted:l,selectedFieldList:(0,s.Immutable)([i[0].clause.jimuFieldName]),logicalOperator:i[0].logicalOperator,clause:i[0].clause,mainField:this.mainField,onChange:this.onMainFieldItemChange})]}),(0,p.jsx)(d.Label,{className:"type-label",children:this.i18nMessage("fieldList")}),(0,p.jsx)("div",{className:"field-list w-100 overflow-auto",children:null==i?void 0:i.map((e,t)=>(0,p.jsx)(me,{dataSource:this.dataSources[t],isMainDsHosted:l,selectedFieldList:e.fieldList,logicalOperator:e.logicalOperator,clause:i[0].clause,mainField:this.mainField,fieldTypes:(0,s.Immutable)([this.mainField.type]),disabledFields:0===t?(0,s.Immutable)([this.mainField.jimuName]):null,onChange:e=>{this.onFieldItemChange(e,t)}},t))})]}),(0,p.jsxs)("div",{className:"clause-container flex-grow-1 pl-6",children:[(0,p.jsx)(d.Label,{className:"clause-container-label",children:this.i18nMessage("operatorAndValues")}),(0,p.jsx)(ee,{clause:i[0].clause,isHosted:l,mode:s.SqlExpressionMode.All,sizeMode:u.SqlExpressionSizeMode.Small,dataSource:this.dataSources[0],isForGroupFilter:!0,onChange:this.onClauseChange})]})]})})})})}}const fe=(0,o.withStyles)((0,s.injectIntl)(xe),"GroupSqlExpressionBuilder");var ye=function(e,s){var t={};for(var a in e)Object.prototype.hasOwnProperty.call(e,a)&&s.indexOf(a)<0&&(t[a]=e[a]);if(null!=e&&"function"==typeof Object.getOwnPropertySymbols){var i=0;for(a=Object.getOwnPropertySymbols(e);i<a.length;i++)s.indexOf(a[i])<0&&Object.prototype.propertyIsEnumerable.call(e,a[i])&&(t[a[i]]=e[a[i]])}return t};class Me extends s.React.PureComponent{constructor(e){super(e),this.externalModalStyle={maxWidth:"960px",minHeight:"548px"},this.handleToggle=e=>{var t;if(void 0===e)return void(0,s.focusElementInKeyboardMode)(null===(t=this.headerRef.parentElement)||void 0===t?void 0:t.nextSibling);this.setState({isOpen:!1});const{toggle:a,isOpen:i}=this.props;void 0!==i&&a&&a(e)},this.handleOkBtn=()=>{var e;(null===(e=this.state.expression)||void 0===e?void 0:e[0].clause.valueOptions.isValid)?this.handleToggle(!0):this.setState({isValid:!1})},this.handleCancelBtn=()=>{this.setState({isValid:!0,expression:this.props.expression}),this.handleToggle(!1)},this.onModalClose=()=>{this.props.expression!==this.state.expression&&this.props.onChange&&this.props.onChange(this.state.expression)},this.i18nMessage=e=>{const{intl:s}=this.props;return s?s.formatMessage({id:e,defaultMessage:d.defaultMessages[e]}):""},this.onChange=e=>{this.setState({isValid:!0,expression:e})},this.state={isValid:!0,isOpen:!!e.isOpen,expression:this.props.expression}}componentDidUpdate(e,s){this.props.expression!==e.expression&&this.setState({expression:this.props.expression})}render(){let{isOpen:e}=this.props;e=void 0===e?this.state.isOpen:e;const t=this.props.intl.formatMessage({id:"ok",defaultMessage:s.defaultMessages.ok}),a=this.props.intl.formatMessage({id:"cancel",defaultMessage:s.defaultMessages.cancel}),i=this.props,{expression:l}=i,r=ye(i,["expression"]);return(0,p.jsxs)(d.Modal,{size:"lg",contentClassName:"border-0 h-100",style:this.externalModalStyle,backdrop:"static",centered:!0,returnfocusafterclose:"true",onClosed:this.onModalClose,isOpen:e,toggle:()=>{this.handleToggle(void 0)},children:[(0,p.jsx)(d.ModalHeader,{tag:"h4",toggle:this.handleCancelBtn,children:(0,p.jsx)("span",{ref:e=>{this.headerRef=e},children:this.i18nMessage("sqlExpressionBuilderForGroup")})}),(0,p.jsx)(d.ModalBody,{children:(0,p.jsx)(fe,Object.assign({},r,{expression:this.state.expression,onChange:this.onChange}))}),(0,p.jsx)(d.ModalFooter,{className:"pt-0",children:(0,p.jsxs)("div",{className:"m-0 w-100 d-block",css:s.css`padding: 14px;`,children:[!this.state.isValid&&(0,p.jsxs)("div",{role:"alert","aria-live":"polite",style:{color:this.props.theme.sys.color.error.main,fontSize:this.props.theme.sys.spacing(4),marginTop:"-32px",marginBottom:"8px"},children:[(0,p.jsx)(z,{color:this.props.theme.sys.color.error.main,className:"mr-2"}),this.i18nMessage("sqlExprIncomplete")]}),(0,p.jsxs)("div",{className:"d-flex",children:[(0,p.jsx)(d.Button,{"aria-label":t,type:"primary",onClick:this.handleOkBtn,className:"ml-auto mr-2",style:{minWidth:"76px"},children:t}),(0,p.jsx)(d.Button,{"aria-label":a,type:"secondary",onClick:this.handleCancelBtn,style:{minWidth:"76px"},children:a})]})]})})]})}}const be=(0,o.withTheme)((0,s.injectIntl)(Me));(0,o.registerStyles)("jimu-ui/advanced/sql-expression-builder/",e)})(),h})())}}});