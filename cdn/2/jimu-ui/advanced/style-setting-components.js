System.register(["jimu-core","jimu-core/emotion","jimu-layouts/layout-runtime","jimu-theme","jimu-ui","jimu-ui/advanced/resource-selector","jimu-ui/advanced/setting-components","jimu-ui/basic/color-picker"],function(e,t){var i={},s={},l={},n={},o={},a={},r={},c={};return{setters:[function(e){i.AnimationDirection=e.AnimationDirection,i.AnimationEffectType=e.AnimationEffectType,i.AnimationPlayMode=e.AnimationPlayMode,i.AnimationStartMode=e.AnimationStartMode,i.AnimationTriggerType=e.AnimationTriggerType,i.AnimationType=e.AnimationType,i.CONSTANTS=e.CONSTANTS,i.FixedPosition=e.FixedPosition,i.HoverType=e.HoverType,i.Immutable=e.Immutable,i.LayoutItemType=e.LayoutItemType,i.ParentAnimationMode=e.ParentAnimationMode,i.React=e.React,i.ReactRedux=e.ReactRedux,i.TransitionDirection=e.TransitionDirection,i.TransitionType=e.TransitionType,i.classNames=e.classNames,i.css=e.css,i.defaultMessages=e.defaultMessages,i.getAppStore=e.getAppStore,i.hooks=e.hooks,i.injectIntl=e.injectIntl,i.lodash=e.lodash,i.polished=e.polished,i.useIntl=e.useIntl,i.utils=e.utils},function(e){s.Fragment=e.Fragment,s.jsx=e.jsx,s.jsxs=e.jsxs},function(e){l.LayoutItemSizeModes=e.LayoutItemSizeModes,l.utils=e.utils},function(e){n.DefaultThemeFonts=e.DefaultThemeFonts,n.Theme2GlobalStyleClassName=e.Theme2GlobalStyleClassName,n.colorUtils=e.colorUtils,n.getAppThemeVariables=e.getAppThemeVariables,n.getTheme2=e.getTheme2,n.getTheme2Module=e.getTheme2Module,n.mapping=e.mapping,n.registerStyles=e.registerStyles,n.styled=e.styled,n.useTheme=e.useTheme,n.useTheme2=e.useTheme2,n.withStyles=e.withStyles},function(e){o.AdvancedButtonGroup=e.AdvancedButtonGroup,o.BorderSides=e.BorderSides,o.Button=e.Button,o.ButtonGroup=e.ButtonGroup,o.Collapse=e.Collapse,o.DistanceUnits=e.DistanceUnits,o.Dropdown=e.Dropdown,o.DropdownButton=e.DropdownButton,o.DropdownItem=e.DropdownItem,o.DropdownMenu=e.DropdownMenu,o.EsriSimpleLineSymbolStyle=e.EsriSimpleLineSymbolStyle,o.FillType=e.FillType,o.FontFamilyValue=e.FontFamilyValue,o.Icon=e.Icon,o.InputGroup=e.InputGroup,o.NormalLineType=e.NormalLineType,o.NumericInput=e.NumericInput,o.Option=e.Option,o.Select=e.Select,o.Sides=e.Sides,o.Tab=e.Tab,o.Tabs=e.Tabs,o.TextAlignValue=e.TextAlignValue,o.Tooltip=e.Tooltip,o.defaultMessages=e.defaultMessages,o.hooks=e.hooks,o.styleUtils=e.styleUtils,o.utils=e.utils},function(e){a.IconPicker=e.IconPicker,a.ImageSelector=e.ImageSelector},function(e){r.CollapsableResetPanel=e.CollapsableResetPanel,r.SettingRow=e.SettingRow,r.SettingSection=e.SettingSection,r.SidePopper=e.SidePopper},function(e){c.ColorPicker=e.ColorPicker,c.ThemeColorPicker=e.ThemeColorPicker}],execute:function(){e((()=>{var e={6983(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" fill-rule="evenodd" d="M16 2.443 5.851 14 0 8.115l1.45-1.538 4.31 4.334L14.463 1z" clip-rule="evenodd"></path></svg>'},82809(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" d="m6.036 12.157 8.01-8.01a.5.5 0 1 1 .707.707l-8.01 8.01a1 1 0 0 1-1.415 0L1.146 8.682a.5.5 0 1 1 .708-.707z"></path></svg>'},15495(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#c5c5c5" fill-rule="evenodd" d="M13 3h-2v2h2zm-3-1v4h4V2zm-7 9h2v2H3zm-1 3v-4h4v4zm9-3h2v2h-2zm-1 3v-4h4v4zM3 3h2v2H3zM2 6V2h4v4z" clip-rule="evenodd"></path></svg>'},7351(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" fill-rule="evenodd" d="M10.373 5.57 8 .5 5.625 5.57 0 6.23l4.158 3.792L3.056 15.5 8 12.773l4.944 2.727-1.103-5.478L16 6.229zM8 2.857l1.705 3.641 4.002.469-2.957 2.697.788 3.918L8 11.631l-3.539 1.951.79-3.918-2.959-2.697 4.002-.469z" clip-rule="evenodd"></path></svg>'},51585(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" d="M7.5 1c.291 0 .527.231.527.516v11.508L11.6 9.527a.535.535 0 0 1 .746 0 .51.51 0 0 1 0 .73L7.5 15l-4.846-4.743a.51.51 0 0 1 0-.73.535.535 0 0 1 .746 0l3.573 3.497V1.516c0-.285.236-.516.527-.516"></path></svg>'},86106(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" d="M15 7.5a.52.52 0 0 1-.516.527H2.976L6.473 11.6a.535.535 0 0 1 0 .746.51.51 0 0 1-.73 0L1 7.5l4.743-4.846a.51.51 0 0 1 .73 0 .535.535 0 0 1 0 .746L2.976 6.973h11.508c.285 0 .516.236.516.527"></path></svg>'},40977(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" d="M1 7.5c0-.291.231-.527.516-.527h11.508L9.527 3.4a.535.535 0 0 1 0-.746.51.51 0 0 1 .73 0L15 7.5l-4.743 4.846a.51.51 0 0 1-.73 0 .535.535 0 0 1 0-.746l3.497-3.573H1.516A.52.52 0 0 1 1 7.5"></path></svg>'},77118(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" d="M7.5 15a.52.52 0 0 1-.527-.516V2.976L3.4 6.473a.535.535 0 0 1-.746 0 .51.51 0 0 1 0-.73L7.5 1l4.846 4.743a.51.51 0 0 1 0 .73.535.535 0 0 1-.746 0L8.027 2.976v11.508A.52.52 0 0 1 7.5 15"></path></svg>'},52245(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" fill-rule="evenodd" d="M2.146 4.653a.485.485 0 0 1 .708 0L8 10.24l5.146-5.587a.485.485 0 0 1 .708 0 .54.54 0 0 1 0 .738l-5.5 5.956a.485.485 0 0 1-.708 0l-5.5-5.956a.54.54 0 0 1 0-.738" clip-rule="evenodd"></path></svg>'},40392(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" fill-rule="evenodd" d="M4 10.293.646 13.647l.708.707 13-13-.707-.708-3.045 3.045A3.25 3.25 0 0 0 7.75 2H5a1 1 0 0 0-1 1zm1-1 .793-.793H5zM6.793 7.5l3.058-3.058A2.25 2.25 0 0 0 7.75 3H5v4.5zM5 14a1 1 0 0 1-.958-.713L5 12.328V13h4.75a2.25 2.25 0 0 0 0-4.5h-.922l1.86-1.86a3.3 3.3 0 0 1-.609.876A3.25 3.25 0 0 1 9.75 14z" clip-rule="evenodd"></path></svg>'},88073(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" fill-rule="evenodd" d="M4 3a1 1 0 0 1 1-1h2.75a3.25 3.25 0 0 1 2.33 5.516A3.25 3.25 0 0 1 9.75 14H5a1 1 0 0 1-1-1V3m1 4.5h2.75a2.25 2.25 0 0 0 0-4.5H5zm0 1V13h4.75a2.25 2.25 0 0 0 0-4.5H5" clip-rule="evenodd"></path></svg>'},73051(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" fill-rule="evenodd" d="M7.802 6.491.646 13.647l.708.707 13-13-.707-.708L12 2.293V2H6v1h2.5zm1.25-1.25L11.293 3H9.5z" clip-rule="evenodd"></path><path fill="#000" d="M4 14v-.672L4.328 13H6.5l.543-2.714 1.25-1.25L7.5 13H10v1z"></path></svg>'},44616(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" fill-rule="evenodd" d="M6 2.5a.5.5 0 0 1 .5-.5h5a.5.5 0 0 1 0 1h-2l-2 10h2a.5.5 0 0 1 0 1h-5a.5.5 0 0 1 0-1h2l2-10h-2a.5.5 0 0 1-.5-.5" clip-rule="evenodd"></path></svg>'},30717(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" fill-rule="evenodd" d="M7.5 0A3.5 3.5 0 0 1 11 3.5V6h1a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h1V3.5A3.5 3.5 0 0 1 7.5 0M5 6h5V3.5a2.5 2.5 0 0 0-2.336-2.495L7.5 1a2.5 2.5 0 0 0-2.495 2.336L5 3.5zm6 1H3v8h9V7zm-3.5 5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3" clip-rule="evenodd"></path></svg>'},7734(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" fill-rule="evenodd" d="m2 1 12 7-12 7zm9.983 6.999L3 2.723v10.553z" clip-rule="evenodd"></path></svg>'},88385(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" fill-rule="evenodd" d="M6.293 8 .646 13.647l.708.707 13-13-.707-.708L11 3.293V2.02a.02.02 0 0 0-.02-.02H8a3 3 0 0 0-2.829 4l1.097.001A2 2 0 0 1 8 3h2v.5a.5.5 0 0 0 .325.468L7.293 7H3.5a.5.5 0 0 0 0 1zM12.5 8H9.328l1-1H12.5a.5.5 0 0 1 0 1M5 12.5q.002-.122.053-.225l.222-.222A.5.5 0 0 1 6 12.5v.499L9 13c1.105 0 2-1.12 2-2.5a2.96 2.96 0 0 0-.311-1.34L10.599 9h1.112c.185.456.289.964.289 1.501 0 1.866-1.252 3.392-2.83 3.495L9 14H6a1 1 0 0 1-1-1z" clip-rule="evenodd"></path></svg>'},34558(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" fill-rule="evenodd" d="M11 2.02a.02.02 0 0 0-.02-.02H8a3 3 0 0 0-2.829 4l1.097.001A2 2 0 0 1 8 3h2v.5a.5.5 0 0 0 1 0zM12.5 7a.5.5 0 0 1 0 1h-9a.5.5 0 0 1 0-1zm-1.9 1.999h1.111c.185.456.289.964.289 1.501 0 1.866-1.252 3.392-2.83 3.495L9 14H6a1 1 0 0 1-1-1v-.5a.5.5 0 0 1 1 0v.499L9 13c1.105 0 2-1.12 2-2.5a2.96 2.96 0 0 0-.311-1.34z" clip-rule="evenodd"></path></svg>'},30073(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" fill-rule="evenodd" d="M5.5 3a.5.5 0 0 0 0 1h5a.5.5 0 0 0 0-1zm0 6a.5.5 0 0 0 0 1h5a.5.5 0 0 0 0-1zM2 6.5a.5.5 0 0 1 .5-.5h11a.5.5 0 0 1 0 1h-11a.5.5 0 0 1-.5-.5m.5 5.5a.5.5 0 0 0 0 1h11a.5.5 0 0 0 0-1z" clip-rule="evenodd"></path></svg>'},85010(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" fill-rule="evenodd" d="M2.5 3a.5.5 0 0 0 0 1h11a.5.5 0 0 0 0-1zm0 6a.5.5 0 0 0 0 1h11a.5.5 0 0 0 0-1zM2 6.5a.5.5 0 0 1 .5-.5h11a.5.5 0 0 1 0 1h-11a.5.5 0 0 1-.5-.5m.5 5.5a.5.5 0 0 0 0 1h11a.5.5 0 0 0 0-1z" clip-rule="evenodd"></path></svg>'},79889(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" fill-rule="evenodd" d="M9.5 3h-7a.5.5 0 0 0 0 1h7a.5.5 0 0 0 0-1m-7 3h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1 0-1m6 3h-6a.5.5 0 0 0 0 1h6a.5.5 0 0 0 0-1m5 3h-11a.5.5 0 0 0 0 1h11a.5.5 0 0 0 0-1" clip-rule="evenodd"></path></svg>'},50652(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" fill-rule="evenodd" d="M6.5 3a.5.5 0 0 0 0 1h7a.5.5 0 0 0 0-1zm1 6a.5.5 0 0 0 0 1h6a.5.5 0 0 0 0-1zM4 6.5a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1-.5-.5M2.5 12a.5.5 0 0 0 0 1h11a.5.5 0 0 0 0-1z" clip-rule="evenodd"></path></svg>'},24447(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" fill-rule="evenodd" d="m4.84 10.453-3.194 3.194.708.707 13-13-.707-.708L12 3.293V2.5a.5.5 0 0 0-1 0v1.793L5.555 9.738A3 3 0 0 1 5 8V2.5a.5.5 0 0 0-1 0V8c0 .924.314 1.776.84 2.453M8 12c-.498 0-.975-.091-1.414-.257l.804-.805q.296.061.61.062a3 3 0 0 0 3-3v-.672l1-1V8a4 4 0 0 1-4 4m-3.5 2a.5.5 0 0 1-.149-.023L5.328 13H11.5a.5.5 0 0 1 0 1z" clip-rule="evenodd"></path></svg>'},9932(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" fill-rule="evenodd" d="M5 2.5a.5.5 0 0 0-1 0V8a4 4 0 0 0 8 0V2.5a.5.5 0 0 0-1 0V8a3 3 0 0 1-6 0zm7 11a.5.5 0 0 0-.5-.5h-7a.5.5 0 0 0 0 1h7a.5.5 0 0 0 .5-.5" clip-rule="evenodd"></path></svg>'},6708(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" fill-rule="evenodd" d="M16 3.5a3.5 3.5 0 1 0-7 0V6H3a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h9a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1h-2V3.5l.005-.164A2.5 2.5 0 0 1 12.5 1l.164.005A2.5 2.5 0 0 1 15 3.5a.5.5 0 0 0 1 0M9 7H3v8h9V7H9m-1.5 5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3" clip-rule="evenodd"></path></svg>'},9016(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" fill-rule="evenodd" d="M8.829 2.535a.909.909 0 0 0-1.657 0L2.291 13.356a.456.456 0 0 0 .831.377L4.818 10h6.365l1.696 3.733a.456.456 0 0 0 .831-.377zM5.272 9 8 3l2.729 6z" clip-rule="evenodd"></path></svg>'},93778(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" d="M8.5 11.5h1a.5.5 0 0 1 0 1h-3a.5.5 0 0 1 0-1h1V8H7a.5.5 0 0 1 0-1h1.5zM8 3.5a1 1 0 1 1 0 2 1 1 0 0 1 0-2"></path><path fill="#000" fill-rule="evenodd" d="M8 1a7 7 0 1 1 0 14A7 7 0 0 1 8 1m0 1a6 6 0 1 0 0 12A6 6 0 0 0 8 2" clip-rule="evenodd"></path></svg>'},60790(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" d="M7.118 1.654a1 1 0 0 1 1.764 0l6.334 11.875A1 1 0 0 1 14.333 15H1.666a1 1 0 0 1-.881-1.47zM1.666 14h12.667L8 2.125zM8 10.875a1 1 0 1 1 0 2 1 1 0 0 1 0-2m0-6c.536 0 .954.463.9.995l-.35 3.508a.552.552 0 0 1-1.1 0L7.1 5.87A.906.906 0 0 1 8 4.875"></path></svg>'},51163(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 46 1"><path fill="#fff" fill-rule="evenodd" d="M0 0h5v1H0zm10 0h5v1h-5zm15 0h-5v1h5zm5 0h5v1h-5zm16 0h-6v1h6zM7 0h1v1H7zm11 0h-1v1h1zm9 0h1v1h-1zm11 0h-1v1h1z" clip-rule="evenodd"></path></svg>'},59161(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 46 1"><path fill="#fff" fill-rule="evenodd" d="M5 0H0v1h5zm13 0h-5v1h5zm8 0h5v1h-5zm20 0h-7v1h7zM7 0h1v1H7zm14 0h-1v1h1zm12 0h1v1h-1zM11 0h-1v1h1zm12 0h1v1h-1zm14 0h-1v1h1z" clip-rule="evenodd"></path></svg>'},50924(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 46 1"><path fill="#fff" d="M0 1h3V0H0zM6 1h3V0H6zM15 1h-3V0h3zM18 1h3V0h-3zM27 1h-3V0h3zM30 1h3V0h-3zM39 1h-3V0h3zM42 1h4V0h-4z"></path></svg>'},93557(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 46 1"><path fill="#fff" fill-rule="evenodd" d="M0 1h1V0H0zm6 0h1V0H6zm7 0h-1V0h1zm5 0h1V0h-1zm7 0h-1V0h1zm5 0h1V0h-1zm7 0h-1V0h1zM3 1h1V0H3zm7 0H9V0h1zm5 0h1V0h-1zm7 0h-1V0h1zm5 0h1V0h-1zm7 0h-1V0h1zm5 0h1V0h-1zm4 0h-1V0h1zm2 0h1V0h-1z" clip-rule="evenodd"></path></svg>'},50064(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 46 4"><path fill="#fff" d="M0 1h46V0H0zM0 4h46V3H0z"></path></svg>'},61146(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 46 1"><path fill="#fff" fill-rule="evenodd" d="M46 1H0V0h46z" clip-rule="evenodd"></path></svg>'},24548(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 12"><path fill="#000" fill-rule="nonzero" d="M6 0a6 6 0 1 1 0 12A6 6 0 0 1 6 0m0 2a4 4 0 1 0 0 8 4 4 0 0 0 0-8"></path></svg>'},75631(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path fill="#000" fill-rule="nonzero" d="m10 0 10 10-10 10L0 10z"></path></svg>'},72197(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 6 6"><circle cx="1104" cy="1049" r="3" fill="#000" fill-rule="nonzero" transform="translate(-1101 -1046)"></circle></svg>'},90436(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path fill="#000" fill-rule="nonzero" d="M10 0c5.523 0 10 4.477 10 10s-4.477 10-10 10S0 15.523 0 10 4.477 0 10 0m0 2a8 8 0 1 0 0 16 8 8 0 0 0 0-16m0 2a6 6 0 1 1 0 12 6 6 0 0 1 0-12"></path></svg>'},32601(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 4"><rect width="8" height="4" x="1103" y="1123" fill="#000" fill-rule="nonzero" rx="2" transform="translate(-1103 -1123)"></rect></svg>'},23326(e){e.exports="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iOTIiIGhlaWdodD0iNzIiIHZpZXdCb3g9IjAgMCA5MiA3MiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4NCjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBkPSJNNDYgNDhMMzEuODkzMiA1NS40MTY0TDM0LjU4NzMgMzkuNzA4MkwyMy4xNzQ2IDI4LjU4MzZMMzguOTQ2NiAyNi4yOTE4TDQ2IDEyTDUzLjA1MzQgMjYuMjkxOEw2OC44MjU0IDI4LjU4MzZMNTcuNDEyNyAzOS43MDgyTDYwLjEwNjggNTUuNDE2NEw0NiA0OFoiIGZpbGw9InVybCgjcGFpbnQwX2xpbmVhcl8xXzI5OTApIi8+DQo8ZGVmcz4NCjxsaW5lYXJHcmFkaWVudCBpZD0icGFpbnQwX2xpbmVhcl8xXzI5OTAiIHgxPSI2Ny43MjQ5IiB5MT0iMTcuMzMxMyIgeDI9IjM3Ljc5NTEiIHkyPSIxNy4zMzEzIiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+DQo8c3RvcCBzdG9wLWNvbG9yPSIjNkE2QTZBIi8+DQo8c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiMyODI4MjgiLz4NCjwvbGluZWFyR3JhZGllbnQ+DQo8L2RlZnM+DQo8L3N2Zz4NCg=="},8371(e){e.exports="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iOTIiIGhlaWdodD0iNzIiIHZpZXdCb3g9IjAgMCA5MiA3MiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4NCjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBkPSJNNDYgNDhMMzEuODkzMiA1NS40MTY0TDM0LjU4NzMgMzkuNzA4MkwyMy4xNzQ2IDI4LjU4MzZMMzguOTQ2NiAyNi4yOTE4TDQ2IDEyTDUzLjA1MzQgMjYuMjkxOEw2OC44MjU0IDI4LjU4MzZMNTcuNDEyNyAzOS43MDgyTDYwLjEwNjggNTUuNDE2NEw0NiA0OFoiIGZpbGw9InVybCgjcGFpbnQwX2xpbmVhcl8xXzMwMTYpIi8+DQo8cmVjdCB4PSI1MyIgeT0iNTQiIHdpZHRoPSI4IiBoZWlnaHQ9IjIiIHRyYW5zZm9ybT0icm90YXRlKDkwIDUzIDU0KSIgZmlsbD0idXJsKCNwYWludDFfbGluZWFyXzFfMzAxNikiLz4NCjxyZWN0IHg9IjQxIiB5PSI1NCIgd2lkdGg9IjgiIGhlaWdodD0iMiIgdHJhbnNmb3JtPSJyb3RhdGUoOTAgNDEgNTQpIiBmaWxsPSJ1cmwoI3BhaW50Ml9saW5lYXJfMV8zMDE2KSIvPg0KPHJlY3QgeD0iNDciIHk9IjUxLjUiIHdpZHRoPSIxMSIgaGVpZ2h0PSIyIiB0cmFuc2Zvcm09InJvdGF0ZSg5MCA0NyA1MS41KSIgZmlsbD0idXJsKCNwYWludDNfbGluZWFyXzFfMzAxNikiLz4NCjxkZWZzPg0KPGxpbmVhckdyYWRpZW50IGlkPSJwYWludDBfbGluZWFyXzFfMzAxNiIgeDE9IjU4LjA3NjMiIHkxPSI1Ni4xODk4IiB4Mj0iNTguMDc2MyIgeTI9IjMyLjAzNzIiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj4NCjxzdG9wIHN0b3AtY29sb3I9IiM2QTZBNkEiLz4NCjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzI4MjgyOCIvPg0KPC9saW5lYXJHcmFkaWVudD4NCjxsaW5lYXJHcmFkaWVudCBpZD0icGFpbnQxX2xpbmVhcl8xXzMwMTYiIHgxPSI1MyIgeTE9IjU2IiB4Mj0iNjEiIHkyPSI1NiIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPg0KPHN0b3Agc3RvcC1jb2xvcj0iIzZBNkE2QSIvPg0KPHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjNkE2QTZBIiBzdG9wLW9wYWNpdHk9IjAuMDEiLz4NCjwvbGluZWFyR3JhZGllbnQ+DQo8bGluZWFyR3JhZGllbnQgaWQ9InBhaW50Ml9saW5lYXJfMV8zMDE2IiB4MT0iNDEiIHkxPSI1NiIgeDI9IjQ5IiB5Mj0iNTYiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj4NCjxzdG9wIHN0b3AtY29sb3I9IiM2QTZBNkEiLz4NCjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzZBNkE2QSIgc3RvcC1vcGFjaXR5PSIwLjAxIi8+DQo8L2xpbmVhckdyYWRpZW50Pg0KPGxpbmVhckdyYWRpZW50IGlkPSJwYWludDNfbGluZWFyXzFfMzAxNiIgeDE9IjQ3IiB5MT0iNTMuNSIgeDI9IjU4IiB5Mj0iNTMuNSIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPg0KPHN0b3Agc3RvcC1jb2xvcj0iIzZBNkE2QSIvPg0KPHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjNkE2QTZBIiBzdG9wLW9wYWNpdHk9IjAuMDEiLz4NCjwvbGluZWFyR3JhZGllbnQ+DQo8L2RlZnM+DQo8L3N2Zz4NCg=="},58362(e){e.exports="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iOTIiIGhlaWdodD0iNzIiIHZpZXdCb3g9IjAgMCA5MiA3MiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4NCjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBkPSJNNDcgNDhMMzIuODkzMiA1NS40MTY0TDM1LjU4NzMgMzkuNzA4MkwyNC4xNzQ2IDI4LjU4MzZMMzkuOTQ2NiAyNi4yOTE4TDQ3IDEyTDU0LjA1MzQgMjYuMjkxOEw2OS44MjU0IDI4LjU4MzZMNTguNDEyNyAzOS43MDgyTDYxLjEwNjggNTUuNDE2NEw0NyA0OFoiIGZpbGw9IiM2QTZBNkEiLz4NCjxyZWN0IHg9IjIxIiB5PSIxNiIgd2lkdGg9IjIwIiBoZWlnaHQ9IjIiIGZpbGw9InVybCgjcGFpbnQwX2xpbmVhcl8xXzMwMDYpIi8+DQo8cmVjdCB4PSIyMSIgeT0iMjIiIHdpZHRoPSIxNyIgaGVpZ2h0PSIyIiBmaWxsPSJ1cmwoI3BhaW50MV9saW5lYXJfMV8zMDA2KSIvPg0KPHJlY3QgeD0iMjEiIHk9IjM2IiB3aWR0aD0iOSIgaGVpZ2h0PSIyIiBmaWxsPSJ1cmwoI3BhaW50Ml9saW5lYXJfMV8zMDA2KSIvPg0KPHJlY3QgeD0iMjEiIHk9IjQ4IiB3aWR0aD0iOSIgaGVpZ2h0PSIyIiBmaWxsPSJ1cmwoI3BhaW50M19saW5lYXJfMV8zMDA2KSIvPg0KPHJlY3QgeD0iMjEiIHk9IjQyIiB3aWR0aD0iMTIiIGhlaWdodD0iMiIgZmlsbD0idXJsKCNwYWludDRfbGluZWFyXzFfMzAwNikiLz4NCjxkZWZzPg0KPGxpbmVhckdyYWRpZW50IGlkPSJwYWludDBfbGluZWFyXzFfMzAwNiIgeDE9IjIxIiB5MT0iMTgiIHgyPSI0MSIgeTI9IjE4IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+DQo8c3RvcCBzdG9wLWNvbG9yPSIjNkE2QTZBIiBzdG9wLW9wYWNpdHk9IjAuMDEiLz4NCjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzZBNkE2QSIvPg0KPC9saW5lYXJHcmFkaWVudD4NCjxsaW5lYXJHcmFkaWVudCBpZD0icGFpbnQxX2xpbmVhcl8xXzMwMDYiIHgxPSIyMSIgeTE9IjI0IiB4Mj0iMzgiIHkyPSIyNCIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPg0KPHN0b3Agc3RvcC1jb2xvcj0iIzZBNkE2QSIgc3RvcC1vcGFjaXR5PSIwLjAxIi8+DQo8c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiM2QTZBNkEiLz4NCjwvbGluZWFyR3JhZGllbnQ+DQo8bGluZWFyR3JhZGllbnQgaWQ9InBhaW50Ml9saW5lYXJfMV8zMDA2IiB4MT0iMjEiIHkxPSIzOCIgeDI9IjMwIiB5Mj0iMzgiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj4NCjxzdG9wIHN0b3AtY29sb3I9IiM2QTZBNkEiIHN0b3Atb3BhY2l0eT0iMC4wMSIvPg0KPHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjNkE2QTZBIi8+DQo8L2xpbmVhckdyYWRpZW50Pg0KPGxpbmVhckdyYWRpZW50IGlkPSJwYWludDNfbGluZWFyXzFfMzAwNiIgeDE9IjIxIiB5MT0iNTAiIHgyPSIzMCIgeTI9IjUwIiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+DQo8c3RvcCBzdG9wLWNvbG9yPSIjNkE2QTZBIiBzdG9wLW9wYWNpdHk9IjAuMDEiLz4NCjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzZBNkE2QSIvPg0KPC9saW5lYXJHcmFkaWVudD4NCjxsaW5lYXJHcmFkaWVudCBpZD0icGFpbnQ0X2xpbmVhcl8xXzMwMDYiIHgxPSIyMSIgeTE9IjQ0IiB4Mj0iMzMiIHkyPSI0NCIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPg0KPHN0b3Agc3RvcC1jb2xvcj0iIzZBNkE2QSIgc3RvcC1vcGFjaXR5PSIwLjAxIi8+DQo8c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiM2QTZBNkEiLz4NCjwvbGluZWFyR3JhZGllbnQ+DQo8L2RlZnM+DQo8L3N2Zz4NCg=="},13138(e){e.exports="data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4NCjxzdmcgd2lkdGg9IjkycHgiIGhlaWdodD0iNzJweCIgdmlld0JveD0iMCAwIDkyIDcyIiB2ZXJzaW9uPSIxLjEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPg0KICAgIDx0aXRsZT5pY29uX2FuaW1hdGlvbl9pbl9ub25lPC90aXRsZT4NCiAgICA8ZyBzdHJva2U9Im5vbmUiIHN0cm9rZS13aWR0aD0iMSIgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIj4NCiAgICAgICAgPGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTk0MS4wMDAwMDAsIC0xOTIuMDAwMDAwKSI+DQogICAgICAgICAgICA8ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSg5MTcuMDAwMDAwLCA1Mi4wMDAwMDApIj4NCiAgICAgICAgICAgICAgICA8ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgyNC4wMDAwMDAsIDE0MC4wMDAwMDApIj4NCiAgICAgICAgICAgICAgICAgICAgPHJlY3QgZmlsbC1ydWxlPSJub256ZXJvIiB4PSIwIiB5PSIwIiB3aWR0aD0iOTIiIGhlaWdodD0iNzIiPjwvcmVjdD4NCiAgICAgICAgICAgICAgICAgICAgPHBvbHlnb24gZmlsbD0iIzZBNkE2QSIgcG9pbnRzPSI0NiA0OCAzMS44OTMxNTM5IDU1LjQxNjQwNzkgMzQuNTg3MzIxOCAzOS43MDgyMDM5IDIzLjE3NDY0MzYgMjguNTgzNTkyMSAzOC45NDY1NzcgMjYuMjkxNzk2MSA0NiAxMiA1My4wNTM0MjMgMjYuMjkxNzk2MSA2OC44MjUzNTY0IDI4LjU4MzU5MjEgNTcuNDEyNjc4MiAzOS43MDgyMDM5IDYwLjEwNjg0NjEgNTUuNDE2NDA3OSI+PC9wb2x5Z29uPg0KICAgICAgICAgICAgICAgIDwvZz4NCiAgICAgICAgICAgIDwvZz4NCiAgICAgICAgPC9nPg0KICAgIDwvZz4NCjwvc3ZnPg=="},81028(e){e.exports="data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4NCjxzdmcgd2lkdGg9IjkycHgiIGhlaWdodD0iNzJweCIgdmlld0JveD0iMCAwIDkyIDcyIiB2ZXJzaW9uPSIxLjEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPg0KICAgIDx0aXRsZT5pY29uX2FuaW1hdGlvbl9pbl9zcGluPC90aXRsZT4NCiAgICA8ZyBzdHJva2U9Im5vbmUiIHN0cm9rZS13aWR0aD0iMSIgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIj4NCiAgICAgICAgPGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTEwNjEuMDAwMDAwLCAtNTUyLjAwMDAwMCkiPg0KICAgICAgICAgICAgPGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoOTE3LjAwMDAwMCwgNTIuMDAwMDAwKSI+DQogICAgICAgICAgICAgICAgPGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTQ0LjAwMDAwMCwgNTAwLjAwMDAwMCkiPg0KICAgICAgICAgICAgICAgICAgICA8cmVjdCBmaWxsLXJ1bGU9Im5vbnplcm8iIHg9IjAiIHk9IjAiIHdpZHRoPSI5MiIgaGVpZ2h0PSI3MiI+PC9yZWN0Pg0KICAgICAgICAgICAgICAgICAgICA8cGF0aCBkPSJNNDUuNjY2NjY2NywxMyBMNTIuNzIwMDg5NywyNy4yOTE3OTYxIEw2OC40OTIwMjMxLDI5LjU4MzU5MjEgTDU3LjA3OTM0NDksNDAuNzA4MjAzOSBMNTkuNzczNTEyNyw1Ni40MTY0MDc5IEw0NS42NjY2NjY3LDQ5IEwzMS41NTk4MjA2LDU2LjQxNjQwNzkgTDM0LjI1Mzk4ODUsNDAuNzA4MjAzOSBMMjIuODQxMzEwMywyOS41ODM1OTIxIEwzOC42MTMyNDM2LDI3LjI5MTc5NjEgTDQ1LjY2NjY2NjcsMTMgWiBNNzYuNjY2NjY2NywyMy42NjY2NjY3IEw3Ni42NjY2NjY3LDI1IEw3My4wODkzMzMzLDI1IEM3My41MjUzMzMzLDI1LjMzMzMzMzMgNzQuMDg0LDI1Ljc2NjY2NjcgNzQuMzkxMzMzMywyNi4wNDY2NjY3IEM3NS44MjgsMjcuMzU2NjY2NyA3Ni42NjY2NjY3LDI4Ljg0MTMzMzMgNzYuNjY2NjY2NywzMC42NjY2NjY3IEM3Ni42NjY2NjY3LDM0LjkyNjY2NjcgNzMuNzI1MzMzMywzNyA3MCwzNyBMNzAsMzUuNjY2NjY2NyBDNzMuMDY4NjY2NywzNS42NjY2NjY3IDc1LjMzMzMzMzMsMzQuMDcgNzUuMzMzMzMzMywzMC42NjY2NjY3IEM3NS4zMzMzMzMzLDI5LjI3MjY2NjcgNzQuNjc4LDI4LjExMiA3My40OTMzMzMzLDI3LjAzMzMzMzMgQzczLjE4NCwyNi43NTA2NjY3IDcyLjQ3ODY2NjcsMjYuMjEzMzMzMyA3MiwyNS44NDUzMzMzIEw3MiwyOS42NjY2NjY3IEw3MC42NjY2NjY3LDI5LjY2NjY2NjcgTDcwLjY2NjY2NjcsMjMuNjY2NjY2NyBMNzYuNjY2NjY2NywyMy42NjY2NjY3IFogTTE5LDIzLjY2NjY2NjcgTDE5LDI1IEMxNS45MzEzMzMzLDI1IDEzLjY2NjY2NjcsMjYuNTk2NjY2NyAxMy42NjY2NjY3LDMwIEMxMy42NjY2NjY3LDMxLjM5NCAxNC4zMjIsMzIuNTU0NjY2NyAxNS41MDY2NjY3LDMzLjYzMzMzMzMgQzE1LjgxNiwzMy45MTYgMTYuNTIxMzMzMywzNC40NTMzMzMzIDE3LDM0LjgyMTMzMzMgTDE3LDMxIEwxOC4zMzMzMzMzLDMxIEwxOC4zMzMzMzMzLDM3IEwxMi4zMzMzMzMzLDM3IEwxMi4zMzMzMzMzLDM1LjY2NjY2NjcgTDE1LjkxMDY2NjcsMzUuNjY2NjY2NyBDMTUuNDc0NjY2NywzNS4zMzMzMzMzIDE0LjkxNiwzNC45IDE0LjYwODY2NjcsMzQuNjIgQzEzLjE3MiwzMy4zMSAxMi4zMzMzMzMzLDMxLjgyNTMzMzMgMTIuMzMzMzMzMywzMCBDMTIuMzMzMzMzMywyNS43NCAxNS4yNzQ2NjY3LDIzLjY2NjY2NjcgMTksMjMuNjY2NjY2NyBaIE00MC4zMzMzMzMzLDQgTDQwLjMzMzMzMzMsNy41NzczMzMzMyBDNDAuNjY2NjY2Nyw3LjE0MTMzMzMzIDQxLjEsNi41ODI2NjY2NiA0MS4zOCw2LjI3NTMzMzMzIEM0Mi42OSw0LjgzODY2NjY3IDQ0LjE3NDY2NjcsNCA0Niw0IEM1MC4yNiw0IDUyLjMzMzMzMzMsNi45NDEzMzMzMyA1Mi4zMzMzMzMzLDEwLjY2NjY2NjcgTDUxLDEwLjY2NjY2NjcgQzUxLDcuNTk4IDQ5LjQwMzMzMzMsNS4zMzMzMzMzNCA0Niw1LjMzMzMzMzMzIEM0NC42MDYsNS4zMzMzMzMzMyA0My40NDUzMzMzLDUuOTg4NjY2NjYgNDIuMzY2NjY2Nyw3LjE3MzMzMzMzIEM0Mi4wODQsNy40ODI2NjY2NiA0MS41NDY2NjY3LDguMTg4IDQxLjE3ODY2NjcsOC42NjY2NjY2NyBMNDUsOC42NjY2NjY2NyBMNDUsMTAgTDM5LDEwIEwzOSw0IEw0MC4zMzMzMzMzLDQgWiIgZmlsbD0iIzZBNkE2QSI+PC9wYXRoPg0KICAgICAgICAgICAgICAgIDwvZz4NCiAgICAgICAgICAgIDwvZz4NCiAgICAgICAgPC9nPg0KICAgIDwvZz4NCjwvc3ZnPg=="},33949(e){e.exports="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iOTIiIGhlaWdodD0iNzIiIHZpZXdCb3g9IjAgMCA5MiA3MiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4NCjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBkPSJNNDYgNDhMMzEuODkzMiA1NS40MTY0TDM0LjU4NzMgMzkuNzA4MkwyMy4xNzQ2IDI4LjU4MzZMMzguOTQ2NiAyNi4yOTE4TDQ2IDEyTDUzLjA1MzQgMjYuMjkxOEw2OC44MjU0IDI4LjU4MzZMNTcuNDEyNyAzOS43MDgyTDYwLjEwNjggNTUuNDE2NEw0NiA0OFoiIGZpbGw9InVybCgjcGFpbnQwX2xpbmVhcl8xXzMwMjMpIi8+DQo8ZGVmcz4NCjxsaW5lYXJHcmFkaWVudCBpZD0icGFpbnQwX2xpbmVhcl8xXzMwMjMiIHgxPSI1OC4wNzYzIiB5MT0iNTYuMTg5OCIgeDI9IjU4LjA3NjMiIHkyPSIzMi4wMzcyIiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+DQo8c3RvcCBzdG9wLWNvbG9yPSIjNkE2QTZBIi8+DQo8c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiMyODI4MjgiLz4NCjwvbGluZWFyR3JhZGllbnQ+DQo8L2RlZnM+DQo8L3N2Zz4NCg=="},37541(e){e.exports="data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4NCjxzdmcgd2lkdGg9IjkycHgiIGhlaWdodD0iNzJweCIgdmlld0JveD0iMCAwIDkyIDcyIiB2ZXJzaW9uPSIxLjEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPg0KICAgIDx0aXRsZT5pY29uX2FuaW1hdGlvbl9pbl96b29tPC90aXRsZT4NCiAgICA8ZyBzdHJva2U9Im5vbmUiIHN0cm9rZS13aWR0aD0iMSIgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIj4NCiAgICAgICAgPGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTk0MS4wMDAwMDAsIC00MzIuMDAwMDAwKSI+DQogICAgICAgICAgICA8ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSg5MTcuMDAwMDAwLCA1Mi4wMDAwMDApIj4NCiAgICAgICAgICAgICAgICA8ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgyNC4wMDAwMDAsIDM4MC4wMDAwMDApIj4NCiAgICAgICAgICAgICAgICAgICAgPHJlY3QgZmlsbC1ydWxlPSJub256ZXJvIiB4PSIwIiB5PSIwIiB3aWR0aD0iOTIiIGhlaWdodD0iNzIiPjwvcmVjdD4NCiAgICAgICAgICAgICAgICAgICAgPGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTkuMDAwMDAwLCAxMS4wMDAwMDApIj4NCiAgICAgICAgICAgICAgICAgICAgICAgIDxwb2x5Z29uIGZpbGw9IiMzNjM2MzYiIHBvaW50cz0iMjYgMzYgMTEuODkzMTUzOSA0My40MTY0MDc5IDE0LjU4NzMyMTggMjcuNzA4MjAzOSAzLjE3NDY0MzYxIDE2LjU4MzU5MjEgMTguOTQ2NTc3IDE0LjI5MTc5NjEgMjYgMCAzMy4wNTM0MjMgMTQuMjkxNzk2MSA0OC44MjUzNTY0IDE2LjU4MzU5MjEgMzcuNDEyNjc4MiAyNy43MDgyMDM5IDQwLjEwNjg0NjEgNDMuNDE2NDA3OSI+PC9wb2x5Z29uPg0KICAgICAgICAgICAgICAgICAgICAgICAgPHBvbHlnb24gZmlsbD0iIzZBNkE2QSIgcG9pbnRzPSIyNiAzMCAxOC45NDY1NzcgMzMuNzA4MjAzOSAyMC4yOTM2NjA5IDI1Ljg1NDEwMiAxNC41ODczMjE4IDIwLjI5MTc5NjEgMjIuNDczMjg4NSAxOS4xNDU4OTggMjYgMTIgMjkuNTI2NzExNSAxOS4xNDU4OTggMzcuNDEyNjc4MiAyMC4yOTE3OTYxIDMxLjcwNjMzOTEgMjUuODU0MTAyIDMzLjA1MzQyMyAzMy43MDgyMDM5Ij48L3BvbHlnb24+DQogICAgICAgICAgICAgICAgICAgICAgICA8cGF0aCBkPSJNMjYuMDk4OTk5NSw0MSBDMjYuMzg5MjQ2Niw0MS4wMDI2ODc3IDI2LjYzNDczNzQsNDEuMjM4NDYxNCAyNi42NDczMTgzLDQxLjUyNjY1NjMgTDI2LjY0OTIyMjIsNDguOTMwMzk5OCBMMzAuMDU3MDE1LDQ1LjQyNTg3NTEgQzMwLjI1MzM1NDgsNDUuMjIzOTYyIDMwLjU4NjEwOCw0NS4yMjY5OTY0IDMwLjgwMDIzOTksNDUuNDMyNjUyNSBDMzEuMDE0MzcxOCw0NS42MzgzMDg1IDMxLjAyODc5NTIsNDUuOTY4NzA4NiAzMC44MzI0NTUzLDQ2LjE3MDYyMTcgTDI2LjIxMDg5MzMsNTAuOTIzMzY5MSBMMjEuMTcwNTMxMiw0Ni4wODI1MTYyIEMyMC45NTYzOTkyLDQ1Ljg3Njg2MDIgMjAuOTQxOTc1OSw0NS41NDY0NjAxIDIxLjEzODMxNTgsNDUuMzQ0NTQ3IEMyMS4zMzQ2NTU2LDQ1LjE0MjYzMzkgMjEuNjY3NDA4OCw0NS4xNDU2NjgyIDIxLjg4MTU0MDcsNDUuMzUxMzI0MyBMMjUuNTk4MTQzNCw0OC45MjA4MTUyIEwyNS41OTYyMzk1LDQxLjUxNzA3MTcgQzI1LjU4MzY1ODYsNDEuMjI4ODc2OCAyNS44MDg3NTE4LDQwLjk5NzM5NDIgMjYuMDk4OTk5NSw0MSBaIE00OS4yMjkxODExLDI3LjIwMzgyIEM0OS40ODgwNDUxLDI3LjA5Mjg4MDEgNDkuNzkxMzMxMywyNy4yMjQ3NTAzIDQ5LjkwNjU4OTcsMjcuNDk4MzYwMiBMNDkuOTA2NTg5NywyNy40OTgzNjAyIEw1Mi42MTk2MTEsMzMuOTM4NzUwMSBMNDYuNTI2MzE5MywzNi41NTAxMTc2IEM0Ni4yNjc0NTUzLDM2LjY2MTA1NzUgNDUuOTY0MTY5MSwzNi41MjkxODc0IDQ1Ljg0ODkxMDYsMzYuMjU1NTc3NSBDNDUuNzMzNjUyMiwzNS45ODE5Njc1IDQ1Ljg1MDA2NzQsMzUuNjcwMjI4MyA0Ni4xMDg5MzE1LDM1LjU1OTI4ODQgTDQ2LjEwODkzMTUsMzUuNTU5Mjg4NCBMNTAuNjAxOTMwOSwzMy42MzM3NDkxIEw0My42OTA2MjMxLDMwLjk3ODcwNzMgQzQzLjQyNjA3ODYsMzAuODYzNjgyMiA0My4yOTM5NDA5LDMwLjU1MDAwMyA0My4zOTU0ODUzLDMwLjI3ODA4NTIgQzQzLjQ5NzAyOTcsMzAuMDA2MTY3NSA0My43OTM4MDM1LDI5Ljg3ODk4MDggNDQuMDU4MzQ4LDI5Ljk5NDAwNTkgTDQ0LjA1ODM0OCwyOS45OTQwMDU5IEw1MC45Njk2NTU4LDMyLjY0OTA0NzcgTDQ4Ljk2OTE2MDMsMjcuOTAwMTA5MSBDNDguODUzOTAxOCwyNy42MjY0OTkxIDQ4Ljk3MDMxNzEsMjcuMzE0NzU5OSA0OS4yMjkxODExLDI3LjIwMzgyIFogTTMuMzkwNDI5OSwyNy4yMDM4MiBDMy42NDkyOTM5MSwyNy4zMTQ3NTk5IDMuNzY1NzA5MTgsMjcuNjI2NDk5MSAzLjY1MDQ1MDcsMjcuOTAwMTA5MSBMMS42NDk5NTUxNiwzMi42NDkwNDc3IEw4LjU2MTI2MjkyLDI5Ljk5NDAwNTkgQzguODI1ODA3NDYsMjkuODc4OTgwOCA5LjEyMjU4MTIyLDMwLjAwNjE2NzUgOS4yMjQxMjU2NiwzMC4yNzgwODUyIEM5LjMyNTY3MDEsMzAuNTUwMDAzIDkuMTkzNTMyNDEsMzAuODYzNjgyMiA4LjkyODk4Nzg2LDMwLjk3ODcwNzMgTDIuMDE3NjgwMTEsMzMuNjMzNzQ5MSBMNi41MTA2Nzk1MSwzNS41NTkyODg0IEM2Ljc2OTU0MzUyLDM1LjY3MDIyODMgNi44ODU5NTg3OSwzNS45ODE5Njc1IDYuNzcwNzAwMzEsMzYuMjU1NTc3NSBDNi42NTU0NDE4MywzNi41MjkxODc0IDYuMzUyMTU1NjQsMzYuNjYxMDU3NSA2LjA5MzI5MTYzLDM2LjU1MDExNzYgTC02LjMxMDg4NzI0ZS0zMCwzMy45Mzg3NTAxIEwyLjcxMzAyMTIyLDI3LjQ5ODM2MDIgQzIuODI4Mjc5NywyNy4yMjQ3NTAzIDMuMTMxNTY1OSwyNy4wOTI4ODAxIDMuMzkwNDI5OSwyNy4yMDM4MiBaIE00My4wMDI2NzIxLDEgTDQzLjk5NDIwNTEsNy45MTc4MDA4NyBDNDQuMDM2MzI4OCw4LjIxMTY5Mjg2IDQzLjg0NDI3OTksOC40ODA5MzE1NiA0My41NjUyNTE5LDguNTE5MTYyMzQgQzQzLjI4NjIyMzksOC41NTczOTMxMiA0My4wMjU4NzksOC4zNTAxMzg3NiA0Mi45ODM3NTUyLDguMDU2MjQ2NzYgTDQyLjI1MjYzMDQsMi45NTUyODA0OCBMMzcuNjk1OTMxLDguNzkwNjgyMTIgQzM3LjUyODQxNDMsOS4wMjU1MjgzOCAzNy4yMDg1MjM2LDkuMDY5MzU3OTMgMzYuOTgxNDM1LDguODg4NTc4MTUgQzM2Ljc1NDM0NjQsOC43MDc3OTgzNyAzNi43MDYwNTM4LDguMzcwODY2ODkgMzYuODczNTcwNSw4LjEzNjAyMDYzIEw0MS40MzAyNjk5LDIuMzAwNjE4OTkgTDM2LjU4NzI5MTYsMi45NjQxNzU0IEMzNi4zMDgyNjM2LDMuMDAyNDA2MTggMzYuMDQ3OTE4NywyLjc5NTE1MTgyIDM2LjAwNTc5NDksMi41MDEyNTk4MiBDMzUuOTYzNjcxMiwyLjIwNzM2NzgzIDM2LjE1NTcyMDEsMS45MzgxMjkxMiAzNi40MzQ3NDgxLDEuODk5ODk4MzUgTDQzLjAwMjY3MjEsMSBaIE04Ljk5NzMyNzg3LDEgTDE1LjU2NTI1MTksMS44OTk4OTgzNSBDMTUuODQ0Mjc5OSwxLjkzODEyOTEyIDE2LjAzNjMyODgsMi4yMDczNjc4MyAxNS45OTQyMDUxLDIuNTAxMjU5ODIgQzE1Ljk1MjA4MTMsMi43OTUxNTE4MiAxNS42OTE3MzY0LDMuMDAyNDA2MTggMTUuNDEyNzA4NCwyLjk2NDE3NTQgTDE1LjQxMjcwODQsMi45NjQxNzU0IEwxMC41Njk3MzAxLDIuMzAwNjE4OTkgTDE1LjEyNjQyOTUsOC4xMzYwMjA2MyBDMTUuMjkzOTQ2Miw4LjM3MDg2Njg5IDE1LjI0NTY1MzYsOC43MDc3OTgzNyAxNS4wMTg1NjUsOC44ODg1NzgxNSBDMTQuNzkxNDc2NCw5LjA2OTM1NzkzIDE0LjQ3MTU4NTcsOS4wMjU1MjgzOCAxNC4zMDQwNjksOC43OTA2ODIxMiBMMTQuMzA0MDY5LDguNzkwNjgyMTIgTDkuNzQ3MzY5NjMsMi45NTUyODA0OCBMOS4wMTYyNDQ3OCw4LjA1NjI0Njc2IEM4Ljk3NDEyMTA1LDguMzUwMTM4NzYgOC43MTM3NzYxMSw4LjU1NzM5MzEyIDguNDM0NzQ4MDksOC41MTkxNjIzNCBDOC4xNTU3MjAwNyw4LjQ4MDkzMTU2IDcuOTYzNjcxMTksOC4yMTE2OTI4NiA4LjAwNTc5NDkzLDcuOTE3ODAwODcgTDguMDA1Nzk0OTMsNy45MTc4MDA4NyBMOC45OTczMjc4NywxIFoiIGZpbGw9IiM2QTZBNkEiIGZpbGwtcnVsZT0ibm9uemVybyI+PC9wYXRoPg0KICAgICAgICAgICAgICAgICAgICA8L2c+DQogICAgICAgICAgICAgICAgPC9nPg0KICAgICAgICAgICAgPC9nPg0KICAgICAgICA8L2c+DQogICAgPC9nPg0KPC9zdmc+"},30737(e){e.exports="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iOTIiIGhlaWdodD0iNzIiIHZpZXdCb3g9IjAgMCA5MiA3MiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4NCjxyZWN0IHg9IjgiIHdpZHRoPSI3NiIgaGVpZ2h0PSI0MCIgZmlsbD0iIzM2MzYzNiIgZmlsbC1vcGFjaXR5PSIwLjUiLz4NCjxyZWN0IHk9IjI0IiB3aWR0aD0iOTIiIGhlaWdodD0iNDgiIGZpbGw9IiM1MjUyNTIiLz4NCjwvc3ZnPg0K"},63287(e){e.exports="data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4NCjxzdmcgd2lkdGg9IjkycHgiIGhlaWdodD0iNzJweCIgdmlld0JveD0iMCAwIDkyIDcyIiB2ZXJzaW9uPSIxLjEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPg0KICAgIDx0aXRsZT5pY29uX2FuaW1hdGlvbl90cmFuc2l0aW9uX2N1YmU8L3RpdGxlPg0KICAgIDxnIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIxIiBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPg0KICAgICAgICA8ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMTA2MS4wMDAwMDAsIC0yNzAuMDAwMDAwKSI+DQogICAgICAgICAgICA8ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSg5MTcuMDAwMDAwLCA1Mi4wMDAwMDApIj4NCiAgICAgICAgICAgICAgICA8ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxNDQuMDAwMDAwLCAyMTguMDAwMDAwKSI+DQogICAgICAgICAgICAgICAgICAgIDxyZWN0IGZpbGwtcnVsZT0ibm9uemVybyIgeD0iMCIgeT0iMCIgd2lkdGg9IjkyIiBoZWlnaHQ9IjcyIj48L3JlY3Q+DQogICAgICAgICAgICAgICAgICAgIDxwb2x5Z29uIGZpbGw9IiM2QTZBNkEiIHBvaW50cz0iMTIgMTguNCA1MSAxMiA1MSA2MCAxMiA1My42Ij48L3BvbHlnb24+DQogICAgICAgICAgICAgICAgICAgIDxwb2x5Z29uIGZpbGw9IiMzNjM2MzYiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDY1LjUwMDAwMCwgMzYuMDAwMDAwKSBzY2FsZSgtMSwgMSkgdHJhbnNsYXRlKC02NS41MDAwMDAsIC0zNi4wMDAwMDApICIgcG9pbnRzPSI1MSAxOC40IDgwIDEyIDgwIDYwIDUxIDUzLjYiPjwvcG9seWdvbj4NCiAgICAgICAgICAgICAgICA8L2c+DQogICAgICAgICAgICA8L2c+DQogICAgICAgIDwvZz4NCiAgICA8L2c+DQo8L3N2Zz4="},3909(e){e.exports="data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4NCjxzdmcgd2lkdGg9IjkycHgiIGhlaWdodD0iNzJweCIgdmlld0JveD0iMCAwIDkyIDcyIiB2ZXJzaW9uPSIxLjEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPg0KICAgIDx0aXRsZT5pY29uX2FuaW1hdGlvbl90cmFuc2l0aW9uX2Rvb3J3YXk8L3RpdGxlPg0KICAgIDxnIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIxIiBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPg0KICAgICAgICA8ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtOTQxLjAwMDAwMCwgLTYzMC4wMDAwMDApIiBmaWxsLXJ1bGU9Im5vbnplcm8iPg0KICAgICAgICAgICAgPGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoOTE3LjAwMDAwMCwgNTIuMDAwMDAwKSI+DQogICAgICAgICAgICAgICAgPGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMjQuMDAwMDAwLCA1NzguMDAwMDAwKSI+DQogICAgICAgICAgICAgICAgICAgIDxwb2x5Z29uIGZpbGw9IiMzNjM2MzYiIHBvaW50cz0iMCAtMS4xNDAxOTkwNWUtMTMgMjQgMTIgMjQgNjAgMCA3MiI+PC9wb2x5Z29uPg0KICAgICAgICAgICAgICAgICAgICA8cmVjdCBmaWxsPSIjNkE2QTZBIiB4PSIyNiIgeT0iMjAiIHdpZHRoPSI0MCIgaGVpZ2h0PSIzMiI+PC9yZWN0Pg0KICAgICAgICAgICAgICAgICAgICA8cG9seWdvbiBmaWxsPSIjMzYzNjM2IiB0cmFuc2Zvcm09InRyYW5zbGF0ZSg4MC4wMDAwMDAsIDM2LjAwMDAwMCkgc2NhbGUoLTEsIDEpIHRyYW5zbGF0ZSgtODAuMDAwMDAwLCAtMzYuMDAwMDAwKSAiIHBvaW50cz0iNjggLTEuMTQwMTk5MDVlLTEzIDkyIDExIDkyIDYwIDY4IDcyIj48L3BvbHlnb24+DQogICAgICAgICAgICAgICAgPC9nPg0KICAgICAgICAgICAgPC9nPg0KICAgICAgICA8L2c+DQogICAgPC9nPg0KPC9zdmc+"},96090(e){e.exports="data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4NCjxzdmcgd2lkdGg9IjkycHgiIGhlaWdodD0iNzJweCIgdmlld0JveD0iMCAwIDkyIDcyIiB2ZXJzaW9uPSIxLjEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPg0KICAgIDx0aXRsZT5pY29uX2FuaW1hdGlvbl90cmFuc2l0aW9uX2ZhZGU8L3RpdGxlPg0KICAgIDxnIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIxIiBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPg0KICAgICAgICA8ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMTA2MS4wMDAwMDAsIC0xNTAuMDAwMDAwKSI+DQogICAgICAgICAgICA8ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSg5MTcuMDAwMDAwLCA1Mi4wMDAwMDApIj4NCiAgICAgICAgICAgICAgICA8ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxNDQuMDAwMDAwLCA5OC4wMDAwMDApIj4NCiAgICAgICAgICAgICAgICAgICAgPHJlY3Qgb3BhY2l0eT0iMC4xMDAwMDAwMDEiIGZpbGwtcnVsZT0ibm9uemVybyIgeD0iMCIgeT0iMCIgd2lkdGg9IjkyIiBoZWlnaHQ9IjcyIj48L3JlY3Q+DQogICAgICAgICAgICAgICAgICAgIDxyZWN0IGZpbGw9IiM1MjUyNTIiIHg9IjI4IiB5PSIyNCIgd2lkdGg9IjY0IiBoZWlnaHQ9IjQ4Ij48L3JlY3Q+DQogICAgICAgICAgICAgICAgICAgIDxyZWN0IGZpbGwtb3BhY2l0eT0iMC41IiBmaWxsPSIjMzYzNjM2IiB4PSIwIiB5PSIwIiB3aWR0aD0iNjQiIGhlaWdodD0iNDgiPjwvcmVjdD4NCiAgICAgICAgICAgICAgICAgICAgPHBhdGggZD0iTTY0LDAgTDY0LDQ4IEwwLDQ4IEwwLDAgTDY0LDAgWiBNNjMsMSBMMSwxIEwxLDQ3IEw2Myw0NyBMNjMsMSBaIiBmaWxsPSIjNkE2QTZBIiBmaWxsLXJ1bGU9Im5vbnplcm8iPjwvcGF0aD4NCiAgICAgICAgICAgICAgICA8L2c+DQogICAgICAgICAgICA8L2c+DQogICAgICAgIDwvZz4NCiAgICA8L2c+DQo8L3N2Zz4="},64486(e){e.exports="data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4NCjxzdmcgd2lkdGg9IjkycHgiIGhlaWdodD0iNzJweCIgdmlld0JveD0iMCAwIDkyIDcyIiB2ZXJzaW9uPSIxLjEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPg0KICAgIDx0aXRsZT5pY29uX2FuaW1hdGlvbl90cmFuc2l0aW9uX25vbmU8L3RpdGxlPg0KICAgIDxnIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIxIiBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPg0KICAgICAgICA8ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtOTQxLjAwMDAwMCwgLTE1MC4wMDAwMDApIiBmaWxsLXJ1bGU9Im5vbnplcm8iPg0KICAgICAgICAgICAgPGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoOTE3LjAwMDAwMCwgNTIuMDAwMDAwKSI+DQogICAgICAgICAgICAgICAgPGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMjQuMDAwMDAwLCA5OC4wMDAwMDApIj4NCiAgICAgICAgICAgICAgICAgICAgPHJlY3QgeD0iMCIgeT0iMCIgd2lkdGg9IjkyIiBoZWlnaHQ9IjcyIj48L3JlY3Q+DQogICAgICAgICAgICAgICAgICAgIDxyZWN0IGZpbGw9IiM2QTZBNkEiIHg9IjAiIHk9IjAiIHdpZHRoPSI5MiIgaGVpZ2h0PSI3MiI+PC9yZWN0Pg0KICAgICAgICAgICAgICAgIDwvZz4NCiAgICAgICAgICAgIDwvZz4NCiAgICAgICAgPC9nPg0KICAgIDwvZz4NCjwvc3ZnPg=="},11580(e){e.exports="data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4NCjxzdmcgd2lkdGg9IjkycHgiIGhlaWdodD0iNzJweCIgdmlld0JveD0iMCAwIDkyIDcyIiB2ZXJzaW9uPSIxLjEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPg0KICAgIDx0aXRsZT5pY29uX2FuaW1hdGlvbl90cmFuc2l0aW9uX3B1c2g8L3RpdGxlPg0KICAgIDxnIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIxIiBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPg0KICAgICAgICA8ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtOTQxLjAwMDAwMCwgLTI3MC4wMDAwMDApIiBmaWxsLXJ1bGU9Im5vbnplcm8iPg0KICAgICAgICAgICAgPGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoOTE3LjAwMDAwMCwgNTIuMDAwMDAwKSI+DQogICAgICAgICAgICAgICAgPGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMjQuMDAwMDAwLCAyMTguMDAwMDAwKSI+DQogICAgICAgICAgICAgICAgICAgIDxyZWN0IHg9IjAiIHk9IjAiIHdpZHRoPSI5MiIgaGVpZ2h0PSI3MiI+PC9yZWN0Pg0KICAgICAgICAgICAgICAgICAgICA8cGF0aCBkPSJNOTIsMCBMOTIsNzIgTDAsNzIgTDAsMCBMOTIsMCBaIE05MSwzNyBMMSwzNyBMMSw3MSBMOTEsNzEgTDkxLDM3IFogTTQ2LDQ0IEw1Niw1NCBMNTAuMTY2NjY2Nyw1NCBMNTAuMTY2NjY2Nyw2NCBMNDEuODMzMzMzMyw2NCBMNDEuODMzMzMzMyw1NCBMMzYsNTQgTDQ2LDQ0IFoiIGZpbGw9IiM2QTZBNkEiPjwvcGF0aD4NCiAgICAgICAgICAgICAgICA8L2c+DQogICAgICAgICAgICA8L2c+DQogICAgICAgIDwvZz4NCiAgICA8L2c+DQo8L3N2Zz4="},79244(e){"use strict";e.exports=i},67386(e){"use strict";e.exports=s},41496(e){"use strict";e.exports=l},1888(e){"use strict";e.exports=n},14321(e){"use strict";e.exports=o},35809(e){"use strict";e.exports=a},79298(e){"use strict";e.exports=r},54337(e){"use strict";e.exports=c}};const t={};function d(i){const s=t[i];if(void 0!==s)return s.exports;const l=t[i]={exports:{}};return e[i](l,l.exports,d),l.exports}d.n=e=>{const t=e&&e.__esModule?()=>e.default:()=>e;return d.d(t,{a:t}),t},d.d=(e,t)=>{if(Array.isArray(t))for(var i=0;i<t.length;){var s=t[i++],l=t[i++];d.o(e,s)?0===l&&i++:0===l?Object.defineProperty(e,s,{enumerable:!0,value:t[i++]}):Object.defineProperty(e,s,{enumerable:!0,get:l})}else for(var s in t)d.o(t,s)&&!d.o(e,s)&&Object.defineProperty(e,s,{enumerable:!0,get:t[s]})},d.o=(e,t)=>Object.prototype.hasOwnProperty.call(e,t),d.r=e=>{Symbol.toStringTag&&Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(e,"__esModule",{value:!0})};let g={};return(()=>{"use strict";d.r(g),d.d(g,{AnimationSettingComponent:()=>gs,BackgroundSetting:()=>Wt,BorderRadiusSetting:()=>Le,BorderSetting:()=>se,BoxShadowSetting:()=>ae,ButtonStyleSetting:()=>vi,ColorContrastWarning:()=>Ft,DateUnitInput:()=>V,FixedPositionSize:()=>Qs,FontFamilySelector:()=>de,FontStyle:()=>rt,FourEdges:()=>Se,FourSides:()=>ce,InputRatio:()=>ue,InputUnit:()=>Y,LineStyleSelector:()=>N,MouseActionSetting:()=>As,NavIconPicker:()=>Oi,NavStyleSettingByState:()=>wi,Padding:()=>Ss,SizeColorSetting:()=>bi,SizeEditor:()=>kt,TextAlignment:()=>Ct,TextStyle:()=>pt,ThemeBackgroundSection:()=>ri,ThemeBorderSection:()=>pi,ThemeBoxShadowSection:()=>xi,TransitionSetting:()=>vs,UnitSelector:()=>S,UnitSelectorDateUnits:()=>w,UnitSelectorDateWeekUnits:()=>f,UnitSelectorTimeUnits:()=>C,_FourSides:()=>re,_InputRatio:()=>pe,_SizeEditor:()=>Lt});var e={};d.r(e),d.d(e,{FourSides:()=>i,SingleColorSelector:()=>s});var t=d(79244);const i=e=>{var i,s,l,n;const{theme:o}=e,a=null!==(s=null===(i=null==o?void 0:o.ref)||void 0===i?void 0:i.palette.neutral[900])&&void 0!==s?s:"#c8cbcd",r=null!==(n=null===(l=null==o?void 0:o.ref)||void 0===l?void 0:l.palette.black)&&void 0!==n?n:"black";return t.css`
    width: 100%;
    .unit-selector-con {
      margin-left: -1px;
    }
    .content {
      display: flex;
      width: 100%;
      justify-content: space-between;
      align-items: center;
      .input-group {
        width: 87%;
        flex-wrap: nowrap;
        flex-shrink: 0;
        flex-grow: 0;
        > input {
          width: 21%;
        }
        .jimu-numeric-input-input {
          width: calc(100% - 1px);
          z-index: 0;
          &:focus-within {
            z-index: 1;
          }
        }
        .form-control {
          padding-left: 0.25rem;
          padding-right: 0.25rem;
        }
        >.style-setting--unit-selector {
          width: 16%;
          margin-left: -1px;
          border-top-right-radius: 2px;
          border-bottom-right-radius: 2px;
        }
      }
      .lock-btn {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 10%;
        cursor: pointer;
        .jimu-icon {
          color: ${r};
          &.disabled {
            color: ${a};
          }
        }
      }
    }
    .tips {
      color: ${a};
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
      font-size: ${t.polished.rem(10)};
      .tip-group {
        text-align: center;
        display: flex;
        flex-shrink: 0;
        flex-grow: 0;
        width: 73%;
        > div {
          width: 25%;
          ${t.polished.ellipsis()}
        }
      }
    }
  `},s=e=>{const{theme:i}=e,s=i?i.ref.palette.neutral[500]:"",l=i?i.sys.color.primary.dark:"";return t.css`
    display: flex;
    .btn {
      border-radius: 0;
      height:${t.polished.rem(20)};
      width:${t.polished.rem(20)};
      border: 1px solid ${s};
      &.active {
          outline: 1px solid ${l};
      }
    }
    .btn:not(:last-of-type) {
      margin-right: 6px;
    }
  `};var l=d(1888),n=d(67386),o=d(14321),a=d(50064),r=d.n(a),c=d(61146),p=d.n(c),u=d(93557),m=d.n(u),h=d(50924),M=d.n(h),x=d(59161),I=d.n(x),y=d(51163),b=d.n(y);const v={dashed:M(),dotted:m(),double:r(),solid:p(),esriSLSDash:M(),esriSLSDot:m(),esriSLSSolid:p(),esriSLSDashDot:b(),esriSLSDashDotDot:I()},j={dashed:"dashed",dotted:"dotted",double:"double",solid:"solid",esriSLSDash:"dashed",esriSLSDot:"dotted",esriSLSSolid:"solid",esriSLSDashDot:"dashDot",esriSLSDashDotDot:"dashDoubleDot"},N=e=>{var i,s;const l=t.hooks.useTranslation(o.defaultMessages),{type:a="normal",placeholder:r,value:c="",className:d,style:g,onChange:p,"aria-label":u}=e,m=t.React.useMemo(()=>("normal"===a?Object.values(o.NormalLineType):Object.values(o.EsriSimpleLineSymbolStyle)).map(e=>({label:l(j[e]),value:e})),[l,a]),h=null!==(s=null===(i=m.find(e=>e.value===c))||void 0===i?void 0:i.label)&&void 0!==s?s:"";return(0,n.jsx)("div",{className:(0,t.classNames)(d,"style-setting--line-style-selector"),style:g,children:(0,n.jsx)(o.Select,{size:"sm",placeholder:r,name:"lineType",value:c,title:h,onChange:e=>{const t=e.currentTarget.value;null==p||p(t)},"aria-label":u,children:m.map((e,t)=>(0,n.jsx)(o.Option,{className:"py-0",title:e.label,value:e.value,label:e.label,children:(0,n.jsx)("span",{style:{width:46},children:(0,n.jsx)(o.Icon,{className:"w-100",icon:v[e.value]})})},t))})})},w=["year","month","day"],f=["year","month","week","day"],C=["hour","minute","second"],z=[...f,...C],D=(0,l.styled)(o.DropdownMenu)`
  min-width: 60px !important;
`,A=(0,l.styled)(o.DropdownButton)(({theme:e})=>window.jimuConfig.isBuilder?{".dropdown-button-content":{textAlign:"center"}}:{".dropdown-button-content":{textAlign:"center"},"&.jimu-disabled":{borderColor:"inherit !important"}}),T=["px"],S=e=>{const i=t.hooks.useTranslation(o.defaultMessages),{className:s,style:l,title:a=i("changeUnit"),disabled:r,value:c="px",units:d=T,onChange:g}=e,p=r||d.length<=1,u=e=>z.includes(e)?i(e):e;return(0,n.jsxs)(o.Dropdown,{direction:"down",size:"sm",disabled:p,style:l,"aria-label":i("unit"),activeIcon:!0,autoWidth:!0,menuRole:"listbox",className:(0,t.classNames)(s,"style-setting--unit-selector","jimu-outline-inside"),children:[(0,n.jsx)(A,{arrow:!1,size:"sm",title:a,role:"combobox",children:u(c)}),(0,n.jsx)(D,{alignment:"end",children:d.map(e=>{const t=u(e);return(0,n.jsx)(o.DropdownItem,{className:"px-1",active:c===e,"aria-pressed":c===e,"aria-label":t,onClick:()=>{var t;(t=e)!==c&&(null==g||g(t))},children:(0,n.jsx)("div",{className:"text-truncate",title:t,children:t})},e)})})]})};var O=function(e,t){var i={};for(var s in e)Object.prototype.hasOwnProperty.call(e,s)&&t.indexOf(s)<0&&(i[s]=e[s]);if(null!=e&&"function"==typeof Object.getOwnPropertySymbols){var l=0;for(s=Object.getOwnPropertySymbols(e);l<s.length;l++)t.indexOf(s[l])<0&&Object.prototype.propertyIsEnumerable.call(e,s[l])&&(i[s[l]]=e[s[l]])}return i};const L=["px"],k=(0,l.styled)("div")(({theme:e})=>({position:"relative",display:"flex",flexWrap:"wrap",alignItems:"stretch",width:"100%",".jimu-numeric-input":{flex:1,zIndex:0,padding:0,width:"calc(100% - 26px)",borderRadius:e.sys.shape.inputField,borderTopRightRadius:0,borderBottomRightRadius:0,"&:focus-within":{zIndex:1},".jimu-numeric-input-input":{borderTopRightRadius:0,borderBottomRightRadius:0}},"> .style-setting--unit-selector button":{width:26,marginLeft:-1,zIndex:0,padding:0,borderTopLeftRadius:0,borderBottomLeftRadius:0,borderTopRightRadius:e.sys.shape.inputField,borderBottomRightRadius:e.sys.shape.inputField}})),P=0,B="px",Z=e=>{var i,s;const{min:l,max:a,required:r,step:c,precision:d,className:g,disabled:p=!1,units:u=L,value:m,applyDefaultValue:h=!0,onChange:M,"aria-label":x,placeholder:I}=e,y=O(e,["min","max","required","step","precision","className","disabled","units","value","applyDefaultValue","onChange","aria-label","placeholder"]),b=(e=>{if("string"==typeof e){const i=t.polished.getValueAndUnit(e);return{val:null==i?void 0:i[0],unit:(null==i?void 0:i[1])||"px"}}return e})(m),v=h?null!==(i=null==b?void 0:b.val)&&void 0!==i?i:P:null==b?void 0:b.val,j=null!==(s=null==b?void 0:b.unit)&&void 0!==s?s:B,N=null!=b?`${x?`${x}, `:""}${b.unit}`:x;return(0,n.jsxs)(k,Object.assign({className:(0,t.classNames)(g,"style-setting--base-unit-input")},y,{children:[(0,n.jsx)(o.NumericInput,{"aria-label":N,size:"sm",min:l,max:a,required:r,step:c,precision:d,value:Number.isNaN(v)?"":v,disabled:p,showHandlers:!1,placeholder:I,onAcceptValue:(e,t)=>{if(null==e&&null==v)return;let i=0;Number.isNaN(l)||(i=l);null==M||M({val:h?null!=e?e:i:e,unit:j},t)}}),(0,n.jsx)(S,{disabled:p,units:u,value:j,onChange:e=>{null!=v&&(null==M||M({val:v,unit:e}))}})]}))};var E=function(e,t){var i={};for(var s in e)Object.prototype.hasOwnProperty.call(e,s)&&t.indexOf(s)<0&&(i[s]=e[s]);if(null!=e&&"function"==typeof Object.getOwnPropertySymbols){var l=0;for(s=Object.getOwnPropertySymbols(e);l<s.length;l++)t.indexOf(s[l])<0&&Object.prototype.propertyIsEnumerable.call(e,s[l])&&(i[s[l]]=e[s[l]])}return i};const R=["px"],Y=e=>{const{className:i,units:s=R,value:l,onChange:o,applyDefaultValue:a=!0}=e,r=E(e,["className","units","value","onChange","applyDefaultValue"]),c=((e,t)=>{var i,s;if(e&&"object"==typeof e)return{val:t?null!==(i=e.distance)&&void 0!==i?i:0:e.distance,unit:null!==(s=e.unit)&&void 0!==s?s:"px"};return e})(l,a);return(0,n.jsx)(Z,Object.assign({className:(0,t.classNames)(i,"style-setting--input-unit"),units:s,value:c,onChange:(e,t)=>{null==o||o({distance:e.val,unit:e.unit},t)},applyDefaultValue:a},r))};var F=function(e,t){var i={};for(var s in e)Object.prototype.hasOwnProperty.call(e,s)&&t.indexOf(s)<0&&(i[s]=e[s]);if(null!=e&&"function"==typeof Object.getOwnPropertySymbols){var l=0;for(s=Object.getOwnPropertySymbols(e);l<s.length;l++)t.indexOf(s[l])<0&&Object.prototype.propertyIsEnumerable.call(e,s[l])&&(i[s[l]]=e[s[l]])}return i};const G=["year"],Q=(0,l.styled)(Z)`
 .jimu-numeric-input {
    width: calc(100% - 60px)
  }
  > .style-setting--unit-selector button {
    width: 60px;
  }
`,V=e=>{const{className:i,value:s,units:l=G}=e,o=F(e,["className","value","units"]);return(0,n.jsx)(Q,Object.assign({className:(0,t.classNames)(i,"style-setting--date-unit-input")},o,{value:s,units:l}))};var W=d(54337),H=function(e,t){var i={};for(var s in e)Object.prototype.hasOwnProperty.call(e,s)&&t.indexOf(s)<0&&(i[s]=e[s]);if(null!=e&&"function"==typeof Object.getOwnPropertySymbols){var l=0;for(s=Object.getOwnPropertySymbols(e);l<s.length;l++)t.indexOf(s[l])<0&&Object.prototype.propertyIsEnumerable.call(e,s[l])&&(i[s[l]]=e[s[l]])}return i};const U=e=>{const i=window.SVG,{className:s,src:l,srcRTL:o}=e,a=H(e,["className","src","srcRTL"]),r=(0,t.classNames)("jimu-icon jimu-icon-component",{"has-rtl-svg":o},s);return i?(0,n.jsx)(i,Object.assign({className:r,src:l,srcRTL:o},a)):(0,n.jsx)("svg",Object.assign({className:r},a))};var J=d(30717),X=d.n(J);const K=e=>(0,n.jsx)(U,Object.assign({},e,{src:X()}));var $=d(6708),_=d.n($);const q=e=>(0,n.jsx)(U,Object.assign({},e,{src:_()})),ee=t.css`
  width: 100%;
  .sides {
    width: 56px;
    height: 56px;
    border-radius: 3px;
    background: var(--sys-color-surface-paper);
    position: relative;

    & > .bar {
    cursor: pointer;
    position: absolute;
    border-radius: 3px;
    background: transparent;
    border: 1px solid var(--sys-color-action-text);
    &:hover, &.selected {
    background: var(--sys-color-action-selected);
    border-color: var(--sys-color-action-selected);
    }
    }
    &.locked > .bar {
    cursor: default;
    border: none;
    background: var(--sys-color-action-disabled-text);
    }

    .top {
      left: 16px;
      right: 16px;
      top: 4px;
      width: 24px;
      height: 4px;
    }
    .bottom {
      left: 16px;
      right: 16px;
      bottom: 4px;
      width: 24px;
      height: 4px;
    }
    .left {
      top: 16px;
      bottom: 16px;
      left: 4px;
      height: 24px;
      width: 4px;
    }
    .right {
      top: 16px;
      bottom: 16px;
      right: 4px;
      height: 24px;
      width: 4px;
    }
  }
  .item.style-setting--line-style-selector {
    flex-grow: 1;
  }
  .item.style-setting--input-unit {
    width: 60px;
  }
  .item.color-picker-block {
    height: 26px;
    width: 26px;
    flex-shrink: 0;
  }
`,te=[o.DistanceUnits.PIXEL],ie={type:o.NormalLineType.DASHED,color:void 0,width:"0px"};const se=e=>{var i,s;const{applyDefaultValue:a=!0,singleMode:r=!1,value:c,top:d,left:g,bottom:p,right:u,onChange:m,onSideChange:h,className:M,style:x}=e,[I,y]=t.React.useState(function(e){let t="top";return["top","right","bottom","left"].some(i=>null!=e[i]&&(t=i,!0)),t}({top:d,right:u,bottom:p,left:g})),[b,v]=t.React.useState(null!=d||null!=g||null!=p||null!=u);let j=c;if(!r&&b)switch(I){case"top":j=d;break;case"left":j=g;break;case"right":j=u;break;case"bottom":j=p;break;default:j=ie}const w=a?null!==(i=null==j?void 0:j.type)&&void 0!==i?i:o.NormalLineType.DASHED:null==j?void 0:j.type,f=a?null!==(s=null==j?void 0:j.width)&&void 0!==s?s:"0px":null==j?void 0:j.width,C=null==j?void 0:j.color,z=(0,l.useTheme2)(),D=t.hooks.useTranslation(o.defaultMessages),A=(e,t)=>{const i={type:w,color:C,width:f};i[e]=t,!r&&b?null==h||h(I,i):null==m||m(i)},T=t.React.useCallback(()=>{v(!b)},[b]);return(0,n.jsxs)("div",{className:(0,t.classNames)("style-setting--border-setting d-flex align-items-center",M),style:x,css:ee,children:[(0,n.jsxs)("div",{className:(0,t.classNames)("sides mr-2 justify-content-center flex-shrink-0 align-items-center",{"d-flex":!r,"d-none":r,locked:!b}),children:[(0,n.jsx)(o.Button,{type:"tertiary",size:"sm",icon:!0,onClick:T,title:D(b?"setForAllSide":"setForEachSide"),"aria-label":D(b?"setForAllSide":"setForEachSide"),children:b?(0,n.jsx)(q,{}):(0,n.jsx)(K,{})}),(0,n.jsx)(o.Button,{className:(0,t.classNames)("bar p-0 top",{selected:"top"===I}),"aria-pressed":"top"===I,"aria-label":D("top"),title:D("top"),type:"tertiary",size:"sm",disabled:!b,onClick:()=>{y("top")}}),(0,n.jsx)(o.Button,{className:(0,t.classNames)("bar p-0 right",{selected:"right"===I}),"aria-pressed":"right"===I,"aria-label":D("right"),title:D("right"),type:"tertiary",size:"sm",disabled:!b,onClick:()=>{y("right")}}),(0,n.jsx)(o.Button,{className:(0,t.classNames)("bar p-0 bottom",{selected:"bottom"===I}),"aria-pressed":"bottom"===I,"aria-label":D("bottom"),title:D("bottom"),type:"tertiary",size:"sm",disabled:!b,onClick:()=>{y("bottom")}}),(0,n.jsx)(o.Button,{className:(0,t.classNames)("bar p-0 left",{selected:"left"===I}),"aria-pressed":"left"===I,"aria-label":D("left"),title:D("left"),type:"tertiary",size:"sm",disabled:!b,onClick:()=>{y("left")}})]}),(0,n.jsx)(W.ThemeColorPicker,{"aria-label":D("color"),specificTheme:z,className:"item",onChange:e=>{A("color",e)},value:C}),(0,n.jsx)(N,{"aria-label":D("lineStyle"),className:"item ml-1",value:w,placeholder:D("none"),onChange:e=>{A("type",e)}}),(0,n.jsx)(Y,{"aria-label":D("width"),min:0,precision:0,units:te,placeholder:"##",className:"item ml-1",value:f,applyDefaultValue:a,onChange:e=>{var t,i;const s=a?null!==(t=null==e?void 0:e.distance)&&void 0!==t?t:0:null==e?void 0:e.distance,l=null!==(i=null==e?void 0:e.unit)&&void 0!==i?i:te[0];A("width",null!=s?`${s}${l}`:null)}})]})};var le=d(79298),ne=function(e,t){var i={};for(var s in e)Object.prototype.hasOwnProperty.call(e,s)&&t.indexOf(s)<0&&(i[s]=e[s]);if(null!=e&&"function"==typeof Object.getOwnPropertySymbols){var l=0;for(s=Object.getOwnPropertySymbols(e);l<s.length;l++)t.indexOf(s[l])<0&&Object.prototype.propertyIsEnumerable.call(e,s[l])&&(i[s[l]]=e[s[l]])}return i};const oe=(0,l.styled)("div")(({theme:e})=>({display:"flex",flexDirection:"column",width:"100%","> .setting-row":{display:"flex",alignItems:"center",justifyContent:"space-between",marginTop:e.sys.spacing(3),marginBottom:"0px"},".box-input":{width:"30%",flex:"0 0 auto"}})),ae=e=>{var i,s,a,r;const{className:c,value:d,applyDefaultValue:g=!0,placeholder:p="##",onChange:u}=e,m=ne(e,["className","value","applyDefaultValue","placeholder","onChange"]),h=t.hooks.useTranslation(o.defaultMessages),M=(0,l.useTheme2)(),x=g?null!==(i=null==d?void 0:d.offsetX)&&void 0!==i?i:"0px":null==d?void 0:d.offsetX,I=g?null!==(s=null==d?void 0:d.offsetY)&&void 0!==s?s:"0px":null==d?void 0:d.offsetY,y=g?null!==(a=null==d?void 0:d.blur)&&void 0!==a?a:"0px":null==d?void 0:d.blur,b=g?null!==(r=null==d?void 0:d.spread)&&void 0!==r?r:"0px":null==d?void 0:d.spread,v=null==d?void 0:d.color,j=(e,t)=>{var i,s;const l=g?null!==(i=null==t?void 0:t.distance)&&void 0!==i?i:0:null==t?void 0:t.distance,n=null!==(s=null==t?void 0:t.unit)&&void 0!==s?s:"px",o=null!=l?`${l}${n}`:null,a=Object.assign({offsetX:x,offsetY:I,blur:y,spread:b,color:v},{[e]:o});null==u||u(a)};return(0,n.jsxs)(oe,Object.assign({className:(0,t.classNames)("style-setting--box-shadow-setting",c),role:"group","aria-label":h("boxShadow")},m,{children:[(0,n.jsx)(le.SettingRow,{label:h("offsetX"),children:(0,n.jsx)(Y,{"aria-label":h("offsetX"),precision:0,applyDefaultValue:g,className:"box-input",min:-200,max:200,value:x,placeholder:p,onChange:e=>{j("offsetX",e)}})}),(0,n.jsx)(le.SettingRow,{label:h("offsetY"),children:(0,n.jsx)(Y,{"aria-label":h("offsetY"),precision:0,applyDefaultValue:g,className:"box-input",min:-200,max:200,value:I,placeholder:p,onChange:e=>{j("offsetY",e)}})}),(0,n.jsx)(le.SettingRow,{label:h("blurRadius"),children:(0,n.jsx)(Y,{"aria-label":h("blurRadius"),precision:0,applyDefaultValue:g,className:"box-input",min:0,max:300,value:y,placeholder:p,onChange:e=>{j("blur",e)}})}),(0,n.jsx)(le.SettingRow,{label:h("spreadRadius"),children:(0,n.jsx)(Y,{"aria-label":h("spreadRadius"),precision:0,applyDefaultValue:g,className:"box-input",min:-200,max:200,value:b,placeholder:p,onChange:e=>{j("spread",e)}})}),(0,n.jsx)(le.SettingRow,{label:h("color"),children:(0,n.jsx)(W.ThemeColorPicker,{className:"box-color ml-auto",specificTheme:M,value:v,onChange:e=>{null==u||u({offsetX:x,offsetY:I,blur:y,spread:b,color:e})}})})]}))};class re extends t.React.PureComponent{constructor(e){super(e),this._onSideValueChange=(e,t)=>{const{bindAll:i}=this.state;if(i)this._onAllSidesValueChange(e);else{const{value:i}=this.props,s=o.styleUtils.expandStyleArray(i.number);s[t]=e,this.props.onChange({number:s,unit:i.unit})}},this._onUnitChange=e=>{const{value:t}=this.props;if(e!==t.unit){const i=o.styleUtils.expandStyleArray(t.number);this.props.onChange({number:i,unit:e})}},this._onAllSidesValueChange=e=>{this.props.onChange({number:[e],unit:this.props.value.unit})},this._toggleBindAll=()=>{const{disabled:e}=this.props;if(!e){if(!this.state.bindAll){const{value:e}=this.props,t=o.styleUtils.expandStyleArray(e.number);this._onAllSidesValueChange(t[0])}this.setState({bindAll:!this.state.bindAll})}},this.nls=e=>this.props.intl?this.props.intl.formatMessage({id:e,defaultMessage:o.defaultMessages[e]}):e,this.handleAcceptValue=(e,t)=>{this._onSideValueChange(e,t)},this.state={bindAll:!1}}render(){const{value:e,units:i,showTip:s,sides:l,min:a,max:r,disabled:c,className:d}=this.props,{bindAll:g}=this.state,p=o.styleUtils.expandStyleArray(e.number);return(0,n.jsxs)("div",{className:(0,t.classNames)("style-setting--four-sides",d),children:[(0,n.jsxs)("div",{className:"content",children:[(0,n.jsxs)(o.InputGroup,{children:[l.map((e,t)=>{const i=this.nls(e);return(0,n.jsx)(o.NumericInput,{size:"sm",placeholder:s?e:"",title:i,"aria-label":i,min:a,max:r,disabled:c,value:p[t],onAcceptValue:e=>{this.handleAcceptValue(e,t)},showHandlers:!1},t)}),(0,n.jsx)("div",{className:"unit-selector-con",children:(0,n.jsx)(S,{units:i,value:e.unit,onChange:this._onUnitChange})})]}),(0,n.jsx)(o.Button,{icon:!0,type:"tertiary",className:"lock-btn",onClick:this._toggleBindAll,title:g?this.nls("lock"):this.nls("unlock"),"aria-label":g?this.nls("lock"):this.nls("unlock"),children:g?(0,n.jsx)(K,{className:(0,t.classNames)({disabled:c})}):(0,n.jsx)(q,{className:(0,t.classNames)({disabled:c})})})]}),s&&(0,n.jsxs)("div",{className:"tips",children:[(0,n.jsx)("div",{className:"tip-group",children:l.map((e,t)=>(0,n.jsx)("div",{title:this.nls(e),children:e},t))}),(0,n.jsx)("div",{})]})]})}}re.defaultProps={units:[o.DistanceUnits.PIXEL,o.DistanceUnits.PERCENTAGE],showTip:!0,value:{number:[0],unit:o.DistanceUnits.PIXEL},disabled:!1,min:0,max:100,sides:[o.Sides.T,o.Sides.R,o.Sides.B,o.Sides.L],onChange:()=>null};const ce=(0,l.withStyles)((0,t.injectIntl)(re),"FourSides"),de=e=>{const{font:i=o.FontFamilyValue.AVENIRNEXT,"aria-label":s,onChange:a,style:r,className:c}=e;return(0,n.jsx)(o.Select,{title:i,"aria-label":s,style:r,value:i,onChange:e=>{a(e.target.value)},className:(0,t.classNames)(c,"style-setting--font-family"),children:l.DefaultThemeFonts.map((e,t)=>(0,n.jsx)("option",{value:e,label:e,children:e},t))})},ge=t.css`
  font-size: 10px;
  color: var(--ref-palette-neutral-1000);
  text-align: center;
`;class pe extends t.React.PureComponent{constructor(){super(...arguments),this.width=100,this.height=100,this.onWidthChange=e=>{this.props.onChange(`${e}:${this.height}`)},this.onHeightChange=e=>{this.props.onChange(`${this.width}:${e}`)}}parseAspectRatio(e){if("number"==typeof e)this.width=100,this.height=Math.round(100*e);else if("string"==typeof e){const t=e.split(":");this.width=parseInt(t[0],10),this.height=parseInt(t[1],10)}}formatMessage(e){return this.props.intl.formatMessage({id:e,defaultMessage:o.defaultMessages[e]})}render(){const{style:e,disabled:i,value:s}=this.props;return this.parseAspectRatio(s),(0,n.jsxs)(o.InputGroup,{className:(0,t.classNames)("style-setting--input-ratio"),style:e,children:[(0,n.jsxs)("div",{className:"d-flex flex-column justify-content-start align-items-center",style:{width:"45%"},children:[(0,n.jsx)(o.NumericInput,{size:"sm",min:1,max:100,value:isNaN(this.width)?"":this.width,showHandlers:!1,onChange:this.onWidthChange,disabled:i,"aria-label":this.formatMessage("width")}),(0,n.jsx)("div",{className:"px-1 mt-1 w-100",css:ge,title:this.formatMessage("width"),children:"W"})]}),(0,n.jsx)("div",{className:"h-100 text-center",style:{width:"10%"},children:":"}),(0,n.jsxs)("div",{className:"d-flex flex-column justify-content-start align-items-center",style:{width:"45%"},children:[(0,n.jsx)(o.NumericInput,{size:"sm",min:1,value:isNaN(this.height)?"":this.height,showHandlers:!1,onChange:this.onHeightChange,disabled:i,"aria-label":this.formatMessage("height")}),(0,n.jsx)("div",{className:"px-1 mt-1 w-100",css:ge,title:this.formatMessage("height"),children:"H"})]})]})}}pe.defaultProps={value:1,disabled:!1,onChange:()=>null};const ue=(0,t.injectIntl)(pe),me=(0,l.styled)(o.InputGroup)(()=>({".jimu-numeric-input-input":{padding:"0 6px !important",zIndex:"auto","&:focus":{zIndex:1}},".unit-selector-con":{marginLeft:"-1px"}})),he=[o.Sides.T,o.Sides.R,o.Sides.B,o.Sides.L],Me=[o.BorderSides.TL,o.BorderSides.TR,o.BorderSides.BR,o.BorderSides.BL],xe=[o.DistanceUnits.PIXEL,o.DistanceUnits.PERCENTAGE],Ie={number:[0,0,0,0],unit:o.DistanceUnits.PIXEL},ye=e=>{var i,s;const l=t.hooks.useTranslation(o.defaultMessages),a=l("unifiedNumericValue"),{type:r="edge",value:c,className:d,style:g,min:p=0,max:u=100,step:m,placeholder:h,units:M=xe,disabled:x=!1,onActivatedChange:I,onChange:y,detached:b,unifiedTitle:v=a,unifiedAriaLabel:j=a,applyDefaultValue:N=!0}=e,w=N?null!==(i=null==c?void 0:c.number)&&void 0!==i?i:Ie.number:null==c?void 0:c.number,f=null!==(s=null==c?void 0:c.unit)&&void 0!==s?s:Ie.unit,C=t.React.useMemo(()=>(e=>!!(null==e?void 0:e.some(e=>null!=e)))(w),[w]),z=t.React.useMemo(()=>"edge"===r?he:Me,[r]),D=(e,t)=>{if(null!=e||null!=w)if(e=N?Math.floor(null!=e?e:0):null!=e&&""!==e?Math.floor(e):e,b){const i=[...null!=w?w:[null,null,null,null]];i[t]=e,null==y||y({number:i,unit:f})}else{const t=o.styleUtils.expandStyleArray([e]);null==y||y({number:t,unit:f})}};return(0,n.jsxs)(me,{className:(0,t.classNames)("edges-number",d),style:g,children:[!b&&(0,n.jsx)(o.NumericInput,{size:"sm",min:p,max:u,step:m,title:v,"aria-label":j,disabled:x,value:null==w?void 0:w[0],placeholder:h,onAcceptValue:e=>{D(e,0)},showHandlers:!1}),b&&z.map((e,t)=>{const i=l(e);return(0,n.jsx)(o.NumericInput,{size:"sm",title:i,"aria-label":i,min:p,max:u,step:m,disabled:x,value:null==w?void 0:w[t],placeholder:h,onAcceptValue:e=>{D(e,t)},onFocus:()=>{I(t)},onBlur:()=>{I(-1)},showHandlers:!1},e)}),(0,n.jsx)("div",{className:"unit-selector-con",children:(0,n.jsx)(S,{disabled:x||!C,units:M,value:f,onChange:e=>{null==y||y({number:w,unit:e})}})})]})};var be=function(e,t){var i={};for(var s in e)Object.prototype.hasOwnProperty.call(e,s)&&t.indexOf(s)<0&&(i[s]=e[s]);if(null!=e&&"function"==typeof Object.getOwnPropertySymbols){var l=0;for(s=Object.getOwnPropertySymbols(e);l<s.length;l++)t.indexOf(s[l])<0&&Object.prototype.propertyIsEnumerable.call(e,s[l])&&(i[s[l]]=e[s[l]])}return i};const ve=t.css`
  padding: 4px !important;
  .content {
    width: 16px;
    height: 16px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    &.unified {
      border: 1px solid var(--ref-palette-black);
      border-radius: 4px;
    }
    &.none-select {
      .corner {
        opacity: 1;
      }
    }
    > .top,
    > .bottom {
      display: flex;
      justify-content: space-between;
      width: 100%;
      height: calc(50% - 3px);
    }

    .corner {
      width: calc(50% - 3px);
      height: 100%;
      opacity: 0.4;
      &.selected {
        opacity: 1;
      }
      &.top-left {
        border-top: 1px solid var(--ref-palette-black);
        border-left: 1px solid var(--ref-palette-black);
        border-radius: 4px 0 0 0;
      }
      &.top-right {
        border-top: 1px solid var(--ref-palette-black);
        border-right: 1px solid var(--ref-palette-black);
        border-radius: 0 4px 0 0;
      }
      &.bottom-left {
        border-bottom: 1px solid var(--ref-palette-black);
        border-left: 1px solid var(--ref-palette-black);
        border-radius: 0 0 0 4px;
      }
      &.bottom-right {
        border-bottom: 1px solid var(--ref-palette-black);
        border-right: 1px solid var(--ref-palette-black);
        border-radius: 0 0 4px 0;
      }
    }
  }
`,je=e=>{const{className:i,activated:s=-1,detached:l}=e,a=be(e,["className","activated","detached"]);return(0,n.jsx)(o.Button,Object.assign({css:ve,className:(0,t.classNames)("corner",i)},a,{children:(0,n.jsx)("div",{className:(0,t.classNames)("content",{unified:!l},{"none-select":s<0}),children:l&&(0,n.jsxs)(t.React.Fragment,{children:[(0,n.jsxs)("div",{className:"top",children:[(0,n.jsx)("div",{className:(0,t.classNames)("top-left corner",{selected:0===s})}),(0,n.jsx)("div",{className:(0,t.classNames)("top-right corner",{selected:1===s})})]}),(0,n.jsxs)("div",{className:"bottom",children:[(0,n.jsx)("div",{className:(0,t.classNames)("bottom-left corner",{selected:3===s})}),(0,n.jsx)("div",{className:(0,t.classNames)("bottom-right corner",{selected:2===s})})]})]})})}))};var Ne=function(e,t){var i={};for(var s in e)Object.prototype.hasOwnProperty.call(e,s)&&t.indexOf(s)<0&&(i[s]=e[s]);if(null!=e&&"function"==typeof Object.getOwnPropertySymbols){var l=0;for(s=Object.getOwnPropertySymbols(e);l<s.length;l++)t.indexOf(s[l])<0&&Object.prototype.propertyIsEnumerable.call(e,s[l])&&(i[s[l]]=e[s[l]])}return i};const we=t.css`
  padding: 4px !important;
  .content {
    width: 16px;
    height: 16px;
    position: relative;
    &.unified {
      border: 1px solid var(--ref-palette-black);
      > .inner-box {
        opacity: 1;
      }
    }
    &:not(.unified) {
      display: flex;
      flex-direction: column;
      align-items: center;
      &.none-select {
        .edge {
          opacity: 1;
        }
        > .inner-box {
          opacity: 1;
        }
      }
      > .top {
        width: calc(100% - 4px);
        border-top: 1px solid var(--ref-palette-black);
        height: 3px;
      }
      > .middle {
        height: calc(100% - 6px);
        width: 100%;
        display: flex;
        justify-content: space-between;
        > .left {
          border-left: 1px solid var(--ref-palette-black);
          width: 3px;
          height: 100%;
        }
        > .right {
          border-right: 1px solid var(--ref-palette-black);
          width: 3px;
          height: 100%;
        }
      }
      > .bottom {
        border-bottom: 1px solid var(--ref-palette-black);
        width: calc(100% - 4px);
        height: 3px;
      }
      .edge {
        opacity: 0.4;
        &.selected {
          opacity: 1;
        }
      }
    }
    > .inner-box {
      width: 8px;
      height: 8px;
      border: 1px dotted var(--ref-palette-black);
      opacity: 0.4;
      z-index: 1;
      position: absolute;
      left: calc(50% - 4px);
      top: calc(50% - 4px);
    }
  }
`,fe=e=>{const{className:i,activated:s=-1,detached:l}=e,a=Ne(e,["className","activated","detached"]);return(0,n.jsx)(o.Button,Object.assign({css:we,className:(0,t.classNames)("edge",i)},a,{children:(0,n.jsxs)("div",{className:(0,t.classNames)("content",{unified:!l},{"none-select":s<0}),children:[l&&(0,n.jsxs)(t.React.Fragment,{children:[(0,n.jsx)("div",{className:(0,t.classNames)("edge top",{selected:0===s})}),(0,n.jsxs)("div",{className:"middle",children:[(0,n.jsx)("div",{className:(0,t.classNames)("edge left",{selected:3===s})}),(0,n.jsx)("div",{className:(0,t.classNames)("edge right",{selected:1===s})})]}),(0,n.jsx)("div",{className:(0,t.classNames)("edge bottom",{selected:2===s})})]}),(0,n.jsx)("div",{className:"inner-box"})]})}))};var Ce=function(e,t){var i={};for(var s in e)Object.prototype.hasOwnProperty.call(e,s)&&t.indexOf(s)<0&&(i[s]=e[s]);if(null!=e&&"function"==typeof Object.getOwnPropertySymbols){var l=0;for(s=Object.getOwnPropertySymbols(e);l<s.length;l++)t.indexOf(s[l])<0&&Object.prototype.propertyIsEnumerable.call(e,s[l])&&(i[s[l]]=e[s[l]])}return i};const ze=e=>{const{type:i="edge",detached:s,onDetachedChange:l,onClick:a}=e,r=Ce(e,["type","detached","onDetachedChange","onClick"]),c=(e,t)=>{null==l||l(e),null==a||a(t)},d=t.hooks.useTranslation(o.defaultMessages),g=d("borderRadius"),p=d("unified"),u=d("independent");return(0,n.jsxs)(n.Fragment,{children:["edge"===i&&(0,n.jsxs)(o.AdvancedButtonGroup,{role:"radiogroup","aria-label":g,children:[(0,n.jsx)(fe,Object.assign({active:!s,detached:!1,title:p,"aria-label":p},r,{onClick:e=>{c(!1,e)}})),(0,n.jsx)(fe,Object.assign({active:s,detached:!0,title:u,"aria-label":u},r,{onClick:e=>{c(!0,e)}}))]}),"corner"===i&&(0,n.jsxs)(o.AdvancedButtonGroup,{role:"radiogroup","aria-label":g,children:[(0,n.jsx)(je,Object.assign({active:!s,detached:!1,title:p,"aria-label":p},r,{onClick:e=>{c(!1,e)}})),(0,n.jsx)(je,Object.assign({active:s,detached:!0,title:u,"aria-label":u},r,{onClick:e=>{c(!0,e)}}))]})]})};var De=function(e,t){var i={};for(var s in e)Object.prototype.hasOwnProperty.call(e,s)&&t.indexOf(s)<0&&(i[s]=e[s]);if(null!=e&&"function"==typeof Object.getOwnPropertySymbols){var l=0;for(s=Object.getOwnPropertySymbols(e);l<s.length;l++)t.indexOf(s[l])<0&&Object.prototype.propertyIsEnumerable.call(e,s[l])&&(i[s[l]]=e[s[l]])}return i};const Ae=(0,l.styled)("div")(()=>({width:"100%",".jimu-numeric-input":{zIndex:0,"&:focus-within":{zIndex:1}},".input-group-append":{zIndex:0,"&:focus-within":{zIndex:1}},".content":{".btn-group":{marginRight:"6px"},".input-group":{".input-group-append":{marginLeft:"0"}}}})),Te=[o.DistanceUnits.PIXEL,o.DistanceUnits.PERCENTAGE],Se=e=>{var i,s;const{type:l="edge",value:a,units:r=Te,min:c=0,max:d=100,disabled:g=!1,className:p,style:u,onChange:m,separated:h=!0,applyDefaultValue:M=!0}=e,x=De(e,["type","value","units","min","max","disabled","className","style","onChange","separated","applyDefaultValue"]),I=(e=>{let t=e;if((null==e?void 0:e.number)&&4!==e.number.length){const i=o.styleUtils.expandStyleArray(e.number);t=Object.assign(Object.assign({},t),{number:i})}return t})(a),y=null!==(s=null!==(i=null==I?void 0:I.unit)&&void 0!==i?i:null==r?void 0:r[0])&&void 0!==s?s:Te[0],[b,v]=t.React.useState(()=>(e=>{const t=null==e?void 0:e.number;return!!t&&!(t[0]===t[1]&&t[1]===t[2]&&t[2]===t[3])})(I)),[j,N]=t.React.useState(-1);return(0,n.jsx)(Ae,{className:(0,t.classNames)("style-setting--four-edges",p),style:u,children:(0,n.jsxs)("div",{className:"content d-flex",children:[h&&(0,n.jsx)(ze,{type:l,detached:b,activated:j,disabled:g,onDetachedChange:e=>{var t;if(!g){if(!e){let e=null===(t=null==I?void 0:I.number)||void 0===t?void 0:t[0];e=M?null!=e?e:0:null!=e&&""!==e?Math.floor(e):e;const i=o.styleUtils.expandStyleArray([e]);null==m||m({number:i,unit:y})}v(e)}}}),(0,n.jsx)(ye,Object.assign({type:l,detached:b,value:I,min:c,max:d,disabled:g,units:r,onChange:m},x,{onActivatedChange:N,applyDefaultValue:M}))]})})};var Oe=function(e,t){var i={};for(var s in e)Object.prototype.hasOwnProperty.call(e,s)&&t.indexOf(s)<0&&(i[s]=e[s]);if(null!=e&&"function"==typeof Object.getOwnPropertySymbols){var l=0;for(s=Object.getOwnPropertySymbols(e);l<s.length;l++)t.indexOf(s[l])<0&&Object.prototype.propertyIsEnumerable.call(e,s[l])&&(i[s[l]]=e[s[l]])}return i};const Le=e=>{const{className:i,value:s,placeholder:l="##",onChange:a}=e,r=Oe(e,["className","value","placeholder","onChange"]),c=t.React.useMemo(()=>"function"==typeof(null==s?void 0:s.asMutable)?s.asMutable({deep:!0}):s,[s]),d=t.hooks.useTranslation(o.defaultMessages),g=t.React.useMemo(()=>d("borderRadius"),[d]);return(0,n.jsx)(Se,Object.assign({type:"corner",value:c,onChange:e=>{null==a||a((0,t.Immutable)(e))},unifiedAriaLabel:g,unifiedTitle:g,placeholder:l},r,{className:(0,t.classNames)("style-setting--border-radius",i)}))};var ke=d(88073),Pe=d.n(ke);const Be=e=>(0,n.jsx)(U,Object.assign({},e,{src:Pe()}));var Ze=d(44616),Ee=d.n(Ze);const Re=e=>(0,n.jsx)(U,Object.assign({},e,{src:Ee()}));var Ye=d(9932),Fe=d.n(Ye);const Ge=e=>(0,n.jsx)(U,Object.assign({},e,{src:Fe()}));var Qe=d(34558),Ve=d.n(Qe);const We=e=>(0,n.jsx)(U,Object.assign({},e,{src:Ve()}));var He=d(88385),Ue=d.n(He);const Je=e=>(0,n.jsx)(U,Object.assign({},e,{src:Ue()}));var Xe=d(24447),Ke=d.n(Xe);const $e=e=>(0,n.jsx)(U,Object.assign({},e,{src:Ke()}));var _e=d(73051),qe=d.n(_e);const et=e=>(0,n.jsx)(U,Object.assign({},e,{src:qe()}));var tt=d(40392),it=d.n(tt);const st=e=>(0,n.jsx)(U,Object.assign({},e,{src:it()}));var lt=function(e,t){var i={};for(var s in e)Object.prototype.hasOwnProperty.call(e,s)&&t.indexOf(s)<0&&(i[s]=e[s]);if(null!=e&&"function"==typeof Object.getOwnPropertySymbols){var l=0;for(s=Object.getOwnPropertySymbols(e);l<s.length;l++)t.indexOf(s[l])<0&&Object.prototype.propertyIsEnumerable.call(e,s[l])&&(i[s[l]]=e[s[l]])}return i};const nt=e=>{const{type:i,value:s,size:l,applyDefaultValue:a=!0,onChange:r}=e,c=lt(e,["type","value","size","applyDefaultValue","onChange"]),d=a?null!=s&&s:s,g="lg"===l?"l":"m",p=t.hooks.useTranslation(o.defaultMessages),u=null!=d?p(i):p("fontStyleIneffective",{fontStyle:p(i)});return(0,n.jsxs)(o.Button,Object.assign({icon:!0,size:l,color:d?"primary":"default",variant:"contained","aria-pressed":!!d,title:u,"aria-label":u,onClick:e=>{r(!d,e)}},c,{children:["bold"===i&&(null!=d?(0,n.jsx)(Be,{size:g}):(0,n.jsx)(st,{size:g})),"italic"===i&&(null!=d?(0,n.jsx)(Re,{size:g}):(0,n.jsx)(et,{size:g})),"underline"===i&&(null!=d?(0,n.jsx)(Ge,{size:g}):(0,n.jsx)($e,{size:g})),"strike"===i&&(null!=d?(0,n.jsx)(We,{size:g}):(0,n.jsx)(Je,{size:g}))]}))};var ot=function(e,t){var i={};for(var s in e)Object.prototype.hasOwnProperty.call(e,s)&&t.indexOf(s)<0&&(i[s]=e[s]);if(null!=e&&"function"==typeof Object.getOwnPropertySymbols){var l=0;for(s=Object.getOwnPropertySymbols(e);l<s.length;l++)t.indexOf(s[l])<0&&Object.prototype.propertyIsEnumerable.call(e,s[l])&&(i[s[l]]=e[s[l]])}return i};const at=["bold","italic","underline","strike"],rt=e=>{const{types:i=at,bold:s,italic:l,underline:a,strike:r,onChange:c,"aria-label":d,size:g="sm",applyDefaultValue:p=!0}=e,u=ot(e,["types","bold","italic","underline","strike","onChange","aria-label","size","applyDefaultValue"]),m=t.hooks.useTranslation(o.defaultMessages),h=d||m("fontStyle");return(0,n.jsx)(o.ButtonGroup,Object.assign({size:g},u,{role:"group","aria-label":h,children:i.map((t,i)=>(0,n.jsx)(nt,{type:t,value:e[t],applyDefaultValue:p,onChange:e=>{null==c||c(t,e)}},i))}))};var ct=d(9016),dt=d.n(ct),gt=function(e,t){var i={};for(var s in e)Object.prototype.hasOwnProperty.call(e,s)&&t.indexOf(s)<0&&(i[s]=e[s]);if(null!=e&&"function"==typeof Object.getOwnPropertySymbols){var l=0;for(s=Object.getOwnPropertySymbols(e);l<s.length;l++)t.indexOf(s[l])<0&&Object.prototype.propertyIsEnumerable.call(e,s[l])&&(i[s[l]]=e[s[l]])}return i};const pt=e=>{const i=(0,l.useTheme2)(),s=t.hooks.useTranslation(o.defaultMessages),{className:a,bold:r,italic:c,strike:d,underline:g,applyDefaultValue:p=!0,color:u,size:m,onChange:h}=e,M=gt(e,["className","bold","italic","strike","underline","applyDefaultValue","color","size","onChange"]),x=p?null!=m?m:"16px":m,I=(e,t)=>{null==h||h(e,t)};return(0,n.jsxs)("div",Object.assign({className:(0,t.classNames)("d-flex justify-content-between w-100",a)},M,{children:[(0,n.jsx)(rt,{applyDefaultValue:p,bold:r,italic:c,strike:d,underline:g,onChange:I}),(0,n.jsx)(W.ThemeColorPicker,{"aria-label":s("fontColor"),icon:dt(),type:"with-icon",specificTheme:i,value:u,onChange:e=>{I("color",e)}}),(0,n.jsx)(Y,{placeholder:"##",applyDefaultValue:p,"aria-label":s("fontSize"),min:4,max:999,style:{width:"35%"},value:x,onChange:e=>{var t,i;const s=p?null!==(t=null==e?void 0:e.distance)&&void 0!==t?t:0:null==e?void 0:e.distance,l=null!==(i=null==e?void 0:e.unit)&&void 0!==i?i:"px";null==h||h("size",null!=s?`${s}${l}`:null)}})]}))};var ut=d(79889),mt=d.n(ut);const ht=e=>(0,n.jsx)(U,Object.assign({},e,{src:mt()}));var Mt=d(30073),xt=d.n(Mt);const It=e=>(0,n.jsx)(U,Object.assign({},e,{src:xt()}));var yt=d(50652),bt=d.n(yt);const vt=e=>(0,n.jsx)(U,Object.assign({},e,{src:bt()}));var jt=d(85010),Nt=d.n(jt);const wt=e=>(0,n.jsx)(U,Object.assign({},e,{src:Nt()}));var ft=function(e,t){var i={};for(var s in e)Object.prototype.hasOwnProperty.call(e,s)&&t.indexOf(s)<0&&(i[s]=e[s]);if(null!=e&&"function"==typeof Object.getOwnPropertySymbols){var l=0;for(s=Object.getOwnPropertySymbols(e);l<s.length;l++)t.indexOf(s[l])<0&&Object.prototype.propertyIsEnumerable.call(e,s[l])&&(i[s[l]]=e[s[l]])}return i};const Ct=e=>{var i,s;const l=null===(s=null===(i=(0,t.getAppStore)().getState())||void 0===i?void 0:i.appContext)||void 0===s?void 0:s.isRTL,{buttonType:a="default",textAlign:r=(l?o.TextAlignValue.RIGHT:o.TextAlignValue.LEFT),onChange:c,className:d,showJustify:g=!1,autoFlip:p=!1}=e,u=ft(e,["buttonType","textAlign","onChange","className","showJustify","autoFlip"]),m=t.hooks.useTranslation(o.defaultMessages);return(0,n.jsxs)(o.AdvancedButtonGroup,Object.assign({},u,{role:"radiogroup","aria-label":m("alignment"),className:(0,t.classNames)("text-alignment",d,{"flex-row-reverse":l&&p}),children:[(0,n.jsx)(o.Button,{title:m(l&&!p?"right":"left"),type:a,icon:!0,size:"sm",active:r===o.TextAlignValue.LEFT,onClick:()=>{c(o.TextAlignValue.LEFT)},children:(0,n.jsx)(ht,{autoFlip:!p})}),(0,n.jsx)(o.Button,{title:m("center"),type:a,icon:!0,size:"sm",active:r===o.TextAlignValue.CENTER,onClick:()=>{c(o.TextAlignValue.CENTER)},children:(0,n.jsx)(It,{})}),(0,n.jsx)(o.Button,{title:m(l&&!p?"left":"right"),type:a,icon:!0,size:"sm",active:r===o.TextAlignValue.RIGHT,onClick:()=>{c(o.TextAlignValue.RIGHT)},children:(0,n.jsx)(vt,{autoFlip:!p})}),g&&(0,n.jsx)(o.Button,{title:m("justify"),type:a,icon:!0,size:"sm",active:r===o.TextAlignValue.JUSTIFY,onClick:()=>{c(o.TextAlignValue.JUSTIFY)},children:(0,n.jsx)(wt,{})})]}))};var zt=d(41496),Dt=d(82809),At=d.n(Dt);const Tt=e=>(0,n.jsx)(U,Object.assign({},e,{src:At()})),St=[o.DistanceUnits.PIXEL,o.DistanceUnits.PERCENTAGE],Ot=[zt.LayoutItemSizeModes.Auto,zt.LayoutItemSizeModes.Stretch,zt.LayoutItemSizeModes.Custom];class Lt extends t.React.PureComponent{constructor(e){super(e),this.handleChange=e=>{e!==this.props.mode&&this.props.onModeChange(e)},this.nls=e=>this.props.intl?this.props.intl.formatMessage({id:e,defaultMessage:o.defaultMessages[e]}):e,this.getPopperStyle=()=>t.css`
      .units-list {
        border-radius: 2px;
        background: var(--ref-palette-neutral-500);
        padding: 2px 0;
        .style-setting--markable-item {
          height: ${t.polished.rem(26)};
        }
        .unit-item {
          justify-content: flex-start;
        }
      }
    `}getStyle(){return t.css`
      background: var(--ref-palette-neutral-300);
      height: 26px;

      .side-label {
        font-size: 10px;
      }

      .prop-label {
        background-color: var(--ref-palette-neutral-500);
        font-size: 12px;
        line-height: 26px;
        color: var(--ref-palette-neutral-900);
      }

      .jimu-dropdown {
        z-index: 0;

        &:focus-within {
          z-index: 1;
        }
      }

      .style-setting--input-unit {
        background: var(--ref-palette-neutral-300);
        border-radius: 2px;
        height: 26px;
        flex-grow: 1;
        z-index: 0;

        &:focus-within {
          z-index: 1;
        }

        input {
          height: 100%;
          font-size: 12px;
          padding: 0;
          text-align: center;
        }
        .style-setting--unit-selector {
          background: var(--ref-palette-neutral-300);
          color: var(--ref-palette-black);
          height: 26px;
          width: auto;
          min-width: 0;
          padding: 0;
          margin-left: 0;
          font-size: 12px;
          border: none;
        }
      }
    `}render(){var e;const{mode:i,value:s,disableModeSelect:l=!1,disabled:a}=this.props;if(a)return(0,n.jsx)("div",{className:"d-flex size-editor w-100",css:this.getStyle(),children:(0,n.jsx)("div",{title:this.nls(zt.LayoutItemSizeModes.Auto.toLowerCase()),className:"prop-label px-2 text-truncate text-center w-100",children:this.nls(zt.LayoutItemSizeModes.Auto.toLowerCase())})});const r=null!==(e=this.props.sizeModes)&&void 0!==e?e:Ot;return(0,n.jsxs)("div",{className:"d-flex size-editor w-100",css:this.getStyle(),children:[!l&&(0,n.jsxs)(o.Dropdown,{direction:"down",size:"sm",menuItemCheckMode:"singleCheck",children:[(0,n.jsx)(o.DropdownButton,{arrow:!0,icon:!0,size:"sm",className:"p-0"}),(0,n.jsx)(o.DropdownMenu,{className:"p-0",css:t.css`min-width: 5rem;`,children:r.map((e,s)=>(0,n.jsx)(o.DropdownItem,{active:e===i,"aria-label":this.nls(e.toLowerCase()),onClick:()=>{this.handleChange(e)},children:(0,n.jsxs)("div",{className:"d-flex alitn-items-center justify-content-start w-100",children:[(0,n.jsx)(Tt,{className:"mr-2",css:t.css`visibility: ${e===i?"visible":"hidden"}`}),this.nls(e.toLowerCase())]})},s))})]}),i!==zt.LayoutItemSizeModes.Custom&&(0,n.jsx)("div",{className:"prop-label flex-grow-1 px-2 text-truncate text-center",title:"function"==typeof(null==i?void 0:i.toLowerCase)&&this.nls(i.toLowerCase()),children:"function"==typeof(null==i?void 0:i.toLowerCase)&&this.nls(i.toLowerCase())}),i===zt.LayoutItemSizeModes.Custom&&(0,n.jsx)(Y,{units:this.props.availableUnits||St,min:0,max:1/0,precision:2,value:zt.utils.normalizeLinearUnit(s,2),onChange:this.props.onChange})]})}}Lt.defaultProps={disableModeSelect:!1,onChange:()=>null};const kt=(0,t.injectIntl)(Lt);var Pt=d(35809);const Bt=e=>(0,n.jsx)(U,Object.assign({},e,{src:dt()}));var Zt=d(60790),Et=d.n(Zt);const Rt=e=>(0,n.jsx)(U,Object.assign({},e,{src:Et()})),Yt=(0,l.styled)("div")`
  padding: var(--sys-spacing-1);
  cursor: pointer;
`,Ft=e=>{const{backgroundColor:i,foregroundColor:s,theme:a,className:r,style:c}=e,d=(0,t.useIntl)();let g=21;i&&s&&a&&(g=l.colorUtils.getThemeColorContrastRatio(i,s,a));const p="number"==typeof g&&!Number.isNaN(g)&&g<4.5,u=d.formatNumber(g,{maximumFractionDigits:2}),m=t.hooks.useTranslation(o.defaultMessages);return p&&(0,n.jsx)(o.Tooltip,{title:m("insufficientColorContrast",{contrastRatio:u}),children:(0,n.jsx)(Yt,{className:(0,t.classNames)("style-setting--color-contrast-warning",r),style:c,children:(0,n.jsx)(Rt,{color:"var(--sys-color-warning)",size:16})})})};var Gt=function(e,t){var i={};for(var s in e)Object.prototype.hasOwnProperty.call(e,s)&&t.indexOf(s)<0&&(i[s]=e[s]);if(null!=e&&"function"==typeof Object.getOwnPropertySymbols){var l=0;for(s=Object.getOwnPropertySymbols(e);l<s.length;l++)t.indexOf(s[l])<0&&Object.prototype.propertyIsEnumerable.call(e,s[l])&&(i[s[l]]=e[s[l]])}return i};const Qt=(0,l.styled)("div")({display:"flex",flexDirection:"column",width:"100%","> .setting-row":{display:"flex",alignItems:"center",justifyContent:"space-between",marginTop:"0.75rem",marginBottom:"0"},".jimu-builder--color":{width:"40px",height:"20px"},".fill-type":{width:"50%"}}),Vt={fillType:o.FillType.FILL,image:{url:""}},Wt=e=>{var i,s,a,r;const{className:c,background:d,applyDefaultValue:g=!0,onChange:p,hasForeground:u,foreground:m,onForegroundChange:h}=e,M=Gt(e,["className","background","applyDefaultValue","onChange","hasForeground","foreground","onForegroundChange"]),x=(0,l.useTheme)(),I=(0,l.useTheme2)(),y=t.hooks.useTranslation(o.defaultMessages),b=null!==(s=null===(i=null==d?void 0:d.image)||void 0===i?void 0:i.originalName)&&void 0!==s?s:"",v=t.React.useId(),j=null==d?void 0:d.color,N=null!==(a=null==d?void 0:d.fillType)&&void 0!==a?a:Vt.fillType,w=g?null!==(r=null==d?void 0:d.image)&&void 0!==r?r:Vt.image:null==d?void 0:d.image,f=t.React.useMemo(()=>[{value:o.FillType.FIT,label:y("fit")},{value:o.FillType.FILL,label:y("fill")},{value:o.FillType.CENTER,label:y("center")},{value:o.FillType.TILE,label:y("tile")},{value:o.FillType.STRETCH,label:y("stretch")}],[y]);return(0,n.jsxs)(Qt,Object.assign({className:(0,t.classNames)(c,"jimu-builder--background-setting")},M,{children:[(0,n.jsxs)(le.SettingRow,{label:y("fill"),children:[u&&(0,n.jsx)(Ft,{backgroundColor:j,foregroundColor:m,theme:I||x}),(0,n.jsx)(W.ThemeColorPicker,{className:"ml-auto",value:j,title:y("fillColor"),"aria-label":y("fillColor"),specificTheme:I||x,onChange:e=>{null==p||p({color:e,fillType:N,image:w})}}),u&&(0,n.jsx)(W.ThemeColorPicker,{title:y("foregroundColor"),"aria-label":y("foregroundColor"),className:"ml-1",type:"with-icon",icon:(0,n.jsx)(Bt,{size:"s"}),specificTheme:I||x,value:m,onChange:h})]}),(0,n.jsxs)(le.SettingRow,{className:"background-image",label:y("image"),children:[(0,n.jsx)(Pt.ImageSelector,Object.assign({widgetId:"background-setting",buttonLabel:y("browse"),buttonSize:"sm",className:"w-50",imageParam:w,onChange:e=>{null==p||p({color:j,fillType:N,image:g?null!=e?e:Vt.image:e})},"aria-label":y("browseImage")},b?{"aria-describedby":v}:{},{buttonClassName:"text-dark d-flex justify-content-center btn-browse"})),b&&(0,n.jsx)("div",{id:v,style:{display:"none"},"aria-label":y("numSelected",{number:b})})]}),(0,n.jsx)(le.SettingRow,{className:"background-image-fill-type",label:y("position"),children:(0,n.jsx)(o.Select,{size:"sm",name:"bg-position",value:N,className:"fill-type","aria-label":y("position"),onChange:e=>{const t=e.target.value;null==p||p({color:j,fillType:t,image:w})},children:f.map((e,t)=>{var i;return(0,n.jsx)("option",{value:e.value,children:null!==(i=e.label)&&void 0!==i?i:e.value},t)})})})]}))};var Ht=d(15495),Ut=d.n(Ht);const Jt=e=>(0,n.jsx)(U,Object.assign({},e,{src:Ut()}));var Xt=d(6983),Kt=d.n(Xt);const $t=e=>(0,n.jsx)(U,Object.assign({},e,{src:Kt()}));var _t=function(e,t){var i={};for(var s in e)Object.prototype.hasOwnProperty.call(e,s)&&t.indexOf(s)<0&&(i[s]=e[s]);if(null!=e&&"function"==typeof Object.getOwnPropertySymbols){var l=0;for(s=Object.getOwnPropertySymbols(e);l<s.length;l++)t.indexOf(s[l])<0&&Object.prototype.propertyIsEnumerable.call(e,s[l])&&(i[s[l]]=e[s[l]])}return i};const qt=["var(--ref-palette-primary-100)","var(--ref-palette-primary-200)","var(--ref-palette-primary-300)","var(--ref-palette-neutral-300)","var(--ref-palette-neutral-500)","var(--ref-palette-neutral-600)","var(--ref-palette-neutral-700)"],ei=(0,l.styled)(o.DropdownMenu)(({theme:e})=>({minWidth:"unset",padding:0,".popper-box":{padding:e.sys.spacing(4)},".dropdown-menu--inner":{overflow:"visible"},".jimu-dropdown-menu-panel .dropdown-item":{padding:0,marginTop:e.sys.spacing(2),"&:hover":{background:"transparent !important"}},".jimu-keyboard-nav & .jimu-dropdown-item:focus":{outline:`2px solid ${e.sys.color.primary.main}`,outlineOffset:"2px",background:"transparent"},".divider":{height:" 1px",backgroundColor:e.sys.color.divider.primary}})),ti=(0,l.styled)(o.DropdownItem)(({theme:e,styleState:t})=>{const{variant:i,color:s}=t;return{".color-item":{width:"88px",height:"24px",position:"relative","&.null-color":{border:`2px solid ${e.sys.color.divider.primary}`,background:`linear-gradient(\n        to top right,\n        rgba(0, 0, 0, 0) 0%,\n        rgba(0, 0, 0, 0) calc(50% - 1.5px),\n        ${e.sys.color.divider.primary} 50%,\n        rgba(0, 0, 0, 0) calc(50% + 1.5px),\n        rgba(0, 0, 0, 0) 100%\n      )`},"&.has-color":{border:"contained"===i?"none":`2px solid ${s}`,background:"contained"===i?s:null},"&.custom-color":{lineHeight:"24px",textAlign:"center",color:e.sys.color.action.text,border:`1px solid ${e.sys.color.divider.primary}`},"> div":{top:`${"contained"===i?0:"-2px"}`,right:`${"contained"===i?0:"-2px"}`}}}}),ii=(0,l.styled)("div")(({theme:e})=>({position:"absolute",".icon-container":{display:"flex",justifyContent:"end",alignItems:"start",width:"16px",height:"16px",background:`linear-gradient(to top right, transparent 50%, ${e.sys.color.primary.light} 50% 100%)`,svg:{marginTop:"1px",marginRight:"1px",color:e.sys.color.primary.text}}})),si=()=>(0,n.jsx)(ii,{children:(0,n.jsx)("div",{className:"icon-container",children:(0,n.jsx)($t,{color:"var(--ref-palette-white)",size:8})})}),li=e=>{const{className:i,isDarkTheme:s,variant:a="contained",title:r,value:c,colorList:d=qt,isCustom:g,onChange:p,onCustomClick:u}=e,m=_t(e,["className","isDarkTheme","variant","title","value","colorList","isCustom","onChange","onCustomClick"]),[h,M]=t.React.useState(!1),x=s?"#FFF":"#000",I=t.hooks.useTranslation(o.defaultMessages);return(0,n.jsxs)(o.Dropdown,Object.assign({isOpen:h,className:(0,t.classNames)(i,"jimu-builder--theme-predefined-color-selector"),toggle:()=>{M(!h)}},m,{children:[(0,n.jsx)(o.Tooltip,{title:r,children:(0,n.jsx)(o.DropdownButton,{className:"jimu-outline-inside",icon:!0,variant:"text",arrow:!1,children:(0,n.jsx)(Jt,{})})}),(0,n.jsxs)(ei,{className:l.Theme2GlobalStyleClassName,children:[(0,n.jsx)(ti,{styleState:{variant:a},className:"jimu-outline-inside",onClick:()=>{p(null)},title:I("none"),"aria-label":I("none"),children:(0,n.jsx)("div",{className:"color-item null-color",children:!c&&!g&&(0,n.jsx)(si,{})})},"null"),d.map((e,t)=>(0,n.jsx)(ti,{styleState:{variant:a,color:e},className:"jimu-outline-inside",onClick:()=>{p(e)},title:I(`backgroundStyle${t+1}`),"aria-label":I(`backgroundStyle${t+1}`),children:(0,n.jsxs)("div",{className:"color-item has-color d-flex justify-content-center align-items-center",style:{color:x},children:["contained"===a&&(0,n.jsx)("span",{children:"A"}),!g&&e===c&&(0,n.jsx)(si,{})]})},e)),(0,n.jsx)(o.DropdownItem,{divider:!0}),(0,n.jsx)(ti,{className:"jimu-outline-inside",onClick:u,styleState:{variant:a},title:I("custom"),"aria-label":I("custom"),children:(0,n.jsxs)("div",{className:"color-item custom-color text-truncate px-1",children:[I("custom"),g&&(0,n.jsx)(si,{})]})})]})]}))},ni=["var(--primary-100)","var(--primary-200)","var(--primary-300)","var(--light-100)","var(--light-300)","var(--light-500)","var(--light-700)"],oi=["color-mix(in srgb, var(--sys-color-primary-main) 15%, #FFFFFF 85%)","color-mix(in srgb, var(--sys-color-primary-main) 25%, #FFFFFF 75%)","color-mix(in srgb, var(--sys-color-primary-main) 35%, #FFFFFF 65%)","color-mix(in srgb, var(--sys-color-secondary-main) 15%, #FFFFFF 85%)","color-mix(in srgb, var(--sys-color-secondary-main) 25%, #FFFFFF 75%)","color-mix(in srgb, var(--sys-color-secondary-main) 35%, #FFFFFF 65%)","var(--sys-color-surface-paper)"],ai=["color-mix(in srgb, var(--sys-color-primary-main) 15%, #000000 85%)","color-mix(in srgb, var(--sys-color-primary-main) 25%, #000000 75%)","color-mix(in srgb, var(--sys-color-primary-main) 35%, #000000 65%)","color-mix(in srgb, var(--sys-color-secondary-main) 15%, #000000 85%)","color-mix(in srgb, var(--sys-color-secondary-main) 25%, #000000 75%)","color-mix(in srgb, var(--sys-color-secondary-main) 35%, #000000 65%)","var(--sys-color-surface-paper)"];function ri(e){var i,s,a;const{background:r,onChange:c,hasForeground:d,foreground:g,onForegroundChange:p,onBothChange:u}=e,m="dark"===(null===(s=null===(i=(0,l.getAppThemeVariables)().sys)||void 0===i?void 0:i.color)||void 0===s?void 0:s.mode),h=(0,l.getTheme2Module)(),M=l.mapping.whetherIsNewTheme(h),x=m?ai:oi,[I,y]=t.React.useState(null!=r&&!x.includes(null==r?void 0:r.color)),b=t.hooks.useTranslation(o.defaultMessages),v=o.hooks.useClassicTheme()?ni:x;return(0,n.jsx)(le.SettingSection,{role:"group","aria-label":b("background"),title:(0,n.jsxs)("div",{className:"d-flex w-100 align-items-center justify-content-between",children:[(0,n.jsx)("div",{className:"text-truncate title2 hint-paper",children:b("background")}),!M&&(0,n.jsx)(li,{title:b("quickStyle"),isCustom:I,isDarkTheme:m,colorList:v,value:null==r?void 0:r.color,onChange:e=>{y(!1);const t=m?"#FFF":"#000";u({color:e,fillType:o.FillType.FILL},t)},onCustomClick:()=>{y(!0)}})]}),children:(M||I)&&(0,n.jsx)(Wt,{className:"mt-4",background:(null===(a=null==r?void 0:r.color)||void 0===a?void 0:a.startsWith("color-mix"))?void 0:r,hasForeground:d,foreground:g,onForegroundChange:p,onChange:e=>{(e=>{let i,s=(0,t.Immutable)(null!=r?r:{}),n=!1;for(const t in e)switch(t){case"fillType":s.fillType!==e[t]&&(s=s.set("fillType",e[t]));break;case"color":d&&s.color!==e[t]&&(i=l.colorUtils.getReadableThemeColor(e[t],(0,l.getAppThemeVariables)()),n=!0),s=s.set("color",e[t]);break;case"image":s=s.set("image",e[t])}d&&p&&n?u(s,i):c(s)})(e)}})})}const ci=["var(--primary-200)","var(--primary-400)","var(--primary-600)","var(--light-300)","var(--light-600)","var(--light-900)","var(--dark-300)"],di=["color-mix(in srgb, var(--sys-color-primary-main) 60%, #FFFFFF 40%)","color-mix(in srgb, var(--sys-color-primary-main) 80%, #FFFFFF 20%)","color-mix(in srgb, var(--sys-color-primary-main) 100%, #FFFFFF 0%)","color-mix(in srgb, var(--sys-color-secondary-main) 60%, #FFFFFF 40%)","color-mix(in srgb, var(--sys-color-secondary-main) 40%, #FFFFFF 80%)","color-mix(in srgb, var(--sys-color-secondary-main) 100%, #FFFFFF 0%)","var(--sys-color-divider-primary)"],gi=["color-mix(in srgb, var(--sys-color-primary-main) 60%, #000000 40%)","color-mix(in srgb, var(--sys-color-primary-main) 80%, #000000 20%)","color-mix(in srgb, var(--sys-color-primary-main) 100%, #000000 0%)","color-mix(in srgb, var(--sys-color-secondary-main) 60%, #000000 40%)","color-mix(in srgb, var(--sys-color-secondary-main) 80%, #000000 20%)","color-mix(in srgb, var(--sys-color-secondary-main) 100%, #000000 0%)","var(--sys-color-divider-primary)"];function pi(e){var i,s;const{border:a,borderTop:r,borderLeft:c,borderRight:d,borderBottom:g,borderRadius:p,onBorderChange:u,onBorderSideChange:m,onBorderRadiusChange:h}=e,M="dark"===(null===(s=null===(i=(0,l.getAppThemeVariables)().sys)||void 0===i?void 0:i.color)||void 0===s?void 0:s.mode),x=(0,l.getTheme2Module)(),I=l.mapping.whetherIsNewTheme(x),y=M?gi:di,[b,v]=t.React.useState(!1),j=t.hooks.useTranslation(o.defaultMessages),N=o.hooks.useClassicTheme()?ci:y;t.React.useEffect(()=>{if(null==p)if(null==r&&null==c&&null==d&&null==g){if(null!=a){const e=a.type!==o.NormalLineType.SOLID||"2px"!==a.width||null!=a.color&&""!==a.color&&N.every(e=>null==e||e!==a.color);return void v(e)}v(!1)}else v(!0);else v(!0)},[N,a,r,c,d,g,p]);return(0,n.jsx)(le.SettingSection,{role:"group","aria-label":j("border"),title:(0,n.jsxs)("div",{className:"d-flex w-100 align-items-center justify-content-between",children:[(0,n.jsx)("div",{className:"text-truncate title2 hint-paper",children:j("border")}),!I&&(0,n.jsx)(li,{title:j("quickStyle"),isCustom:b,isDarkTheme:M,variant:"outlined",colorList:N,value:null==a?void 0:a.color,onChange:e=>{v(!1),h(null),t.lodash.defer(()=>{u({color:e,type:o.NormalLineType.SOLID,width:"2px"})})},onCustomClick:()=>{v(!0)}})]}),children:(I||b)&&(0,n.jsxs)(t.React.Fragment,{children:[(0,n.jsx)(le.SettingRow,{flow:"wrap",children:(0,n.jsx)(se,{value:a,top:r,left:c,right:d,bottom:g,onSideChange:m,onChange:u})}),(0,n.jsx)(le.SettingRow,{flow:"wrap",role:"group","aria-label":j("borderRadius"),label:j("borderRadius"),children:(0,n.jsx)(Le,{applyDefaultValue:!1,value:p,onChange:h})})]})})}class ui extends t.React.PureComponent{constructor(e){super(e),this.translate=e=>this.props.intl?this.props.intl.formatMessage({id:e,defaultMessage:o.defaultMessages[e]}):e,this.toggleDropdown=()=>{this.setState({isDropdownOpen:!this.state.isDropdownOpen})},this.getStyle=()=>t.css`
      font-size: 13px;
      line-height: 18px;
    `,this.onCustomModeClick=()=>{if(this.props.isCustom)return;const{onChange:e,value:t}=this.props;if(null!=(null==t?void 0:t.presetStyle)){const i=Object.keys(this.props.shadowList).find(e=>this.props.shadowList[e]===t.presetStyle);if(i){const t=function(e){const t=(0,l.getTheme2)();let i;switch(e){case"none":i="none";break;case"small":i=t.sys.shadow.shadow1;break;case"large":i=t.sys.shadow.shadow3;break;default:i=t.sys.shadow.shadow2}if(i){const e=i.split(" ");if(e.length>=5){const t=i.lastIndexOf(e[3]);return{offsetX:e[0],offsetY:e[1],blur:e[2],spread:e[3],color:i.substring(t+e[3].length).trim()}}}return null}(i);if(t)return void e(!0,t)}}e(!0,{})},this.createItem=e=>{const{value:i,isCustom:s,shadowList:l,onChange:a}=this.props,r=!s&&((null==i?void 0:i.presetStyle)===l[e]||"none"===e&&this.isEmpty());return(0,n.jsx)(o.DropdownItem,{css:this.getStyle(),"aria-label":this.translate(e),active:r,onClick:()=>{a(!1,{presetStyle:l[e]})},children:(0,n.jsxs)("div",{className:"d-flex w-100 align-items-center text-truncate",children:[r&&(0,n.jsx)(Tt,{}),!r&&(0,n.jsx)("div",{css:t.css`width: 1rem;`}),(0,n.jsx)("div",{className:"flex-grow-1 ml-2",children:this.translate(e)})]})},e)},this.state={isDropdownOpen:!1}}isEmpty(){const{value:e,shadowList:t}=this.props;return null==e||(null==e.presetStyle||e.presetStyle===t.none)&&["offsetX","offsetY","blur","spread"].every(t=>null==e[t]||0===parseInt(e[t]))}render(){const{className:e,shadowList:i,isCustom:s}=this.props;return(0,n.jsxs)(o.Dropdown,{isOpen:this.state.isDropdownOpen,className:(0,t.classNames)(e,"jimu-builder--theme-bx-setting"),toggle:this.toggleDropdown,menuItemCheckMode:"singleCheck",children:[(0,n.jsx)(o.Tooltip,{title:this.translate("quickStyle"),children:(0,n.jsx)(o.DropdownButton,{icon:!0,type:"tertiary",arrow:!1,className:"jimu-outline-inside",children:(0,n.jsx)(Jt,{})})}),(0,n.jsxs)(o.DropdownMenu,{className:"text-truncate",children:[Object.keys(i).map(e=>this.createItem(e)),(0,n.jsx)("div",{className:"my-2 px-2",css:t.css`height: 1px; background-color: var(--ref-palette-neutral-600);`}),(0,n.jsx)(o.DropdownItem,{active:s,onClick:this.onCustomModeClick,children:(0,n.jsxs)("div",{className:"d-flex w-100 align-items-center text-truncate",children:[s&&(0,n.jsx)(Tt,{}),!s&&(0,n.jsx)("div",{css:t.css`width: 1rem;`}),(0,n.jsx)("div",{className:"flex-grow-1 ml-2",children:this.translate("custom")})]})})]})]})}}ui.defaultProps={value:{offsetX:"0px",offsetY:"0px",blur:"0px",spread:"0px",color:void 0},shadowList:{none:"shadow-0",small:"shadow-1",default:"shadow-2",large:"shadow-3"},onChange:()=>null};const mi=(0,t.injectIntl)(ui),hi={none:"shadow-none",small:"shadow-sm",default:"shadow",large:"shadow-lg"},Mi={none:"shadow-0",small:"shadow-1",default:"shadow-2",large:"shadow-3"};function xi(e){const{value:i,onChange:s}=e,[l,a]=t.React.useState(!1),r=t.hooks.useTranslation(o.defaultMessages),c=o.hooks.useClassicTheme()?hi:Mi;t.React.useEffect(()=>{a(null!=i&&null==(null==i?void 0:i.presetStyle))},[i]);const d=t.React.useCallback((e,t)=>{e!==l&&a(e),s(t)},[l,s]);return(0,n.jsx)(le.SettingSection,{role:"group","aria-label":r("boxShadow"),title:(0,n.jsxs)("div",{className:"d-flex w-100 align-items-center justify-content-between",children:[(0,n.jsx)("div",{className:"text-truncate title2 hint-paper",children:r("boxShadow")}),(0,n.jsx)(mi,{shadowList:c,value:i,isCustom:l,onChange:d})]}),children:l&&(0,n.jsx)(ae,{className:"mt-4",value:i,onChange:s})})}var Ii=function(e,t){var i={};for(var s in e)Object.prototype.hasOwnProperty.call(e,s)&&t.indexOf(s)<0&&(i[s]=e[s]);if(null!=e&&"function"==typeof Object.getOwnPropertySymbols){var l=0;for(s=Object.getOwnPropertySymbols(e);l<s.length;l++)t.indexOf(s[l])<0&&Object.prototype.propertyIsEnumerable.call(e,s[l])&&(i[s[l]]=e[s[l]])}return i};const yi=(0,l.styled)("div")({".color-picker-block":{marginRight:"9px"}}),bi=e=>{const i=(0,l.useTheme2)(),{onChange:s,color:o,applyDefaultValue:a=!0,size:r,className:c,useColorPicker:d}=e,g=Ii(e,["onChange","color","applyDefaultValue","size","className","useColorPicker"]),p=a?null!=r?r:"12px":r;return(0,n.jsxs)(yi,Object.assign({className:(0,t.classNames)("size-color-setting d-flex",c)},g,{children:[!d&&(0,n.jsx)(W.ThemeColorPicker,{specificTheme:i,value:o,onChange:e=>{null==s||s("color",e)}}),d&&(0,n.jsx)(W.ColorPicker,{color:o,onChange:e=>{null==s||s("color",e)}}),(0,n.jsx)(Y,{placeholder:"##",applyDefaultValue:a,value:p,onChange:e=>{var t,i;const l=a?null!==(t=null==e?void 0:e.distance)&&void 0!==t?t:0:null==e?void 0:e.distance,n=null!==(i=null==e?void 0:e.unit)&&void 0!==i?i:"px";null==s||s("size",null!=l?`${l}${n}`:null)}})]}))},vi=e=>{const i=(0,l.useTheme2)(),{onlyBorderColor:s,icon:a,onChange:r,variant:c,hideTextStyle:d,onResetStyles:g}=e,{bold:p,italic:u,underline:m,strike:h,color:M,bg:x,size:I,border:y,borderTop:b,borderBottom:v,borderLeft:j,borderRight:N,borderRadius:w,icon:f}=c||{},C=t.hooks.useTranslation(o.defaultMessages,t.defaultMessages),z=w?t.polished.getValueAndUnit("none"===w?"0px":o.styleUtils.remToPixel(w||"0rem")):null,D=(0,t.Immutable)({number:[null==z?void 0:z[0]],unit:null==z?void 0:z[1]}),A=(e,i)=>{!i||Object.keys(i).every(e=>!i[e])?r(e,null):r(e,Object.keys(i).reduce((e,t)=>e[t]?e:e.without(t),(0,t.Immutable)(i)))},T=e=>null==e||"transparent"===e,S=e=>null==e||!(null==e?void 0:e.width)&&!(null==e?void 0:e.type)&&T(null==e?void 0:e.color),O=null==p&&null==u&&null==m&&null==h&&null==I&&T(M),L=null==f||!(null==f?void 0:f.size)&&T(null==f?void 0:f.color),k=S(y),P=k&&S(b)&&S(v)&&S(j)&&S(N),B=null==w||""===w,Z=e=>{g&&g("text"===e?["bold","italic","underline","strike","size","color"]:"border"===e?["border","borderTop","borderBottom","borderLeft","borderRight"]:[e])};return(0,n.jsxs)(n.Fragment,{children:[!d&&(0,n.jsx)(le.CollapsableResetPanel,{label:C("text"),role:"group","aria-label":C("text"),isEmpty:O,onReset:()=>{Z("text")},children:(0,n.jsx)(pt,{bold:p,italic:u,underline:m,strike:h,size:I,color:M,applyDefaultValue:!1,onChange:r})}),a&&(0,n.jsx)(le.CollapsableResetPanel,{label:C("icon"),role:"group","aria-label":C("icon"),isEmpty:L,onReset:()=>{Z("icon")},children:(0,n.jsx)(bi,{className:"fill-width",color:null==f?void 0:f.color,size:null==f?void 0:f.size,applyDefaultValue:!1,onChange:(e,t)=>{A("icon",Object.assign(Object.assign({},f),{[e]:t}))}})}),(0,n.jsx)(le.CollapsableResetPanel,{label:C("background"),role:"group","aria-label":C("background"),isEmpty:T(x),onReset:()=>{Z("bg")},children:(0,n.jsx)(le.SettingRow,{flow:"no-wrap",label:C("fill"),role:"group","aria-label":C("fill"),children:(0,n.jsx)(W.ThemeColorPicker,{specificTheme:i,value:x,onChange:e=>{r("bg",e||null)}})})}),s&&(0,n.jsx)(le.CollapsableResetPanel,{label:C("underline"),role:"group","aria-label":C("underline"),isEmpty:k,onReset:()=>{Z("border")},children:(0,n.jsx)(bi,{className:"fill-width",color:null==y?void 0:y.color,size:null==y?void 0:y.width,applyDefaultValue:!1,onChange:(e,t)=>{e="size"===e?"width":e,A("border",Object.assign(Object.assign({},y),{[e]:t}))}})}),!s&&(0,n.jsx)(le.CollapsableResetPanel,{label:C("border"),role:"group","aria-label":C("border"),isEmpty:P,onReset:()=>{Z("border")},children:(0,n.jsx)(se,{value:y,top:b,bottom:v,left:j,right:N,applyDefaultValue:!1,onChange:e=>{A("border",e)},onSideChange:(e,i)=>{A(t.lodash.camelCase(`border-${e}`),i)}})}),(0,n.jsx)(le.CollapsableResetPanel,{label:C("borderRadius"),role:"group","aria-label":C("borderRadius"),isEmpty:B,onReset:()=>{Z("borderRadius")},children:(0,n.jsx)(Le,{separated:!1,value:D,applyDefaultValue:!1,onChange:e=>{var t,i;r("borderRadius",null!=(null===(t=e.number)||void 0===t?void 0:t[0])?`${null===(i=e.number)||void 0===i?void 0:i[0]}${null==e?void 0:e.unit}`:null)}})})]})},ji=e=>{const{onChange:i,variant:s,onResetStyles:l}=e,{icon:o}=s||{},a=t.hooks.useTranslation(t.defaultMessages);return(0,n.jsx)(le.CollapsableResetPanel,{label:a("icon"),role:"group","aria-label":a("icon"),isEmpty:null==o,onReset:()=>{null==l||l(["icon"])},children:(0,n.jsx)(bi,{className:"fill-width",color:null==o?void 0:o.color,size:null==o?void 0:o.size,applyDefaultValue:!1,onChange:(e,t)=>{const s=Object.assign(Object.assign({},o||{}),{[e]:t});i("icon",Object.keys(s).every(e=>!s[e])?null:s)}})})},Ni=e=>"default"===e?"default":"active"===e?"selected":e,wi=e=>{const{variant:i,onChange:s,states:l=["default","active","hover"],icon:a,text:r,hideTextStyle:c,iconInText:d,onlyBorderColor:g,onWholeVariantChange:p}=e,u=t.React.useMemo(()=>{var e;return t.css`
      .tab-title-item{
        width: ${100/(null!==(e=null==l?void 0:l.length)&&void 0!==e?e:1)}%;
      }
     .style-setting--input-unit {
        width: ${t.polished.rem(80)};
      }
      ${""}
      .tab-content {
        padding-top: 8px;
        overflow: visible;
        .jimu-collapsable-panel {
          margin: 5px 0;
        }
      }
      .fill-width.size-color-setting {
        .style-setting--input-unit {
          flex: 1;
        }
      }
    `},[l]),m=t.hooks.useTranslation(o.defaultMessages),h=(e,t)=>{var s;let l=null===(s=null==i?void 0:i.item)||void 0===s?void 0:s[e];if(l)if(t.forEach(e=>{null!=(null==l?void 0:l[e])&&(l=l.without(e))}),Object.keys(l).length)p(i.setIn(["item",e],l));else{const t=i.item.without(e);if(Object.keys(t).length)p(i.set("item",t));else{const e=i.without("item");p(Object.keys(e).length?e:null)}}};return(0,n.jsx)(le.SettingRow,{flow:"wrap",className:"w-100",children:(0,n.jsx)(o.Tabs,{type:"pills",className:"flex-grow-1 w-100 h-100",fill:!0,css:u,defaultValue:"0",children:l.map((e,t)=>{var l,p;return(0,n.jsxs)(o.Tab,{id:t+"",className:"tab-title-item",title:m(Ni(e)),children:[a&&(0,n.jsx)(ji,{variant:null===(l=null==i?void 0:i.item)||void 0===l?void 0:l[e],onChange:(t,i)=>{s(e,t,i)},onResetStyles:t=>{h(e,t)}}),r&&(0,n.jsx)(vi,{variant:null===(p=null==i?void 0:i.item)||void 0===p?void 0:p[e],icon:d,onlyBorderColor:g,hideTextStyle:c,onChange:(t,i)=>{s(e,t,i)},onResetStyles:t=>{h(e,t)}})]},t)})})})};var fi=function(e,t){var i={};for(var s in e)Object.prototype.hasOwnProperty.call(e,s)&&t.indexOf(s)<0&&(i[s]=e[s]);if(null!=e&&"function"==typeof Object.getOwnPropertySymbols){var l=0;for(s=Object.getOwnPropertySymbols(e);l<s.length;l++)t.indexOf(s[l])<0&&Object.prototype.propertyIsEnumerable.call(e,s[l])&&(i[s[l]]=e[s[l]])}return i};const{useMemo:Ci}=t.React,zi=d(72197),Di=d(32601),Ai=d(75631),Ti=d(24548),Si=d(90436),Oi=e=>{const{size:i=12}=e,s=fi(e,["size"]),l=(e=>{const i=t.hooks.useTranslation(o.defaultMessages);return Ci(()=>[o.utils.toIconResult(zi,i("drawToolDot"),e),o.utils.toIconResult(Di,i("pill"),e),o.utils.toIconResult(Ai,i("rhombus"),e),o.utils.toIconResult(Ti,i("hollowCircle"),e),o.utils.toIconResult(Si,i("filledDoubleCircle"),e)],[e,i])})(i);return(0,n.jsx)(Pt.IconPicker,Object.assign({groups:"none",customIcons:l},s))},Li=d(13138),ki=d(23326),Pi=d(8371),Bi=d(58362),Zi=d(81028),Ei=d(33949),Ri=d(37541),Yi=[{icon:Li,type:t.AnimationType.None},{type:t.AnimationType.FadeIn,icon:ki,supportedTriggers:[t.AnimationTriggerType.ScrollIntoView]},{type:t.AnimationType.FloatIn,icon:Pi,supportedTriggers:[t.AnimationTriggerType.ScrollIntoView],supportedDirections:[t.AnimationDirection.Top,t.AnimationDirection.Bottom,t.AnimationDirection.Left,t.AnimationDirection.Right]},{type:t.AnimationType.FlyIn,icon:Bi,supportedTriggers:[t.AnimationTriggerType.ScrollIntoView],supportedDirections:[t.AnimationDirection.Top,t.AnimationDirection.Bottom,t.AnimationDirection.Left,t.AnimationDirection.Right]},{type:t.AnimationType.SpinIn,icon:Zi,supportedTriggers:[t.AnimationTriggerType.ScrollIntoView]},{type:t.AnimationType.WipeIn,icon:Ei,supportedTriggers:[t.AnimationTriggerType.ScrollIntoView],supportedDirections:[t.AnimationDirection.Top,t.AnimationDirection.Bottom,t.AnimationDirection.Left,t.AnimationDirection.Right]},{type:t.AnimationType.ZoomIn,icon:Ri,supportedTriggers:[t.AnimationTriggerType.ScrollIntoView]}],Fi=[{icon:Li,type:t.AnimationType.None},{icon:ki,type:t.AnimationType.FadeIn},{icon:Pi,type:t.AnimationType.FloatIn,supportedDirections:[t.AnimationDirection.Top,t.AnimationDirection.Bottom,t.AnimationDirection.Left,t.AnimationDirection.Right]},{icon:Ei,type:t.AnimationType.WipeIn,supportedDirections:[t.AnimationDirection.Top,t.AnimationDirection.Bottom,t.AnimationDirection.Left,t.AnimationDirection.Right]},{icon:Ri,type:t.AnimationType.ZoomIn}];var Gi=d(52245),Qi=d.n(Gi);const Vi=e=>(0,n.jsx)(U,Object.assign({},e,{src:Qi()}));var Wi=d(77118),Hi=d.n(Wi),Ui=d(51585),Ji=d.n(Ui),Xi=d(86106),Ki=d.n(Xi),$i=d(40977),_i=d.n($i),qi=d(7351),es=d.n(qi);class ts extends t.React.PureComponent{constructor(){super(...arguments),this.onWidgetEffectTypeChanged=(e,i)=>{e.stopPropagation();const s=(0,t.Immutable)(this.props.effectSetting||{});(null==s?void 0:s.type)===i?this.props.onPreviewClicked():this.props.isOneByOne?this.props.onSettingChange(s.set("type",i).setIn(["option","direction"],null).setIn(["option","start"],t.AnimationStartMode.AfterPrevious).setIn(["option","parentMode"],t.ParentAnimationMode.OneByOne)):this.props.onSettingChange(s.set("type",i).setIn(["option","direction"],null))},this.onDurationChange=e=>{const i=(0,t.Immutable)(this.props.effectSetting||{});this.props.onSettingChange(i.setIn(["option","configType"],e.target.value))},this.onStartModeChange=e=>{const i=(0,t.Immutable)(this.props.effectSetting||{});this.props.onSettingChange(i.setIn(["option","start"],e.target.value))},this.onParentModeChange=e=>{const i=(0,t.Immutable)(this.props.effectSetting||{});this.props.onSettingChange(i.setIn(["option","parentMode"],e.target.value))},this.onWidgetEffectDirectionChanged=e=>{const i=(0,t.Immutable)(this.props.effectSetting||{});this.props.onSettingChange(i.setIn(["option","direction"],e.target.value))}}createAnimationCard(e,i){const{effectSetting:s}=this.props,l=(null==s?void 0:s.type)||t.AnimationType.None;return(0,n.jsxs)("div",{className:(0,t.classNames)("d-flex flex-column align-items-center card-item",{selected:e.type===l}),children:[(0,n.jsx)(o.Button,{icon:!0,role:"option","aria-label":this.props.formatMessage(e.type.toLowerCase()),"aria-selected":e.type===l,className:"d-flex justify-content-center card-content border-0",onClick:t=>{this.onWidgetEffectTypeChanged(t,e.type)},children:(0,n.jsx)(o.Icon,{className:"w-100",currentColor:!1,icon:e.icon||es(),size:72})}),(0,n.jsx)("div",{className:"card-name flex-grow-1 d-flex align-items-start mt-1",children:(0,n.jsx)("span",{className:"text-center card-name-content",title:this.props.formatMessage(e.type.toLowerCase()),children:this.props.formatMessage(e.type.toLowerCase())})})]},i)}chooseDirectionIcon(e){switch(e){case t.AnimationDirection.Bottom:return Hi();case t.AnimationDirection.Left:return _i();case t.AnimationDirection.Right:return Ki();case t.AnimationDirection.Top:return Ji();default:return null}}createEffectDirectionChooser(e){var i;const{effectSetting:s}=this.props;return(0,n.jsxs)("div",{className:"direction-select px-4 mb-4",children:[(0,n.jsx)("div",{className:"effect-title mb-2",children:this.props.formatMessage("direction")}),(0,n.jsx)(o.Select,{value:(null===(i=null==s?void 0:s.option)||void 0===i?void 0:i.direction)||t.AnimationDirection.Top,onChange:this.onWidgetEffectDirectionChanged,size:"sm","aria-label":this.props.formatMessage("direction"),children:e.map((e,t)=>(0,n.jsxs)("option",{value:e,children:[(0,n.jsx)(o.Icon,{className:"mx-1",icon:this.chooseDirectionIcon(e),size:12}),this.props.formatMessage(e.toLowerCase())]},t))})]})}getStyle(){return t.css`
      .animation-cards {
        padding: 0 16px 16px;
        display: grid;
        grid-template-columns: 1fr 1fr;
        grid-row-gap: 12px;
        grid-column-gap: 12px;
      }

      .separator {
        width: calc(100% - 2rem);
        height: 1px;
        margin: 0 1rem 1rem;
        background: var(--ref-palette-neutral-500);
      }

      .card-item {
        font-size: 13px;
        flex: 0 0 45%;

        user-select: none;
        cursor: pointer;
        position: relative;

        .card-content {
          width: 100%;
          height: 5rem;
          background-color: var(--ref-palette-neutral-300);
        }

        &.selected .card-content {
          outline: 2px solid var(--sys-color-primary-light);
        }

        .card-name {
          max-width: 90px;
          margin: 0 auto;
          color: var(--ref-palette-neutral-1100);
          .card-name-content {
            line-height: 1rem;
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
          }
        }
      }
    `}render(){var e,i,s,l,a,r;const{formatMessage:c,effectSetting:d,metaInfos:g,isRoot:p,isOneByOne:u}=this.props,m=g.find(e=>e.type===(null==d?void 0:d.type)),h=null!=d&&d.type!==t.AnimationType.None;return(0,n.jsx)("div",{className:"bg-default border-color-gray-400",css:this.getStyle(),children:(0,n.jsxs)("div",{className:"w-100 h-100 animation-panel-border",children:[(0,n.jsx)(o.ButtonGroup,{role:"listbox",className:"animation-cards",children:g.map((e,t)=>this.createAnimationCard(e,t))}),m&&m.type!==t.AnimationType.None&&(0,n.jsx)("div",{className:"separator"}),m&&m.type!==t.AnimationType.None&&(0,n.jsxs)("div",{className:"duration-input px-4 mb-4",children:[(0,n.jsx)("div",{className:"effect-title mb-2",children:this.props.formatMessage("effect")}),(0,n.jsx)(o.Select,{value:null!==(i=null===(e=null==d?void 0:d.option)||void 0===e?void 0:e.configType)&&void 0!==i?i:t.AnimationEffectType.Default,onChange:this.onDurationChange,size:"sm","aria-label":this.props.formatMessage("effect"),children:Object.entries(t.AnimationEffectType).map(([e,t],i)=>(0,n.jsx)("option",{value:t,children:c(e.toLowerCase())},i))})]}),(null==m?void 0:m.supportedDirections)&&this.createEffectDirectionChooser(m.supportedDirections),!p&&h&&u&&(0,n.jsxs)("div",{className:"start-input px-4 mb-4",children:[(0,n.jsx)("div",{className:"effect-title mb-2",children:this.props.formatMessage("start")}),(0,n.jsx)(o.Select,{value:null!==(l=null===(s=null==d?void 0:d.option)||void 0===s?void 0:s.start)&&void 0!==l?l:t.AnimationStartMode.WithPrevious,onChange:this.onStartModeChange,size:"sm","aria-label":this.props.formatMessage("start"),children:Object.entries(t.AnimationStartMode).map(([e,t],i)=>(0,n.jsx)("option",{value:t,children:c(e.toLowerCase())},i))})]}),h&&u&&(0,n.jsxs)("div",{className:"start-input px-4 mb-4",children:[(0,n.jsx)("div",{className:"effect-title mb-2",children:this.props.formatMessage("playAnimation")}),(0,n.jsx)(o.Select,{value:null!==(r=null===(a=null==d?void 0:d.option)||void 0===a?void 0:a.parentMode)&&void 0!==r?r:t.ParentAnimationMode.OneByOne,onChange:this.onParentModeChange,size:"sm","aria-label":this.props.formatMessage("playAnimation"),children:Object.entries(t.ParentAnimationMode).map(([e,t],i)=>(0,n.jsx)("option",{value:t,children:c(e.toLowerCase())},i))})]})]})})}}class is extends t.React.PureComponent{constructor(e){super(e),this.onAsOneSettingChange=e=>{this.props.onSettingChange(t.AnimationPlayMode.AsOne,e)},this.onOneByOneSettingChange=e=>{this.props.onSettingChange(t.AnimationPlayMode.OneByOne,e)},this.previewAsOne=()=>{this.props.onPreviewClicked(t.AnimationPlayMode.AsOne)},this.previewOneByOne=()=>{this.props.onPreviewClicked(t.AnimationPlayMode.OneByOne)},this.toggleAsOneOpened=()=>{this.setState({asOneOpened:!this.state.asOneOpened})},this.toggleOneByOneOpened=()=>{this.setState({oneByOneOpened:!this.state.oneByOneOpened})},this.state={asOneOpened:!0,oneByOneOpened:!(this.props.supportAsOne&&this.props.supportOneByOne)}}getStyle(){return t.css`
      .sub-header {
        padding: 0.5rem 0.5rem 0.5rem 1rem;

        .title {
          font-size: 14px;
        }
      }
    `}render(){const{formatMessage:e,supportOneByOne:i,supportAsOne:s,effectSetting:l,oneByOneSetting:a}=this.props,r=i&&s;return(0,n.jsxs)("div",{className:"bg-default border-color-gray-400",css:this.getStyle(),children:[s&&(0,n.jsx)(le.SettingSection,{className:"p-0",title:(0,n.jsxs)("div",{className:"w-100 d-flex justify-content-between align-items-center sub-header",children:[(0,n.jsx)("div",{className:"text-truncate title",title:i?this.props.selectedWidgetLabel:"",css:t.css`max-width: 80%;`,children:i&&this.props.selectedWidgetLabel}),r&&(0,n.jsx)(o.Button,{size:"sm",type:"tertiary",icon:!0,onClick:this.toggleAsOneOpened,children:(0,n.jsx)(Vi,{size:"s",rotate:this.state.asOneOpened?180:0})})]}),children:(0,n.jsx)(o.Collapse,{isOpen:this.state.asOneOpened,className:"mt-0",children:(0,n.jsx)(ts,{effectSetting:l,metaInfos:Yi,onSettingChange:this.onAsOneSettingChange,previewEnabled:!0,onPreviewClicked:this.previewAsOne,formatMessage:e})})}),i&&(0,n.jsx)(le.SettingSection,{className:"p-0",title:(0,n.jsxs)("div",{className:"w-100 d-flex justify-content-between align-items-center sub-header",children:[(0,n.jsx)("div",{className:"text-truncate title",title:s?e("widgetByWidget"):"",css:t.css`max-width: 80%;`,children:s&&e("widgetByWidget")}),r&&(0,n.jsx)(o.Button,{size:"sm",type:"tertiary",icon:!0,onClick:this.toggleOneByOneOpened,children:(0,n.jsx)(Vi,{size:"s",rotate:this.state.oneByOneOpened?180:0})})]}),children:(0,n.jsx)(o.Collapse,{isOpen:this.state.oneByOneOpened,className:"mt-0",children:(0,n.jsx)(ts,{effectSetting:a,metaInfos:Fi,onSettingChange:this.onOneByOneSettingChange,previewEnabled:!0,isOneByOne:!0,isRoot:this.props.isRoot,onPreviewClicked:this.previewOneByOne,formatMessage:e})})})]})}}const ss=t.ReactRedux.connect(function(e){var i,s,l,n,o,a;const r=e.appStateInBuilder,c=null==r?void 0:r.appConfig,d=null===(i=null==r?void 0:r.appRuntimeInfo)||void 0===i?void 0:i.selection;if(d){const{layoutId:e,layoutItemId:i}=d,a=null===(n=null===(l=null===(s=c.layouts)||void 0===s?void 0:s[e])||void 0===l?void 0:l.content)||void 0===n?void 0:n[i];if((null==a?void 0:a.type)===t.LayoutItemType.Widget){const e=c.widgets[a.widgetId];return{selectedWidgetLabel:null!==(o=null==e?void 0:e.label)&&void 0!==o?o:""}}}else{const e=null===(a=null==r?void 0:r.appRuntimeInfo)||void 0===a?void 0:a.currentDialogId;if(e&&c.dialogs[e]){return{selectedWidgetLabel:c.dialogs[e].label}}}return{selectedWidgetLabel:""}})(is);var ls=d(7734),ns=d.n(ls);const os=e=>(0,n.jsx)(U,Object.assign({},e,{src:ns()}));var as=d(93778),rs=d.n(as);const cs=e=>(0,n.jsx)(U,Object.assign({},e,{src:rs()})),ds=d(13138);class gs extends t.React.PureComponent{constructor(e){super(e),this.sidePopperTrigger=t.React.createRef(),this.buttonRef=t.React.createRef(),this.toggleSidePanel=()=>{this.setState({showSidePanel:!this.state.showSidePanel})},this.previewAnimation=e=>{e.stopPropagation(),this.props.onPreviewClicked(null)},this.state={showSidePanel:!1}}componentDidUpdate(e){this.props.contentId!==e.contentId&&this.state.showSidePanel&&this.setState({showSidePanel:!1})}getAnimBoxStyle(){return t.css`
      background-color: transparent;
      position: relative;
      width: 100%;
      height: 72px;

      .img-tip {
        position: relative;
        min-width: 90px;
        height: 72px;
        cursor: pointer;

        &, &:hover {
          background: var(--ref-palette-neutral-300);
        }

        .has-sibling {
          position: absolute;
          &.first {
            left: 5px;
            top: 5px;
          }
          &.second {
            bottom: 5px;
            right: 5px;
          }
        }

        .diag-sep {
          position: absolute;
          height: 1px;
          width: 80px;
          top: 36px;
          transform: rotateZ(-45deg);
          background: var(--ref-palette-neutral-500);

          .jimu-rtl & {
            transform: rotateZ(45deg);
          }
        }
      }

      .amin-icons  {
        display: inline-grid;
        grid-template-columns: auto 26px;
        grid-column-gap: .5rem;
        .jimu-icon {
          margin-right: 0;
        }
      }
      .anim-labels {
        align-self: stretch;
        .anim-label {
          flex-grow: 1;
          overflow: hidden;
          text-overflow: ellipsis;
          display: -webkit-box;
          -webkit-box-orient: vertical;
          word-break: break-word;
          -webkit-line-clamp: 2;
        }
      }
    `}getSidePopperStyle(){return t.css`
      .header {
        height: 60px;
        padding: 0 0.5rem;
      }
      .side-popper-title {
        color: var(--ref-palette-neutral-1000);
        font-size: 16px;
      }
      .effect-title {
        color: var(--ref-palette-neutral-1000);
        font-size: 13px;
      }
      .side-content {
        position: relative;
        width: 100%;
        overflow: auto;
      }
    `}render(){var e,i;const{effectSetting:s,oneByOneSetting:l,formatMessage:a,previewEnabled:r,supportAsOne:c,supportOneByOne:d}=this.props,g=Yi.find(e=>e.type===(null==s?void 0:s.type)),p=Fi.find(e=>e.type===(null==l?void 0:l.type)),u=c&&d,m=u?32:48,h=(null==s?void 0:s.type)?a(s.type.toLowerCase()):a("none"),M=(null==l?void 0:l.type)?a(l.type.toLowerCase()):a("none");let x="";return c&&(x+=h),u&&(x+="/"),d&&(x+=M),(0,n.jsxs)(t.React.Fragment,{children:[(0,n.jsxs)("div",{className:"anima-box d-flex justify-content-center align-items-center",css:this.getAnimBoxStyle(),children:[(0,n.jsxs)(o.Button,{className:"img-tip d-flex justify-content-center align-items-center border-0",onClick:this.toggleSidePanel,title:x,"aria-label":x,icon:!0,type:"tertiary",disableHoverEffect:!0,children:[c&&(0,n.jsx)("div",{className:(0,t.classNames)("anim-icon first",{"has-sibling":u}),children:(0,n.jsx)(o.Icon,{icon:(null==g?void 0:g.icon)||ds,size:m})}),u&&(0,n.jsx)("div",{className:"diag-sep"}),d&&(0,n.jsx)("div",{className:(0,t.classNames)("anim-icon second",{"has-sibling":u}),children:(0,n.jsx)(o.Icon,{icon:(null==p?void 0:p.icon)||ds,size:m})})]}),(0,n.jsxs)("div",{className:"d-flex flex-column justify-content-between align-items-center ml-2 h-100 flex-grow-1",children:[(0,n.jsxs)("div",{className:"anim-labels d-flex",children:[(0,n.jsxs)("div",{className:"anim-label",title:`${h}${u?" / ":""}${d?M:""}`,children:[c&&(0,n.jsx)("span",{children:h}),u&&(0,n.jsx)("span",{className:"mx-1",children:"/"}),d&&(0,n.jsx)("span",{children:M})]}),(0,n.jsx)(o.Tooltip,{title:a("scrollIntoView"),children:(0,n.jsx)(o.Button,{className:"p-0",icon:!0,type:"tertiary",size:"sm",disableHoverEffect:!0,disableRipple:!0,children:(0,n.jsx)(cs,{size:"m"})})})]}),(0,n.jsxs)("div",{className:"amin-icons w-100",ref:this.sidePopperTrigger,children:[(0,n.jsx)(o.Button,{size:"sm",ref:this.buttonRef,onClick:this.toggleSidePanel,className:"text-truncate",title:a("change"),children:a("change")}),(0,n.jsx)(o.Tooltip,{title:a("preview"),placement:"bottom",children:(0,n.jsx)(o.Button,{type:"default",size:"sm",icon:!0,disabled:!r,onClick:this.previewAnimation,children:(0,n.jsx)(os,{size:"s"})})})]})]})]}),(0,n.jsx)(le.SidePopper,{isOpen:this.state.showSidePanel,css:this.getSidePopperStyle(),position:"right",toggle:this.toggleSidePanel,trigger:null===(e=this.sidePopperTrigger)||void 0===e?void 0:e.current,title:a("animationSetting"),backToFocusNode:null===(i=this.buttonRef)||void 0===i?void 0:i.current,children:(0,n.jsx)("div",{className:"side-content",children:(0,n.jsx)(ss,Object.assign({},this.props))})})]})}}gs.defaultProps={onSettingChange:()=>null,previewEnabled:!0,supportOneByOne:!1,onPreviewClicked:()=>null,formatMessage:e=>e};const ps=d(64486),us=d(96090),ms=d(3909),hs=d(63287),Ms=d(11580),xs=d(30737),Is=[{icon:ps,type:t.TransitionType.None},{type:t.TransitionType.Box,icon:ms,supportDirection:!0},{type:t.TransitionType.Cover,icon:xs,supportDirection:!0},{type:t.TransitionType.Cube,icon:hs,supportDirection:!0},{type:t.TransitionType.Fade,icon:us},{type:t.TransitionType.Push,icon:Ms,supportDirection:!0}],ys=d(13138),bs=d(64486);class vs extends t.React.PureComponent{constructor(e){super(e),this.sidePopperTrigger=t.React.createRef(),this.buttonRef=t.React.createRef(),this.modalStyle={position:"absolute",top:"60px",bottom:"0",width:"100%",height:"auto",paddingBottom:"1px"},this.toggleSidePanel=()=>{this.setState({showSidePanel:!this.state.showSidePanel})},this.previewTransition=e=>{e.stopPropagation(),this.props.onPreviewTransitionClicked()},this.onTransitionTypeChanged=e=>{var t,i;(null===(t=this.props.transition)||void 0===t?void 0:t.type)===e?this.props.onPreviewTransitionClicked():this.props.onTransitionChange({type:e,direction:null===(i=this.props.transition)||void 0===i?void 0:i.direction})},this.onDirectionChanged=e=>{var t;this.props.onTransitionChange({type:null===(t=this.props.transition)||void 0===t?void 0:t.type,direction:e.target.value})},this.previewOneByOneEffect=()=>{this.props.onPreviewOneByOneClicked()},this.onPreviewAsAWhoneClicked=e=>{e.stopPropagation(),this.props.onPreviewAsAWhoneClicked()},this.onOnebyOneSettingChange=(e,t)=>{this.props.onOneByOneChange(t)},this.state={showSidePanel:!1}}createTransitionCard(e,i){const{transition:s}=this.props,l=s.type||t.TransitionType.None;return(0,n.jsxs)("div",{className:(0,t.classNames)("d-flex flex-column align-items-center card-item",{selected:e.type===l}),children:[(0,n.jsx)(o.Button,{icon:!0,role:"option","aria-label":this.props.formatMessage(e.type.toLowerCase()),"aria-selected":e.type===l,className:"d-flex justify-content-center card-content border-0",onClick:()=>{this.onTransitionTypeChanged(e.type)},children:(0,n.jsx)(o.Icon,{className:"w-100 h-100",currentColor:!1,icon:e.icon||bs})}),(0,n.jsx)("div",{className:"card-name flex-grow-1 d-flex align-items-start mt-1",children:(0,n.jsx)("span",{className:"text-center card-name-content",title:this.props.formatMessage(e.type.toLowerCase()),children:this.props.formatMessage(e.type.toLowerCase())})})]},i)}createDirectionChooser(){const{transition:e}=this.props;return(0,n.jsxs)("div",{className:"direction-select px-4",children:[(0,n.jsx)("div",{className:"direction-title mb-2",children:this.props.formatMessage("direction")}),(0,n.jsx)(o.Select,{defaultValue:t.TransitionDirection.Horizontal,value:null==e?void 0:e.direction,onChange:this.onDirectionChanged,size:"sm",children:Object.entries(t.TransitionDirection).map((e,t)=>(0,n.jsx)("option",{value:e[1],children:this.props.formatMessage(e[0].toLowerCase())},t))})]})}getSidePopperStyle(){return t.css`
      .tab-pane {
        position: relative;
      }
      .header {
        height: 60px;
        padding: 0 0.5rem;
        border-bottom: none;
      }
      .side-popper-title {
        color: var(--ref-palette-neutral-1000);
        font-size: 16px;
      }
      .direction-title {
        color: var(--ref-palette-neutral-1000);
        font-size: 13px;
      }
      .animation-cards {
        padding: 0 16px 16px;
        display: grid;
        grid-template-columns: 1fr 1fr;
        grid-row-gap: 12px;
        grid-column-gap: 12px;
      }

      .separator {
        width: calc(100% - 2rem);
        height: 1px;
        margin: 0 1rem 1rem;
        background: var(--ref-palette-neutral-500);
      }

      .card-item {
        font-size: 13px;
        flex: 0 0 45%;

        user-select: none;
        cursor: pointer;
        position: relative;

        .card-content {
          width: 100%;
          height: 5.3rem;
          background-color: var(--ref-palette-neutral-300);
        }

        &.selected .card-content {
          outline: 2px solid var(--sys-color-primary-light);
        }

        .card-name {
          max-width: 90px;
          margin: 0 auto;
          color: var(--ref-palette-neutral-1100);
          .card-name-content {
            line-height: 1rem;
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
          }
        }
      }
    `}getAnimBoxStyle(){return t.css`
      background-color: transparent;
      width: 100%;
      height: 72px;
      position: relative;

      .img-tip {
        position: relative;
        min-width: 90px;
        height: 72px;
        cursor: pointer;

        &, &:hover {
          background: var(--ref-palette-neutral-300);
        }

        .has-sibling {
          position: absolute;
          &.first {
            left: 5px;
            top: 5px;
          }
          &.second {
            bottom: 5px;
            right: 5px;
          }
        }

        .diag-sep {
          position: absolute;
          height: 1px;
          width: 80px;
          top: 36px;
          transform: rotateZ(-45deg);
          background: var(--ref-palette-neutral-500);

          .jimu-rtl & {
            transform: rotateZ(45deg);
          }
        }
      }

      .amin-icons  {
        display: inline-grid;
        grid-template-columns: auto 26px;
        grid-column-gap: .5rem;
        .jimu-icon {
          margin-right: 0;
        }
      }

      .anim-labels {
        align-self: stretch;
        .anim-label {
          flex-grow: 1;
          overflow: hidden;
          text-overflow: ellipsis;
          display: -webkit-box;
          -webkit-box-orient: vertical;
          word-break: break-word;
          -webkit-line-clamp: 2;
        }
      }
    `}render(){var e,i;const{formatMessage:s,transition:l,transitionLabel:a,oneByOneEffect:r,showOneByOne:c}=this.props,d=Is.find(e=>e.type===(null==l?void 0:l.type)),g=Fi.find(e=>e.type===(null==r?void 0:r.type)),p=c?32:48,u=(null==l?void 0:l.type)?s(l.type.toLowerCase()):s("none"),m=(null==r?void 0:r.type)?s(r.type.toLowerCase()):s("none");let h=u;return c&&(h=h+"/"+m),(0,n.jsxs)(t.React.Fragment,{children:[(0,n.jsxs)("div",{className:"anima-box d-flex justify-content-center align-items-center flex-grow-1",css:this.getAnimBoxStyle(),children:[(0,n.jsxs)(o.Button,{className:"img-tip d-flex justify-content-center align-items-center border-0",onClick:this.toggleSidePanel,title:h,"aria-label":h,icon:!0,type:"tertiary",disableHoverEffect:!0,children:[(0,n.jsx)("div",{className:(0,t.classNames)("anim-icon first",{"has-sibling":c}),children:(0,n.jsx)(o.Icon,{icon:(null==d?void 0:d.icon)||bs,size:p})}),c&&(0,n.jsx)("div",{className:"diag-sep"}),c&&(0,n.jsx)("div",{className:(0,t.classNames)("anim-icon second",{"has-sibling":c}),children:(0,n.jsx)(o.Icon,{icon:(null==g?void 0:g.icon)||ys,size:p})})]}),(0,n.jsxs)("div",{className:"d-flex flex-column justify-content-between align-items-center ml-2 h-100 flex-grow-1",children:[(0,n.jsxs)("div",{className:"anim-labels d-flex",children:[(0,n.jsxs)("div",{className:"anim-label",children:[(0,n.jsx)("span",{children:u}),c&&(0,n.jsx)("span",{className:"mx-1",children:"/"}),c&&(0,n.jsx)("span",{children:m})]}),(0,n.jsx)(o.Tooltip,{title:s("animationOnTransition"),children:(0,n.jsx)(o.Button,{className:"p-0",icon:!0,type:"tertiary",size:"sm",disableHoverEffect:!0,disableRipple:!0,children:(0,n.jsx)(cs,{size:"m"})})})]}),(0,n.jsxs)("div",{className:"amin-icons w-100",ref:this.sidePopperTrigger,children:[(0,n.jsx)(o.Button,{ref:this.buttonRef,"aria-label":s("change"),size:"sm",onClick:this.toggleSidePanel,className:"text-truncate",title:s("change"),children:s("change")}),(0,n.jsx)(o.Tooltip,{title:s("preview"),placement:"bottom",children:(0,n.jsx)(o.Button,{type:"default",size:"sm",icon:!0,onClick:this.onPreviewAsAWhoneClicked,children:(0,n.jsx)(os,{size:"s"})})})]})]})]}),this.state.showSidePanel&&(0,n.jsx)(le.SidePopper,{isOpen:!0,position:"right",toggle:this.toggleSidePanel,trigger:null===(e=this.sidePopperTrigger)||void 0===e?void 0:e.current,title:s("setting"),backToFocusNode:null===(i=this.buttonRef)||void 0===i?void 0:i.current,children:(0,n.jsxs)("div",{css:this.getSidePopperStyle(),style:this.modalStyle,children:[!c&&(0,n.jsx)("div",{className:"bg-default border-color-gray-400 mt-4",children:(0,n.jsxs)("div",{className:"w-100 h-100 animation-panel-border",children:[(0,n.jsx)(o.ButtonGroup,{role:"listbox",className:"animation-cards",children:Is.map((e,t)=>this.createTransitionCard(e,t))}),(null==d?void 0:d.supportDirection)&&(0,n.jsx)("div",{className:"separator"}),(null==d?void 0:d.supportDirection)&&this.createDirectionChooser()]})}),c&&(0,n.jsxs)(o.Tabs,{type:"underline",className:"flex-grow-1 w-100 h-100",fill:!0,defaultValue:"transition",children:[(0,n.jsx)(o.Tab,{id:"transition",title:a,className:"tab-title-item",children:(0,n.jsx)("div",{className:"bg-default border-color-gray-400 mt-4",children:(0,n.jsxs)("div",{className:"w-100 h-100 animation-panel-border",children:[(0,n.jsx)("div",{className:"animation-cards",role:"listbox",children:Is.map((e,t)=>this.createTransitionCard(e,t))}),(null==d?void 0:d.supportDirection)&&(0,n.jsx)("div",{className:"separator"}),(null==d?void 0:d.supportDirection)&&this.createDirectionChooser()]})})}),(0,n.jsx)(o.Tab,{id:"widget",title:s("widget"),className:"tab-title-item",children:(0,n.jsx)(ss,{effectSetting:null,oneByOneSetting:r,onSettingChange:this.onOnebyOneSettingChange,previewEnabled:!0,supportOneByOne:!0,supportAsOne:!1,onPreviewClicked:this.previewOneByOneEffect,formatMessage:this.props.formatMessage})})]},"widget-setting")]})})]})}}vs.defaultProps={formatMessage:e=>e,showOneByOne:!0,onPreviewOneByOneClicked:()=>null};const js=e=>(0,n.jsx)(U,Object.assign({},e,{src:Ji()})),Ns=[{name:t.HoverType.None,type:"none"},{name:t.HoverType.Skew,type:"skew",x:-10,y:0},{name:t.HoverType.Grow,type:"scale",x:110,y:110},{name:t.HoverType.Shrink,type:"scale",x:90,y:90},{name:t.HoverType.Float,type:"translate",x:0,y:10},{name:t.HoverType.Sink,type:"translate",x:0,y:-10},{name:t.HoverType.Rotate,type:"rotate",deg:3},{name:t.HoverType.Spin,type:"rotate",deg:-720},{name:t.HoverType.Forward,type:"translate",x:10,y:0},{name:t.HoverType.Backward,type:"translate",x:-10,y:0},{name:t.HoverType.Opacity,type:"opacity",opacity:50}],ws=t.css`
  .animation-cards {
    padding: 0 16px 16px;
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-row-gap: 12px;
    grid-column-gap: 12px;
  }

  .separator {
    width: calc(100% - 2rem);
    height: 1px;
    margin: 0 1rem 1rem;
    background: var(--ref-palette-neutral-500);
  }

  .card-item {
    font-size: 13px;
    flex: 0 0 45%;

    user-select: none;
    cursor: pointer;
    position: relative;

    .card-content {
      width: 100%;
      height: 5rem;
      background-color: var(--ref-palette-neutral-300);
    }

    &.selected .card-content {
      outline: 2px solid var(--sys-color-primary-light);
    }

    .card-name {
      max-width: 90px;
      margin: 0 auto;
      color: var(--ref-palette-neutral-1100);
      .card-name-content {
        line-height: 1rem;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }
    }
  }
`;function fs(e){const i=t.hooks.useTranslation(o.defaultMessages),{type:s=t.HoverType.None,onTypeChange:l}=e,a=t.hooks.useEventCallback(e=>{l(e)});return(0,n.jsx)("div",{css:ws,children:(0,n.jsx)(o.ButtonGroup,{role:"listbox",className:"animation-cards",children:Ns.map((e,l)=>((e,l)=>(0,n.jsxs)("div",{className:(0,t.classNames)("d-flex flex-column align-items-center card-item",{selected:e.name===s}),children:[(0,n.jsx)(o.Button,{icon:!0,role:"option","aria-label":i(e.name.toLowerCase()),"aria-selected":e.name===s,className:"d-flex justify-content-center card-content border-0",onClick:()=>a(e.name),children:(0,n.jsx)(js,{size:72})}),(0,n.jsx)("div",{className:"card-name flex-grow-1 d-flex align-items-start mt-1",children:(0,n.jsx)("span",{className:"text-center card-name-content",title:i(e.name.toLowerCase()),children:i(e.name.toLowerCase())})})]},l))(e,l))})})}const Cs=d(13138),zs=t.css`
  background-color: transparent;
  position: relative;
  width: 100%;
  height: 72px;

  .img-tip {
    position: relative;
    min-width: 90px;
    height: 72px;
    cursor: pointer;

    &, &:hover {
      background: var(--ref-palette-neutral-300);
    }
  }

  .amin-icons  {
    display: inline-grid;
    grid-template-columns: auto 26px;
    grid-column-gap: .5rem;
    .jimu-icon {
      margin-right: 0;
    }
  }
  .anim-labels {
    align-self: stretch;
    .anim-label {
      flex-grow: 1;
      overflow: hidden;
      text-overflow: ellipsis;
      display: -webkit-box;
      -webkit-box-orient: vertical;
      word-break: break-word;
      -webkit-line-clamp: 2;
    }
  }
`,Ds=t.css`
  .header {
    height: 60px;
    padding: 0 0.5rem;
  }
  .side-popper-title {
    color: var(--ref-palette-neutral-1000);
    font-size: 16px;
  }
  .effect-title {
    color: var(--ref-palette-neutral-1000);
    font-size: 13px;
  }
  .side-content {
    position: relative;
    width: 100%;
    overflow: auto;
  }
`;function As(e){const{type:i=t.HoverType.None,setting:s,onChange:l,onPreviewClick:a}=e,[r,c]=t.React.useState(!1),d=t.React.useRef(void 0),g=t.React.useRef(void 0),p=t.hooks.useTranslation(o.defaultMessages),u=t.React.useCallback(()=>{c(!r)},[r]),m=t.hooks.useEventCallback(e=>{l({type:e})}),h=t.hooks.useEventCallback(e=>{l({type:i,setting:e})});return(0,n.jsxs)(t.React.Fragment,{children:[(0,n.jsxs)("div",{className:"anima-box d-flex justify-content-center align-items-center",css:zs,children:[(0,n.jsx)(o.Button,{className:"img-tip d-flex justify-content-center align-items-center border-0",onClick:u,title:p(i.toLowerCase()),"aria-label":p(i.toLowerCase()),icon:!0,type:"tertiary",disableHoverEffect:!0,children:(0,n.jsx)("div",{className:"anim-icon",children:(0,n.jsx)(o.Icon,{icon:Cs,size:48})})}),(0,n.jsxs)("div",{className:"d-flex flex-column justify-content-between align-items-center ml-2 h-100 flex-grow-1",children:[(0,n.jsxs)("div",{className:"anim-labels d-flex",children:[(0,n.jsx)("div",{className:"anim-label",children:(0,n.jsx)("span",{children:p(i.toLowerCase())})}),(0,n.jsx)(o.Tooltip,{title:p("hover"),children:(0,n.jsx)(o.Button,{className:"p-0",icon:!0,type:"tertiary",size:"sm",disableHoverEffect:!0,disableRipple:!0,children:(0,n.jsx)(cs,{size:"m"})})})]}),(0,n.jsxs)("div",{className:"amin-icons w-100",ref:g,children:[(0,n.jsx)(o.Button,{size:"sm",ref:d,onClick:u,className:"text-truncate",title:p("change"),children:p("change")}),(0,n.jsx)(o.Tooltip,{title:p("preview"),placement:"bottom",children:(0,n.jsx)("span",{children:(0,n.jsx)(o.Button,{type:"default",size:"sm",icon:!0,disabled:null==i||i===t.HoverType.None,onClick:a,children:(0,n.jsx)(os,{size:"s"})})})})]})]})]}),r&&(0,n.jsx)(le.SidePopper,{isOpen:!0,css:Ds,position:"right",toggle:u,trigger:g.current,title:p("hover"),backToFocusNode:null==d?void 0:d.current,children:(0,n.jsx)("div",{className:"side-content pt-2",children:(0,n.jsx)(fs,{type:i,setting:s,onTypeChange:m,onSettingChange:h})})})]})}var Ts=function(e,t){var i={};for(var s in e)Object.prototype.hasOwnProperty.call(e,s)&&t.indexOf(s)<0&&(i[s]=e[s]);if(null!=e&&"function"==typeof Object.getOwnPropertySymbols){var l=0;for(s=Object.getOwnPropertySymbols(e);l<s.length;l++)t.indexOf(s[l])<0&&Object.prototype.propertyIsEnumerable.call(e,s[l])&&(i[s[l]]=e[s[l]])}return i};const Ss=e=>{const{className:i,value:s,placeholder:l="##",onChange:a}=e,r=Ts(e,["className","value","placeholder","onChange"]),c=t.React.useMemo(()=>(null==s?void 0:s.asMutable)?s.asMutable({deep:!0}):s,[s]),d=t.hooks.useTranslation(o.defaultMessages),g=t.React.useMemo(()=>d("padding"),[d]);return(0,n.jsx)(Se,Object.assign({type:"edge",value:c,onChange:a,unifiedAriaLabel:g,unifiedTitle:g,placeholder:l},r,{className:(0,t.classNames)("style-setting--padding",i)}))},Os=(0,l.styled)(e=>{const{className:i,activate:s,onClick:l,title:o,"aria-label":a}=e;return(0,n.jsx)("div",{role:"button",tabIndex:0,title:o,"aria-label":a,"aria-pressed":s,onClick:l,onKeyDown:e=>{"Enter"===e.key&&l&&l(e)},className:(0,t.classNames)("position-item",{activate:s},i),style:{cursor:"pointer"}})})`
    width: 22px;
    height: 22px;
    cursor: pointer;
    background-color: transparent;
    border-top: 1px solid var(--ref-palette-neutral-500);
    border-left: 1px solid var(--ref-palette-neutral-500);
    &:nth-of-type(-n+2) {
        border-top: none;
    }
    &:nth-of-type(3n+1){
        border-left: none;
    }
    &.activate {
        background: var(--sys-color-primary-light);
        border: 1px solid var(--sys-color-primary-dark);
    }
`,Ls=[t.FixedPosition.TopLeft,t.FixedPosition.TopCenter,t.FixedPosition.TopRight,t.FixedPosition.MiddleLeft,t.FixedPosition.MiddleCenter,t.FixedPosition.MiddleRight,t.FixedPosition.BottomLeft,t.FixedPosition.BottomCenter,t.FixedPosition.BottomRight],ks={[t.FixedPosition.TopLeft]:"TL",[t.FixedPosition.TopCenter]:"TC",[t.FixedPosition.TopRight]:"TR",[t.FixedPosition.MiddleLeft]:"ML",[t.FixedPosition.MiddleCenter]:"MC",[t.FixedPosition.MiddleRight]:"MR",[t.FixedPosition.BottomLeft]:"BL",[t.FixedPosition.BottomCenter]:"BC",[t.FixedPosition.BottomRight]:"BR"},Ps=l.styled.div`
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-template-rows: repeat(3, 1fr);
    gap: 0;
    border: 1px solid var(--ref-palette-neutral-500);
  `,Bs=e=>{const{value:i,onChange:s}=e,l=t.hooks.useTranslation(o.defaultMessages);return(0,n.jsx)(Ps,{className:"position-setting",children:Ls.map(e=>(0,n.jsx)(Os,{title:l(ks[e]),"aria-label":l(ks[e]),activate:e===i,onClick:()=>{null==s||s(e)}},e))})},Zs=(0,t.Immutable)({position:t.FixedPosition.TopRight,width:"300px",height:"300px",offsetX:0,offsetY:0,left:"0px",top:"0px",right:"0px",bottom:"0px",widthMode:"CUSTOM",heightMode:"CUSTOM"}),Es=l.styled.div`
  width: 100%;
  .position-size {
    display: flex;
    justify-content: space-between;
    .sizes-editor {
      width: 121px;
      .size-editor {
        width: 100px !important;
      }
    }
  }
  .jimu-widget-setting--row-label {
    margin-right: auto;
  }
  .offset-numeric-input {
    width: 110px !important;
  }
`,Rs=e=>{const i=(0,t.getAppStore)().getState().appStateInBuilder,{width:s,height:l}=t.utils.findViewportSize(i.appConfig,i.browserSizeMode);if(s>0)return e?l:s;const n=document.querySelector("div.device-frame");if(n){const t=n.getBoundingClientRect();return e?t.height:t.width}const{width:o,height:a}=t.CONSTANTS.SCREEN_RESOLUTIONS[i.browserSizeMode][1];return e?a:o},Ys=(e,i,s)=>{if(null==e)return i;let l=i.distance;const n=(e=>{if("string"==typeof e){const i=t.polished.getValueAndUnit(e);return{distance:i[0],unit:i[1]}}return e})(e);return"px"===n.unit&&"%"===i.unit?l=((e,t)=>{const i=Rs(t);return parseFloat((e/i*100).toFixed(3))})(i.distance,s):"%"===n.unit&&"px"===i.unit&&(l=((e,t)=>{const i=Rs(t);return Math.floor(e*i/100)})(i.distance,s)),{distance:l,unit:i.unit}},Fs=[zt.LayoutItemSizeModes.Custom,zt.LayoutItemSizeModes.Stretch],Gs=[o.DistanceUnits.PIXEL,o.DistanceUnits.PERCENTAGE],Qs=e=>{var i,s,l,a,r,c;const{fixedPositionSizeJson:d,onChange:g}=e;let p=Zs.merge(null!=d?d:(0,t.Immutable)({}));const u=null!==(i=p.widthMode)&&void 0!==i?i:zt.LayoutItemSizeModes.Custom,m=null!==(s=p.heightMode)&&void 0!==s?s:zt.LayoutItemSizeModes.Custom;p=u===zt.LayoutItemSizeModes.Stretch?p.without("width"):p.without("left").without("right"),p=m===zt.LayoutItemSizeModes.Stretch?p.without("height"):p.without("top").without("bottom");const h=t.hooks.useTranslation(o.defaultMessages),M=(e,t)=>{const i=p.set(e,t);g(i,e)},x=(e,t)=>{var i,s;const l="height"===e||"top"===e||"bottom"===e,n=Ys(p[e],t,l),o=`${null!==(i=null==n?void 0:n.distance)&&void 0!==i?i:0}${null!==(s=null==n?void 0:n.unit)&&void 0!==s?s:"px"}`,a=p.set(e,o);g(a,e)};return(0,n.jsxs)(Es,{className:"style-setting--fixed-position-size",children:[(0,n.jsxs)("div",{className:"position-size",children:[(0,n.jsx)(Bs,{value:p.position,onChange:e=>{M("position",e)}}),(0,n.jsxs)("div",{className:"sizes-editor",children:[(0,n.jsx)(le.SettingRow,{className:"mt-0",label:"W",role:"group","aria-label":h("width"),children:(0,n.jsx)(kt,{label:"W",mode:u,sizeModes:Fs,value:p.width,onModeChange:e=>{var i;let s=p.set("widthMode",e);const l=p.width,n=p.position;if(e===zt.LayoutItemSizeModes.Stretch){const e=100*(null!==(i=p.offsetX)&&void 0!==i?i:0)/Rs(!1);let o;o=zt.utils.isPercentage(l)?parseFloat(l):100*parseFloat(l)/Rs(!1),s=n===t.FixedPosition.TopLeft||n===t.FixedPosition.BottomLeft||n===t.FixedPosition.MiddleLeft?s.set("left",`${e.toFixed(2)}%`).set("right",`${(100-e-o).toFixed(2)}%`):n===t.FixedPosition.TopRight||n===t.FixedPosition.BottomRight||n===t.FixedPosition.MiddleRight?s.set("right",-e.toFixed(2)+"%").set("left",`${(100+e-o).toFixed(2)}%`):s.set("left",`${((100-o)/2+e).toFixed(2)}%`).set("right",`${((100-o)/2-e).toFixed(2)}%`),s=s.set("offsetX",0).without("width")}else{let e=parseFloat(p.left),t=parseFloat(p.right);zt.utils.isPercentage(p.left)||(e=100*e/Rs(!1)),zt.utils.isPercentage(p.right)||(t=100*t/Rs(!1)),s=s.without("left").without("right").set("width",`${(100-e-t).toFixed(2)}%`)}g(s,"widthMode")},onChange:e=>{x("width",e)}})}),(0,n.jsx)(le.SettingRow,{className:"mt-4",label:"H",role:"group","aria-label":h("height"),children:(0,n.jsx)(kt,{label:"H",mode:m,sizeModes:Fs,value:p.height,onModeChange:e=>{var i;let s=p.set("heightMode",e);const l=p.height,n=p.position;if(e===zt.LayoutItemSizeModes.Stretch){const e=100*(null!==(i=p.offsetY)&&void 0!==i?i:0)/Rs(!0);let o;o=zt.utils.isPercentage(l)?parseFloat(l):100*parseFloat(l)/Rs(!0),s=n===t.FixedPosition.TopLeft||n===t.FixedPosition.TopCenter||n===t.FixedPosition.TopRight?s.set("top",`${e.toFixed(2)}%`).set("bottom",`${(100-e-o).toFixed(2)}%`):n===t.FixedPosition.BottomLeft||n===t.FixedPosition.BottomRight||n===t.FixedPosition.BottomCenter?s.set("bottom",-e.toFixed(2)+"%").set("top",`${(100+e-o).toFixed(2)}%`):s.set("top",`${((100-o)/2+e).toFixed(2)}%`).set("bottom",`${((100-o)/2-e).toFixed(2)}%`),s=s.set("offsetY",0).without("height")}else{let e=parseFloat(p.top),t=parseFloat(p.bottom);zt.utils.isPercentage(p.top)||(e=100*e/Rs(!0)),zt.utils.isPercentage(p.bottom)||(t=100*t/Rs(!0)),s=s.without("top").without("bottom").set("height",`${(100-e-t).toFixed(2)}%`)}g(s,"heightMode")},onChange:e=>{x("height",e)}})})]})]}),("STRETCH"===m||"STRETCH"===u)&&(0,n.jsxs)(le.SettingSection,{className:"mt-4 p-0 border-bottom-0",title:h("margins"),role:"group","aria-label":h("margins"),children:["STRETCH"===p.heightMode&&(0,n.jsxs)(t.React.Fragment,{children:[(0,n.jsx)(le.SettingRow,{className:"mt-4",flow:"no-wrap",label:h("top"),truncateLabel:!0,role:"group","aria-label":h("top"),children:(0,n.jsx)(Y,{className:"offset-numeric-input",units:Gs,precision:2,value:zt.utils.normalizeLinearUnit(null!==(l=p.top)&&void 0!==l?l:"0%",2),onChange:e=>{x("top",e)}})}),(0,n.jsx)(le.SettingRow,{className:"mt-4",flow:"no-wrap",label:h("bottom"),truncateLabel:!0,role:"group","aria-label":h("bottom"),children:(0,n.jsx)(Y,{className:"offset-numeric-input",units:Gs,precision:2,value:zt.utils.normalizeLinearUnit(null!==(a=p.bottom)&&void 0!==a?a:"0%",2),onChange:e=>{x("bottom",e)}})})]}),"STRETCH"===p.widthMode&&(0,n.jsxs)(t.React.Fragment,{children:[(0,n.jsx)(le.SettingRow,{className:"mt-4",flow:"no-wrap",label:h("left"),truncateLabel:!0,role:"group","aria-label":h("left"),children:(0,n.jsx)(Y,{className:"offset-numeric-input",units:Gs,precision:2,value:zt.utils.normalizeLinearUnit(null!==(r=p.left)&&void 0!==r?r:"0%",2),onChange:e=>{x("left",e)}})}),(0,n.jsx)(le.SettingRow,{className:"mt-4",flow:"no-wrap",label:h("right"),truncateLabel:!0,role:"group","aria-label":h("right"),children:(0,n.jsx)(Y,{className:"offset-numeric-input",units:Gs,precision:2,value:zt.utils.normalizeLinearUnit(null!==(c=p.right)&&void 0!==c?c:"0%",2),onChange:e=>{x("right",e)}})})]})]}),"STRETCH"!==p.widthMode&&(0,n.jsx)(le.SettingRow,{className:"mt-4",flow:"no-wrap",label:h("offsetX"),truncateLabel:!0,role:"group","aria-label":h("offsetX"),children:(0,n.jsx)(o.NumericInput,{className:"offset-numeric-input",size:"sm",value:p.offsetX,onAcceptValue:e=>{M("offsetX",null!=e?e:0)}})}),"STRETCH"!==p.heightMode&&(0,n.jsx)(le.SettingRow,{className:"mt-4",flow:"no-wrap",label:h("offsetY"),truncateLabel:!0,role:"group","aria-label":h("offsetY"),children:(0,n.jsx)(o.NumericInput,{className:"offset-numeric-input",size:"sm",value:p.offsetY,onAcceptValue:e=>{M("offsetY",null!=e?e:0)}})})]})};(0,l.registerStyles)("jimu-ui/advanced/style-setting-components/",e)})(),g})())}}});