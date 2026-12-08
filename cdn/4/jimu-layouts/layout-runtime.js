/*! For license information please see layout-runtime.js.LICENSE.txt */
System.register(["jimu-core","jimu-core/emotion","jimu-ui","jimu-theme","jimu-layouts/layout-runtime","jimu-core/react"],function(e,t){var o={},n={},i={},a={},r={},s={};return Object.defineProperty(s,"__esModule",{value:!0}),{setters:[function(e){o.AnimationContext=e.AnimationContext,o.AnimationLight=e.AnimationLight,o.AnimationTriggerType=e.AnimationTriggerType,o.AnimationType=e.AnimationType,o.AppDialog=e.AppDialog,o.AppMode=e.AppMode,o.BrowserSizeMode=e.BrowserSizeMode,o.ContainerType=e.ContainerType,o.DEFAULT_VARIANTS=e.DEFAULT_VARIANTS,o.DialogMode=e.DialogMode,o.ErrorBoundary=e.ErrorBoundary,o.ExtensionManager=e.ExtensionManager,o.FixedPosition=e.FixedPosition,o.GlobalCss=e.GlobalCss,o.GridItemType=e.GridItemType,o.INTERACTIVE_CLASS=e.INTERACTIVE_CLASS,o.Immutable=e.Immutable,o.Keyboard=e.Keyboard,o.LayoutItemType=e.LayoutItemType,o.LayoutParentType=e.LayoutParentType,o.LayoutType=e.LayoutType,o.PageMode=e.PageMode,o.PagePart=e.PagePart,o.PageVisibilityContext=e.PageVisibilityContext,o.React=e.React,o.ReactDOM=e.ReactDOM,o.ReactRedux=e.ReactRedux,o.ReactResizeDetector=e.ReactResizeDetector,o.ScreenTransitionType=e.ScreenTransitionType,o.ScreenTriggerType=e.ScreenTriggerType,o.TransitionContainer=e.TransitionContainer,o.ViewVisibilityContext=e.ViewVisibilityContext,o.WIDGET_PREFIX_FOR_A11Y_SKIP=e.WIDGET_PREFIX_FOR_A11Y_SKIP,o.WidgetManager=e.WidgetManager,o.WidgetState=e.WidgetState,o.WidgetType=e.WidgetType,o.appActions=e.appActions,o.appConfigUtils=e.appConfigUtils,o.classNames=e.classNames,o.createSelector=e.createSelector,o.css=e.css,o.defaultMessages=e.defaultMessages,o.extensionSpec=e.extensionSpec,o.focusElementInKeyboardMode=e.focusElementInKeyboardMode,o.getA11yProps=e.getA11yProps,o.getAppStore=e.getAppStore,o.getHoverStyle=e.getHoverStyle,o.getIndexFromProgress=e.getIndexFromProgress,o.getPageSkipToIds=e.getPageSkipToIds,o.hooks=e.hooks,o.i18n=e.i18n,o.jimuHistory=e.jimuHistory,o.loadArcGISJSAPIModule=e.loadArcGISJSAPIModule,o.lodash=e.lodash,o.moduleLoader=e.moduleLoader,o.motion=e.motion,o.polished=e.polished,o.portalUtils=e.portalUtils,o.prepareLocalVariants=e.prepareLocalVariants,o.prepareOneByOneTransition=e.prepareOneByOneTransition,o.prepareOneByOneVariants=e.prepareOneByOneVariants,o.translatedLocales=e.translatedLocales,o.utils=e.utils},function(e){n.jsx=e.jsx,n.jsxs=e.jsxs},function(e){i.Button=e.Button,i.DistanceUnits=e.DistanceUnits,i.FOCUSABLE_CONTAINER_CLASS=e.FOCUSABLE_CONTAINER_CLASS,i.FillType=e.FillType,i.Icon=e.Icon,i.Loading=e.Loading,i.LoadingType=e.LoadingType,i.Modal=e.Modal,i.ModalBody=e.ModalBody,i.PanelHeader=e.PanelHeader,i.Surface=e.Surface,i.Tab=e.Tab,i.Tabs=e.Tabs,i.Tooltip=e.Tooltip,i.Typography=e.Typography,i.defaultMessages=e.defaultMessages,i.getFocusableElements=e.getFocusableElements,i.hooks=e.hooks,i.styleUtils=e.styleUtils,i.useFullscreenElement=e.useFullscreenElement,i.useTrapFocusBySelector=e.useTrapFocusBySelector},function(e){a.getThemeModule=e.getThemeModule,a.mapping=e.mapping,a.styled=e.styled,a.useTheme=e.useTheme,a.withBuilderTheme=e.withBuilderTheme,a.withTheme=e.withTheme},function(e){r.LayoutZIndex=e.LayoutZIndex,r.utils=e.utils},function(e){s.default=e.default||e,Object.keys(e).forEach(function(t){s[t]=e[t]})}],execute:function(){e((()=>{var e={2131(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 12 12"><path fill="#fff" fill-rule="evenodd" d="M12 0H7v1h4v4h1V0M0 12h5v-1H1V7H0v5" clip-rule="evenodd"></path></svg>'},2927(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" fill-rule="evenodd" d="M8 12c-2.667 0-5.667-1.333-7-4 1.333-2.667 4.333-4 7-4s5.667 1.333 7 4c-1.333 2.667-4.333 4-7 4m0-7c-2.618 0-4.578.967-6 3 1.422 2.033 3.382 3 6 3s4.578-.967 6-3c-1.422-2.033-3.382-3-6-3m0 5.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5m0-1a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3" clip-rule="evenodd"></path></svg>'},4386(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 23"><path fill="#fff" d="M19.5 14.049a2.25 2.25 0 0 1-2.25 2.25h-6.282L6 20.646v-4.347H3.75a2.25 2.25 0 0 1-2.25-2.25v-7.5a2.25 2.25 0 0 1 2.25-2.25H9v-1.5H3.75A3.75 3.75 0 0 0 0 6.549v7.5a3.75 3.75 0 0 0 3.75 3.75h.75v2.913c0 1.263 1.488 1.938 2.438 1.105l4.594-4.02h5.718a3.75 3.75 0 0 0 3.75-3.75v-.75h-1.5z"></path><path fill="#fff" d="m14.783 0 1.007 4.027 4.027 1.006L15.79 6.04l-1.007 4.027-1.006-4.027L9.75 5.033l4.027-1.006zM21.075 6.1l.585 2.34 2.34.584-2.34.585-.585 2.34-.585-2.34-2.34-.585 2.34-.585z"></path></svg>'},926(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20"><path fill="#000" fill-rule="evenodd" d="M14 2a2 2 0 0 0-2-2H2a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2zM2 1h10a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1" clip-rule="evenodd"></path><path fill="#000" fill-rule="evenodd" d="M20 8a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2zM8 7h10a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1" clip-rule="evenodd"></path></svg>'},4350(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" d="M1 3h14v1H1zM9 7h6v1H9zM5.036 6.146a.5.5 0 0 0-.708 0L1.146 9.328a.5.5 0 1 0 .708.708l2.328-2.329V14.5h1V7.707l2.328 2.329a.5.5 0 1 0 .708-.708z"></path></svg>'},6923(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" d="M1 3h14v1H1zM9 7h6v1H9zM4.328 14.354a.5.5 0 0 0 .708 0l3.182-3.182a.5.5 0 1 0-.708-.708l-2.328 2.329V6h-1v6.793l-2.328-2.328a.5.5 0 1 0-.708.707z"></path></svg>'},5198(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" fill-rule="evenodd" d="M11.347 2.146a.485.485 0 0 1 0 .708L5.76 8l5.587 5.146a.486.486 0 0 1 0 .708.54.54 0 0 1-.738 0l-5.956-5.5a.485.485 0 0 1 0-.708l5.956-5.5a.54.54 0 0 1 .738 0" clip-rule="evenodd"></path></svg>'},6957(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" fill-rule="evenodd" d="M4.653 13.854a.485.485 0 0 1 0-.708L10.24 8 4.653 2.854a.485.485 0 0 1 0-.708.54.54 0 0 1 .738 0l5.956 5.5a.485.485 0 0 1 0 .708l-5.956 5.5a.54.54 0 0 1-.738 0" clip-rule="evenodd"></path></svg>'},3700(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" fill-rule="evenodd" d="M13.146 13.847a.486.486 0 0 0 .708 0 .54.54 0 0 0 0-.738l-5.5-5.956a.485.485 0 0 0-.708 0l-5.5 5.956a.54.54 0 0 0 0 .738.485.485 0 0 0 .708 0L8 8.26zm0-5a.485.485 0 0 0 .708 0 .54.54 0 0 0 0-.738l-5.5-5.956a.485.485 0 0 0-.708 0l-5.5 5.956a.54.54 0 0 0 0 .738.485.485 0 0 0 .708 0L8 3.26z" clip-rule="evenodd"></path></svg>'},3852(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" d="m8.745 8 6.1 6.1a.527.527 0 1 1-.745.746L8 8.746l-6.1 6.1a.527.527 0 1 1-.746-.746l6.1-6.1-6.1-6.1a.527.527 0 0 1 .746-.746l6.1 6.1 6.1-6.1a.527.527 0 0 1 .746.746z"></path></svg>'},790(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" d="M7.118 1.654a1 1 0 0 1 1.764 0l6.334 11.875A1 1 0 0 1 14.333 15H1.666a1 1 0 0 1-.881-1.47zM1.666 14h12.667L8 2.125zM8 10.875a1 1 0 1 1 0 2 1 1 0 0 1 0-2m0-6c.536 0 .954.463.9.995l-.35 3.508a.552.552 0 0 1-1.1 0L7.1 5.87A.906.906 0 0 1 8 4.875"></path></svg>'},5399(e,t,o){"use strict";var n=o(8972);var i="function"==typeof Object.is?Object.is:function(e,t){return e===t&&(0!==e||1/e==1/t)||e!=e&&t!=t},a=n.useSyncExternalStore,r=n.useRef,s=n.useEffect,l=n.useMemo,d=n.useDebugValue;t.useSyncExternalStoreWithSelector=function(e,t,o,n,u){var c=r(null);if(null===c.current){var p={hasValue:!1,value:null};c.current=p}else p=c.current;c=l(function(){function e(e){if(!s){if(s=!0,a=e,e=n(e),void 0!==u&&p.hasValue){var t=p.value;if(u(t,e))return r=t}return r=e}if(t=r,i(a,e))return t;var o=n(e);return void 0!==u&&u(t,o)?(a=e,t):(a=e,r=o)}var a,r,s=!1,l=void 0===o?null:o;return[function(){return e(t())},null===l?void 0:function(){return e(l())}]},[t,o,n,u]);var g=a(e,c[0],c[1]);return s(function(){p.hasValue=!0,p.value=g},[g]),d(g),g}},9895(e,t,o){"use strict";e.exports=o(5399)},9244(e){"use strict";e.exports=o},7386(e){"use strict";e.exports=n},8972(e){"use strict";e.exports=s},1496(e){"use strict";e.exports=r},1888(e){"use strict";e.exports=a},4321(e){"use strict";e.exports=i}};const t={};function l(o){const n=t[o];if(void 0!==n)return n.exports;const i=t[o]={exports:{}};return e[o](i,i.exports,l),i.exports}l.n=e=>{const t=e&&e.__esModule?()=>e.default:()=>e;return l.d(t,{a:t}),t},l.d=(e,t)=>{if(Array.isArray(t))for(var o=0;o<t.length;){var n=t[o++],i=t[o++];l.o(e,n)?0===i&&o++:0===i?Object.defineProperty(e,n,{enumerable:!0,value:t[o++]}):Object.defineProperty(e,n,{enumerable:!0,get:i})}else for(var n in t)l.o(t,n)&&!l.o(e,n)&&Object.defineProperty(e,n,{enumerable:!0,get:t[n]})},l.o=(e,t)=>Object.prototype.hasOwnProperty.call(e,t),l.r=e=>{Symbol.toStringTag&&Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(e,"__esModule",{value:!0})};let d={};return(()=>{"use strict";l.r(d),l.d(d,{A11ySkip:()=>No,AccordionLayoutViewer:()=>$o,CLICK_TOLERANCE:()=>5,COLS_IN_ONE_ROW:()=>12,CONTEXT_MENU_ICON_SIZE:()=>16,CONTEXT_MENU_ITEM_SIZE:()=>28,ColumnLayoutViewer:()=>Nt,DEFAULT_AUTOPLAY_INTERVAL:()=>3,FixedLayoutViewer:()=>zt,FlexRowLayoutViewer:()=>Ao,GridLayoutViewer:()=>po,ItemTitle:()=>nt,LayoutContext:()=>c,LayoutEntry:()=>ct,LayoutItem:()=>Lt,LayoutItemSizeModes:()=>y,LayoutZIndex:()=>v,MIN_LAYOUT_ITEM_SIZE:()=>16,OrderAdjustType:()=>p,PageContext:()=>s,PageRenderer:()=>Kn,RowLayoutViewer:()=>Vt,SectionRenderer:()=>Tt,SideAssistant:()=>$i,ViewportVisibilityContext:()=>u,WidgetRenderer:()=>et,controlPanelUtils:()=>o,defaultMessages:()=>i,findLayoutBuilder:()=>lt,findLayoutViewer:()=>dt,init:()=>zi,registerLayoutBuilder:()=>rt,registerLayoutViewer:()=>st,searchUtils:()=>t,utils:()=>e});var e={};l.r(e),l.d(e,{autoBindHandlers:()=>Z,calHeightOfLayoutItem:()=>fe,changeLayout:()=>ke,contains:()=>Me,emptyFunc:()=>K,expandStyleArray:()=>ye,fromRatio:()=>ie,gcd:()=>ze,getActivePagePart:()=>be,getAppConfig:()=>me,getCurrentDialogId:()=>we,getCurrentDialogRootLayoutId:()=>Se,getCurrentPageId:()=>Ie,getCurrentPageRootLayoutId:()=>Ce,getCurrentSizeMode:()=>xe,getFooterRootLayoutId:()=>Te,getHeaderRootLayoutId:()=>Re,getLayoutItemSizeMode:()=>$e,getMaximumId:()=>Q,getValueOfBBox:()=>oe,intersects:()=>je,isFunctionalWidget:()=>de,isNumber:()=>te,isPercentage:()=>ee,isRTL:()=>he,isWidgetHasEmbeddedLayout:()=>le,isWidgetPlaceholder:()=>ue,mapStateToLayoutItemProps:()=>re,mapStateToLayoutProps:()=>ae,mapStateToWidgetProps:()=>se,normalizeLinearUnit:()=>Le,parseAspectRatio:()=>ve,relativeClientRect:()=>ge,replaceBoundingBox:()=>ce,shouldUseAspectRatio:()=>Pe,toRatio:()=>ne,updateBoundingBoxProp:()=>pe});var t={};l.r(t),l.d(t,{findLayoutItem:()=>f,findParentLayoutInfo:()=>m,getBlockAnchorPointsInPage:()=>Y,getBrowserSizeModeByLayoutId:()=>D,getBrowserSizeModeByLayoutIdAndWidgetId:()=>W,getChildrenContents:()=>F,getContentContainerInfo:()=>L,getContentIdInLayoutItem:()=>x,getContentLayoutInfosInOneSizeMode:()=>H,getContentLayoutItem:()=>R,getContentParentContainerInfos:()=>$,getContentRootContainerInfo:()=>P,getContentsInContainer:()=>k,getContentsInContainerRecursive:()=>O,getContentsInContainerRecursiveAdv:()=>A,getContentsInLayout:()=>I,getContentsInLayoutRecursive:()=>w,getContentsInLayoutWithRecursiveLayouts:()=>C,getContentsInTheSameContainer:()=>_,getContentsInTheSameRootContainer:()=>X,getLayoutIdsInLayoutItem:()=>S,getLayoutInfosByType:()=>M,getLayoutInfosHoldContent:()=>N,getLayoutItemIds:()=>T,getMapWidgets:()=>q,getParentWidgetIdOfContent:()=>B,getPendingLayoutItemsFromOtherSizeMode:()=>De,getPendingLayoutItemsFromOtherSizeModeInDialog:()=>He,getPendingLayoutItemsFromOtherSizeModeInPage:()=>Be,getPendingLayoutItemsInDialog:()=>Fe,getPendingLayoutItemsInLayoutWithDeep:()=>We,getPendingLayoutItemsInPage:()=>Ne,getRelatedLayoutInfosInWidgetByLayoutInfo:()=>U,getRelatedLayoutItemsInWidgetByLayoutInfo:()=>V,getRootContainerInfoOfLayout:()=>z,getScreenAnchorPointsInPage:()=>J,getSectionInfo:()=>Ee,getVisibleWidgetsInLayoutRecursive:()=>b,getWidgetIdThatUseTheLayoutId:()=>j});var o={};l.r(o),l.d(o,{convertToStyle:()=>jn,findPageRelatedControllerIds:()=>Tn,panelTransformStyle:()=>Mn,useHandleLastVirtualNodeFocus:()=>Ln});var n=l(9244);const i={previousView:"Previous view",nextView:"Next view",originTL:"Top left as origin",originTR:"Top right as origin",originBL:"Bottom left as origin",originBR:"Bottom right as origin",alignLeft:"Align left",alignRight:"Align right",alignTop:"Align top",alignCenter:"Align center",alignHCenter:"Horizontal center",alignVCenter:"Vertical center",alignBottom:"Align bottom",alignStretch:"Align stretch",sendBackward:"Send backward",bringForward:"Bring forward",sendToBack:"Send to back",bringToFront:"Bring to front",zoomoutFixed:"Zoom out fixed",order:"Order",moveToLeft:"Move to left",moveToRight:"Move to right",moveToTop:"Move to top",moveToBottom:"Move to bottom",addView:"New view",duplicateScreen:"Duplicate screen",deleteScreen:"Delete screen",applyToFirstPanel:"Apply to the first panel",deleteView:"Delete view",duplicateView:"Duplicate view",insertABlock:"Insert block",insertAScreenGroup:"Insert screen group",moveup:"Move up",movedown:"Move down",chooseTemplate:"Choose a {type} template",chooseHeaderTemplate:"Choose a header template",chooseFooterTemplate:"Choose a footer template",dropWidgetToAdd:"Or drag a widget here",snapToLeft:"Snap to left",snapToTop:"Snap to top",snapToBottom:"Snap to bottom",snapToRight:"Snap to right",fullWidth:"Full width",fullHeight:"Full height",fullSize:"Full size",restoreSize:"Restore size",pendingTip:"Move to the pending list",setting:"Settings",dragToMove:"Drag to move {label}",lockLayout:"Lock position and size",unlockLayout:"Unlock position and size",editHeader:"Edit header",editFooter:"Edit footer",transform:"Transform",rotation:"Rotation",angle:"Angle",floating:"Pin",sinking:"Unpin",floatingArea:"Floating area",changeToAuto:"Change to auto",changeToCustom:"Change to custom",positionType:"Position type",sticky:"Sticky",fixed:"Fixed",flow:"Flow",stack:"Stack",fixedAtTop:"Floating at the top when scrolling",actNormal:"Act as normal widget",hideInDesignView:"Click to hide in design view",showInDesignView:"Click to show in design view",unlockGridItem:"Unlock this widget to reorganize its internal widgets.",lockGridItem:"Lock this widget.",activeViewTip:"Section. Active view {viewLabel}.",widgetLabel:"Widget label",largeScreenReady:"Large screen layout ready",mediumScreenReady:"Medium screen layout ready",smallScreenReady:"Small screen layout ready",sizemodeLayoutTip:"Layout changes in other screen sizes will not automatically apply to this layout."};var a=function(e,t,o,n){return new(o||(o=Promise))(function(i,a){function r(e){try{l(n.next(e))}catch(e){a(e)}}function s(e){try{l(n.throw(e))}catch(e){a(e)}}function l(e){var t;e.done?i(e.value):(t=e.value,t instanceof o?t:new o(function(e){e(t)})).then(r,s)}l((n=n.apply(e,t||[])).next())})};function r(){return a(this,void 0,void 0,function*(){let e=(0,n.getAppStore)().getState().appContext.locale;return e=n.i18n.getLocaleToLoad(e,n.translatedLocales),e?yield n.i18n.loadLocaleMessages("jimu-layouts/lib/translations",e).then(e=>((0,n.getAppStore)().dispatch(n.appActions.i18nMessagesLoaded("jimu-layouts",e)),n.i18n.resetIntls(),e)):Promise.resolve(i)})}const s=n.React.createContext({viewOnly:!0}),u=n.React.createContext(!0),c=(n.React.createContext(""),n.React.createContext({}));var p,g=l(7386),h=l(4321);!function(e){e[e.BringForward=0]="BringForward",e[e.SendBackward=1]="SendBackward",e[e.BringToFront=2]="BringToFront",e[e.SendToBack=3]="SendToBack"}(p||(p={}));var v,y;function f(e,t){var o,n,i;if(!t)return null;const{layoutId:a,layoutItemId:r}=t;return null===(i=null===(n=null===(o=e.layouts)||void 0===o?void 0:o[a])||void 0===n?void 0:n.content)||void 0===i?void 0:i[r]}function m(e,t,o){var i,a,r,s,l,d,u,c,p,g;const{layoutId:h}=e,v=t.layouts[h];switch(null===(i=null==v?void 0:v.parent)||void 0===i?void 0:i.type){case n.LayoutParentType.View:{const e=t.views[v.parent.id],n=t.sections[e.parent];return 1===(null===(r=null===(a=null==n?void 0:n.parent)||void 0===a?void 0:a[o])||void 0===r?void 0:r.length)?n.parent[o][0]:(null===(l=null===(s=null==n?void 0:n.parent)||void 0===s?void 0:s[o])||void 0===l?void 0:l.length)>1?m(n.parent[o][0],t,o):null}case n.LayoutParentType.Widget:{const e=t.widgets[v.parent.id];return 1===(null===(u=null===(d=null==e?void 0:e.parent)||void 0===d?void 0:d[o])||void 0===u?void 0:u.length)?e.parent[o][0]:(null===(p=null===(c=null==e?void 0:e.parent)||void 0===c?void 0:c[o])||void 0===p?void 0:p.length)>1?m(e.parent[o][0],t,o):null}case n.LayoutParentType.Screen:{const e=t.screens[v.parent.id];return null===(g=t.screenGroups[e.parent].parent)||void 0===g?void 0:g[o]}default:return null}}function x(e){switch(e.type){case n.LayoutItemType.Widget:return"string"==typeof e.widgetId?e.widgetId:null;case n.LayoutItemType.Section:return"string"==typeof e.sectionId?e.sectionId:null;case n.LayoutItemType.ScreenGroup:return"string"==typeof e.screenGroupId?e.screenGroupId:null;default:return null}}function I(e,t,o=!1){return(null==e?void 0:e.content)?Object.keys(e.content).filter(n=>e.content[n].type===t&&!!x(e.content[n])&&(o||!e.content[n].isPending)).map(t=>x(e.content[t])):[]}function w(e,t,o,i,a=!1){let r=[];const s=I(e.layouts[t],n.LayoutItemType.Widget,a),l=I(e.layouts[t],n.LayoutItemType.Section,a),d=I(e.layouts[t],n.LayoutItemType.ScreenGroup,a);o===n.LayoutItemType.Widget?r=r.concat(s):o===n.LayoutItemType.Section?r=r.concat(l):o===n.LayoutItemType.ScreenGroup&&(r=r.concat(d));return s.filter(t=>{var o,i,a,r,s;return(null===(i=null===(o=e.widgets[t])||void 0===o?void 0:o.manifest)||void 0===i?void 0:i.widgetType)===n.WidgetType.Layout||(null===(s=null===(r=null===(a=e.widgets[t])||void 0===a?void 0:a.manifest)||void 0===r?void 0:r.properties)||void 0===s?void 0:s.hasEmbeddedLayout)}).forEach(t=>{var s;Object.keys(null!==(s=e.widgets[t].layouts)&&void 0!==s?s:{}).forEach(s=>{const l=n.appConfigUtils.getLayoutIdInSizeMode(e.widgets[t].layouts[s],i,e.mainSizeMode);r=r.concat(w(e,l,o,i,a))})}),l.forEach(t=>{var s,l;null===(l=null===(s=e.sections)||void 0===s?void 0:s[t])||void 0===l||l.views.forEach(t=>{const s=n.appConfigUtils.getLayoutIdInSizeMode(e.views[t].layout,i,e.mainSizeMode);e.views[t]&&s&&(r=r.concat(w(e,s,o,i,a)))})}),d.forEach(t=>{var s,l;null===(l=null===(s=e.screenGroups)||void 0===s?void 0:s[t])||void 0===l||l.screens.forEach(t=>{var s,l,d,u,c;const p=n.appConfigUtils.getLayoutIdInSizeMode(null===(l=null===(s=e.screens)||void 0===s?void 0:s[t])||void 0===l?void 0:l.main.layout,i,e.mainSizeMode);p&&(r=r.concat(w(e,p,o,i,a)));const g=n.appConfigUtils.getLayoutIdInSizeMode(null===(c=null===(u=null===(d=e.screens)||void 0===d?void 0:d[t])||void 0===u?void 0:u.panel)||void 0===c?void 0:c.layout,i,e.mainSizeMode);g&&(r=r.concat(w(e,g,o,i,a)))})}),r}function b(e,t,o,i){const a=e.appConfig,r=(t,o,n)=>{var i,r;if(null===(r=null===(i=e.widgetsState[t])||void 0===i?void 0:i.hiddenLayoutIds)||void 0===r?void 0:r.includes(o))return[];const s=a.layouts[o];if(!s||!s.content)return[];const l=[];return Object.keys(s.content).forEach(i=>{var a,r,d;const u=s.content[i];if(u.type===n&&!u.isPending&&x(u)){if(null===(d=null===(r=null===(a=e.widgetsState[t])||void 0===a?void 0:a.hiddenLayoutItems)||void 0===r?void 0:r[o])||void 0===d?void 0:d.includes(i))return;l.push(x(u))}}),l};let s,l,d,u=[];i?(s=r(i,t,n.LayoutItemType.Widget),l=r(i,t,n.LayoutItemType.Section),d=r(i,t,n.LayoutItemType.ScreenGroup)):(s=I(a.layouts[t],n.LayoutItemType.Widget),l=I(a.layouts[t],n.LayoutItemType.Section),d=I(a.layouts[t],n.LayoutItemType.ScreenGroup)),u=u.concat(s);const c=s.filter(e=>{var t,o,i,r,s;return(null===(o=null===(t=a.widgets[e])||void 0===t?void 0:t.manifest)||void 0===o?void 0:o.widgetType)===n.WidgetType.Layout||(null===(s=null===(r=null===(i=a.widgets[e])||void 0===i?void 0:i.manifest)||void 0===r?void 0:r.properties)||void 0===s?void 0:s.hasEmbeddedLayout)});return c.forEach(i=>{var r,s,l;(null===(s=null===(r=e.widgetsState[i])||void 0===r?void 0:r.hiddenLayoutIds)||void 0===s?void 0:s.includes(t))||Object.keys(null!==(l=a.widgets[i].layouts)&&void 0!==l?l:{}).forEach(t=>{const r=n.appConfigUtils.getLayoutIdInSizeMode(a.widgets[i].layouts[t],o,a.mainSizeMode);u=u.concat(b(e,r,o,i))})}),l.forEach(t=>{var i,r;const s=a.sections[t],l=(null===(r=null===(i=e.appRuntimeInfo.sectionNavInfos)||void 0===i?void 0:i[t])||void 0===r?void 0:r.currentViewId)||s.defaultView||s.views[0],d=n.appConfigUtils.getLayoutIdInSizeMode(a.views[l].layout,o,a.mainSizeMode);a.views[l]&&d&&(u=u.concat(b(e,d,o)))}),d.forEach(t=>{var i,r;null===(r=null===(i=a.screenGroups)||void 0===i?void 0:i[t])||void 0===r||r.screens.forEach(t=>{var i,r,s,l,d;const c=n.appConfigUtils.getLayoutIdInSizeMode(null===(r=null===(i=a.screens)||void 0===i?void 0:i[t])||void 0===r?void 0:r.main.layout,o,a.mainSizeMode);c&&(u=u.concat(b(e,c,o)));const p=n.appConfigUtils.getLayoutIdInSizeMode(null===(d=null===(l=null===(s=a.screens)||void 0===s?void 0:s[t])||void 0===l?void 0:l.panel)||void 0===d?void 0:d.layout,o,a.mainSizeMode);p&&(u=u.concat(b(e,p,o)))})}),u}function S(e,t,o){var i;const a=e.appConfig,r=null===(i=a.layouts[t.layoutId])||void 0===i?void 0:i.content[t.layoutItemId];if(!r)return[];const s=[];if(r.type===n.LayoutItemType.Widget&&r.widgetId){const t=a.widgets[r.widgetId];t.layouts&&Object.keys(t.layouts).forEach(i=>{var l,d;const u=n.appConfigUtils.getLayoutIdInSizeMode(t.layouts[i],e.browserSizeMode,a.mainSizeMode);o&&(null===(d=null===(l=e.widgetsState[r.widgetId])||void 0===l?void 0:l.hiddenLayoutIds)||void 0===d?void 0:d.includes(u))||s.push(u)})}else if(r.type===n.LayoutItemType.Section&&r.sectionId){const t=a.sections[r.sectionId];t.views.forEach(i=>{var l,d;const u=a.views[i],c=n.appConfigUtils.getLayoutIdInSizeMode(u.layout,e.browserSizeMode,a.mainSizeMode),p=(null===(d=null===(l=e.appRuntimeInfo.sectionNavInfos)||void 0===l?void 0:l[r.sectionId])||void 0===d?void 0:d.currentViewId)||t.defaultView||t.views[0];o&&i!==p||s.push(c)})}else if(r.type===n.LayoutItemType.ScreenGroup&&r.screenGroupId){const t=a.screenGroups[r.screenGroupId];null==t||t.screens.forEach(t=>{var o,i,r,l,d;const u=n.appConfigUtils.getLayoutIdInSizeMode(null===(i=null===(o=a.screens)||void 0===o?void 0:o[t])||void 0===i?void 0:i.main.layout,e.browserSizeMode,a.mainSizeMode);u&&s.push(u);const c=n.appConfigUtils.getLayoutIdInSizeMode(null===(d=null===(l=null===(r=a.screens)||void 0===r?void 0:r[t])||void 0===l?void 0:l.panel)||void 0===d?void 0:d.layout,e.browserSizeMode,a.mainSizeMode);c&&s.push(c)})}return s}function C(e,t,o,i,a=!1){let r=[];const s=I(e.layouts[t],n.LayoutItemType.Widget,a),l=I(e.layouts[t],n.LayoutItemType.Section,a),d=I(e.layouts[t],n.LayoutItemType.ScreenGroup,a);r=o===n.LayoutItemType.Widget?r.concat(s):o===n.LayoutItemType.ScreenGroup?r.concat(d):r.concat(l);return s.filter(t=>e.widgets&&e.widgets[t]&&(e.widgets[t].manifest.widgetType===n.WidgetType.Layout||e.widgets[t].manifest.properties.hasEmbeddedLayout)).forEach(t=>{var s;Object.keys(null!==(s=e.widgets[t].layouts)&&void 0!==s?s:{}).forEach(s=>{const l=n.appConfigUtils.getLayoutIdInSizeMode(e.widgets[t].layouts[s],i,e.mainSizeMode);r=r.concat(C(e,l,o,i,a))})}),r}function R(e,t,o){if(!(null==e?void 0:e.content))return null;const n=Object.keys(e.content).find(n=>e.content[n].type===o&&(e.content[n].widgetId===t||e.content[n].sectionId===t||e.content[n].screenGroupId===t)&&!e.content[n].isPending);return e.content[n]}function T(e,t,o=!1){const n=e.layouts[t];return(null==n?void 0:n.content)?o?Object.keys(n.content):Object.keys(n.content).filter(e=>!n.content[e].isPending):[]}function M(e,t,o=!1){return(null==e?void 0:e.content)?Object.keys(e.content).filter(n=>e.content[n].type===t&&!!x(e.content[n])&&(o||!e.content[n].isPending)).map(t=>({layoutId:e.id,layoutItemId:t})):[]}function j(e,t){var o;const i=e.layouts[t];return(null===(o=null==i?void 0:i.parent)||void 0===o?void 0:o.type)===n.LayoutParentType.Widget?i.parent.id:null}function L(e,t,o,i,a=!1){var r;const s=E(e,t,o,i,a);if(s){const t=e.layouts[s.layoutId];switch(null===(r=t.parent)||void 0===r?void 0:r.type){case n.LayoutParentType.Page:return{type:n.ContainerType.Page,id:t.parent.id};case n.LayoutParentType.Dialog:return{type:n.ContainerType.Dialog,id:t.parent.id};case n.LayoutParentType.Header:return{type:n.ContainerType.Header,id:"header"};case n.LayoutParentType.Footer:return{type:n.ContainerType.Footer,id:"footer"};case n.LayoutParentType.View:return{type:n.ContainerType.View,id:t.parent.id};case n.LayoutParentType.Screen:return{type:e.screens[t.parent.id].main.layout[i]===s.layoutId?n.ContainerType.ScreenMain:n.ContainerType.ScreenPanel,id:t.parent.id};case n.LayoutParentType.Widget:return L(e,t.parent.id,o,i,a)}}return null}function $(e,t,o,i,a=!1){var r,s;let l=E(e,t,o,i,a);const d=[];for(;l;){const t=e.layouts[l.layoutId];if(!(null==t?void 0:t.parent))return d;switch(t.parent.type){case n.LayoutParentType.Page:return d.push({type:n.ContainerType.Page,id:t.parent.id}),d;case n.LayoutParentType.Dialog:return d.push({type:n.ContainerType.Dialog,id:t.parent.id}),d;case n.LayoutParentType.Header:return d.push({type:n.ContainerType.Header,id:"header"}),d;case n.LayoutParentType.Footer:return d.push({type:n.ContainerType.Footer,id:"footer"}),d;case n.LayoutParentType.View:{d.push({type:n.ContainerType.View,id:t.parent.id});const o=null===(r=e.views)||void 0===r?void 0:r[t.parent.id];l=E(e,null==o?void 0:o.parent,n.LayoutItemType.Section,i,a);break}case n.LayoutParentType.Screen:{const o=null===(s=e.screens)||void 0===s?void 0:s[t.parent.id],r=n.appConfigUtils.getLayoutIdInSizeMode(null==o?void 0:o.main.layout,i,e.mainSizeMode);d.push({type:r===l.layoutId?n.ContainerType.ScreenMain:n.ContainerType.ScreenPanel,id:t.parent.id}),l=E(e,null==o?void 0:o.parent,n.LayoutItemType.ScreenGroup,i,a);break}case n.LayoutParentType.Widget:l=E(e,t.parent.id,n.LayoutItemType.Widget,i,a)}}return d}function P(e,t,o,n,i=!1){let a=E(e,t,o,n,i),r=n;if(a||(a=E(e,t,o,e.mainSizeMode,i),r=e.mainSizeMode),a)return z(e,a.layoutId,r)}function z(e,t,o){var i;let a=e.layouts[t];for(;(null==a?void 0:a.parent)&&[n.LayoutParentType.Screen,n.LayoutParentType.View,n.LayoutParentType.Widget].includes(a.parent.type);){const n=m({layoutId:t},e,o);t=null==n?void 0:n.layoutId,a=e.layouts[t]}switch(null===(i=null==a?void 0:a.parent)||void 0===i?void 0:i.type){case n.LayoutParentType.Dialog:return{type:n.ContainerType.Dialog,id:a.parent.id};case n.LayoutParentType.Page:return{type:n.ContainerType.Page,id:a.parent.id};case n.LayoutParentType.Header:return{type:n.ContainerType.Header,id:"header"};case n.LayoutParentType.Footer:return{type:n.ContainerType.Footer,id:"footer"};default:return null}}function k(e,t,o,i,a=!1){var r,s,l,d,u,c;let p;switch(t.type){case n.ContainerType.Page:return p=n.appConfigUtils.getLayoutIdInSizeMode(null===(s=null===(r=e.pages)||void 0===r?void 0:r[t.id])||void 0===s?void 0:s.layout,i,e.mainSizeMode),p?C(e,p,o,i,a):[];case n.ContainerType.Header:return p=n.appConfigUtils.getLayoutIdInSizeMode(null===(l=e.header)||void 0===l?void 0:l.layout,i,e.mainSizeMode),p?C(e,p,o,i,a):[];case n.ContainerType.Footer:return p=n.appConfigUtils.getLayoutIdInSizeMode(null===(d=e.footer)||void 0===d?void 0:d.layout,i,e.mainSizeMode),p?C(e,p,o,i,a):[];case n.ContainerType.View:return p=n.appConfigUtils.getLayoutIdInSizeMode(null===(c=null===(u=e.views)||void 0===u?void 0:u[t.id])||void 0===c?void 0:c.layout,i,e.mainSizeMode),p?C(e,p,o,i,a):[];case n.ContainerType.Dialog:return p=n.appConfigUtils.getLayoutIdInSizeMode(e.dialogs[t.id].layout,i,e.mainSizeMode),p?C(e,p,o,i,a):[];case n.ContainerType.ScreenMain:case n.ContainerType.ScreenPanel:if(!e.screens||!e.screens[t.id])return[];const g=n.appConfigUtils.getLayoutIdInSizeMode(e.screens[t.id].main.layout,i,e.mainSizeMode);if(!g)return[];const h=C(e,g,o,i,a);if(e.screens[t.id].panel){const r=C(e,n.appConfigUtils.getLayoutIdInSizeMode(e.screens[t.id].panel.layout,i,e.mainSizeMode),o,i,a);return h.concat(r)}return h}}function O(e,t,o,i,a=!1){var r,s,l,d,u,c;let p;switch(t.type){case n.ContainerType.Page:return p=n.appConfigUtils.getLayoutIdInSizeMode(null===(s=null===(r=e.pages)||void 0===r?void 0:r[t.id])||void 0===s?void 0:s.layout,i,e.mainSizeMode),p?w(e,p,o,i,a):[];case n.ContainerType.Header:return p=n.appConfigUtils.getLayoutIdInSizeMode(null===(l=e.header)||void 0===l?void 0:l.layout,i,e.mainSizeMode),p?w(e,p,o,i,a):[];case n.ContainerType.Footer:return p=n.appConfigUtils.getLayoutIdInSizeMode(null===(d=e.footer)||void 0===d?void 0:d.layout,i,e.mainSizeMode),p?w(e,p,o,i,a):[];case n.ContainerType.View:return p=n.appConfigUtils.getLayoutIdInSizeMode(null===(c=null===(u=e.views)||void 0===u?void 0:u[t.id])||void 0===c?void 0:c.layout,i,e.mainSizeMode),p?w(e,p,o,i,a):[];case n.ContainerType.Dialog:return p=n.appConfigUtils.getLayoutIdInSizeMode(e.dialogs[t.id].layout,i,e.mainSizeMode),p?w(e,p,o,i,a):[];case n.ContainerType.ScreenMain:case n.ContainerType.ScreenPanel:if(!e.screens||!e.screens[t.id])return[];const g=n.appConfigUtils.getLayoutIdInSizeMode(e.screens[t.id].main.layout,i,e.mainSizeMode);if(!g)return[];const h=w(e,g,o,i);if(e.screens[t.id].panel){const a=w(e,n.appConfigUtils.getLayoutIdInSizeMode(e.screens[t.id].panel.layout,i,e.mainSizeMode),o,i);return h.concat(a)}return h}}function A(e,t,o,i,a){const r=t=>{let r=[];return r=a.includeOtherSizeMode?r.concat(O(e,t,o,n.BrowserSizeMode.Large,a.includePending),O(e,t,o,n.BrowserSizeMode.Medium,a.includePending),O(e,t,o,n.BrowserSizeMode.Small,a.includePending)):O(e,t,o,i,a.includePending),r=Array.from(new Set(r)),r};if(t.type===n.ContainerType.Dialog)return r(t);if(t.type===n.ContainerType.Page){const o=e.pages[t.id];let i=r(t);return o.header&&(i=i.concat(r({type:n.ContainerType.Header,id:"header"}))),o.footer&&(i=i.concat(r({type:n.ContainerType.Footer,id:"footer"}))),i=Array.from(new Set(i)),i}if(t.type===n.ContainerType.Header){const o=e.pages[a.currentPageId];let i=r(t).concat(r({type:n.ContainerType.Page,id:a.currentPageId}));return(null==o?void 0:o.footer)&&(i=i.concat(r({type:n.ContainerType.Footer,id:"footer"}))),i=Array.from(new Set(i)),i}if(t.type===n.ContainerType.Footer){const o=e.pages[a.currentPageId];let i=r(t).concat(r({type:n.ContainerType.Page,id:a.currentPageId}));return(null==o?void 0:o.header)&&(i=i.concat(r({type:n.ContainerType.Header,id:"header"}))),i=Array.from(new Set(i)),i}}function E(e,t,o,i,a=!0){var r,s,l,d,u;switch(o){case n.LayoutItemType.ScreenGroup:{const o=null===(r=e.screenGroups[t].parent)||void 0===r?void 0:r[i],n=f(e,o);return a||!(null==n?void 0:n.isPending)?o:null}case n.LayoutItemType.Section:case n.LayoutItemType.Widget:{let r;if(o===n.LayoutItemType.Widget&&(r=e.widgets[t]),o===n.LayoutItemType.Section&&(r=e.sections[t]),1===(null===(l=null===(s=null==r?void 0:r.parent)||void 0===s?void 0:s[i])||void 0===l?void 0:l.length)){const t=r.parent[i][0],o=f(e,t);return a||!(null==o?void 0:o.isPending)?t:null}if((null===(u=null===(d=null==r?void 0:r.parent)||void 0===d?void 0:d[i])||void 0===u?void 0:u.length)>1){const t=r.parent[i][0],o=e.layouts[t.layoutId];if(null==o?void 0:o.parent)return E(e,o.parent.id,n.LayoutItemType.Widget,i,a)}}default:return null}}function N(e,t,o,i){switch(t){case n.LayoutItemType.ScreenGroup:{const t=e.screenGroups[o];if(t.parent)return i?[t.parent[i]]:Object.values(t.parent)}case n.LayoutItemType.Section:case n.LayoutItemType.Widget:{let a;if(t===n.LayoutItemType.Widget&&(a=e.widgets[o]),t===n.LayoutItemType.Section&&(a=e.sections[o]),null==a?void 0:a.parent){if(i)return a.parent[i];const e=[];return Object.values(a.parent).forEach(t=>{e.push(...t)}),e}}default:return[]}}function B(e,t,o,i){var a,r,s,l,d,u,c;let p;if(o===n.LayoutItemType.Widget){const o=e.widgets[t];p=null===(s=null===(r=null===(a=null==o?void 0:o.parent)||void 0===a?void 0:a[i])||void 0===r?void 0:r[0])||void 0===s?void 0:s.layoutId}if(o===n.LayoutItemType.Section){const o=e.sections[t];p=null===(u=null===(d=null===(l=null==o?void 0:o.parent)||void 0===l?void 0:l[i])||void 0===d?void 0:d[0])||void 0===u?void 0:u.layoutId}if(p){const t=e.layouts[p];if((null===(c=null==t?void 0:t.parent)||void 0===c?void 0:c.type)===n.LayoutParentType.Widget)return t.parent.id}return null}function F(e,t,o,n){const i=e.widgets[t];if(!i.layouts)return[];let a=[];return Object.keys(i.layouts).forEach(t=>{Object.keys(i.layouts[t]).forEach(r=>{const s=e.layouts[i.layouts[t][r]];a=a.concat(I(s,o,n))})}),Array.from(new Set(a))}function H(e,t,o,i){var a,r,s;switch(o){case n.LayoutItemType.ScreenGroup:{const o=e.screenGroups[t];if(null===(a=o.parent)||void 0===a?void 0:a[i])return[o.parent[i]]}case n.LayoutItemType.Section:case n.LayoutItemType.Widget:{let a;if(o===n.LayoutItemType.Widget&&(a=e.widgets[t]),o===n.LayoutItemType.Section&&(a=e.sections[t]),(null===(s=null===(r=null==a?void 0:a.parent)||void 0===r?void 0:r[i])||void 0===s?void 0:s.length)>0)return a.parent[i]}default:return[]}}function W(e,t,o){const n=e.widgets[o];if(!n)return;let i;return Object.keys(n.layouts).find(e=>!!Object.keys(n.layouts[e]).find(o=>n.layouts[e][o]===t&&(i=o,!0))),i}function D(e,t){return n.appConfigUtils.getSizeModeOfALayout(e,t)}function U(e,t,o,i){if(!e.widgets[o])return[];const a=e.layouts[t.layoutId]&&e.layouts[t.layoutId].content&&e.layouts[t.layoutId].content[t.layoutItemId];if(!a)return[];const r=a.type;let s;return r===n.LayoutItemType.Section?s=a.sectionId:r===n.LayoutItemType.Widget&&(s=a.widgetId),s?G(e,s,r,o,i):function(e,t,o){const n=e.widgets[t];if(!n)return!1;let i=!1;return n.layouts&&Object.keys(n.layouts).some(t=>Object.keys(n.layouts[t]).some(a=>{const r=n.layouts[t][a];return T(e,r,!0).some(e=>o.layoutId===r&&o.layoutItemId===e&&(i=!0,!0))})),i}(e,o,t)?[t]:[]}function V(e,t,o,n){return U(e,t,o,n).map(t=>e.layouts[t.layoutId][t.layoutItemId])}function G(e,t,o,i,a){const r=e.widgets[i];if(!r||!t)return[];const s=[];return r.layouts&&Object.keys(r.layouts).forEach(i=>{const l=r.layouts[i][a],d=e.layouts[l];d&&d.content&&Object.keys(d.content).forEach(i=>{const r=d.content[i];if(r.type!==o||r.widgetId!==t&&r.sectionId!==t&&r.screenGroupId!==t){if(r.type===n.LayoutItemType.Widget){const i=e.widgets[r.widgetId];i&&i.manifest.widgetType===n.WidgetType.Layout&&s.push(...G(e,t,o,i.id,a))}}else s.push({layoutId:d.id,layoutItemId:r.id})})}),s}function _(e,t,o,n,i,a=!1){const r=L(e,t,o,i,a);return r?k(e,r,n,i,a):[]}function X(e,t,o,n,i,a=!1){const r=P(e,t,o,i,a);return r?O(e,r,n,i,a):[]}function Y(e,t,o){var i,a;const r=e.pages[t],s=null===(i=null==r?void 0:r.layout)||void 0===i?void 0:i[o],l=e.layouts[s],d=[];return(null==l?void 0:l.type)===n.LayoutType.FlowLayout&&Object.keys(null!==(a=l.content)&&void 0!==a?a:{}).sort().forEach(t=>{var o;const i=l.content[t];if(!i.isPending&&!(null===(o=i.setting)||void 0===o?void 0:o.isFloating)&&i.type===n.LayoutItemType.Widget){const o=function(e,t){const{layoutId:o,layoutItemId:n}=t,i=e.layouts[o].content[n],a=e.widgets[i.widgetId];if(a)return{label:a.label,id:`${o}_block_${n}`};return null}(e,{layoutId:s,layoutItemId:t});o&&d.push(o)}}),d}function J(e,t,o){var i,a;const r=e.pages[t],s=null===(i=null==r?void 0:r.layout)||void 0===i?void 0:i[o],l=e.layouts[s],d=[];return(null==l?void 0:l.type)===n.LayoutType.FlowLayout&&Object.keys(null!==(a=l.content)&&void 0!==a?a:{}).sort().forEach(t=>{var o;const i=l.content[t];if(!i.isPending&&!(null===(o=i.setting)||void 0===o?void 0:o.isFloating)&&i.type===n.LayoutItemType.ScreenGroup){const t=e.screenGroups[i.screenGroupId],o=[];null==t||t.screens.forEach(t=>{const n=function(e,t,o){const n=e.screens[o];if(n)return{label:n.label,id:`${t}_screen_${o}`};return null}(e,s,t);n&&o.push(n)}),d.push({id:t.id,label:t.label,screens:o})}}),d}function q(e,t,o,i){const a=[],r={id:i,type:o,maps:A(e,{type:o,id:i},n.LayoutItemType.Widget,t,{includePending:!1,includeOtherSizeMode:!1}).filter(t=>e.widgets[t].manifest.properties.canCreateMapView)};return a.push(r),Object.keys(e.pages).forEach(o=>{if(o===i)return;const r={id:o,type:n.ContainerType.Page,maps:O(e,{id:o,type:n.ContainerType.Page},n.LayoutItemType.Widget,t).filter(t=>e.widgets[t].manifest.properties.canCreateMapView)};a.push(r)}),Object.keys(e.dialogs||{}).forEach(o=>{if(o===i)return;const r={id:o,type:n.ContainerType.Dialog,maps:O(e,{id:o,type:n.ContainerType.Dialog},n.LayoutItemType.Widget,t).filter(t=>e.widgets[t].manifest.properties.canCreateMapView)};a.push(r)}),a}!function(e){e.Auto="auto",e[e.Normal=0]="Normal",e[e.BoundaryDropArea=10]="BoundaryDropArea",e[e.DragMoveTip=20]="DragMoveTip",e[e.HandlerTools=30]="HandlerTools",e[e.DraggingItem=40]="DraggingItem"}(v||(v={})),function(e){e.Auto="AUTO",e.Stretch="STRETCH",e.Custom="CUSTOM"}(y||(y={}));const K=()=>null;function Z(e,t){t.forEach(t=>{e[t]&&(e[t]=e[t].bind(e))})}function Q(e){let t=-1;return e.content&&Object.keys(e.content).forEach(e=>{const o=parseInt(e,10);o>t&&(t=o)}),t}function ee(e){return/^-?\d*(\.\d+)?%$/.test(e)}function te(e){const t=parseFloat(e);return!isNaN(t)&&isFinite(t)}function oe(e,t){return null==(null==e?void 0:e[t])?null:"string"==typeof e[t]?e[t]:te(e[t])?`${Math.round(parseFloat(e[t]))}px`:null}function ne(e,t){return`${(100*e/t).toFixed(1)}%`}function ie(e,t){return parseFloat(`${e}`)*t/100}const ae=(0,n.createSelector)([e=>e.appConfig.mainSizeMode,e=>e.browserSizeMode,(e,t)=>{var o,i,a,r,s;let l;if(e.browserSizeMode===e.appConfig.mainSizeMode)l=!0;else{let r;(null===(o=t.layouts)||void 0===o?void 0:o[e.browserSizeMode])?r=e.browserSizeMode:(null===(i=t.layouts)||void 0===i?void 0:i[e.appConfig.mainSizeMode])&&(r=e.appConfig.mainSizeMode);const s=null===(a=t.layouts)||void 0===a?void 0:a[r],d=z(e.appConfig,s,r);if((null==d?void 0:d.type)===n.ContainerType.Header)l=null!=e.appConfig.header.layout[e.browserSizeMode];else if((null==d?void 0:d.type)===n.ContainerType.Footer)l=null!=e.appConfig.footer.layout[e.browserSizeMode];else if((null==d?void 0:d.type)===n.ContainerType.Dialog){l=null!=e.appConfig.dialogs[d.id].layout[e.browserSizeMode]}else if((null==d?void 0:d.type)===n.ContainerType.Page){l=null!=e.appConfig.pages[d.id].layout[e.browserSizeMode]}}if(l&&(null===(r=t.layouts)||void 0===r?void 0:r[e.browserSizeMode])){const o=t.layouts[e.browserSizeMode];return e.appConfig.layouts[o]}const d=null===(s=t.layouts)||void 0===s?void 0:s[e.appConfig.mainSizeMode];if(e.appConfig.layouts[d])return e.appConfig.layouts[d];let u;return Object.values(t.layouts||{}).some(t=>(u=e.appConfig.layouts[t],!!u)),u}],(e,t,o)=>({mainSizeMode:e,browserSizeMode:t,layout:o})),re=(0,n.createSelector)([(e,t)=>{var o,n,i;const{layoutId:a,layoutItemId:r}=t;return null===(i=null===(n=null===(o=e.appConfig.layouts)||void 0===o?void 0:o[a])||void 0===n?void 0:n.content)||void 0===i?void 0:i[r]},(e,t)=>{var o,i,a,r,s,l;const{layoutId:d,layoutItemId:u}=t,c=null===(a=null===(i=null===(o=e.appConfig.layouts)||void 0===o?void 0:o[d])||void 0===i?void 0:i.content)||void 0===a?void 0:a[u];if((null==c?void 0:c.type)===n.LayoutItemType.Widget&&c.widgetId){const t=e.appConfig.widgets[c.widgetId];return null!==(l=null===(s=null===(r=null==t?void 0:t.manifest)||void 0===r?void 0:r.properties)||void 0===s?void 0:s.watchViewportVisibility)&&void 0!==l&&l}return!1},e=>{var t;return null===(t=e.appRuntimeInfo)||void 0===t?void 0:t.selection},e=>{var t;return null===(t=e.appRuntimeInfo)||void 0===t?void 0:t.animationPreview},e=>{var t;return null===(t=e.appRuntimeInfo)||void 0===t?void 0:t.hoverPreview},(e,t)=>t.layoutId],(e,t,o,n,i,a)=>{var r;if(!e)return{layoutItem:null,selected:!1};let s=!1;const l=null!==(r=e.isPending)&&void 0!==r&&r;o&&(s=o.layoutId===a&&o.layoutItemId===e.id);const d={selected:s,watchViewportVisibility:t,layoutItem:l?null:e,autoScroll:s?o.autoScroll:void 0};if(s&&(null==n?void 0:n.layoutInfo)){const{layoutId:t,layoutItemId:o}=n.layoutInfo;d.animationPreview=t===a&&o===e.id,d.playMode=d.animationPreview?n.playMode:null,d.previewId=d.animationPreview?n.id:null}else if(s&&(null==i?void 0:i.layoutInfo)){const{layoutId:t,layoutItemId:o}=i.layoutInfo;d.hoverPreview=t===a&&o===e.id,d.previewId=d.hoverPreview?i.id:null}return d}),se=(0,n.createSelector)([(e,t)=>{var o,i,a;const{layoutId:r,layoutItemId:s}=t,l=null===(a=null===(i=null===(o=e.appConfig.layouts)||void 0===o?void 0:o[r])||void 0===i?void 0:i.content)||void 0===a?void 0:a[s];if((null==l?void 0:l.type)===n.LayoutItemType.Widget&&l.widgetId)return e.appConfig.widgets[l.widgetId]},(e,t)=>{var o,i,a,r;const{layoutId:s,layoutItemId:l}=t,d=null===(a=null===(i=null===(o=e.appConfig.layouts)||void 0===o?void 0:o[s])||void 0===i?void 0:i.content)||void 0===a?void 0:a[l];if((null==d?void 0:d.type)===n.LayoutItemType.Widget&&!d.widgetId)return null===(r=d.setting)||void 0===r?void 0:r.placeholderStyle},(e,t)=>{var o,i,a;const{layoutId:r,layoutItemId:s}=t,l=null===(a=null===(i=null===(o=e.appConfig.layouts)||void 0===o?void 0:o[r])||void 0===i?void 0:i.content)||void 0===a?void 0:a[s];if((null==l?void 0:l.type)===n.LayoutItemType.Widget&&l.widgetId)return e.widgetsRuntimeInfo[l.widgetId]},(e,t)=>{var o,i,a;const{layoutId:r,layoutItemId:s}=t,l=null===(a=null===(i=null===(o=e.appConfig.layouts)||void 0===o?void 0:o[r])||void 0===i?void 0:i.content)||void 0===a?void 0:a[s];if((null==l?void 0:l.type)===n.LayoutItemType.Widget&&!l.widgetId)return e.widgetsState[l.widgetId]},(e,t)=>{var o,i;const{layoutId:a}=t,r=null===(o=e.appConfig.layouts)||void 0===o?void 0:o[a];if((null===(i=null==r?void 0:r.parent)||void 0===i?void 0:i.type)===n.LayoutParentType.Widget){const t=r.parent.id,o=e.appConfig.widgets[t];return/widgets\/common\/controller\/?/.test(o.uri)}return!1},(e,t)=>t.needHiddenState],(e,t,o,i,a,r)=>{var s,l,d,u,c,p,g,h,v,y,f,m,x,I,w,b,S,C,R;const T=null===(l=null===(s=null==e?void 0:e.manifest)||void 0===s?void 0:s.properties)||void 0===l?void 0:l.supportInlineEditing;return{hasEmbeddedLayout:(null===(u=null===(d=null==e?void 0:e.manifest)||void 0===d?void 0:d.properties)||void 0===u?void 0:u.hasEmbeddedLayout)&&Object.keys(null!==(c=e.layouts)&&void 0!==c?c:{}).length>0,supportInlineEditing:T,supportRepeat:null===(g=null===(p=null==e?void 0:e.manifest)||void 0===p?void 0:p.properties)||void 0===g?void 0:g.supportRepeat,isClassLoaded:null!==(h=null==o?void 0:o.isClassLoaded)&&void 0!==h&&h,isInlineEditing:T&&(null==o?void 0:o.isInlineEditing),isInController:a,useDragHandler:null!==(f=null===(y=null===(v=null==e?void 0:e.manifest)||void 0===v?void 0:v.properties)||void 0===y?void 0:y.useDragHandler)&&void 0!==f&&f,widgetStyle:null!=e?e.style:t,canCrossLayoutBoundary:null===(x=null===(m=null==e?void 0:e.manifest)||void 0===m?void 0:m.properties)||void 0===x?void 0:x.canCrossLayoutBoundary,hasExtension:(null===(w=null===(I=null==e?void 0:e.manifest)||void 0===I?void 0:I.extensions)||void 0===w?void 0:w.length)>0,needHiddenState:null!==(C=null!=r?r:null===(S=null===(b=null==e?void 0:e.manifest)||void 0===b?void 0:b.properties)||void 0===S?void 0:S.needHiddenState)&&void 0!==C&&C,widgetJson:e,widgetId:null==e?void 0:e.id,isFunctionalWidget:(null===(R=null==e?void 0:e.manifest)||void 0===R?void 0:R.widgetType)!==n.WidgetType.Layout,widgetState:i}});function le(e,t){var o,n,i,a;const r=null===(o=null==t?void 0:t.widgets)||void 0===o?void 0:o[e];return!!(null===(i=null===(n=null==r?void 0:r.manifest)||void 0===n?void 0:n.properties)||void 0===i?void 0:i.hasEmbeddedLayout)&&Object.keys(null!==(a=null==r?void 0:r.layouts)&&void 0!==a?a:{}).length>0}function de(e,t){var o,i;const a=null===(o=null==t?void 0:t.widgets)||void 0===o?void 0:o[e];return(null===(i=null==a?void 0:a.manifest)||void 0===i?void 0:i.widgetType)!==n.WidgetType.Layout}function ue(e,t){var o,i;if(!t||t.itemType!==n.LayoutItemType.Widget)return!1;if(t.layoutInfo){const{layoutId:n,layoutItemId:a}=t.layoutInfo,r=null===(i=null===(o=e.layouts)||void 0===o?void 0:o[n].content)||void 0===i?void 0:i[a];if(r&&!r.widgetId)return!0}return!t.layoutInfo&&!t.uri}function ce(e,t,o){if(!e)return(0,n.Immutable)({left:ee(t.left)?t.left:`${Math.round(t.left)}px`,right:ee(t.right)?t.right:`${Math.round(t.right)}px`,top:ee(t.top)?t.top:`${Math.round(t.top)}px`,bottom:ee(t.bottom)?t.bottom:`${Math.round(t.bottom)}px`,width:ee(t.width)?t.width:`${Math.round(t.width)}px`,height:ee(t.height)?t.height:`${Math.round(t.height)}px`});let i=e;return["left","right","top","bottom","width","height"].forEach(e=>{null!=i[e]?i=pe(e,i,t[e],o):null!=t[e]&&(i=i.set(e,`${Math.round(t[e])}px`))}),i}function pe(e,t,o,n){if(null==t[e]||"auto"===t[e])return t;let i;return i=ee(t[e])?"left"===e||"right"===e||"width"===e?ee(o)?t.set(e,o):t.set(e,`${(100*+o/n.width).toFixed(4)}%`):ee(o)?t.set(e,o):t.set(e,`${(100*+o/n.height).toFixed(4)}%`):ee(o)?"left"===e||"right"===e||"width"===e?t.set(e,Math.round(parseFloat(`${o}`)*n.width/100)):t.set(e,Math.round(parseFloat(`${o}`)*n.height/100)):isNaN(+o)?t.without(e):t.set(e,`${Math.round(+o)}px`),i}function ge(e,t){return{left:e.left-t.left,top:e.top-t.top,right:e.right,bottom:e.bottom,width:e.width,height:e.height,id:null}}function he(){var e,t;return null!==(t=null===(e=(0,n.getAppStore)().getState().appContext)||void 0===e?void 0:e.isRTL)&&void 0!==t&&t}function ve(e){let t=100,o=100;if("number"==typeof e)t=100,o=Math.round(100*e);else if("string"==typeof e){const n=e.split(":");t=parseInt(n[0],10),o=parseInt(n[1],10)}return t/o}function ye(e){return e&&0!==e.length?1===e.length?[e[0],e[0],e[0],e[0]]:2===e.length?[e[0],e[1],e[0],e[1]]:3===e.length?[e[0],e[1],e[2],0]:[e[0],e[1],e[2],e[3]]:[0,0,0,0]}function fe(e,t){var o,n,i,a;const r=null!==(o=t.setting)&&void 0!==o?o:{},s=$e("height",t.bbox,r.autoProps);let l;if("ratio"===r.heightMode)l={setting:{heightMode:"ratio",aspectRatio:null!==(n=r.aspectRatio)&&void 0!==n?n:1,autoProps:{height:y.Custom}}};else{if(s!==y.Custom)return{height:s===y.Stretch?e:null,setting:{autoProps:{height:s}}};{let o=null!==(a=null===(i=t.bbox)||void 0===i?void 0:i.height)&&void 0!==a?a:e;o=ee(o)?ie(o,e):parseInt(o),l={height:o,setting:{heightMode:"fixed",autoProps:{height:y.Custom}}}}}return l}function me(){var e;return window.jimuConfig.isBuilder?null===(e=(0,n.getAppStore)().getState().appStateInBuilder)||void 0===e?void 0:e.appConfig:(0,n.getAppStore)().getState().appConfig}function xe(){var e,t;return(null===(e=null===window||void 0===window?void 0:window.jimuConfig)||void 0===e?void 0:e.isBuilder)?null===(t=(0,n.getAppStore)().getState().appStateInBuilder)||void 0===t?void 0:t.browserSizeMode:(0,n.getAppStore)().getState().browserSizeMode}function Ie(){var e,t,o;return window.jimuConfig.isBuilder?null===(t=null===(e=(0,n.getAppStore)().getState().appStateInBuilder)||void 0===e?void 0:e.appRuntimeInfo)||void 0===t?void 0:t.currentPageId:null===(o=(0,n.getAppStore)().getState().appRuntimeInfo)||void 0===o?void 0:o.currentPageId}function we(){var e,t,o;return window.jimuConfig.isBuilder?null===(t=null===(e=(0,n.getAppStore)().getState().appStateInBuilder)||void 0===e?void 0:e.appRuntimeInfo)||void 0===t?void 0:t.currentDialogId:null===(o=(0,n.getAppStore)().getState().appRuntimeInfo)||void 0===o?void 0:o.currentDialogId}function be(){var e,t,o;return window.jimuConfig.isBuilder?null===(t=null===(e=(0,n.getAppStore)().getState().appStateInBuilder)||void 0===e?void 0:e.appRuntimeInfo)||void 0===t?void 0:t.activePagePart:null===(o=(0,n.getAppStore)().getState().appRuntimeInfo)||void 0===o?void 0:o.activePagePart}function Se(){var e,t,o;const i=window.jimuConfig.isBuilder?null===(e=(0,n.getAppStore)().getState().appStateInBuilder)||void 0===e?void 0:e.appConfig:(0,n.getAppStore)().getState().appConfig,a=we(),r=xe();return null===(o=null===(t=null==i?void 0:i.dialogs[a])||void 0===t?void 0:t.layout)||void 0===o?void 0:o[r]}function Ce(){var e,t,o;const i=window.jimuConfig.isBuilder?null===(e=(0,n.getAppStore)().getState().appStateInBuilder)||void 0===e?void 0:e.appConfig:(0,n.getAppStore)().getState().appConfig,a=Ie(),r=xe();return null===(o=null===(t=null==i?void 0:i.pages[a])||void 0===t?void 0:t.layout)||void 0===o?void 0:o[r]}function Re(){var e,t,o;const i=window.jimuConfig.isBuilder?null===(e=(0,n.getAppStore)().getState().appStateInBuilder)||void 0===e?void 0:e.appConfig:(0,n.getAppStore)().getState().appConfig,a=xe();return null===(o=null===(t=null==i?void 0:i.header)||void 0===t?void 0:t.layout)||void 0===o?void 0:o[a]}function Te(){var e,t,o;const i=window.jimuConfig.isBuilder?null===(e=(0,n.getAppStore)().getState().appStateInBuilder)||void 0===e?void 0:e.appConfig:(0,n.getAppStore)().getState().appConfig,a=xe();return null===(o=null===(t=null==i?void 0:i.footer)||void 0===t?void 0:t.layout)||void 0===o?void 0:o[a]}function Me(e,t){return t.left>=e.left&&t.left+t.width<=e.left+e.width&&t.top>=e.top&&t.top+t.height<=e.top+e.height}function je(e,t){return!(t.left>e.left+e.width||t.left+t.width<e.left||t.top>e.top+e.height||t.top+t.height<e.top)}function Le(e,t){var o,i,a;let r,s;if(null!=e&&"object"==typeof e)r=null!==(o=e.unit)&&void 0!==o?o:h.DistanceUnits.PIXEL,s=null!==(i=e.distance)&&void 0!==i?i:0;else{const t=n.polished.getValueAndUnit(e);r=null!==(a=null==t?void 0:t[1])&&void 0!==a?a:h.DistanceUnits.PIXEL,s=+(null==t?void 0:t[0])>=0?+t[0]:0}return t>=0||(t=r===h.DistanceUnits.PERCENTAGE?1:0),`${s.toFixed(t)}${r}`}function $e(e,t,o){const n=null==o?void 0:o[e],i="width"===e?"left":"top",a="width"===e?"right":"bottom";if(!n)return null!=t[e]?y.Custom:null!=t[i]&&null!=t[a]?y.Stretch:y.Auto;if(!0===n)return null!=t[i]&&null!=t[a]?y.Stretch:y.Auto;switch(n){case y.Auto:return y.Auto;case y.Stretch:return y.Stretch;default:return y.Custom}}function Pe(e){return"ratio"===e.heightMode&&null!=e.aspectRatio}function ze(e,t){let o=Math.max(e,t),n=Math.min(e,t);for(;0!==n;){const e=n;n=o%n,o=e}return o}function ke(e,t){n.utils.changeAppConfig(e),(0,n.getAppStore)().dispatch(n.appActions.selectionChanged(t))}const Oe=n.lodash.assign({},{gridSize:1}),Ae=n.lodash.assign({},{order:0},{lockParent:!1,lockLayout:!1,autoProps:{}});function Ee(e,t){var o;const n=e.appConfig.sections[t];if(!n||!n.views)return null;const i=null===(o=e.appRuntimeInfo.sectionNavInfos)||void 0===o?void 0:o[n.id];let a;if(!i){const t=n.defaultView||n.views[0];a=e.appConfig.views[t]}return{sectionId:t,navInfo:i,activeView:a,views:n.views,sectionStyle:n.style,transition:n.transition,autoPlay:n.autoPlay,interval:n.interval,loop:n.loop,focusable:n.focusable}}function Ne(e,t,o,i){const a=e.pages[t];return a?i===n.PagePart.Header?a.header&&e.header?We(e,e.header.layout[o],o):[]:i===n.PagePart.Footer?a.footer&&e.footer?We(e,e.footer.layout[o],o):[]:i===n.PagePart.Body?We(e,a.layout[o],o):[]:[]}function Be(e,t,o,i){const a=e.pages[t];return a?i===n.PagePart.Header?a.header&&e.header?De(e,e.header.layout,o):[]:i===n.PagePart.Footer?a.footer&&e.footer?De(e,e.footer.layout,o):[]:i===n.PagePart.Body?De(e,a.layout,o):[]:[]}function Fe(e,t,o){const n=e.dialogs[t];return n?We(e,n.layout[o],o):[]}function He(e,t,o){const n=e.dialogs[t];return n?De(e,n.layout,o):[]}function We(e,t,o){let i=[];M(e.layouts[t],n.LayoutItemType.Widget,!0).forEach(t=>{const n=e.layouts[t.layoutId].content[t.layoutItemId];n.isPending?i.push(t):e.widgets[n.widgetId].layouts&&Object.keys(e.widgets[n.widgetId].layouts).forEach(t=>{i=i.concat(We(e,e.widgets[n.widgetId].layouts[t][o],o))})});M(e.layouts[t],n.LayoutItemType.Section,!0).forEach(t=>{const n=e.layouts[t.layoutId].content[t.layoutItemId];n.isPending?i.push(t):e.sections[n.sectionId].views&&e.sections[n.sectionId].views.forEach(t=>{i=i.concat(We(e,e.views[t].layout[o],o))})});return M(e.layouts[t],n.LayoutItemType.ScreenGroup,!0).forEach(t=>{var n,a;const r=e.layouts[t.layoutId].content[t.layoutItemId];if(r.isPending)i.push(t);else{const t=r.screenGroupId;null===(a=null===(n=e.screenGroups)||void 0===n?void 0:n[t].screens)||void 0===a||a.forEach(t=>{const n=null==e?void 0:e.screens[t];n.main&&(i=i.concat(We(e,n.main.layout[o],o))),n.panel&&(i=i.concat(We(e,n.panel.layout[o],o)))})}}),i}function De(e,t,o,i=null,a=null,r=null){const s=[];i||(i=w(e,t[o],n.LayoutItemType.Widget,o,!0)),a||(a=w(e,t[o],n.LayoutItemType.Section,o,!0)),r||(r=w(e,t[o],n.LayoutItemType.ScreenGroup,o,!0));return Object.keys(n.BrowserSizeMode).filter(e=>n.BrowserSizeMode[e]!==o).map(e=>n.BrowserSizeMode[e]).forEach(l=>{M(e.layouts[t[l]],n.LayoutItemType.Widget,!0).forEach(t=>{var l;const d=e.layouts[t.layoutId].content[t.layoutItemId];(null===(l=e.widgets[d.widgetId].manifest)||void 0===l?void 0:l.widgetType)!==n.WidgetType.Layout&&i.indexOf(d.widgetId)<0?!Ue(e,s,t)&&s.push(t):e.widgets[d.widgetId].layouts&&Object.keys(e.widgets[d.widgetId].layouts).forEach(t=>{De(e,e.widgets[d.widgetId].layouts[t],o,i,a,r).forEach(t=>{!Ue(e,s,t)&&s.push(t)})})});M(e.layouts[t[l]],n.LayoutItemType.Section,!0).forEach(t=>{const n=e.layouts[t.layoutId].content[t.layoutItemId];a.indexOf(n.sectionId)<0?!Ue(e,s,t)&&s.push(t):e.sections[n.sectionId].views&&e.sections[n.sectionId].views.forEach(t=>{De(e,e.views[t].layout,o,i,a,r).forEach(t=>{!Ue(e,s,t)&&s.push(t)})})});M(e.layouts[t[l]],n.LayoutItemType.ScreenGroup,!0).forEach(t=>{var n,l;const d=e.layouts[t.layoutId].content[t.layoutItemId];r.indexOf(d.screenGroupId)<0?!Ue(e,s,t)&&s.push(t):(null===(l=null===(n=e.screenGroups)||void 0===n?void 0:n[d.screenGroupId])||void 0===l?void 0:l.screens)&&e.screenGroups[d.screenGroupId].screens.forEach(t=>{var n;const l=null===(n=e.screens)||void 0===n?void 0:n[t];(null==l?void 0:l.main)&&De(e,l.main.layout,o,i,a,r).forEach(t=>{!Ue(e,s,t)&&s.push(t)}),(null==l?void 0:l.panel)&&De(e,l.panel.layout,o,i,a,r).forEach(t=>{!Ue(e,s,t)&&s.push(t)})})})}),s}function Ue(e,t,o){const i=e.layouts[o.layoutId].content[o.layoutItemId];return!!t.find(t=>{const o=e.layouts[t.layoutId].content[t.layoutItemId];return o.type===i.type&&(o.type===n.LayoutItemType.Widget&&o.widgetId===i.widgetId||o.type===n.LayoutItemType.Section&&o.sectionId===i.sectionId)})}var Ve=l(1888);function Ge(e){const{widgetId:t,needHiddenState:o}=e,i=n.ReactRedux.useSelector(t=>function(e,t){var o,n,i;const a=e.appConfig.widgets[t.widgetId],r=null!==(i=null===(n=null===(o=null==a?void 0:a.manifest)||void 0===o?void 0:o.properties)||void 0===n?void 0:n.handleA11yLabelInWidget)&&void 0!==i&&i;return{label:null==a?void 0:a.label,a11yLabel:null==a?void 0:a.a11yLabel,a11yLandmark:null==a?void 0:a.a11yLandmark,addToSkip:null==a?void 0:a.addToA11ySkip,handleA11yLabelInWidget:r}}(t,e),n.ReactRedux.shallowEqual),{label:a,a11yLabel:r,a11yLandmark:s,addToSkip:l,handleA11yLabelInWidget:d}=i,u=n.React.useRef(null),[c,p]=n.React.useState(!1),v=h.hooks.useHiddenState(o?u.current:void 0);n.React.useEffect(()=>{u.current&&!c&&p(!0)},[c]),n.React.useEffect(()=>{o&&void 0!==v&&(0,n.getAppStore)().dispatch(n.appActions.widgetRuntimeInfoChange(t,"state",v?n.WidgetState.Hidden:void 0))},[o,v,t]);const y=n.React.useMemo(()=>d?{}:(0,n.getA11yProps)(t,a,r,s,l),[a,r,s,l,t,d]);return(0,g.jsx)("div",Object.assign({className:(0,n.classNames)(e.className,"jimu-outline-inside")},y,{ref:u,children:e.children}))}var _e=function(e,t){var o={};for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&t.indexOf(n)<0&&(o[n]=e[n]);if(null!=e&&"function"==typeof Object.getOwnPropertySymbols){var i=0;for(n=Object.getOwnPropertySymbols(e);i<n.length;i++)t.indexOf(n[i])<0&&Object.prototype.propertyIsEnumerable.call(e,n[i])&&(o[n[i]]=e[n[i]])}return o};const Xe=e=>{const t=window.SVG,{className:o,src:i,srcRTL:a}=e,r=_e(e,["className","src","srcRTL"]),s=(0,n.classNames)("jimu-icon jimu-icon-component",{"has-rtl-svg":a},o);return t?(0,g.jsx)(t,Object.assign({className:s,src:i,srcRTL:a},r)):(0,g.jsx)("svg",Object.assign({className:s},r))};var Ye=l(790),Je=l.n(Ye);const qe=e=>(0,g.jsx)(Xe,Object.assign({},e,{src:Je()})),Ke=function(e){const{msg:t}=e;return(0,g.jsxs)("div",{className:"w-100 h-100 d-flex p-3 flex-column justify-content-center align-items-center hint-paper",children:[(0,g.jsx)(qe,{color:"var(--sys-color-warning-dark)"}),(0,g.jsx)("span",{children:t})]})};var Ze=function(e,t){var o={};for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&t.indexOf(n)<0&&(o[n]=e[n]);if(null!=e&&"function"==typeof Object.getOwnPropertySymbols){var i=0;for(n=Object.getOwnPropertySymbols(e);i<n.length;i++)t.indexOf(n[i])<0&&Object.prototype.propertyIsEnumerable.call(e,n[i])&&(o[n[i]]=e[n[i]])}return o};class Qe extends n.React.PureComponent{constructor(e){super(e),this.onMouseDown=()=>{var e;if(this.props.widgetId){(null===(e=(0,n.getAppStore)().getState().widgetsRuntimeInfo[this.props.widgetId])||void 0===e?void 0:e.state)!==n.WidgetState.Active&&(0,n.getAppStore)().dispatch(n.appActions.activateWidget(this.props.widgetId))}},this.onMouseDown=this.onMouseDown.bind(this),this.ref=n.React.createRef(),this.state={error:null}}loadWidgetClass(){const{widgetId:e,isClassLoaded:t}=this.props;e&&!t&&n.WidgetManager.getInstance().loadWidgetClass(e).catch(e=>{console.log(e),this.setState({error:n.i18n.getIntl().formatMessage({id:"widgetLoadError"})})})}componentDidMount(){this.loadWidgetClass()}componentDidUpdate(){this.loadWidgetClass()}renderWidgetContent(){var e;const{widgetId:t,widgetJson:o,needHiddenState:i,layoutId:a,layoutItemId:r,autoWidth:s,autoHeight:l,onInitResizeHandler:d,onInitDragHandler:u}=this.props;let c;if(t&&(c=n.WidgetManager.getInstance().getWidgetClass(t)),this.state.error)return(0,g.jsx)("div",{className:"widget-content",children:(0,g.jsx)(Ke,{msg:this.state.error})});const p=null===(e=null==o?void 0:o.manifest)||void 0===e?void 0:e.exbVersion;return(0,g.jsx)(Ge,{widgetId:t,needHiddenState:i,className:(0,n.classNames)("widget-content",{"d-none":!t}),children:c&&(0,g.jsx)(n.ErrorBoundary,{fallback:window.jimuConfig.exbVersion!==p?(0,g.jsx)(Ke,{msg:n.i18n.getIntl().formatMessage({id:"versionMismatchRemind"})}):void 0,children:(0,g.jsx)(c,{widgetId:t,layoutId:a,layoutItemId:r,autoWidth:s,autoHeight:l,onInitResizeHandler:d,onInitDragHandler:u})})})}getStyle(){const{forceAspectRatio:e,aspectRatio:t}=this.props,o=n.css`
      -webkit-overflow-scrolling: touch;
    `;return n.css`
      ${"app-loader"===this.props.widgetId?o:""};
      overflow: ${this.props.canCrossLayoutBoundary?"visible":"hidden"};
      position: relative;
      aspect-ratio: ${e&&t>0?t:null};

      .panel-content > & {
        border: 1px solid transparent;
      }

      & > .widget-content {
        position: relative;
        height: 100%;
        width: 100%;
        z-index: 0;
      }
    `}render(){var e,t,o,i,a,r;const{className:s,widgetStyle:l,widgetId:d,rotate:u,theme:c,widgetJson:p}=this.props,v=h.styleUtils.toCSSStyle(l),{transform:y,borderRadius:f}=v,m=Ze(v,["transform","borderRadius"]),x=u>0||u<0?`rotateZ(${u}deg)`:"";let I=x;y&&(I=`${y} ${x}`);const w=(null===(e=null==p?void 0:p.manifest)||void 0===e?void 0:e.widgetType)===n.WidgetType.Layout,b=null!==(i=null===(o=null===(t=null==p?void 0:p.manifest)||void 0===t?void 0:t.properties)||void 0===o?void 0:o.useOwnBorder)&&void 0!==i&&i,S=(0,Ve.getThemeModule)(c.uri),C=f?h.styleUtils.getScatteredBorderRadiusStyle(f):{},R=!w&&d&&!b&&Ve.mapping.whetherIsNewTheme(S)?h.styleUtils.getScatteredBorderRadiusStyle(c.sys.shape.shape2):{};return(0,g.jsxs)("div",{className:(0,n.classNames)(`widget-renderer layout-item-content w-100 ${null!==(r=null===(a=null==l?void 0:l.boxShadow)||void 0===a?void 0:a.presetStyle)&&void 0!==r?r:""} ${m.classNames||""}`,s),css:this.getStyle(),style:Object.assign(Object.assign(Object.assign(Object.assign({},m),{transform:I}),R),C),onMouseDownCapture:this.onMouseDown,"data-widgetid":d,ref:this.ref,children:[this.renderWidgetContent(),this.props.children]})}}const et=n.ReactRedux.connect(se)((0,Ve.withTheme)(Qe)),tt="var(--sys-color-primary-main)",ot="var(--sys-color-primary-text)";function nt(e){const{layoutId:t,layoutItemId:o}=e,i=n.ReactRedux.useSelector(e=>{const n=e.appConfig.layouts[t].setting,i=e.appConfig.layouts[t].content[o];return(null==i?void 0:i.headerBackground)||(null==n?void 0:n.itemHeaderBackground)}),a=n.ReactRedux.useSelector(e=>{const n=e.appConfig.layouts[t].setting,i=e.appConfig.layouts[t].content[o];return(null==i?void 0:i.headerForeground)||(null==n?void 0:n.itemHeaderForeground)}),r=n.ReactRedux.useSelector(e=>{var i,a;const r=e.appConfig.layouts[t].content[o];if(!r)return"";if(r.type===n.LayoutItemType.Widget){const t=r.widgetId,o=e.appConfig.widgets[t];return null!==(i=null==o?void 0:o.label)&&void 0!==i?i:""}const s=r.sectionId,l=e.appConfig.sections[s];return null!==(a=null==l?void 0:l.label)&&void 0!==a?a:""}),s=n.ReactRedux.useSelector(e=>{var o,i,a;const r=null===(o=e.appConfig.layouts[t])||void 0===o?void 0:o.parent,s=(null==r?void 0:r.type)===n.LayoutParentType.Page?null===(i=e.appConfig.pages)||void 0===i?void 0:i[r.id]:null===(a=e.appConfig.widgets)||void 0===a?void 0:a[null==r?void 0:r.id];return(null==s?void 0:s.a11yHeadingTag)||"span"});return(0,g.jsx)("div",{className:"label flex-grow-0 flex-shrink-0",css:n.css`
        background: ${i||tt};
        height: 2rem;
        padding: 7px var(--size-spacing-2, 8px);
        border-top-left-radius: var(--sys-shape-2);
        border-top-right-radius: var(--sys-shape-2);
        border-bottom-left-radius: 0 !important;
        border-bottom-right-radius: 0 !important;
        color: ${a||ot};
      `,children:(0,g.jsx)(h.Typography,{variant:"label1",component:s,className:"text-truncate m-0",children:r})})}const it={},at={};function rt(e,t){it[e]=t}function st(e,t){at[e]=t}function lt(e){return it[e]}function dt(e){return at[e]}class ut extends n.React.PureComponent{render(){const{layout:e}=this.props;if(!e)return null;const t=dt(e.type||n.LayoutType.FlowLayout);return t?(0,g.jsx)(t,Object.assign({},this.props)):null}}const ct=n.ReactRedux.connect(ae)(ut);function pt(e,t){if(!e)return null;let o={};e.backgroundIMage&&(o="string"==typeof e.backgroundIMage?{}:e.backgroundIMage);const n=e.backgroundPosition?h.FillType[e.backgroundPosition.toUpperCase()]:h.FillType.FILL;let i;i=null==e.backgroundColor?t:""===e.backgroundColor?"transparent":e.backgroundColor?e.backgroundColor:"";const a={color:i,fillType:n,image:o};return Object.assign(Object.assign({},h.styleUtils.toBackgroundStyle(a)),{color:e.textColor?e.textColor:null})}function gt(e){const{viewId:t,isActive:o,layoutEntryComponent:i}=e,a=n.ReactRedux.useSelector(e=>{var o,n;return null===(n=null===(o=e.appConfig)||void 0===o?void 0:o.views)||void 0===n?void 0:n[t]}),r=i,[s,l]=n.React.useState(!1),d=n.React.useMemo(()=>({isInView:!0,isInCurrentView:o}),[o]);return n.React.useEffect(()=>{o&&a.lazyLoad&&!s&&l(!0)},[o,a.lazyLoad,s]),(0,g.jsx)("div",{className:(0,n.classNames)("w-100 h-100 d-flex section-view",{[h.FOCUSABLE_CONTAINER_CLASS]:o}),style:pt(a,"var(--sys-color-surface-background)"),css:n.css`&, .exb-drop-area { pointer-events: ${o?"auto":"none"}; }`,id:`${a.parent}_${a.id}`,children:(s||!a.lazyLoad)&&(0,g.jsx)(n.ErrorBoundary,{children:(0,g.jsx)(n.ViewVisibilityContext.Provider,{value:d,children:(0,g.jsx)(r,{layouts:null==a?void 0:a.layout,isInSection:!0,className:"w-100"})})})},t)}function ht(e){var t,o;const{layoutId:i,layoutItemId:a,views:r,navInfo:s,animationPreview:l,playMode:d,previewId:u,currentIndex:c,previousIndex:p,progress:h,loop:v,viewTransition:y}=e,f=n.ReactRedux.useSelector(e=>{var t;return null===(t=e.appConfig.layouts[i].content[a].setting)||void 0===t?void 0:t.oneByOneEffect});return(0,g.jsx)("div",{className:"section-content",children:(0,g.jsx)(n.TransitionContainer,{useProgress:null!==(t=null==s?void 0:s.useProgress)&&void 0!==t&&t,useStep:null!==(o=null==s?void 0:s.useStep)&&void 0!==o&&o,previousIndex:p,currentIndex:c,progress:h,transitionType:null==y?void 0:y.type,direction:null==y?void 0:y.direction,playId:null==s?void 0:s.playId,withOneByOne:null==s?void 0:s.withOneByOne,previewId:l?u:null,previewMode:l?d:null,loop:v,oneByOneSetting:f,children:r.map(t=>{const o=t===r[c];return(0,g.jsx)(gt,{viewId:t,isActive:o,layoutEntryComponent:e.layoutEntryComponent},t)})})})}var vt=l(5198),yt=l.n(vt);const ft=e=>(0,g.jsx)(Xe,Object.assign({},e,{src:yt()}));var mt=l(6957),xt=l.n(mt);const It=e=>(0,g.jsx)(Xe,Object.assign({},e,{src:xt()}));function wt(e){var t,o,i;const{sectionId:a,currentIndex:r,numOfViews:s,onCurrentViewChange:l}=e,d=n.hooks.useTranslation(h.defaultMessages),u=n.ReactRedux.useSelector(e=>{var t;return null===(t=e.appConfig.sections[a])||void 0===t?void 0:t.arrowsNav}),c=n.ReactRedux.useSelector(e=>{var t;return null===(t=e.appConfig.sections[a])||void 0===t?void 0:t.dotsNav}),p=n.ReactRedux.useSelector(e=>{if(null==c?void 0:c.visible){const t=e.appConfig.sections[a],o=null==t?void 0:t.views;if((null==o?void 0:o.length)>0){return o.map(t=>e.appConfig.views[t].label).join(";")}}return""}),v=n.React.useMemo(()=>p.length>0?p.split(";"):[],[p]),y=null!==(t=null==c?void 0:c.position)&&void 0!==t?t:"b",f=n.React.useMemo(()=>{const e=[];for(let t=0;t<s;t++)e.push(t);return e},[s]),m=()=>{var e,t,o,i;return n.css`
      position: absolute !important;
      cursor: pointer !important;
      pointer-events: auto !important;

      &.disabled {
        cursor: default;
        svg {
          color: var(--ref-palette-neutral-500);
        }
      }

      &.first {
        left: ${null!==(e=u.offset)&&void 0!==e?e:8}px;
        top: 50%;
        transform: translateY(-50%);

        &.vertical {
          top: ${null!==(t=u.offset)&&void 0!==t?t:8}px;
          left: 50%;
          transform: translateX(-50%) rotate(90deg);
        }
      }
      &.second {
        right: ${null!==(o=u.offset)&&void 0!==o?o:8}px;
        top: 50%;
        transform: translateY(-50%);

        &.vertical {
          bottom: ${null!==(i=u.offset)&&void 0!==i?i:8}px;
          left: 50%;
          top: auto;
          right: auto;
          transform: translateX(-50%) rotate(90deg);
        }
      }
    `},x=n.React.useCallback((e,t)=>{var o;return(0,g.jsx)(h.Button,{type:"tertiary","aria-label":null!==(o=v[e])&&void 0!==o?o:"","aria-pressed":t,className:(0,n.classNames)("dot p-0 rounded-circle",{active:t,disabled:s<=1}),onClick:t?void 0:()=>{l(e)}},e)},[l,s,v]),I=n.React.useCallback(()=>{l(r>0?r-1:s-1)},[r,s,l]),w=n.React.useCallback(()=>{l(r<s-1?r+1:0)},[r,s,l]),b=s>1&&0!==r,S=s>1&&r!==s-1;return(0,g.jsxs)(n.React.Fragment,{children:[(null==u?void 0:u.visible)&&(0,g.jsxs)(n.React.Fragment,{children:[(0,g.jsx)(h.Button,{type:"tertiary",disabled:!b,className:(0,n.classNames)("arrows-nav first p-0",{vertical:"v"===u.direction}),css:m(),onClick:b?I:null,"aria-label":d("previous"),children:(0,g.jsx)(ft,{className:"m-0",autoFlip:"v"!==u.direction,size:null!==(o=u.size)&&void 0!==o?o:20})}),(0,g.jsx)(h.Button,{type:"tertiary",disabled:!S,className:(0,n.classNames)("arrows-nav second p-0",{vertical:"v"===u.direction}),css:m(),onClick:S?w:null,"aria-label":d("next"),children:(0,g.jsx)(It,{className:"m-0",autoFlip:"v"!==u.direction,size:null!==(i=u.size)&&void 0!==i?i:20})})]}),(null==c?void 0:c.visible)&&(0,g.jsx)("div",{className:(0,n.classNames)("dots-nav",{"snap-left":"l"===y,"snap-top":"t"===y,"snap-right":"r"===y,"snap-bottom":"b"===y}),css:(()=>{var e,t,o,i,a,r,s,l,d,u,p,g,h,v;return n.css`
      position: absolute;
      display: flex;
      flex-direction: ${"l"===y||"r"===y?"column":"row"};
      justify-content: center;
      align-items: center;
      overflow: visible;
      pointer-events: none;
      background: transparent;

      .dot {
        pointer-events: all;
        cursor: pointer;
        border: 1px solid var(--ref-palette-neutral-500);
        background: var(--ref-palette-neutral-200);
        width: ${null!==(e=c.size)&&void 0!==e?e:8}px;
        height: ${null!==(t=c.size)&&void 0!==t?t:8}px;

        &.active {
          border-color: var(--ref-palette-white);
          background: var(--sys-color-primary-main);
          width: ${c.size>0?1.5*c.size:12}px;
          height: ${c.size>0?1.5*c.size:12}px;
        }

        &.disabled {
          cursor: default;
        }
      }

      &.snap-left {
        height: 100%;
        top: 0;
        left: ${null!==(o=c.offset)&&void 0!==o?o:50}px;
        width: ${null!==(i=c.size)&&void 0!==i?i:8}px;

        > button:not(:first-of-type) {
          margin-top: ${null!==(a=c.spacing)&&void 0!==a?a:10}px;
        }
      }
      &.snap-right {
        height: 100%;
        top: 0;
        right: ${null!==(r=c.offset)&&void 0!==r?r:50}px;
        width: ${null!==(s=c.size)&&void 0!==s?s:8}px;

        > button:not(:first-of-type) {
          margin-top: ${null!==(l=c.spacing)&&void 0!==l?l:10}px;
        }
      }
      &.snap-top {
        width: 100%;
        top: ${null!==(d=c.offset)&&void 0!==d?d:50}px;
        height: ${null!==(u=c.size)&&void 0!==u?u:8}px;

        > button:not(:first-of-type) {
          margin-left: ${null!==(p=c.spacing)&&void 0!==p?p:10}px;
        }
      }
      &.snap-bottom {
        width: 100%;
        bottom: ${null!==(g=c.offset)&&void 0!==g?g:50}px;
        height: ${null!==(h=c.size)&&void 0!==h?h:8}px;

        > button:not(:first-of-type) {
          margin-left: ${null!==(v=c.spacing)&&void 0!==v?v:10}px;
        }
      }
    `})(),children:f.map(e=>x(e,e===r))})]})}function bt(e){const{sectionId:t,autoPlay:o,interval:i=3,loop:a=!1}=e,r=n.React.useRef(void 0),s=n.ReactRedux.useSelector(e=>{var t,i;return o?(null===(t=e.appRuntimeInfo)||void 0===t?void 0:t.appMode)===n.AppMode.Design||(null===(i=e.appRuntimeInfo)||void 0===i?void 0:i.isPrintPreview):null}),l=n.React.useRef(s),d=n.React.useCallback(()=>{r.current&&(clearInterval(r.current),r.current=null)},[]),u=n.React.useCallback(()=>{d(),r.current=setInterval(()=>{const e=function(e,t){var o,i;const a=(0,n.getAppStore)().getState(),r=a.appConfig.sections[e].views;let s=null===(i=null===(o=a.appRuntimeInfo)||void 0===o?void 0:o.sectionNavInfos)||void 0===i?void 0:i[e];const l=(null==s?void 0:s.currentViewId)?r.indexOf(s.currentViewId):0,d=l<r.length-1?l+1:0;return t||0!==d?(s=s?s.set("previousViewId",r[l]).set("currentViewId",r[d]):{previousViewId:r[l],currentViewId:r[d]},(0,n.getAppStore)().dispatch(n.appActions.sectionNavInfoChanged(e,s)),!0):(n.jimuHistory.changeView(e,r[r.length-1]),!1)}(t,a);e||d()},1e3*i)},[t,a,i,d]);n.React.useEffect(()=>{if(!l.current){if(!o)return void d();u()}return()=>{d()}},[o,i,a,d,u]),n.React.useEffect(()=>{if(l.current!==s&&null!==s){if(l.current=s,s)return void d();o&&u()}},[s,u,d,o])}var St=function(e,t){var o={};for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&t.indexOf(n)<0&&(o[n]=e[n]);if(null!=e&&"function"==typeof Object.getOwnPropertySymbols){var i=0;for(n=Object.getOwnPropertySymbols(e);i<n.length;i++)t.indexOf(n[i])<0&&Object.prototype.propertyIsEnumerable.call(e,n[i])&&(o[n[i]]=e[n[i]])}return o};function Ct(e,t){return n.css`
    overflow: visible;
    position: relative;
    aspect-ratio: ${e&&t>0?t:null};
    // add a transparent border under panel-content to make sure the hidden state take effect
    .panel-content > & {
      border: 1px solid transparent;
    }

    .section-content {
      position: relative;
      overflow: hidden;
      width: 100%;
      height: 100%;
      z-index: 0;
    }

    .section-view {
      position: absolute;
    }

    .hidden {
      display: none !important;
    }
  `}function Rt(e){var t;const{layoutId:o,layoutItemId:a,views:r,navInfo:s,activeView:l,animationPreview:d,playMode:u,previewId:c,transition:p,sectionId:v,autoPlay:y,focusable:f=!0,interval:m=3,loop:x=!0,className:I,sectionStyle:w,rotate:b,forceAspectRatio:S,aspectRatio:C,layoutEntryComponent:R}=e,T=n.React.useRef(void 0),M=n.React.useRef(void 0),j=n.React.useRef(!1),L=n.React.useRef(!1),$=n.React.useRef(null),[P,z]=n.React.useState(!1),k=n.ReactRedux.useSelector(e=>e.appConfig.sections[v].label),O=n.ReactRedux.useSelector(e=>e.appConfig.sections[v].a11yLabel),A=n.ReactRedux.useSelector(e=>e.appConfig.sections[v].a11yLandmark),E=n.ReactRedux.useSelector(e=>e.appConfig.sections[v].addToA11ySkip),N=n.hooks.useTranslation(i),B=null==l?void 0:l.id,F=n.React.useMemo(()=>{var e;let t,o,i,a=r;if(s)if(a=null!==(e=s.visibleViews)&&void 0!==e?e:r,s.useProgress){i=s.progress;t=(0,n.getIndexFromProgress)(i,a.length).currentIndex}else t=Math.max(0,a.indexOf(s.currentViewId)),o=s.previousViewId?Math.max(0,a.indexOf(s.previousViewId)):Math.max(0,t-1);else t=Math.max(0,a.indexOf(B)),o=t;return T.current=t,{currentIndex:t,previousIndex:o,progress:i}},[B,s,r]),H=n.React.useMemo(()=>h.styleUtils.toCSSStyle(w),[w]),{transform:W}=H,D=St(H,["transform"]),U=b>0||b<0?`rotateZ(${b}deg)`:"";let V=U;W&&(V=`${W} ${U}`);const G=n.React.useCallback(()=>{z(!0)},[]),_=n.React.useCallback(()=>{z(!1)},[]),X=n.React.useCallback(e=>{j.current=!0,L.current=e.target===M.current,null!=$.current&&(clearTimeout($.current),$.current=null),y&&z(!0)},[y]),Y=n.React.useCallback(e=>{j.current=!1,null!=$.current&&(clearTimeout($.current),$.current=null),y&&($.current=setTimeout(()=>{z(!1)},500))},[y]),J=y&&!P;bt({sectionId:v,interval:m,loop:x,autoPlay:J});const q=n.React.useCallback(e=>{n.jimuHistory.changeView(v,r[e])},[v,r]),K=n.React.useMemo(()=>{const e=(0,n.getA11yProps)(v,k,O,A,E);return f&&(e.tabIndex=0),e},[f,v,O,A,E,k]),Z=N("activeViewTip",{viewLabel:(()=>{var e,t,o;const i=r[T.current],a=(0,n.getAppStore)().getState().appConfig;return null!==(o=null===(t=null===(e=null==a?void 0:a.views)||void 0===e?void 0:e[i])||void 0===t?void 0:t.label)&&void 0!==o?o:""})()});let Q;return Q=K["aria-label"]?K["aria-label"]+". "+Z:Z,(0,g.jsxs)("div",Object.assign({className:(0,n.classNames)(`section-layout layout-item-content w-100 ${null===(t=null==w?void 0:w.boxShadow)||void 0===t?void 0:t.presetStyle}`,I),css:Ct(S,C),"data-sectionid":v,style:Object.assign(Object.assign({},D),{transform:V}),onMouseEnter:y?G:null,onMouseLeave:y?_:null,onTouchStart:y?G:null,onTouchEnd:y?_:null,onFocus:X,onBlur:Y,tabIndex:f?0:void 0,role:"group"},K,{"aria-label":Q,ref:M,children:[(0,g.jsx)(ht,{layoutId:o,layoutItemId:a,views:r,navInfo:s,animationPreview:d,playMode:u,previewId:c,currentIndex:F.currentIndex,previousIndex:F.previousIndex,progress:F.progress,loop:J&&x,viewTransition:p,layoutEntryComponent:R}),(0,g.jsx)(wt,{sectionId:v,numOfViews:r.length,currentIndex:F.currentIndex,onCurrentViewChange:q})]}))}class Tt extends n.React.PureComponent{render(){return(0,g.jsx)(Rt,Object.assign({},this.props,{layoutEntryComponent:ct}))}}function Mt(){const e=[0];for(let t=1;t<=10;t++)e.push(t/10);return e}var jt=function(e,t){var o={};for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&t.indexOf(n)<0&&(o[n]=e[n]);if(null!=e&&"function"==typeof Object.getOwnPropertySymbols){var i=0;for(n=Object.getOwnPropertySymbols(e);i<n.length;i++)t.indexOf(n[i])<0&&Object.prototype.propertyIsEnumerable.call(e,n[i])&&(o[n[i]]=e[n[i]])}return o};function Lt(e){var t,o,i,a,r,s;const l=n.ReactRedux.useSelector(t=>function(e,t){var o,i;const a=re(e,t);if(!a.layoutItem)return a;if(a.layoutItem.type===n.LayoutItemType.Widget){const{layoutId:r,layoutItemId:s}=t,l=e.appConfig.widgets[a.layoutItem.widgetId],d=null===(i=null===(o=null==l?void 0:l.manifest)||void 0===o?void 0:o.properties)||void 0===i?void 0:i.supportInlineEditing,u=function(e,t,o){var i;const a=e.appConfig.layouts[t].content[o];if(a.type===n.LayoutItemType.Widget){const t=e.appConfig.widgets[a.widgetId],o=null===(i=null==t?void 0:t.layouts)||void 0===i?void 0:i.DEFAULT;if(o)return n.appConfigUtils.getLayoutIdInSizeMode(o,e.browserSizeMode,e.appConfig.mainSizeMode)}return null}(e,r,s),c=Object.assign({widgetId:a.layoutItem.widgetId,supportInlineEditing:d},a);return u&&(c.innerLayoutId=u),c}const r=Ee(e,a.layoutItem.sectionId);return Object.assign(Object.assign({},a),r)}(t,e),n.ReactRedux.shallowEqual),d=Object.assign(Object.assign({},e),l),c=n.React.useRef(void 0),{layoutId:p,layoutItemId:h,layoutItem:v}=d,{className:y,children:f,id:m,isLastChild:x,parentRef:I,displayHeader:w=!1}=d,b=jt(d,["className","children","id","isLastChild","parentRef","displayHeader"]),S=(null==v?void 0:v.type)===n.LayoutItemType.Widget,C=(null==v?void 0:v.type)===n.LayoutItemType.Section,{effect:R,oneByOneEffect:T,hoverEffect:M}=null!==(o=null===(t=d.layoutItem)||void 0===t?void 0:t.setting)&&void 0!==o?o:{},j=function(e,t){const[o,i]=n.React.useState(!0);return n.React.useEffect(()=>{const o=e.current;if(!t||!o&&"function"==typeof IntersectionObserver)return;const n=new IntersectionObserver(e=>{const t=e[0];t.target.classList.contains("playing-animation")||t.boundingClientRect.width>0&&t.boundingClientRect.height>0&&i(t.isIntersecting)},{threshold:Mt(),root:document,rootMargin:"20%"});return n.observe(o),()=>{n.unobserve(o)}},[e,t]),o}(c,d.watchViewportVisibility);if(!d.layoutItem||C&&!v.sectionId)return null;const L=null!==(s=null===(r=null===(a=null===(i=v.setting)||void 0===i?void 0:i.style)||void 0===a?void 0:a.transform)||void 0===r?void 0:r.rotate)&&void 0!==s?s:0;return(0,g.jsx)(u.Provider,{value:j,children:(0,g.jsxs)(n.AnimationLight,{id:d.id,parentId:p,parentRef:I,innerLayoutId:l.innerLayoutId,animationSetting:null==R?void 0:R[n.AnimationTriggerType.ScrollIntoView],oneByOneSetting:null==T?void 0:T[n.AnimationTriggerType.ScrollIntoView],ref:c,css:n.css`
          ${(0,n.getHoverStyle)(null==M?void 0:M.type,null==M?void 0:M.setting)};
          position: relative;
          overflow: visible;
          min-width: ${16}px;
          min-height: ${16}px;
          & > div {
            flex-direction: ${w?"column":"row"};
          }

          & > div > div.widget-renderer,
          & > div > div.section-layout {
            flex-grow: ${w?1:"inherit"};
          }
        `,style:e.style,className:(0,n.classNames)("d-flex layout-item",y,{"is-widget":S,"is-section":C}),"data-layoutitemid":h,"data-layoutid":p,children:[w&&(0,g.jsx)(nt,{layoutId:p,layoutItemId:h}),S&&(0,g.jsx)(et,Object.assign({rotate:L},b)),C&&(0,g.jsx)(Tt,Object.assign({rotate:L},b)),e.children]})})}class $t extends n.React.PureComponent{getPositionStyle(e){const{layoutItem:t,transformedBBox:o}=this.props,i=function(e,t){var o,n,i,a,r;const s={};let l=null!==(o=null==t?void 0:t.autoProps)&&void 0!==o?o:{},d=e;const u=$e("height",e,l),c=$e("width",e,l);if(u===y.Stretch)s.top=d.top,s.bottom=d.bottom;else{const o=null!==(n=l.top)&&void 0!==n&&n,a=null!==(i=l.bottom)&&void 0!==i&&i;u===y.Custom&&(s.height=d.height),o!==a&&!a||null==e.top?s.bottom=d.bottom:s.top=d.top,t.vCenter&&"50%"===d.top&&(s.top="50%")}if(c===y.Stretch)s.left=d.left,s.right=d.right;else{const e=null!==(a=l.left)&&void 0!==a&&a,o=null!==(r=l.right)&&void 0!==r&&r;c===y.Custom&&(s.width=d.width),e===o?null!=d.left?s.left=d.left:s.right=d.right:e&&null!=d.right?s.right=d.right:s.left=d.left,t.hCenter&&"50%"===d.left&&(s.left="50%")}return s}(null!=o?o:t.bbox,e),a=Object.assign(Object.assign({},i),function(e,t,o=!1){const n={},i=t.hCenter&&"50%"===e.left,a=t.vCenter&&"50%"===e.top,r=he()?-1:1;return i&&a?(n.right="auto",n.bottom="auto",n.transform=`translate(${-50*r}%, -50%)`):i?(n.right="auto",n.transform=`translateX(${-50*r}%)`):a&&(n.bottom="auto",n.transform="translateY(-50%)"),!o&&Pe(t)&&(n.height="auto"),n}(t.bbox,e));return function(e){return[n.css`
      position: absolute;
      left: ${oe(e,"left")};
      right: ${oe(e,"right")};
      top: ${oe(e,"top")};
      bottom: ${oe(e,"bottom")};
      width: ${oe(e,"width")};
      height: ${oe(e,"height")};
    `,e.transform]}(a)}render(){const{layoutItem:e,layoutId:t}=this.props;if(null==e||e.isPending)return null;const o=n.lodash.assign({},Ae,e.setting),i=ve(o.aspectRatio),a=Pe(o),[r,s]=this.getPositionStyle(o),l=$e("width",e.bbox,o.autoProps),d=$e("height",e.bbox,o.autoProps);return(0,g.jsx)(Lt,{css:r,style:{transform:s},layoutId:t,layoutItemId:e.id,forceAspectRatio:a,aspectRatio:i,isInSection:this.props.isInSection,autoWidth:l===y.Auto,autoHeight:d===y.Auto})}}class Pt extends n.React.PureComponent{createItem(e,t,o,n){const i=e.content[t];return(0,g.jsx)($t,{index:o,layoutId:e.id,layoutItemId:t,layoutItem:i,transformedBBox:n?e.content[t].bbox:null,isInSection:this.props.isInSection},`${e.id}_${t}`)}render(){const{layout:e,layouts:t,className:o,style:i,browserSizeMode:a}=this.props;if(!e)return null;let r=e,s=!1;if(t[a]!==e.id&&this.layoutTransform){let o;Object.keys(t).some(n=>t[n]===e.id&&(o=n,!0)),r=this.layoutTransform(e,o,a),s=!0}const l=n.lodash.assign({},Oe,r.setting),d=r.order||[],u=(0,n.classNames)("layout fixed-layout d-flex",o);return(0,g.jsx)("div",{className:u,style:Object.assign(Object.assign(Object.assign({position:"relative",height:"auto"},i),h.styleUtils.toCSSStyle(l.style)),{width:"100%",overflow:"hidden"}),"data-layoutid":r.id,children:d.length>0&&(0,g.jsx)("div",{css:n.css`
              position: absolute;
              left: 0;
              right: 0;
              top: 0;
              bottom: 0;
            `,"data-layoutid":e.id,children:d.map((e,t)=>this.createItem(r,e,t,s))})})}}const zt=n.ReactRedux.connect(ae)(Pt);class kt extends n.React.PureComponent{isStretchInCrossAxis(){const{layoutItem:e}=this.props;return function(e){var t,o;return(null===(o=null===(t=e.setting)||void 0===t?void 0:t.autoProps)||void 0===o?void 0:o.width)!==y.Custom}(e)}calHeight(e,t){return function(e,t){var o,n;return(null===(o=e.autoProps)||void 0===o?void 0:o.height)===y.Auto||"ratio"===e.heightMode?"ratio"===e.heightMode?{height:"auto",flex:"0 0 auto"}:{height:"auto"}:(null===(n=e.autoProps)||void 0===n?void 0:n.height)===y.Stretch||"fit"===e.heightMode?{flex:"1 1 auto"}:{height:t.height,flexShrink:0}}(e,t)}getStyle(e,t){const{layoutItem:o}=this.props,i=o.bbox||{},a=this.calHeight(e,i);return a.width=t?"auto":i.width,this.autoHeight="auto"===a.height,function(e,t,o){var i,a,r;const s=(null===(i=t.autoProps)||void 0===i?void 0:i.height)===y.Auto;return n.css`
    align-self: ${o?"stretch":null!==(r=null===(a=t.style)||void 0===a?void 0:a.alignSelf)&&void 0!==r?r:"auto"};
    width: ${oe(e,"width")};
    height: ${oe(e,"height")};
    flex: ${e.flex};
    flex-shrink: ${e.flexShrink};
    min-height: ${s?"unset":null};
  `}(a,e,t)}render(){var e,t;const{layoutId:o,layoutItem:i,parentRef:a,onClick:r}=this.props;if(!i||i.isPending)return null;const s=i.setting||{},l=null!==(t=null===(e=s.autoProps)||void 0===e?void 0:e.height)&&void 0!==t?t:y.Custom,d=(0,n.classNames)("flexbox-layout-item",{"d-flex":l!==y.Auto}),u=this.isStretchInCrossAxis(),c=Pe(s),p=ve(s.aspectRatio);return(0,g.jsx)(Lt,{css:this.getStyle(s,u),layoutId:o,layoutItemId:i.id,parentRef:a,onClick:r,className:d,forceAspectRatio:c,aspectRatio:p,autoHeight:this.autoHeight})}}const Ot={min:16,space:10},At=e=>n.css`
  height: 100%;
  overflow-x: hidden;
  justify-content: ${e.justifyContent};
  overflow-y: auto !important;
  -ms-overflow-style: none;  /* Internet Explorer 10+ */
  scrollbar-width: none;  /* Firefox */
  &::-webkit-scrollbar {
    display: none;  /* Safari and Chrome */
  }
  &:hover {
    -ms-overflow-style: auto;  /* Internet Explorer 10+ */
    scrollbar-width: thin;  /* Firefox */
    &::-webkit-scrollbar {
      display: block;  /* Safari and Chrome */
    }
  }
  & > div.flexbox-layout-item ~ div.flexbox-layout-item {
    margin-top: ${e.space}px;
  }
`;class Et extends n.React.PureComponent{constructor(e){super(e),this.ref=n.React.createRef()}createItem(e,t,o){const{layout:n}=this.props;return(0,g.jsx)(kt,{index:t,space:o.space,layoutId:n.id,layoutItemId:e,parentRef:this.ref,layoutItem:n.content[e]},e)}render(){const{layout:e,className:t}=this.props,o=e.order||(0,n.Immutable)([]),i=Object.assign({},Ot,e.setting),a=(0,n.classNames)("layout column-layout d-flex w-100",t);return(0,g.jsx)("div",{ref:this.ref,className:a,style:{position:"relative",overflow:"hidden"},"data-layoutid":e.id,children:(0,g.jsx)("div",{className:"trail-container d-flex flex-column w-100",css:n.css`
            ${At(i)};
            padding: ${h.styleUtils.toCSSPadding(i.padding)};
          `,children:o.asMutable().map((e,t)=>this.createItem(e,t,i))})})}}const Nt=n.ReactRedux.connect(ae)(Et);const Bt=n.css`
  width: 100%;
  display: flex;
  justify-content: center;

  .offset-1 {
    margin-left: 8.33333%;
    margin-right: 0;
  }
  .offset-2 {
    margin-left: 16.66667%;
    margin-right: 0;
  }
  .offset-3 {
    margin-left: 25%;
    margin-right: 0;
  }
  .offset-4 {
    margin-left: 33.33333%;
    margin-right: 0;
  }
  .offset-5 {
    margin-left: 41.66667%;
    margin-right: 0;
  }
  .offset-6 {
    margin-left: 50%;
    margin-right: 0;
  }
  .offset-7 {
    margin-left: 58.33333%;
    margin-right: 0;
  }
  .offset-8 {
    margin-left: 66.66667%;
    margin-right: 0;
  }
  .offset-9 {
    margin-left: 75%;
    margin-right: 0;
  }
  .offset-10 {
    margin-left: 83.33333%;
    margin-right: 0;
  }
  .offset-11 {
    margin-left: 91.66667%;
    margin-right: 0;
  }
`;const Ft={space:10,style:{padding:{number:[10,10,10,10],unit:h.DistanceUnits.PIXEL}}},Ht={heightMode:"fixed",aspectRatio:1,offsetX:0,offsetY:0,style:{alignSelf:"flex-start"}};class Wt extends n.React.PureComponent{getStyle(e){const{gutter:t,layoutItem:o,isMultiRow:i}=this.props,a=o.bbox,r=he()?-1:1,s=function(e,t,o){var n,i,a,r,s,l,d,u,c,p,g,h,v,f;return o?{height:(null===(n=e.autoProps)||void 0===n?void 0:n.height)===y.Auto?"auto":t.height,alignSelf:null!==(a=null===(i=e.style)||void 0===i?void 0:i.alignSelf)&&void 0!==a?a:"flex-start"}:"ratio"===e.heightMode?{alignSelf:null!==(s=null===(r=e.style)||void 0===r?void 0:r.alignSelf)&&void 0!==s?s:"flex-start"}:(null===(l=e.autoProps)||void 0===l?void 0:l.height)===y.Auto?{height:"auto",alignSelf:null!==(u=null===(d=e.style)||void 0===d?void 0:d.alignSelf)&&void 0!==u?u:"flex-start"}:(null===(c=e.autoProps)||void 0===c?void 0:c.height)===y.Custom?{height:t.height,alignSelf:null!==(g=null===(p=e.style)||void 0===p?void 0:p.alignSelf)&&void 0!==g?g:"flex-start"}:(null===(h=e.autoProps)||void 0===h?void 0:h.height)===y.Stretch||"fit"===e.heightMode?{alignSelf:"stretch"}:parseFloat(t.height)>0?{height:t.height,alignSelf:null!==(f=null===(v=e.style)||void 0===v?void 0:v.alignSelf)&&void 0!==f?f:"flex-start"}:{alignSelf:"stretch"}}(e,a,i);return function(e,t,o,i,a){var r,s,l,d;return e?[n.css`
        padding: ${o/2}px 0;
        height: ${oe(i,"height")};
        align-self: ${i.alignSelf};
      `,0!==a.offsetX||0!==a.offsetY?`translate(${(null!==(r=a.offsetX)&&void 0!==r?r:0)*t}px, ${null!==(s=a.offsetY)&&void 0!==s?s:0}px)`:null]:[n.css`
      padding: 0 ${o/2}px;
      height: ${oe(i,"height")};
      align-self: ${i.alignSelf};
    `,0!==a.offsetX||0!==a.offsetY?`translate(${(null!==(l=a.offsetX)&&void 0!==l?l:0)*t}px, ${null!==(d=a.offsetY)&&void 0!==d?d:0}px)`:null]}(i,r,t,s,e)}render(){var e;const{span:t,offset:o,layoutId:i,layoutItem:a}=this.props;if(null==a||a.isPending)return null;const r=n.lodash.assign({},Ht,a.setting),s=(0,n.classNames)("row-layout-item",`col-${t}`,`offset-${o}`),l=null===(e=r.autoProps)||void 0===e?void 0:e.height,d=ve(r.aspectRatio),[u,c]=this.getStyle(r);return(0,g.jsx)(Lt,{css:u,style:{transform:c},className:s,layoutId:i,layoutItemId:a.id,forceAspectRatio:Pe(r),aspectRatio:d,onClick:this.props.onClick,autoHeight:l===y.Auto})}}class Dt extends n.React.PureComponent{constructor(e){super(e),this.flipLeftRight=he()}collectBounds(){var e;const{transformedLayout:t}=this.props,o=null!==(e=t.order)&&void 0!==e?e:[];return this.childRects=[],o.forEach(e=>{var o,n;if(t.content[e].isPending)return;const i=null===(n=null===(o=t.content)||void 0===o?void 0:o[e])||void 0===n?void 0:n.bbox;null!=i&&this.childRects.push({layoutId:t.id,id:e,left:parseInt(i.left,10),width:parseInt(i.width,10),height:parseInt(i.height,10)})}),this.childRects.sort((e,t)=>e.left-t.left)}getConfig(){var e;const{layout:t}=this.props;return null!==(e=t.setting)&&void 0!==e?e:Ft}createItem(e,t,o){var n;const{transformedLayout:i,isMultiRow:a}=this.props,r=this.getConfig(),s=e[t],l=t>0?e[t-1]:null,d=null!==(n=r.space)&&void 0!==n?n:0;let u,c=!0;if(a&&l&&(c=Math.floor(s.left/12)===Math.floor(l.left/12)),0===t)u=s.left;else if(c)l&&(u=s.left-l.left-l.width);else{const e=Math.floor(s.left/12);u=s.left-12*e}return(0,g.jsx)(Wt,{offset:u,gutter:d,span:s.width,isMultiRow:a,layoutId:i.id,layoutItemId:s.id,layoutItem:i.content[s.id],alignItems:o.alignItems},`${s.layoutId}_${s.id}`)}render(){var e,t;const{layout:o,className:i}=this.props;this.collectBounds();const a=this.childRects,r=this.getConfig(),l=null!==(e=r.style)&&void 0!==e?e:{},d=null!==(t=r.space)&&void 0!==t?t:0;return(0,g.jsx)(s.Consumer,{children:e=>(0,g.jsx)("div",{className:(0,n.classNames)("row-layout",i,{"row-rtl":this.flipLeftRight}),css:Bt,"data-layoutid":o.id,children:(0,g.jsx)("div",{css:n.css`
                  width: 100%;
                  max-width: ${e.maxWidth>0?`${e.maxWidth}px`:"none"};
                `,children:(0,g.jsx)("div",{css:n.css`
                    position: relative;
                    height: 100%;
                    margin-left: ${-d/2}px;
                    margin-right: ${-d/2}px;
                    display: flex;
                    flex-direction: column;
                  `,children:a.length>0&&(0,g.jsx)("div",{className:(0,n.classNames)("row h-100 m-0",{"flex-nowrap":!this.props.isMultiRow}),css:n.css`
                        position: relative;
                        height: 100%;
                        overflow: ${this.props.isMultiRow?"auto":"unset"};
                      `,children:a.map((e,t)=>this.createItem(a,t,l))})})})})})}}class Ut extends n.React.PureComponent{constructor(e){super(e),this.layoutConRef=n.React.createRef(),this.onResize=({width:e,height:t})=>{var o;if(this.props.browserSizeMode!==this.props.mainSizeMode)return;if(0===e&&0===t)return;const{widgetId:n}=this.props;null!=(null===(o=window.runtimeInfo.widgets)||void 0===o?void 0:o[n])?window.runtimeInfo.widgets[n].height=t:window.runtimeInfo.widgets[n]={height:t}},this.handleDebounceResize=n.lodash.debounce(this.onResize,200)}findExtension(){const e=n.ExtensionManager.getInstance().getExtensions(`${n.extensionSpec.ExtensionPoints.LayoutTransformer}`);if((null==e?void 0:e.length)>0){const t=e.find(e=>e.layoutType===n.LayoutType.RowLayout);this.layoutTransform=null==t?void 0:t.transformLayout}}collectRowItems(){var e;const t=null!==(e=this.finalLayout.order)&&void 0!==e?e:[],o=[];let n=[],i=0;return o.push(n),t.forEach(e=>{if(this.finalLayout.content[e].isPending)return;const t=this.finalLayout.content[e].bbox,a=parseInt(t.left,10),r=Math.floor(a/12);r>i&&(n=[],i=r,o.push(n)),n.push(e)}),o}transform(){const{layout:e,layouts:t,browserSizeMode:o}=this.props;null==this.layoutTransform&&this.findExtension();let n=e;if(t[o]!==e.id&&this.layoutTransform){let i;Object.keys(t).some(o=>t[o]===e.id&&(i=o,!0)),n=this.layoutTransform(e,i,o,me())}this.finalLayout=n,this.numOfRows=this.collectRowItems().length}createRow(){const{layout:e,layouts:t}=this.props;return(0,g.jsx)(Dt,{layouts:t,layout:e,transformedLayout:this.finalLayout,isMultiRow:this.finalLayout!==e||this.numOfRows>1})}render(){var e,t;const{layout:o,className:i}=this.props,a=null!==(t=(null!==(e=o.setting)&&void 0!==e?e:Ft).style)&&void 0!==t?t:Ft.style;return this.transform(),(0,g.jsxs)("div",{className:(0,n.classNames)("layout d-flex",i),css:n.css`
          width: 100%;
          padding: ${h.styleUtils.toCSSPadding(a.padding)};
        `,"data-layoutid":o.id,ref:this.layoutConRef,children:[this.createRow(),(0,g.jsx)(n.ReactResizeDetector,{handleHeight:!0,onResize:this.handleDebounceResize,targetRef:this.layoutConRef})]})}}const Vt=n.ReactRedux.connect(ae)(Ut);var Gt=l(2131),_t=l.n(Gt);const Xt=e=>(0,g.jsx)(Xe,Object.assign({},e,{src:_t()}));var Yt=l(3852),Jt=l.n(Yt);const qt=e=>(0,g.jsx)(Xe,Object.assign({},e,{src:Jt()}));function Kt(e,t){var o;return null===(o=e.content)||void 0===o?void 0:o[t]}function Zt(e){var t;const o=h.styleUtils.toCSSPadding(null===(t=null==e?void 0:e.style)||void 0===t?void 0:t.padding);if(o){if(e.paddingColor){const t=o.split(" "),i=e.paddingColor;let a="";const r=window.jimuUA.browser.name.toLowerCase();return"firefox"===r?a="-moz-":"safari"!==r&&"chrome"!==r&&"microsoft edge"!==r||(a="-webkit-"),n.css`
        padding: ${o};
        background-image:
        ${a}linear-gradient(270deg, ${i} ${t[0]}, transparent ${t[0]}),
        ${a}linear-gradient(180deg, ${i} ${t[1]}, transparent ${t[1]}),
        ${a}linear-gradient(90deg, ${i} ${t[2]}, transparent ${t[2]}),
        ${a}linear-gradient(0deg, ${i} ${t[3]}, transparent ${t[3]});
      `}return n.css`
      padding: ${o};
    `}}const Qt=n.css`
  & > div > .max-grid-item-btn {
    display: none;
    width: 26px;
    height: 26px;
    position: absolute;
    top: 0;
    right: 0;
  }

  &:hover > div > .max-grid-item-btn {
    display: flex;
    justify-content: center;
    align-items: center;
  }
`,eo=n.css`
  position: absolute;
  left: 0;
  top: 0;
  width: 100% !important;
  height: 100% !important;
  z-index: 30;
  background: var(--ref-palette-neutral-200);
`;function to(e){const{layoutId:t,layoutItemId:o,isInTab:i=!1}=e,[a,r]=n.React.useState(!1),s=n.ReactRedux.useSelector(e=>function(e,t,o){var n,i;const a=e.appConfig.layouts[t];if(!a)return!1;const r=a.content[o];if(null!==(n=null==r?void 0:r.expandable)&&void 0!==n&&!n)return!1;const s=null===(i=null==a?void 0:a.setting)||void 0===i?void 0:i.rootItem;let l=!1;if(s===o){const e=Kt(a,s);null!=e.children&&0!==e.children.length||(l=!0)}return!l}(e,t,o)),l=n.ReactRedux.useSelector(e=>function(e,t,o){var n;const i=e.appConfig.layouts[t];if(!i)return!1;const a=i.content[o];return null!==(n=null==a?void 0:a.hasItemHeader)&&void 0!==n&&n}(e,t,o)),d=n.ReactRedux.useSelector(e=>{const i=f(e.appConfig,{layoutId:t,layoutItemId:o});return(null==i?void 0:i.type)===n.LayoutItemType.Widget&&null==(null==i?void 0:i.widgetId)}),u=n.React.useCallback(()=>{r(!a)},[a]);return(0,g.jsx)(Lt,Object.assign({},e,{displayHeader:!i&&l&&!d,css:n.css`${Qt};${a?eo:""}`,children:s&&(0,g.jsxs)(h.Button,{icon:!0,className:"max-grid-item-btn p-0",onClick:u,children:[a&&(0,g.jsx)(qt,{}),!a&&(0,g.jsx)(Xt,{})]})}))}const oo=32;function no(e,t,o,n,i,a){let r=n,s=i;if("row"===o){const o=a?t.width:e.width,i=a?e.width:t.width;n<0&&(r=o>oo?-Math.min(Math.abs(n),o-oo):0),n>0&&(r=i>oo?Math.min(n,i-oo):0)}else i<0&&(s=e.height>oo?-Math.min(Math.abs(i),e.height-oo):0),i>0&&(s=t.height>oo?Math.min(i,t.height-oo):0);return{x:r,y:s}}function io(e){const t=e.getAttribute("data-layoutid"),o=e.getAttribute("data-layoutitemid");return+(0,n.getAppStore)().getState().appConfig.layouts[t].content[o].bbox.width}function ao(e){var t,o;const{referenceItemId:i,direction:a,layoutId:r,onResizeEnd:s}=e,l=n.React.useRef(void 0),d=n.React.useRef(void 0),u=n.React.useRef(null),c=null!==(o=null===(t=(0,n.getAppStore)().getState().appContext)||void 0===t?void 0:t.isRTL)&&void 0!==o&&o,p=n.ReactRedux.useSelector(e=>e.appRuntimeInfo.appMode===n.AppMode.Design),h=n.ReactRedux.useSelector(t=>{var o,n;const i=t.appConfig.layouts[e.layoutId];return null===(n=null===(o=null==i?void 0:i.setting)||void 0===o?void 0:o.resizable)||void 0===n||n}),v=n.ReactRedux.useSelector(e=>{var t,o;const n=e.appConfig.layouts[r];return null!==(o=null===(t=null==n?void 0:n.setting)||void 0===t?void 0:t.splitSize)&&void 0!==o?o:8}),y=n.ReactRedux.useSelector(e=>{var t;const o=e.appConfig.layouts[r];return null===(t=null==o?void 0:o.setting)||void 0===t?void 0:t.splitColor}),f=n.React.useMemo(()=>{const e=`${v}px`,t=!!p||h;return n.css`
      width: ${"col"===a?"100%":e};
      height: ${"col"===a?e:"100%"};
      background: ${y};
      position: relative;
      overflow: visible;
      z-index: 20;
      flex-shrink: 0;

      .handler {
        position: absolute;
        background: transparent;
      }
      .horizontal-splitter {
        top: 0;
        bottom: 0;
        left: -5px;
        right: -5px;
        &:after {
          content: '';
          position: absolute;
          inset: 0 5px 0 0;
          cursor: ${t?"col-resize":"default"};
        }
      }

      .vertical-splitter {
        left: 0;
        right: 0;
        top: -5px;
        bottom: -5px;
        &:after {
          content: '';
          position: absolute;
          inset: 0 0 5px 0;
          cursor: ${t?"row-resize":"default"};
        }
      }
    `},[a,h,p,v,y]);return n.hooks.useEffectOnce(()=>{let e,t,o,r,g,v,y,f,m,x,I,w,b;return n.moduleLoader.loadModule("jimu-core/dnd").then(n=>{const S=n.interact;u.current=S,l.current&&(d.current=S(l.current).origin("parent").draggable({inertia:!1,autoScroll:!1,enabled:!!p||h,modifiers:[S.modifiers.restrict({restriction:"parent"})],lockAxis:"row"===a?"x":"y",onstart:n=>{n.stopPropagation(),e=0,t=0,o=l.current.parentElement.getBoundingClientRect(),r=l.current.previousElementSibling,g=r.getBoundingClientRect(),y=r.style.width,f=r.style.height,v=io(r),m=l.current.nextElementSibling,x=m.getBoundingClientRect(),w=m.style.width,b=m.style.height,I=io(m)},onmove:o=>{o.stopPropagation(),e+=o.dx,t+=o.dy;const{x:n,y:i}=no(g,x,a,e,t,c),s=c?-1:1;"row"===a?(r.style.width=`calc(${v}% + ${n*s}px)`,m.style.width=`calc(${I}% - ${n*s}px)`):(r.style.height=`calc(${v}% + ${i}px)`,m.style.height=`calc(${I}% - ${i}px)`)},onend:n=>{n.stopPropagation(),e+=n.dx,t+=n.dy;const{x:l,y:d}=no(g,x,a,e,t,c),u=c?-1:1;r.style.width=y,m.style.width=w,r.style.height=f,m.style.height=b,s(i,Math.round(l*u*1e4/o.width)/100,Math.round(1e4*d/o.height)/100)}}))}),()=>{var e;null===(e=d.current)||void 0===e||e.unset(),d.current=null}}),n.React.useEffect(()=>{null!=d.current&&u.current(l.current).draggable(!!p||h)},[h,p]),(0,g.jsx)("div",{ref:l,css:f,className:"grid-split flex-shrink-0",children:(0,g.jsx)("div",{className:(0,n.classNames)("handler",{"horizontal-splitter":"row"===a,"vertical-splitter":"col"===a})})})}function ro(e){const{layout:t,layoutItemId:o,isLast:i,className:a,isInTab:r=!1}=e,s=n.React.useMemo(()=>Kt(t,o),[t,o]),l=n.React.useMemo(()=>{if(s.parent){return Kt(t,s.parent).gridType}return null},[t,s]),d=+s.bbox.width,u=n.React.useCallback(()=>l===n.GridItemType.Row?n.css`
        height: 100%;
        width: ${d}%;
      `:l===n.GridItemType.Column?n.css`
        width: 100%;
        height: ${d}%;
      `:n.css`
      width: 100%;
      height: 100%;
    `,[d,l]);return s.gridType===n.GridItemType.Row?(0,g.jsx)(so,{className:a,css:u(),layout:t,layoutItemId:o,items:s.children}):s.gridType===n.GridItemType.Column?(0,g.jsx)(lo,{className:a,css:u(),layout:t,layoutItemId:o,items:s.children}):s.gridType===n.GridItemType.Tab?(0,g.jsx)(uo,{className:a,css:u(),layout:t,layoutItemId:o,items:s.children}):(0,g.jsx)(to,{css:u(),className:(0,n.classNames)(`d-flex ${a}`,{"is-last":i}),layoutId:t.id,layoutItemId:o,isInTab:r})}function so(e){const{layout:t,layoutItemId:o,items:i,className:a}=e,r=n.React.useRef(void 0);n.hooks.useEffectOnce(()=>{n.moduleLoader.loadModule("jimu-for-builder").then(e=>{r.current=e.getAppConfigAction})});const s=n.hooks.useEventCallback((e,o)=>{const n=r.current(),a=i.indexOf(e),s=i[a+1],l=t.content[e],d=t.content[s];n.editLayoutItemProperty({layoutId:t.id,layoutItemId:e},"bbox",{width:+l.bbox.width+o}).editLayoutItemProperty({layoutId:t.id,layoutItemId:s},"bbox",{width:+d.bbox.width-o}).exec()});return(0,g.jsx)("div",{className:`d-flex ${a}`,css:n.css`
        .is-last {
          width: auto;
          flex-grow: 1;
          flex-shrink: 1;
          flex-basis: 0;
        }
      `,"data-layoutid":t.id,"data-layoutitemid":o,children:i.map((e,o)=>{return a=e,r=o===i.length-1,(0,g.jsxs)(n.React.Fragment,{children:[(0,g.jsx)(ro,{layout:t,layoutItemId:a},a),!r&&(0,g.jsx)(ao,{referenceItemId:a,layoutId:t.id,direction:"row",onResizeEnd:s})]},a);var a,r})})}function lo(e){const{layout:t,layoutItemId:o,items:i,className:a}=e,r=n.React.useRef(void 0);n.hooks.useEffectOnce(()=>{n.moduleLoader.loadModule("jimu-for-builder").then(e=>{r.current=e.getAppConfigAction})});const s=n.hooks.useEventCallback((e,o,n)=>{const a=r.current(),s=i.indexOf(e),l=i[s+1],d=t.content[e],u=t.content[l];a.editLayoutItemProperty({layoutId:t.id,layoutItemId:e},"bbox",{width:+d.bbox.width+n}).editLayoutItemProperty({layoutId:t.id,layoutItemId:l},"bbox",{width:+u.bbox.width-n}).exec()});return(0,g.jsx)("div",{className:`d-flex flex-column ${a}`,css:n.css`
        .is-last {
          height: auto;
          flex-grow: 1;
          flex-shrink: 1;
          flex-basis: 0;
        }
      `,"data-layoutid":t.id,"data-layoutitemid":o,children:i.map((e,o)=>{return a=e,r=o===i.length-1,(0,g.jsxs)(n.React.Fragment,{children:[(0,g.jsx)(ro,{layout:t,layoutItemId:a},a),!r&&(0,g.jsx)(ao,{referenceItemId:a,layoutId:t.id,direction:"col",onResizeEnd:s})]},a);var a,r})})}function uo(e){const{layout:t,layoutItemId:o,items:i,className:a}=e,r=n.hooks.useTranslation(h.defaultMessages),s=t.setting,l=(null==s?void 0:s.hasItemHeader)||!1,d=(null==s?void 0:s.itemHeaderBackground)||"var(--sys-color-primary-main)",u=(null==s?void 0:s.itemHeaderForeground)||"var(--sys-color-primary-text)",c=e=>function(e,t,o){var i,a,r,s,l,d,u;const{layoutId:c,layoutItemId:p}=t,g=e.layouts[c].content[p];if((null==g?void 0:g.type)===n.LayoutItemType.Widget){const t=e.widgets[g.widgetId];return t?null!==(a=null!==(i=null==t?void 0:t.label)&&void 0!==i?i:g.label)&&void 0!==a?a:g.id:o("placeholder")}if((null==g?void 0:g.type)===n.LayoutItemType.Section)return e.sections[g.sectionId].label;return(null==g?void 0:g.gridType)===n.GridItemType.Row?null!==(r=g.label)&&void 0!==r?r:o("gridRow"):(null==g?void 0:g.gridType)===n.GridItemType.Column?null!==(s=g.label)&&void 0!==s?s:o("gridCol"):(null==g?void 0:g.gridType)===n.GridItemType.Tab?null!==(l=g.label)&&void 0!==l?l:o("tabs"):null!==(u=null!==(d=null==g?void 0:g.label)&&void 0!==d?d:null==g?void 0:g.id)&&void 0!==u?u:""}((0,n.getAppStore)().getState().appConfig,{layoutId:t.id,layoutItemId:e},r),p=l?n.css`
    .nav-link.grid-tab {
      border: none;
      border-top-left-radius: var(--sys-shape-2);
      border-top-right-radius: var(--sys-shape-2);
      border-bottom-left-radius: 0 !important;
      border-bottom-right-radius: 0 !important;
    }
    .nav-link.grid-tab.active {
      background: ${d};
      font-size: var(--sys-typography-label1-font-size);
      font-weight: var(--sys-typography-label1-font-weight);
      line-height: var(--sys-typography-label1-line-height);
      color: ${u};
    }
  `:n.css`
      .nav-link.grid-tab { border: none; }
    `;return(0,g.jsx)("div",{className:a,"data-layoutid":t.id,"data-layoutitemid":o,children:(0,g.jsx)(h.Tabs,{type:"tabs",fill:!0,scrollable:!0,className:"w-100 h-100",css:n.css`
          & > .tab-content {
            overflow: hidden;
          }
        `,children:[...i].map((e,o)=>((e,o)=>(0,g.jsx)(h.Tab,{id:`${o}`,innerClassName:"grid-tab",title:c(e),css:p,children:(0,g.jsx)(ro,{layout:t,layoutItemId:e,isInTab:!0})},o))(e,o))})})}class co extends n.React.PureComponent{findExtension(){const e=n.ExtensionManager.getInstance().getExtensions(`${n.extensionSpec.ExtensionPoints.LayoutTransformer}`);if((null==e?void 0:e.length)>0){const t=e.find(e=>e.layoutType===n.LayoutType.GridLayout);this.layoutTransform=null==t?void 0:t.transformLayout}}render(){var e,t;const{layouts:o,layout:i,browserSizeMode:a,className:r}=this.props,s=o[a]!==i.id;let l=i;if(s&&(null==this.layoutTransform&&this.findExtension(),o[a]!==i.id&&this.layoutTransform)){let e;Object.keys(o).some(t=>o[t]===i.id&&(e=t,!0)),l=this.layoutTransform(i,e,a)}const{rootItem:d}=null!==(e=l.setting)&&void 0!==e?e:{},u=null===(t=l.content)||void 0===t?void 0:t[d],c=(0,n.classNames)("layout grid-layout d-flex w-100 h-100",r);return(0,g.jsx)("div",{className:c,css:n.css`overflow: hidden;${Zt(l.setting)}`,"data-layoutid":l.id,children:(0,g.jsx)("div",{"data-layoutid":l.id,className:"trail-container d-flex w-100 h-100",css:n.css`
            width: 100%;
          `,children:u?(0,g.jsx)(ro,{className:"w-100 h-100",layout:l,layoutItemId:d}):this.props.children})})}}const po=n.ReactRedux.connect(ae)(co);var go=l(926),ho=l.n(go);function vo(e){var t,o;const{layoutId:i,layoutItemId:a}=e,r=n.ReactRedux.useSelector(e=>{var t,o;const r=e.appConfig.layouts[i].content[a];if(!r)return"";if(r.type===n.LayoutItemType.Widget){const o=r.widgetId,n=e.appConfig.widgets[o];return null!==(t=null==n?void 0:n.label)&&void 0!==t?t:""}const s=r.sectionId,l=e.appConfig.sections[s];return null!==(o=null==l?void 0:l.label)&&void 0!==o?o:""}),s=n.ReactRedux.useSelector(e=>{var t,o,r,s;const l=e.appConfig.layouts[i].content[a];if(!l)return"";if(l.type===n.LayoutItemType.Widget){const n=l.widgetId,i=e.appConfig.widgets[n];return"string"==typeof(null==i?void 0:i.icon)?i.icon:null!==(o=null===(t=null==i?void 0:i.icon)||void 0===t?void 0:t.svg)&&void 0!==o?o:""}const d=l.sectionId,u=e.appConfig.sections[d];return"string"==typeof(null==u?void 0:u.icon)?u.icon:null!==(s=null===(r=null==u?void 0:u.icon)||void 0===r?void 0:r.svg)&&void 0!==s?s:ho()}),l=n.ReactRedux.useSelector(e=>{var t,o;const n=e.appConfig.layouts[i].parent.id;return null===(o=null===(t=e.appConfig.widgets[n].config)||void 0===t?void 0:t.header)||void 0===o?void 0:o.showWidgetIcon}),d=n.ReactRedux.useSelector(e=>{var t,o;const n=e.appConfig.layouts[i].parent.id;return null===(o=null===(t=e.appConfig.widgets[n].config)||void 0===t?void 0:t.header)||void 0===o?void 0:o.widgetIconSize}),u=n.ReactRedux.useSelector(e=>{var t,o;const n=e.appConfig.layouts[i].parent.id;return null===(o=null===(t=e.appConfig.widgets[n].config)||void 0===t?void 0:t.header)||void 0===o?void 0:o.widgetIconColor}),c=n.ReactRedux.useSelector(e=>{var t,o;const n=e.appConfig.layouts[i].parent.id;return null===(o=null===(t=e.appConfig.widgets[n].config)||void 0===t?void 0:t.header)||void 0===o?void 0:o.textStyle}),p=n.ReactRedux.useSelector(e=>{const t=e.appConfig.layouts[i].parent.id;return e.appConfig.widgets[t].a11yHeadingTag||"div"});return(0,g.jsx)("div",{className:"label d-flex align-items-center h-100",children:(0,g.jsxs)(n.React.Fragment,{children:[l&&(0,g.jsx)(h.Icon,{className:"flex-shrink-0",icon:s,size:null!=d?d:16,color:u}),(0,g.jsx)(h.Typography,{variant:"inherit",component:p,className:"ml-2 my-0",css:n.css`
            font-size: ${null!==(t=null==c?void 0:c.size)&&void 0!==t?t:"1rem"};
            font-weight: ${(null==c?void 0:c.bold)?"bold":"normal"};
            font-style: ${(null==c?void 0:c.italic)?"italic":"normal"};
            text-decoration: ${(null==c?void 0:c.underline)?"underline":""} ${(null==c?void 0:c.strike)?"line-through":""};
            color: ${null!==(o=null==c?void 0:c.color)&&void 0!==o?o:"inherit"};
          `,children:r})]})})}const yo=(e,t,o,i)=>{const a=null!=o?o:{},r=null!=i?i:{},{padding:s,expandedColor:l,collapsedColor:d,border:u,borderLeft:c,borderRight:p,borderTop:g,borderBottom:v,borderRadius:y}=a,{padding:f,border:m,borderRadius:x,backgroundColor:I,textColor:w}=r;return n.css`
  position: relative;
  & + .foldable-panel {
    margin-top: ${t}px;
  }
  .panel-header {
    padding: ${h.styleUtils.toCSSPadding(s)};
    border: ${h.styleUtils.toCSSBorder(u)};
    border-left: ${h.styleUtils.toCSSBorder(c)};
    border-right: ${h.styleUtils.toCSSBorder(p)};
    border-top: ${h.styleUtils.toCSSBorder(g)};
    border-bottom: ${h.styleUtils.toCSSBorder(v)};
    border-radius: ${h.styleUtils.toCSSBorderRadius(y)};
    background-color: ${null!=l?l:"var(--sys-color-primary-main)"};
    .tool-drag-handler {
      cursor: pointer;
      flex-grow: 1;
      flex-shrink: 1;
      max-width: calc(100% - 32px);
    }
  }
  .panel-content {
    padding: ${h.styleUtils.toCSSPadding(f)};
    border: ${h.styleUtils.toCSSBorder(m)};
    border-left: ${h.styleUtils.toCSSBorder(r.borderLeft)};
    border-right: ${h.styleUtils.toCSSBorder(r.borderRight)};
    border-top: ${h.styleUtils.toCSSBorder(r.borderTop)};
    border-bottom: ${h.styleUtils.toCSSBorder(r.borderBottom)};
    border-radius: ${h.styleUtils.toCSSBorderRadius(x)};
    overflow: auto;
    background-color: ${null!=I?I:"none"};
    color: ${null!=w?w:"none"};
    position: relative;
    height: ${e};
    opacity: 1;
    transition: opacity 400ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;
  }
  &.collapsed {
    .panel-header {
      background-color: ${null!=d?d:"var(--sys-color-primary-main)"};
    }
    .panel-content {
      height: 0;
      border: none;
      padding-top: unset;
      padding-bottom: unset;
      overflow: hidden;
      visibility: hidden;
      .layout-item-content {
        visibility: hidden;
      }
    }
  }
  `};function fo(e){var t,o,i,a,r,s,l,d,u,c,p;const{layoutId:v,layoutItemId:y,expanded:m,height:x,gap:I,onExpandedChange:w}=e,b=n.hooks.useTranslation(),S=n.ReactRedux.useSelector(e=>f(e.appConfig,{layoutId:v,layoutItemId:y})),C=n.ReactRedux.useSelector(e=>{var t,o;if(S.type===n.LayoutItemType.Widget){const o=S.widgetId,n=e.appConfig.widgets[o];return null!==(t=null==n?void 0:n.label)&&void 0!==t?t:""}const i=S.sectionId,a=e.appConfig.sections[i];return null!==(o=null==a?void 0:a.label)&&void 0!==o?o:""}),R=n.ReactRedux.useSelector(e=>{var t;const o=e.appConfig.layouts[v].parent.id;return null===(t=e.appConfig.widgets[o].config)||void 0===t?void 0:t.header}),T=n.ReactRedux.useSelector(e=>{var t;const o=e.appConfig.layouts[v].parent.id;return null===(t=e.appConfig.widgets[o].config)||void 0===t?void 0:t.panel}),M=n.ReactRedux.useSelector(e=>S.type===n.LayoutItemType.Widget&&de(S.widgetId,e.appConfig)),j=null!==(t=null==R?void 0:R.togglePosition)&&void 0!==t?t:"right",L=n.React.useCallback(()=>{w(y,!m)},[y,m,w]),$=m?null===(o=null==R?void 0:R.collapseIcon)||void 0===o?void 0:o.svg:null===(i=null==R?void 0:R.expandIcon)||void 0===i?void 0:i.svg;return(0,g.jsx)("div",{className:(0,n.classNames)("layout-item foldable-panel",{collapsed:!m,"functional-widget":M}),"data-layoutid":v,"data-layoutitemid":y,css:yo(x,I,R,T),children:(0,g.jsxs)("div",{className:"panel d-flex flex-column",children:[(0,g.jsxs)("div",{className:(0,n.classNames)("panel-header d-flex align-items-center",{"flex-row-reverse":"left"===j}),onClick:L,onKeyDown:null,role:"group","aria-label":C,children:[(0,g.jsx)("div",{className:"tool-drag-handler",children:v&&y&&(0,g.jsx)(vo,{layoutId:v,layoutItemId:y})}),$&&(0,g.jsx)("div",{className:(0,n.classNames)("actions",{"ml-auto":"right"===j}),children:(0,g.jsx)(h.Button,{icon:!0,type:"tertiary",size:"sm","aria-expanded":m,title:b(m?"clickToHide":"clickToShow"),"aria-label":b(m?"clickToHide":"clickToShow"),children:(0,g.jsx)(h.Icon,{icon:$,size:m?null===(r=null===(a=null==R?void 0:R.collapseIcon)||void 0===a?void 0:a.properties)||void 0===r?void 0:r.size:null===(l=null===(s=null==R?void 0:R.expandIcon)||void 0===s?void 0:s.properties)||void 0===l?void 0:l.size,color:m?null===(u=null===(d=null==R?void 0:R.collapseIcon)||void 0===d?void 0:d.properties)||void 0===u?void 0:u.color:null===(p=null===(c=null==R?void 0:R.expandIcon)||void 0===c?void 0:c.properties)||void 0===p?void 0:p.color})})})]}),(0,g.jsx)("div",{className:(0,n.classNames)("panel-content d-flex flex-grow-1 flex-shrink-1"),children:e.children})]})})}function mo(e){var t,o,i,a;const{layoutId:r,layoutItem:s,layoutItemId:l,expanded:d,gap:u,onExpandedChange:c}=e,p=(null==s?void 0:s.type)===n.LayoutItemType.Widget,h=(null==s?void 0:s.type)===n.LayoutItemType.Section,v=n.ReactRedux.useSelector(t=>se(t,e),n.ReactRedux.shallowEqual),f=n.ReactRedux.useSelector(e=>{if(h)return Ee(e,s.sectionId)},n.ReactRedux.shallowEqual);let m;m=(null===(o=null===(t=s.setting)||void 0===t?void 0:t.autoProps)||void 0===o?void 0:o.height)===y.Auto?"auto":s.bbox.height;const x=Pe(null!==(i=s.setting)&&void 0!==i?i:{}),I=ve(null===(a=s.setting)||void 0===a?void 0:a.aspectRatio);return(0,g.jsxs)(fo,{layoutId:r,layoutItemId:l,height:m,expanded:d,gap:u,onExpandedChange:c,children:[p&&(0,g.jsx)(et,Object.assign({layoutId:r,layoutItemId:l,forceAspectRatio:x,aspectRatio:I},v)),h&&(0,g.jsx)(Tt,Object.assign({layoutId:r,layoutItemId:l},f))]})}var xo=l(4350),Io=l.n(xo);const wo=e=>(0,g.jsx)(Xe,Object.assign({},e,{src:Io()}));var bo=l(6923),So=l.n(bo);const Co=e=>(0,g.jsx)(Xe,Object.assign({},e,{src:So()})),Ro=n.css`
  // position: sticky;
  // top: 0;
  margin-bottom: 4px;
  z-index: 1;
`;function To(e){const{onExpandAll:t,onCollapseAll:o}=e,i=n.hooks.useTranslation();return(0,g.jsxs)("div",{css:Ro,className:"d-flex align-items-center justify-content-end",children:[(0,g.jsx)(h.Tooltip,{title:i("expandAll"),children:(0,g.jsx)(h.Button,{variant:"text",color:"inherit",icon:!0,size:"sm",onClick:t,children:(0,g.jsx)(Co,{})})}),(0,g.jsx)(h.Tooltip,{title:i("collapseAll"),children:(0,g.jsx)(h.Button,{variant:"text",color:"inherit",icon:!0,size:"sm",onClick:o,className:"ml-1",children:(0,g.jsx)(wo,{})})})]})}function Mo(e,t){const o=n.appConfigUtils.getLayoutIdInSizeMode(e,t.browserSizeMode,t.appConfig.mainSizeMode),i=t.appConfig.layouts[o].parent.id;return t.appConfig.widgets[i]}class jo extends n.React.PureComponent{constructor(e){super(e),this.handleExpandedChange=(e,t)=>{if(t)this.props.singleMode?this.setState({expandedItems:[e]}):this.state.expandedItems.includes(e)||this.setState({expandedItems:[...this.state.expandedItems,e]});else if(this.state.expandedItems.includes(e)){const t=this.state.expandedItems.filter(t=>t!==e);this.setState({expandedItems:t})}},this.expandAll=()=>{const{layout:e}=this.props;this.setState({expandedItems:[...e.order]})},this.collapseAll=()=>{this.setState({expandedItems:[]})};const t=this.props.expandByDefault.length>0?this.props.expandByDefault.split(","):[];this.state={expandedItems:t}}createItem(e){const{layout:t,gap:o}=this.props;return t.content[e].isPending?null:(0,g.jsx)(mo,{layoutId:t.id,layoutItemId:e,expanded:this.state.expandedItems.includes(e),gap:o,layoutItem:t.content[e],onExpandedChange:this.handleExpandedChange},e)}render(){var e;const{layout:t,className:o,showToggleAll:i,padding:a,singleMode:r}=this.props,s=null!==(e=t.order)&&void 0!==e?e:[];return(0,g.jsxs)("div",{className:(0,n.classNames)("layout foldable-layout w-100 d-flex flex-column",o),css:n.css`position: relative; overflow: auto; padding: ${h.styleUtils.toCSSPadding(a)}`,"data-layoutid":t.id,children:[i&&!r&&(0,g.jsx)(To,{onExpandAll:this.expandAll,onCollapseAll:this.collapseAll}),s.map(e=>this.createItem(e))]})}}const Lo=(0,n.createSelector)([(e,t)=>ae(e,t),(e,t)=>{var o,n;return null!==(n=null===(o=Mo(t.layouts,e).config)||void 0===o?void 0:o.singleMode)&&void 0!==n&&n},(e,t)=>{var o,n;return null!==(n=null===(o=Mo(t.layouts,e).config)||void 0===o?void 0:o.showToggleAll)&&void 0!==n&&n},(e,t)=>{var o,n;return null!==(n=null===(o=Mo(t.layouts,e).config)||void 0===o?void 0:o.gap)&&void 0!==n?n:4},(e,t)=>{var o;return null===(o=Mo(t.layouts,e).config)||void 0===o?void 0:o.padding},(e,t)=>{var o,i,a;const r=n.appConfigUtils.getLayoutIdInSizeMode(t.layouts,e.browserSizeMode,e.appConfig.mainSizeMode),s=e.appConfig.layouts[r],l=null!==(i=null===(o=Mo(t.layouts,e).config)||void 0===o?void 0:o.expandedItems)&&void 0!==i?i:[],d=[];return l.length>0&&Object.keys(null!==(a=s.content)&&void 0!==a?a:{}).forEach(e=>{const t=s.content[e];l.includes(t.widgetId)&&d.push(e)}),d.join(",")}],(e,t,o,n,i,a)=>Object.assign({singleMode:t,showToggleAll:o,gap:n,padding:i,expandByDefault:a},e)),$o=n.ReactRedux.connect(Lo)(jo),Po={min:16,space:10};class zo extends n.React.PureComponent{isStretchInCrossAxis(){const{layoutItem:e}=this.props;return function(e){var t,o,n;return(null!==(n=null===(o=null===(t=e.setting)||void 0===t?void 0:t.autoProps)||void 0===o?void 0:o.height)&&void 0!==n?n:y.Stretch)===y.Stretch}(e)}calWidth(e,t){return function(e,t){var o,n;return(null===(o=e.autoProps)||void 0===o?void 0:o.width)===y.Auto||"ratio"===e.widthMode?"ratio"===e.widthMode?{width:"auto",flex:"0 0 auto"}:{width:"auto"}:(null===(n=e.autoProps)||void 0===n?void 0:n.width)===y.Stretch||"fit"===e.widthMode?{flex:"1 1 auto"}:{width:t.width,flexShrink:0}}(e,t)}getStyle(e,t,o,i){const{layoutItem:a}=this.props,r=a.bbox||{},s=this.calWidth(e,r);return s.height=t||o||i?"auto":r.height,function(e,t,o){var i,a,r;const s=(null===(i=t.autoProps)||void 0===i?void 0:i.width)===y.Auto;return n.css`
    align-self: ${o?"stretch":null!==(r=null===(a=t.style)||void 0===a?void 0:a.alignSelf)&&void 0!==r?r:"flex-start"};
    width: ${oe(e,"width")};
    height: ${oe(e,"height")};
    flex: ${e.flex};
    flex-shrink: ${e.flexShrink};
    min-width: ${s?"unset":null};
  `}(s,e,t&&!o)}render(){var e,t,o,i;const{layoutId:a,layoutItem:r}=this.props;if(!r||r.isPending)return null;const s=r.setting||{},l=null!==(t=null===(e=s.autoProps)||void 0===e?void 0:e.width)&&void 0!==t?t:y.Custom,d=(null===(o=s.autoProps)||void 0===o?void 0:o.height)===y.Auto,u=(null===(i=s.autoProps)||void 0===i?void 0:i.width)===y.Auto,c=(0,n.classNames)("flex-row-layout-item",{"d-flex":l!==y.Auto}),p=this.isStretchInCrossAxis(),h=Pe(s),v=ve(s.aspectRatio);return(0,g.jsx)(Lt,{css:this.getStyle(s,p,h,d),layoutId:a,layoutItemId:r.id,className:c,forceAspectRatio:h,aspectRatio:v,autoWidth:u,autoHeight:d})}}const ko=e=>n.css`
  height: 100%;
  overflow: hidden;
  justify-content: ${e.justifyContent};
  & > div.flex-row-layout-item ~ div.flex-row-layout-item {
    margin-left: ${e.space}px;
  }
`;class Oo extends n.React.PureComponent{createItem(e,t){const{layout:o}=this.props;return(0,g.jsx)(zo,{index:t,layoutId:o.id,layoutItemId:e,layoutItem:o.content[e]},e)}isEmpty(){var e;const{layout:t}=this.props,o=null!==(e=t.order)&&void 0!==e?e:[];return!(o.length>0&&o.some(e=>!t.content[e].isPending))}render(){var e;const{layout:t,className:o}=this.props,i=null!==(e=t.order)&&void 0!==e?e:[],a=Object.assign({},Po,t.setting),r=this.isEmpty(),s={position:"relative",minWidth:a.min},l=(0,n.classNames)("layout flex-row-layout",o);return(0,g.jsx)("div",{className:l,style:s,"data-layoutid":t.id,children:(0,g.jsx)("div",{className:"trail-container d-flex w-100",css:n.css`
            position: ${r?"absolute":null};
            padding: ${h.styleUtils.toCSSPadding(a.padding)};
            ${ko(a)};
          `,children:i.map((e,t)=>this.createItem(e,t))})})}}const Ao=n.ReactRedux.connect(ae)(Oo),Eo=(0,Ve.styled)("div")(({theme:e})=>({position:"absolute",zIndex:1e5,height:"54px",left:"-1000px","&:focus-within":{left:0},"> div":{margin:"2px",padding:0,paddingLeft:"2px",paddingTop:"2px",backgroundColor:"var(--sys-color-primary-main)",color:"var(--sys-color-primary-text)","&:focus-within":{outline:"2px solid var(--sys-color-primary-text)",outlineOffset:"-2px"},a:Object.assign(Object.assign({},e.sys.typography.title2.asMutable()),{display:"block",position:"absolute",left:"-1000px",padding:"15px 35px",color:"inherit",cursor:"pointer",textDecoration:"none","&:focus":{position:"static",left:"auto",outline:"none !important"}})}}));function No(){const e=n.ReactRedux.useSelector(e=>e.appConfig),t=n.ReactRedux.useSelector(e=>e.browserSizeMode),o=n.ReactRedux.useSelector(e=>{var o,i;return(null===(o=e.appConfig.header)||void 0===o?void 0:o.layout[t])||(null===(i=e.appConfig.header)||void 0===i?void 0:i.layout[n.BrowserSizeMode.Large])}),i=n.ReactRedux.useSelector(e=>{var o,i;return(null===(o=e.appConfig.footer)||void 0===o?void 0:o.layout[t])||(null===(i=e.appConfig.footer)||void 0===i?void 0:i.layout[n.BrowserSizeMode.Large])}),a=n.ReactRedux.useSelector(e=>e.appConfig.widgets),r=n.ReactRedux.useSelector(e=>e.appConfig.sections),s=n.ReactRedux.useSelector(e=>e.appConfig.screenGroups),l=n.ReactRedux.useSelector(e=>e.appRuntimeInfo.currentPageId),d=n.hooks.useTranslation(n.defaultMessages),[u,c]=n.React.useState(null);n.React.useEffect(()=>{var o;if(!(null===(o=null==e?void 0:e.pages)||void 0===o?void 0:o[l]))return void c(null);const i=e.pages[l].layout[t]||e.pages[l].layout[n.BrowserSizeMode.Large];let a=null,r=!1;const s=()=>{if(r)return;const o=document.querySelector(`[data-layoutid="${i}"]`);!o||o.querySelector(".widget-content:not(.d-none):empty")?a=window.setTimeout(s,100):c({pageId:l,browserSizeMode:t,linkToIds:(0,n.getPageSkipToIds)(e,t,l)})};return s(),()=>{r=!0,null!=a&&window.clearTimeout(a)}},[e,t,l]);const p=(null==u?void 0:u.pageId)===l&&(null==u?void 0:u.browserSizeMode)===t?u.linkToIds:null,h=e=>{var t,n,u;let c;return c=e===l?d("a11yMainContent"):e===o?d("header"):e===i?d("footer"):(null===(t=a[e])||void 0===t?void 0:t.label)||(null===(n=r[e])||void 0===n?void 0:n.label)||(null===(u=s[e])||void 0===u?void 0:u.label),c};return(0,g.jsx)(Eo,{className:"jimu-skip-to-container",children:(0,g.jsx)("div",{className:n.INTERACTIVE_CLASS,children:null==p?void 0:p.map((e,t)=>(0,g.jsx)("a",{className:"jimu-outline-inside",role:"link",tabIndex:0,onKeyDown:t=>{((e,t)=>{var o,i,a,r;if("Enter"===e.key){e.preventDefault();const s=t.startsWith("page_")?t:n.WIDGET_PREFIX_FOR_A11Y_SKIP+t;let l=document.getElementById(s);if(!l){const e=n.moduleLoader.getModuleSync("jimu-arcgis"),d=null===(i=null===(o=null==e?void 0:e.MapViewManager)||void 0===o?void 0:o.getInstance())||void 0===i?void 0:i.getJimuMapViewGroup(t);if(d){const e=d.getActiveJimuMapView(),t=null===(a=null==e?void 0:e.mapComponent)||void 0===a?void 0:a.shadowRoot;l=null===(r=null==t?void 0:t.getElementById)||void 0===r?void 0:r.call(t,s)}}null==l||l.focus()}})(t,e)},children:d("a11ySkipToContent",{content:h(e)})},t))})})}class Bo{constructor(){this.id="flow-layout-transformer",this.layoutType=n.LayoutType.FlowLayout}transformLayout(e,t,o){if(t===n.BrowserSizeMode.Large&&o===n.BrowserSizeMode.Small){let t=(0,n.Immutable)(e);return(e.order||[]).forEach(e=>{t=t.setIn(["content",e,"setting","heightMode"],"auto")}),t}return e}transformLayoutItem(e,t,o,n,i,a){return{index:t,item:e}}}function Fo(e,t,o){var i;const a=j(e,o),r=function(e,t,o){var i,a,r,s,l,d;const u=e.widgets[o];if(null!=u){const c=xe(),p=e.mainSizeMode,g=n.appConfigUtils.getLayoutIdInSizeMode(u.layouts.DEFAULT,c,p),h=ye(null!==(s=null===(r=null===(a=null===(i=e.layouts[g].setting)||void 0===i?void 0:i.style)||void 0===a?void 0:a.padding)||void 0===r?void 0:r.number)&&void 0!==s?s:[0]),v=null!==(d=null===(l=null==t?void 0:t[o])||void 0===l?void 0:l.height)&&void 0!==d?d:0;let y=h[0],f=h[2];return ee(y)&&(y=ie(y,v)),ee(f)&&(f=ie(f,v)),v-y-f}return 0}(e,t,a);if(r>0){const t=null!==(i=e.layouts[o].order)&&void 0!==i?i:[],n={};return t.forEach(t=>{const i=e.layouts[o].content[t];n[t]=fe(r,i)}),n}return null}class Ho{constructor(){this.id="row-layout-transformer",this.layoutType=n.LayoutType.RowLayout}transformLayout(e,t,o,i){var a,r;if(t===o)return e;let s=(0,n.Immutable)(e);if(t===n.BrowserSizeMode.Large&&o===n.BrowserSizeMode.Small){const t=Fo(i,null===(a=window.runtimeInfo)||void 0===a?void 0:a.widgets,e.id);let o=0;Object.keys(null!==(r=e.content)&&void 0!==r?r:{}).sort((t,o)=>parseInt(e.content[t].bbox.left,10)-parseInt(e.content[o].bbox.left,10)).forEach(i=>{var a,r,l;const d=e.content[i];if(!d.isPending){if(s=s.setIn(["content",i,"bbox"],{left:12*o,width:12,height:null!==(r=null===(a=d.bbox)||void 0===a?void 0:a.height)&&void 0!==r?r:"auto"}),null!=t){const e=null!==(l=d.setting)&&void 0!==l?l:(0,n.Immutable)({});s=s.setIn(["content",i,"bbox","height"],t[i].height).setIn(["content",i,"setting"],e.merge(t[i].setting))}o+=1}})}return s}transformLayoutItem(e,t,o,n,i,a){return{item:e,index:t}}}var Wo=l(1496);class Do{constructor(){this.id="grid-layout-transformer",this.layoutType=n.LayoutType.GridLayout,this.transformLayout=(e,t,o)=>{var i,a,r;if(t===n.BrowserSizeMode.Large&&o===n.BrowserSizeMode.Small){let t=(0,n.Immutable)(e);const o=null===(i=e.setting)||void 0===i?void 0:i.rootItem,s=null===(a=e.setting)||void 0===a?void 0:a.mainItemId;if(o&&(null===(r=e.content)||void 0===r?void 0:r[o])){const i=[],a=e.content[o];if(s){let r;if(Object.keys(e.content).some(t=>{const o=e.content[t];return!(o.isPending||o.widgetId!==s&&o.sectionId!==s)&&(r=t,!0)}),r){if(t=this.collectItem(e,o,r,a.children,i),(null==i?void 0:i.length)>0){const a=`${Wo.utils.getMaximumId(e)+1}`,s={id:a,bbox:{width:50},gridType:n.GridItemType.Tab,children:i,parent:o};t=t.setIn(["content",a],s),i.forEach(e=>{t=t.setIn(["content",e,"parent"],a)}),t=t.setIn(["content",o,"gridType"],n.GridItemType.Column),t=t.setIn(["content",o,"children"],[r,a]),t=t.setIn(["content",r,"parent"],o).setIn(["content",r,"bbox","width"],50)}return t}}t=this.collectItem(e,o,null,a.children,i),i.length>0&&(t=t.setIn(["content",o,"gridType"],n.GridItemType.Tab),t=t.setIn(["content",o,"children"],i))}return t}return e},this.collectItem=(e,t,o,i,a)=>{let r=e;return null==i||i.forEach(i=>{var s;if(!e.content[i].isPending&&i!==o){const l=e.content[i];l.gridType!==n.GridItemType.Column&&l.gridType!==n.GridItemType.Row&&l.gridType!==n.GridItemType.Tab?(a.push(i),o||(r=r.setIn(["content",i,"parent"],t))):(null===(s=l.children)||void 0===s?void 0:s.length)>0&&(r=this.collectItem(r,t,o,l.children,a))}}),r}}transformLayoutItem(e,t,o,n,i,a){return{index:t,item:e}}}const Uo={gutter:0,style:{padding:{number:[0],unit:"px"},justifyContent:"flex-start",alignItems:"stretch",borderRadius:{number:[0],unit:h.DistanceUnits.PIXEL}}},Vo={lockParent:!0,heightMode:"auto",offsetX:0,offsetY:0},Go=(0,n.createSelector)([(e,t)=>{var o;const{layoutItem:n}=t,i=null===(o=e.appRuntimeInfo)||void 0===o?void 0:o.selection;return!!i&&(i.layoutId===t.layoutId&&i.layoutItemId===n.id)},(e,t)=>{var o,i,a;const{layoutItem:r}=t;let s=[0,0,0,0];if(r.type===n.LayoutItemType.Widget){const t=r.widgetId,n=e.appConfig.widgets[t];n&&(s=h.styleUtils.expandStyleArray(null===(a=null===(i=null===(o=n.config)||void 0===o?void 0:o.style)||void 0===i?void 0:i.padding)||void 0===a?void 0:a.number))}return s[0]+s[2]},(e,t)=>{const{layoutItem:o}=t;let i=!0;if(o.type===n.LayoutItemType.Widget){const t=o.widgetId,a=e.appConfig.widgets[t];if(a){const t=Object.keys(a.layouts)[0],o=a.layouts[t],r=o[e.browserSizeMode]||o[n.BrowserSizeMode.Large],s=e.appConfig.layouts[r];s&&Object.keys(s.content||[]).length>0&&Object.keys(s.content||[]).some(e=>!s.content[e].isPending&&(i=!1,!0))}}return i}],(e,t,o)=>({selected:e,padding:t,isEmpty:o}));function _o(e){const t=parseFloat(null==e?void 0:e.width);return t>0?`${e.width}`.includes("px")?`${Math.round(t)}px`:`${Math.round(t)}%`:"100%"}class Xo extends n.React.PureComponent{componentDidMount(){var e;const t=null!==(e=(0,n.getAppStore)().getState().queryObject)&&void 0!==e?e:{},{layoutId:o,layoutItem:i}=this.props,a=`${o}_block_${i.id}`;if(t.block_id!==a)return;const r=document.getElementById(a),s=null==r?void 0:r.closest(".trail-container");if(!r||!s)return;const l=()=>{clearTimeout(this.scrollTimer),this.scrollTimer=setTimeout(()=>{r.scrollIntoView({behavior:"smooth",block:"start"})},100)};this.resizeObserver=new ResizeObserver(l),this.resizeObserver.observe(s),l(),this.observerTimer=setTimeout(()=>{var e;null===(e=this.resizeObserver)||void 0===e||e.disconnect()},1e4)}componentWillUnmount(){var e;clearTimeout(this.scrollTimer),clearTimeout(this.observerTimer),null===(e=this.resizeObserver)||void 0===e||e.disconnect()}calHeight(e){const t=function(e,t){const o=oe(e.bbox||{},"height");if(!o||ee(o))return"auto";switch(t.heightMode){case"auto":return"auto";case"fixed":return o;default:return null}}(this.props.layoutItem,e);return this.autoHeight="auto"===t,t}getStyle(e){const{index:t,gutter:o}=this.props,i=he()?-1:1;return[n.css`
        margin-top: ${t>0?`${o}px`:"unset"};
        width: ${_o(e)};
        height: ${this.calHeight(e)};
        flex-shrink: 0;
      `,e.offsetX||e.offsetY?`translate(${(e.offsetX||0)*i}px, ${e.offsetY||0}px)`:null]}render(){const{layoutId:e,layoutItem:t,parentRef:o,onClick:i,isEmpty:a}=this.props;if(!t||a)return null;const r=(0,n.classNames)("flow-layout-item","d-flex"),s=n.lodash.assign({},Vo,t.setting),[l,d]=this.getStyle(s);return(0,g.jsx)(Lt,{id:`${e}_block_${t.id}`,css:l,style:{transform:d},layoutId:e,layoutItemId:t.id,parentRef:o,onClick:i,className:r,autoHeight:this.autoHeight})}}const Yo=n.ReactRedux.connect(Go)(Xo);class Jo extends n.React.PureComponent{calculatePosition(){const{layoutItem:e}=this.props;return function(e,t={}){var o,i,a;const r=e.setting,s=null!==(o=null==r?void 0:r.floatingArea)&&void 0!==o?o:1,l=`${null!==(i=null==r?void 0:r.offsetX)&&void 0!==i?i:0}px`,d=`${null!==(a=null==r?void 0:r.offsetY)&&void 0!==a?a:0}px`,{dh:u,dw:c,initWidth:p,initHeight:g,isResizing:h}=t,v=he()?`translateX(calc(50% + ${l}))`:`translateX(calc(-50% + ${l}))`,y={};switch(s){case 1:y.left=l,y.top=d,y.transform=null;break;case 2:y.left="50%",y.top=d,y.transform=v;break;case 3:y.right=l,y.top=d,y.transform=null;break;case 4:y.left=l,y.top="50%",y.transform=`translateY(calc(-50% + ${d}))`;break;case 5:y.left="50%",y.top="50%",y.transform=`${v} translateY(calc(-50% + ${d}))`;break;case 6:y.right=l,y.top="50%",y.transform=`translateY(calc(-50% + ${d}))`;break;case 7:y.left=l,y.bottom=d,y.transform=null;break;case 8:y.left="50%",y.bottom=d,y.transform=v;break;case 9:y.right=l,y.bottom=d,y.transform=null}return n.css`
    position: fixed;
    z-index: 1;
    width: ${h?`${p+c}px`:oe(e.bbox,"width")};
    height: ${h?`${g+u}px`:oe(e.bbox,"height")};
    left: ${y.left};
    right: ${y.right};
    top: ${y.top};
    bottom: ${y.bottom};
    transform: ${y.transform};
  `}(e)}render(){const{layoutId:e,layoutItem:t,onClick:o}=this.props;if(!t)return null;const i=(0,n.classNames)("flow-layout-item floating","d-flex");return(0,g.jsx)(Lt,{css:this.calculatePosition(),layoutId:e,layoutItemId:t.id,onClick:o,className:i})}}function qo(){const e=[0];for(let t=1;t<=100;t++)e.push(t/100);return e}function Ko(e){switch(e){case n.ScreenTriggerType.Top:return"0% 0% -98% 0%";case n.ScreenTriggerType.Bottom:return"-98% 0% -2px 0%";case n.ScreenTriggerType.Upper:return`-${100/3-1}% 0% -${200/3-1}% 0%`;case n.ScreenTriggerType.Lower:return`-${200/3-1}% 0% -${100/3-1}% 0%`;default:return}}function Zo(e,t,o,i){const a=n.React.useRef(void 0),r=n.React.useRef(void 0);n.React.useEffect(()=>{a.current&&(a.current.unobserve(e),a.current=null);if(e&&"function"==typeof IntersectionObserver){const n=new IntersectionObserver(e=>{(e=>{const t=e.boundingClientRect,o=e.rootBounds,n=Math.abs(t.bottom-o.top)>=Math.abs(t.top-o.top);if(e.isIntersecting){if(r.current=!0,n)i(!0)}else if(r.current&&(r.current=!1,n))i(!1)})(e[0])},{threshold:qo(),root:t||document,rootMargin:Ko(o)});return n.observe(e),a.current=n,()=>{a.current.unobserve(e),a.current=null}}},[e,t,i,o])}const Qo=.25;function en(e){const{props:t,viewHeight:o,headerHeight:i,isActive:a,verticalSpace:r,stretched:s,transitionType:l,screenTransitionType:d,isSmallSize:u}=e,{side:c,size:p,offset:g,background:v,textColor:y,overlay:f=!0,padding:m}=t.panel||{},x=(0,n.getAppStore)().getState().appContext.isRTL?"left"===c?"-":"":"right"===c?"-":"",I=h.styleUtils.toBackgroundEmotionStyle(null!=v?v:{}),w=parseFloat(r);if(u){const e=!f;return n.css`
      width: 100%;
      background: transparent;
      pointer-events: none;
      position: relative;
      opacity: ${l===n.ScreenTransitionType.Fade?a?"1":"0.5":null};
      min-height: ${d===n.ScreenTransitionType.Cover?`${o}px`:null};
      padding-top: ${d!==n.ScreenTransitionType.Fade&&e?`${Math.round(.33*o)}px`:null};

      &.top-spacing > .panel-content {
        /* margin-top: ${Math.round(.33*o)}px; */
      }

      .panel-content {
        width: 100%;
        ${f?"":I};
        color: ${f?"":y};
        /* margin-top: ${l===n.ScreenTransitionType.Push?"${Math.round(viewHeight * SCREEN_RATIO_IN_SMALL_SIZE)}px":"unset"}; */

        > .layout, > .layout-wrapper > .layout {
          pointer-events: auto;
          ${f?I:""};
          color: ${f?y:""};
          min-height: ${Math.round(o*Qo)}px;
          padding: ${h.styleUtils.toCSSPadding(m)};
        }

        > .layout-wrapper > .column-layout > .trail-container,
        > .column-layout > .trail-container {
          overflow-y: hidden;
        }

        > .layout-wrapper > .placeholder-btn {
          pointer-events: auto;
          ${f?I:""};
        }

        .panel-spacing {
          height: ${Math.round(o*w/100)}px;
        }
      }

      .panel-content-placeholder {
        width: 1px;
        min-height: ${o}px;
      }

      body:not(.design-mode) & {
        min-height: ${d===n.ScreenTransitionType.Cover?"100vh":null};
        min-height: ${d===n.ScreenTransitionType.Cover?"calc(var(--vh) * 100)":null};
        padding-top: ${d!==n.ScreenTransitionType.Fade&&e?"33vh":null};
        padding-top: ${d!==n.ScreenTransitionType.Fade&&e?"calc(var(--vh) * 33)":null};

        > .layout, > .layout-wrapper > .layout {
          min-height: ${Math.round(25)}vh;
          min-height: calc(var(--vh) * ${Math.round(25)});
        }

        .panel-content-placeholder {
          min-height: 100vh;
          min-height: calc(var(--vh) * 100);
        }

        .panel-spacing {
          height: ${w}vh;
          height: calc(var(--vh) * ${w});
        }
      }
    `}return n.css`
    width: 100%;
    background: transparent;
    pointer-events: none;
    display: flex;
    flex-direction: ${"right"===c?"row-reverse":"row"};
    justify-content: ${"center"===c&&f?"center":"flex-start"};
    position: relative;
    opacity: ${l===n.ScreenTransitionType.Fade?a?"1":"0.5":null};

    &.top-spacing > .panel-content {
      /* margin-top: ${Math.round(2*o/3)}px; */
    }

    .panel-content {
      width: ${p};
      transform: ${f&&Math.abs(parseFloat(g))>0?`translateX(${x}${g})`:null};
      flex: 0 auto;
      min-height: ${s?`${o}px`:"unset"};
      ${f?"":I};
      color: ${f?"":y};

      > .layout,
      > .layout-wrapper > .layout {
        pointer-events: auto;
        ${f?I:""};
        color: ${f?y:""};
        min-height: ${Math.round(o*Qo)}px;
        padding: ${h.styleUtils.toCSSPadding(m)};
      }

      > .layout-wrapper > .column-layout > .trail-container,
      > .column-layout > .trail-container {
        overflow-y: hidden;
      }

      > .layout-wrapper > .placeholder-btn {
        pointer-events: auto;
        ${f?I:""};
      }

      .panel-spacing {
        height: ${Math.round(o*w/100)}px;

        &.last-item {
          height: ${s?`${Math.round(o*w/100)}`:o}px;
        }
      }
    }

    .panel-content-placeholder {
      width: 1px;
      min-height: ${s?o:Math.round(o*Qo)}px;
    }

    body:not(.design-mode) & {
      &.top-spacing > .panel-content {
        /* margin-top: 66.7vh; */
      }

      .panel-content {
        min-height: ${s?i>0?`calc(100vh - ${i}px)`:"100vh":"unset"};
        min-height: ${s?i>0?`calc(var(--vh) * 100 - ${i}px)`:"calc(var(--vh) * 100)":"unset"};
        > .layout, > .layout-wrapper > .layout {
          min-height: unset;
        }

        .panel-spacing {
          height: ${w}vh;
          height: calc(var(--vh) * ${w});

          &.last-item {
            height: ${s?w:100}vh;
            height: calc(var(--vh) * ${s?w:100});
          }
        }
      }
      .panel-content-placeholder {
        min-height: ${s?"100":Math.round(25)}vh;
        min-height: calc(var(--vh) * ${s?"100":Math.round(25)});
      }
    }
  `}function tn(e){var t;const{index:o,screenId:i,onInteractionChange:a,onHeightChange:r,viewHeight:s,headerHeight:l,layoutEntry:d,isActive:u,isSmallSize:c,transitionType:p,screenTransitionType:h,triggerType:v,stretched:y,verticalSpace:f="0"}=e,m=n.ReactRedux.useSelector(e=>e.appConfig.screens[i]),{panel:x}=m,I=n.React.useRef(void 0),[w,b]=n.React.useState(!1),S=n.React.useRef(void 0),C=n.React.useCallback(e=>{a(o,e)},[o,a]);n.React.useEffect(()=>(S.current=n.lodash.debounce(r,200),()=>{var e;null===(e=S.current)||void 0===e||e.cancel()}),[r]);const R=n.React.useCallback(({width:e,height:t})=>{var n;null===(n=S.current)||void 0===n||n.call(S,o,t)},[o]);return Zo(I.current,e.refElement,c?n.ScreenTriggerType.Lower:null!=v?v:n.ScreenTriggerType.Bottom,C),n.React.useEffect(()=>{b(!0)},[]),(0,g.jsxs)("div",{className:(0,n.classNames)("screen-side-panel",{"top-spacing":0===o&&((null===(t=m.panel)||void 0===t?void 0:t.overlay)||c)}),"data-screenid":i,"data-index":o,ref:I,css:en({props:m,viewHeight:s,headerHeight:l,isActive:u,verticalSpace:f,stretched:y||null==x,transitionType:p,screenTransitionType:h,isSmallSize:c}),children:[x&&(0,g.jsxs)("div",{className:"panel-content",children:[(0,g.jsx)(d,{layouts:x.layout}),(0,g.jsx)("div",{className:(0,n.classNames)("panel-spacing",{"last-item":e.isLast})})]}),!x&&(0,g.jsx)("div",{className:"panel-content-placeholder"}),(0,g.jsx)(n.ReactResizeDetector,{targetRef:I,handleHeight:!0,onResize:R})]})}var on=l(2927),nn=l.n(on);const an=e=>(0,g.jsx)(Xe,Object.assign({},e,{src:nn()})),rn=(0,Ve.withBuilderTheme)(h.Tooltip);function sn(e){const{rootLayoutId:t,viewHeight:o,headerHeight:i,screenId:a,isActive:r,isAbsolute:s,isLast:l,isSmallSize:d,layoutEntry:u,isDesignMode:c,formatMessage:p,builderTheme:v}=e,y=n.ReactRedux.useSelector(e=>e.appConfig.screens[a]),f=n.ReactRedux.useSelector(e=>{var t,o,n;return null===(n=null===(o=null===(t=e.appRuntimeInfo)||void 0===t?void 0:t.screenPanelStates)||void 0===o?void 0:o[a])||void 0===n||n}),{main:m}=y,{side:x,size:I,overlay:w=!0}=y.panel||{},b=n.React.useRef(void 0),S=n.React.useCallback(()=>{(0,n.getAppStore)().dispatch(n.appActions.screenPanelVisibleChanged(a,!0))},[a]);const C=(0,n.classNames)("screen-main-panel",{"is-active":r,"last-one":l});return(0,g.jsx)(n.PageVisibilityContext.Provider,{value:!s||r,children:(0,g.jsxs)("div",{id:`${t}_screen_${a}`,className:C,css:function(){var e,t,a,r,l,u,c,p;const g=Object.assign(Object.assign({},null!==(t=null===(e=y.main)||void 0===e?void 0:e.background)&&void 0!==t?t:{}),{color:(null===(r=null===(a=y.main)||void 0===a?void 0:a.background)||void 0===r?void 0:r.color)||"var(--sys-color-surface-background)"});if(d){const e=!w&&null!=y.panel,t=e?`${Math.round(.33*o)}px`:`${o}px`,a=e?`${Math.round(33)}`:"100";return n.css`
        pointer-events: none !important;
        display: flex;
        flex-direction: column;
        width: 100%;
        height: ${o}px;

        > .layout {
          ${h.styleUtils.toBackgroundEmotionStyle(g)};
          color: ${null!==(u=null===(l=y.main)||void 0===l?void 0:l.textColor)&&void 0!==u?u:null};
          height: ${t} !important;
          border: none !important;
          pointer-events: auto;
        }

        body:not(.design-mode) & {
          height: ${i>0?`calc(100vh - ${i}px)`:"100vh"};
          height: ${i>0?`calc(var(--vh) * 100 - ${i}px)`:"calc(var(--vh) * 100)"};
          > .layout {
            height: ${a}vh !important;
            height: calc(var(--vh) * ${a}) !important;
          }
        }

        .spacing-area {
          flex: 1;
          background: transparent;
          pointer-events: none;
        }

        .toggle-visible-btn {
          position: absolute;
          bottom: 0;
          right: left;
          pointer-events: auto;
        }
      `}let f="0px",m="0px";"none"!==x&&(w||"right"===x||(f=I),w||"right"!==x||(m=I));const b=v?n.css`
      color: ${v.ref.palette.neutral[1200]};
      background-color: ${v.ref.palette.neutral[500]};
      border-color: ${v.ref.palette.neutral[600]};
      &:hover {
        color: ${v.ref.palette.black};
        background-color: ${v.ref.palette.neutral[600]};
      }
    `:null;return n.css`
      ${h.styleUtils.toBackgroundEmotionStyle(g)};
      color: ${null!==(p=null===(c=y.main)||void 0===c?void 0:c.textColor)&&void 0!==p?p:null};
      left: ${s?f:null};
      right: ${s?m:null};
      margin-left: ${s?null:f};
      margin-right: ${s?null:m};
      pointer-events: auto;
      display: flex;
      flex-direction: column;
      position: relative;

      > .layout {
        height: ${o}px !important;
        background: transparent;
        border: none !important;
      }

      body:not(.design-mode) & {
        > .layout {
          height: ${i>0?`calc(100vh - ${i}px)`:"100vh"} !important;
          height: ${i>0?`calc(var(--vh) * 100 - ${i}px)`:"calc(var(--vh) * 100)"} !important;
        }
      }

      .spacing-area {
        flex: 1;
        background: transparent;
        pointer-events: none;
      }

      .toggle-visible-btn {
        position: absolute;
        bottom: 0;
        right: 0;

        > button {
          ${b};
          svg {
            margin-right: 0;
            margin-left: 0;
          }
        }
      }
    `}(),ref:b,"data-screenid":a,"data-index":e.index,children:[(0,g.jsx)(u,{layouts:m.layout,isInWidget:!0}),(0,g.jsx)("div",{className:"spacing-area"}),c&&!f&&(0,g.jsx)("div",{className:"toggle-visible-btn",onClick:S,"data-testid":"toggleBtn",children:(0,g.jsx)(rn,{placement:"auto",title:p("showInDesignView"),children:(0,g.jsx)(h.Button,{type:"default",size:"sm",className:"rounded-1",children:(0,g.jsx)(an,{size:"m"})})})})]})})}function ln(e,t,o,i,a){return e===n.ScreenTransitionType.Fade?n.css`
      position: sticky;
      height: ${t}px;
      top: 0;

      body:not(.design-mode) & {
        height: ${o>0?`calc(100vh - ${o}px)`:"100vh"};
        height: ${o>0?`calc(var(--vh) * 100 - ${o}px)`:"calc(var(--vh) * 100)"};
        top: ${o>0?`${o}px`:0};
        .layout .exb-drop-area {
          pointer-events: none !important;
        }
      }

      .screen-main-panel {
        position: absolute;
        opacity: 0;
        visibility: hidden;
        z-index: 0;
        transition: ${i?null:"opacity 400ms"};
        top: 0;
        /* height: ${i?"unset":"100% !important"}; */

        .layout .exb-drop-area {
          pointer-events: none;
        }

        &.is-active {
          opacity: 1;
          visibility: visible;
          pointer-events: auto;
          z-index: 1;

          .layout .exb-drop-area {
            pointer-events: auto;
          }
        }
      }
    `:e===n.ScreenTransitionType.Cover?n.css`
      position: sticky;
      height: ${t}px;
      overflow: hidden;
      top: 0;

      body:not(.design-mode) & {
        height: 100%;
        overflow: unset;
        position: relative;

        .screen-main-panel {
          top: ${o>0?`${o}px`:0};
        }
      }

      & > div:first-of-type {
        margin-top: 0 !important;
      }

      .screen-main-panel {
        position: sticky;
        top: 0;
        margin-top: ${1===a?"0 !important":null};

        .spacing-area {
          display: none;
        }
      }
    `:e===n.ScreenTransitionType.Push?n.css`
      position: sticky;
      height: ${t}px;
      overflow: hidden;
      top: 0;

      body:not(.design-mode) & {
        height: auto;
        overflow: unset;

        .screen-main-panel > .layout {
          top: ${o>0?`${o}px`:0};
        }
      }

      .screen-main-panel > .layout {
        position: sticky !important;
        top: 0;
      }
    `:void 0}function dn(e,t,o){return e===n.ScreenTransitionType.Fade?n.css`
      height: calc(100% - ${t}px);
      background: transparent;
      pointer-events: none;

      body:not(.design-mode) & {
        height: calc(100% - 100vh);
        height: calc(100% - var(--vh) * 100);
      }
    `:e===n.ScreenTransitionType.Cover||e===n.ScreenTransitionType.Push?n.css`
      height: calc(100% - ${t}px);
      background: transparent;
      pointer-events: none;
      display: block;

      body:not(.design-mode) & {
        height: calc(100% - 100vh);
        height: calc(100% - var(--vh) * 100);
        display: none;
      }
    `:void 0}function un(e){const{rootLayoutId:t,activeIndex:o,viewHeight:i,headerHeight:a,screens:r,transitionType:s,isSmallSize:l,layoutEntry:d,isDesignMode:u,formatMessage:c,builderTheme:p}=e;return(0,g.jsxs)(n.React.Fragment,{children:[(0,g.jsx)("div",{className:"screen-container",css:ln(s,i,a,l,r.length),children:r.map((e,h)=>(0,g.jsx)(sn,{rootLayoutId:t,index:h,isActive:o===h,screenId:e,viewHeight:i,headerHeight:a,isAbsolute:s===n.ScreenTransitionType.Fade,isLast:h===r.length-1,isSmallSize:l,layoutEntry:d,isDesignMode:u,formatMessage:c,builderTheme:p},e))}),(0,g.jsx)("div",{className:"screen-placeholder",css:dn(s,i)})]})}function cn(e,t){return n.css`
    position: relative;
    width: 100%;

    .main-panels {
      position: absolute;
      left: 0;
      right: 0;
      top: 0;
      bottom: 0;
      pointer-events: none;
      z-index: 0;
    }

    .side-panels {
      position: relative;
      z-index: 1;
      pointer-events: none;

      > div:first-of-type > div.panel-content {
        padding-top: ${Math.round(33)}vh;
        padding-top: calc(var(--vh) * ${Math.round(33)});
      }

      /* > div:nth-last-of-type(2) {
        min-height: 100vh;
      } */
    }

    &.small-size .main-panels {
      z-index: ${t?0:1};
    }

    &.small-size .side-panels {
      z-index: ${t?1:0};
    }

    &.print-preview {
      .screen-container {
        height: auto;
        position: relative;

        .screen-main-panel {
          position: relative;
          opacity: 1 !important;
        }
      }
      .screen-side-panel {
        min-height: calc(var(--vh) * 100);
        opacity: 1 !important;
        .panel-spacing {
          display: none;
        }
      }
      .screen-placeholder {
        display: none;
      }
    }
  `}function pn(e){var t;const{layoutId:o,layoutItemId:i,layoutItem:a}=e,{screenGroupId:r}=a,l=n.ReactRedux.useSelector(e=>e.appConfig.screenGroups[a.screenGroupId]),d=n.ReactRedux.useSelector(e=>{var t,o;return null!==(o=null===(t=e.appRuntimeInfo)||void 0===t?void 0:t.isPrintPreview)&&void 0!==o&&o}),u=n.ReactRedux.useSelector(e=>e.appConfig.screenGroups[a.screenGroupId].screens.some(t=>null!=e.appConfig.screens[t].panel)),c=n.ReactRedux.useSelector(e=>e.browserSizeMode),{pageId:p}=n.React.useContext(s),h=n.ReactRedux.useSelector(e=>{const t=e.appConfig.pages[p];if(null==t?void 0:t.header){const t=e.appConfig.header;if(null==t?void 0:t.sticky){const o=e.browserSizeMode,n=e.appConfig.mainSizeMode,i=t.height[o]||t.height[n]||75;return parseInt(i,10)}}return 0}),{screens:v,stretchPanel:y=!0,triggerType:f=n.ScreenTriggerType.Bottom,verticalSpace:m="0",panelTransitionType:x=n.ScreenTransitionType.Push}=l;let I=d?null:null!==(t=l.transitionType)&&void 0!==t?t:n.ScreenTransitionType.Fade;d||c!==n.BrowserSizeMode.Small||u||(I=n.ScreenTransitionType.Cover);const w=n.ReactRedux.useSelector(e=>{var t;return null===(t=e.appRuntimeInfo.screenGroupNavInfos)||void 0===t?void 0:t[r]}),b=n.React.useRef(void 0),S=n.React.useRef(void 0),C=n.React.useRef(void 0),R=n.React.useRef(void 0),[T,M]=n.React.useState(0),j=n.React.useMemo(()=>{var e,t,o;if(c!==n.BrowserSizeMode.Small)return!1;const i=(0,n.getAppStore)().getState().appConfig,a=null===(t=null===(e=i.screenGroups)||void 0===e?void 0:e[r])||void 0===t?void 0:t.screens;if(null==a?void 0:a[T]){return null===(o=i.screens[a[T]].panel)||void 0===o?void 0:o.overlay}return!1},[r,T,c]);n.React.useEffect(()=>{null!=(null==w?void 0:w.activeIndex)&&w.activeIndex!==T&&M(w.activeIndex)},[w,T]);const L=n.React.useCallback((e,t)=>{t&&e!==T?(0,n.getAppStore)().dispatch(n.appActions.screenGroupNavInfoChanged(r,e,!1)):!t&&e>0&&(0,n.getAppStore)().dispatch(n.appActions.screenGroupNavInfoChanged(r,e-1,!1))},[T,r]),$=n.React.useCallback(()=>{if(!C.current)return;const e=C.current.children[0],t=C.current.children[1],o=t.childElementCount;for(let n=0;n<o;n++){const o=t.children[n],i=o.getAttribute("data-screenid"),a=e.querySelector(`[data-screenid="${i}"]`);a&&(a.style.height=d?`${o.clientHeight}px`:null)}e.style.height=`${t.clientHeight}px`},[d]),P=n.React.useMemo(()=>n.lodash.debounce($,200),[$]),z=n.React.useCallback((e,t)=>{if(!C.current)return;const o=C.current.children[0],i=C.current.children[1];if(I!==n.ScreenTransitionType.Fade)if(I!==n.ScreenTransitionType.Cover){if(I===n.ScreenTransitionType.Push){const t=o.querySelector(`div.screen-main-panel[data-index="${e}"]`),n=i.querySelector(`div.screen-side-panel[data-index="${e}"]`);t.style.height=`${n.clientHeight}px`,o.style.height=`${i.clientHeight}px`}}else!function(e,t,o){const i=e.querySelectorAll("div.screen-main-panel"),a=t.querySelectorAll("div.screen-side-panel"),r=i.length;for(let e=1;e<r;e++){const t=i.item(e),o=i.item(e-1),n=a.item(e-1);t.style.marginTop=n.clientHeight-o.clientHeight+"px"}o!==n.BrowserSizeMode.Small&&(e.style.height=`${t.clientHeight}px`)}(o,i,c);else o.style.height=`${i.clientHeight}px`},[c,I]),k=n.React.useMemo(()=>{const{a11yLabel:e,a11yLandmark:t,addToA11ySkip:o,label:i}=l;return(0,n.getA11yProps)(r,i,e,t,o)},[l,r]);return v.length>0?(0,g.jsx)("div",{className:(0,n.classNames)("flow-layout-item",{"print-preview":d,"small-size":c===n.BrowserSizeMode.Small}),css:cn(0,j),"data-layoutitemid":i,"data-layoutid":o,ref:b,children:(0,g.jsxs)("div",Object.assign({className:"screen-group","data-screengroupid":r,ref:C},k,{children:[(0,g.jsx)("div",{className:"main-panels",ref:R,children:(0,g.jsx)(un,{rootLayoutId:o,activeIndex:T,screens:v,transitionType:I,layoutEntry:ct,headerHeight:h,isSmallSize:c===n.BrowserSizeMode.Small})}),(0,g.jsxs)("div",{className:"side-panels",ref:S,children:[v.map((e,t)=>(0,g.jsx)(tn,{index:t,isLast:t===v.length-1,screenId:e,refElement:null,layoutEntry:ct,isActive:t===T,stretched:y,triggerType:f,verticalSpace:m,transitionType:x,screenTransitionType:I,onHeightChange:z,onInteractionChange:L,isSmallSize:c===n.BrowserSizeMode.Small,headerHeight:h},e)),(0,g.jsx)(n.ReactResizeDetector,{targetRef:S,handleHeight:!0,onResize:P})]})]}))}):null}class gn extends n.React.PureComponent{constructor(e){super(e),this.ref=n.React.createRef();const t=n.ExtensionManager.getInstance().getExtensions(`${n.extensionSpec.ExtensionPoints.LayoutTransformer}`);if(t&&t.length>0){const e=t.find(e=>e.layoutType===this.props.layout.type);this.layoutTransform=null==e?void 0:e.transformLayout}}_createItem(e,t,o){var i;const{layout:a}=this.props;return(null==e?void 0:e.isPending)?null:e.type===n.LayoutItemType.ScreenGroup?(0,g.jsx)(pn,{itemIndex:t,layoutId:a.id,layoutItemId:e.id,layoutItem:e},`${e.id}_${t}`):(null===(i=e.setting)||void 0===i?void 0:i.isFloating)?(0,g.jsx)(Jo,{index:t,gutter:o.gutter,layoutId:a.id,layoutItemId:e.id,layoutItem:e},e.id):(0,g.jsx)(Yo,{index:t,gutter:o.gutter,layoutId:a.id,layoutItemId:e.id,parentRef:{current:document.body},layoutItem:e},e.id)}render(){const{layout:e,className:t,style:o,layouts:i,browserSizeMode:a}=this.props;if(!e)return null;let r=e;if(i[a]!==e.id&&this.layoutTransform){let t;Object.keys(i).some(o=>i[o]===e.id&&(t=o,!0)),r=this.layoutTransform(e,t,a)}const s=r.order||[],l=n.lodash.assign({},Uo,r.setting),d=Object.assign(Object.assign(Object.assign({},o),h.styleUtils.toCSSStyle(l.style)),{position:"relative"}),u=(0,n.classNames)("layout flow-layout w-100",t);return(0,g.jsx)("div",{ref:this.ref,className:u,style:d,"data-layoutid":e.id,children:(0,g.jsx)("div",{"data-layoutid":r.id,className:"trail-container d-flex flex-column align-items-center",css:n.css`
            width: 100%;
          `,children:s.map((e,t)=>this._createItem(r.content[e],t,l))})})}}const hn=n.ReactRedux.connect(ae)(gn);var vn=l(8972),yn=l(9895);Object.defineProperty,Object.getOwnPropertyNames,Object.getOwnPropertySymbols,Object.getOwnPropertyDescriptor,Object.getPrototypeOf,Object.prototype;var fn=Symbol.for("react-redux-context"),mn="undefined"!=typeof globalThis?globalThis:{};function xn(){if(!vn.createContext)return{};const e=mn[fn]??=new Map;let t=e.get(vn.createContext);return t||(t=vn.createContext(null),e.set(vn.createContext,t)),t}var In=xn();function wn(e=In){return function(){return vn.useContext(e)}}var bn=wn();var Sn=(e,t)=>e===t;function Cn(e=In){const t=e===In?bn:wn(e),o=(e,o={})=>{const{equalityFn:n=Sn}="function"==typeof o?{equalityFn:o}:o;const i=t(),{store:a,subscription:r,getServerState:s}=i,l=(vn.useRef(!0),vn.useCallback({[e.name]:t=>e(t)}[e.name],[e])),d=(0,yn.useSyncExternalStoreWithSelector)(r.addNestedSub,a.getState,s||a.getState,l,n);return vn.useDebugValue(d),d};return Object.assign(o,{withTypes:()=>o}),o}var Rn=Cn();function Tn(e,t,o){var i;const a=Object.keys(null!==(i=e.controllerPanels)&&void 0!==i?i:{}).filter(i=>{const a=P(e,i,n.LayoutItemType.Widget,o);return null!=a&&(a.type!==n.ContainerType.Page||a.id===t)});return a.sort(),a.join(",")}function Mn(e){if(null==e)return null;const{position:t,offsetX:o=0,offsetY:i=0}=e;let a;return e.widthMode!==y.Stretch&&(0!==o&&(a=`translateX(${o}px)`),t!==n.FixedPosition.TopCenter&&t!==n.FixedPosition.MiddleCenter&&t!==n.FixedPosition.BottomCenter||(a=null!=a?`${a} translateX(-50%)`:"translateX(-50%)")),e.heightMode!==y.Stretch&&(0!==i&&(a=null!=a?`${a} translateY(${i}px)`:`translateY(${i}px)`),t!==n.FixedPosition.MiddleLeft&&t!==n.FixedPosition.MiddleCenter&&t!==n.FixedPosition.MiddleRight||(a=null!=a?`${a} translateY(-50%)`:"translateY(-50%)")),a}function jn(e){let t,o,i;switch(null==e?void 0:e.position){case n.FixedPosition.TopLeft:t=n.css`top: 0; left: 0; bottom: auto; right: auto;`;break;case n.FixedPosition.TopRight:t=n.css`top: 0; left: auto; bottom: auto; right: 0;`;break;case n.FixedPosition.BottomLeft:t=n.css`top: auto; left: 0; bottom: 0; right: auto;`;break;case n.FixedPosition.BottomRight:t=n.css`top: auto; left: auto; bottom: 0; right: 0;`;break;case n.FixedPosition.TopCenter:t=n.css`top: 0; left: 50%; bottom: auto; right: auto;`;break;case n.FixedPosition.BottomCenter:t=n.css`top: auto; left: 50%; bottom: 0; right: auto;`;break;case n.FixedPosition.MiddleLeft:t=n.css`top: 50%; left: 0; bottom: auto; right: auto;`;break;case n.FixedPosition.MiddleRight:t=n.css`top: 50%; left: auto; bottom: auto; right: 0;`;break;case n.FixedPosition.MiddleCenter:t=n.css`top: 50%; left: 50%; bottom: auto; right: auto;`;break;default:t=n.css`top: 0; left: 0; bottom: auto; right: auto;`}return e.widthMode===y.Stretch&&(o=n.css`width:auto;left:${e.left};right:${e.right};`),e.heightMode===y.Stretch&&(i=n.css`height:auto;top:${e.top};bottom:${e.bottom};`),n.css`
    position: fixed;
    ${t}
    width: ${null==e?void 0:e.width};
    height: ${null==e?void 0:e.height};
    ${o};
    ${i}
    overflow: visible;
    z-index: 2;
  `}const Ln=(e,t,o)=>n.React.useCallback(i=>{if(!e)return;const a=i.key,r=i.shiftKey;if("Tab"===a)if(r){const t=(0,h.getFocusableElements)(e).filter(e=>{var t,n;return!(null===(n=null===(t=null==e?void 0:e.classList)||void 0===t?void 0:t.contains)||void 0===n?void 0:n.call(t,o))});if(!t||0===t.length)return;(0,n.focusElementInKeyboardMode)(t[t.length-1],!0)}else{const o=e.querySelector(`.${t}`);(0,n.focusElementInKeyboardMode)(o,!0)}},[e,t,o]);var $n=l(3700),Pn=l.n($n);const zn=n.css`
  position: relative;
  display: flex;
  background-color: var(--ref-palette-white);
  box-shadow: 0px 0px 10px 1px rgba(0, 0, 0, 0.2);
  border-radius: var(--sys-shape-2);
  overflow: hidden;
  .panel-header {
    > .actions > .action-collapse {
      svg {
        transition: transform 0.3s ease-in-out;
      }
      &.collapsed svg {
        transform: rotate(180deg);
      }
    }
  }
  .panel-content {
    position: relative;
    overflow: hidden;

    .widget-content {
      z-index: 0;
    }

    .widget-mask {
      position: absolute;
      background: transparent;
      left: 0;
      right: 0;
      top: 0;
      bottom: 0;
      z-index: 1;
    }
  }
`;function kn(e){const{layoutId:t,layoutItemId:o,controllerId:i,minimized:a,onClose:r,onToggle:s}=e,[l,d]=n.React.useState(!1),u=n.React.useRef(void 0),c=n.hooks.useLatest(r),p=n.hooks.useLatest(s),[v,y]=n.React.useState(),f=n.hooks.useTranslation(),m=n.ReactRedux.useSelector(e=>e.appConfig.layouts[t].content[o].widgetId),x=n.ReactRedux.useSelector(e=>{var t;const o=null===(t=e.widgetsRuntimeInfo)||void 0===t?void 0:t[m];return(null==o?void 0:o.state)===n.WidgetState.Opened}),I=n.ReactRedux.useSelector(e=>{const t=e.appConfig.widgets[m];return null==t?void 0:t.label},n.ReactRedux.shallowEqual),w=n.ReactRedux.useSelector(e=>{var t;return(null===(t=e.appConfig.widgets[i])||void 0===t?void 0:t.a11yHeadingTag)||"div"}),b=n.ReactRedux.useSelector(e=>{var t;const o=e.widgetsRuntimeInfo[m];return null!==(t=null==o?void 0:o.isClassLoaded)&&void 0!==t&&t}),S=n.ReactRedux.useSelector(e=>e.appConfig.controllerPanels[i].effect),C=n.hooks.usePrevious(x),R=n.React.useMemo(()=>(0,n.prepareLocalVariants)(`${t}_${o}`,null,null,S,null,null),[S,t,o]),T=n.React.useCallback(e=>{c.current(e,m);const t=document.querySelector(`.widget-controller .avatar-card[data-widgetid='${m}'] button`);if(t)(0,n.focusElementInKeyboardMode)(t);else{const e=document.querySelector(`[data-widgetid='${i}'] .popup-more-button button`);(0,n.focusElementInKeyboardMode)(e)}},[c,m,i]),M=n.ReactRedux.useSelector(e=>{var t;return null===(t=e.widgetsState[m])||void 0===t?void 0:t.autoFocus});(0,h.useTrapFocusBySelector)(u,!0,M,".first-node",a?".action-close":".last-virtual-node",l&&x),n.React.useEffect(()=>{x&&!l&&(d(!0),n.WidgetManager.getInstance().loadWidgetClass(m).catch(e=>{console.log(e)}))},[x,m,l]),n.React.useEffect(()=>{x&&!C&&R&&y("hide")},[x,C,R]);let j;l&&b&&(j=n.WidgetManager.getInstance().getWidgetClass(m));const L=Ln(u.current,"first-node","last-virtual-node"),$=n.React.useMemo(()=>[{name:"collapse",className:a?"first-node action-collapse collapsed":"first-node action-collapse",label:f(a?"expand":"collapse"),icon:Pn(),onClick:p.current},{name:"close",className:"action-close",label:f("close"),icon:Jt(),onClick:T}],[T,a,p,f]);return(0,g.jsxs)(n.motion.div,{id:`${t}_${o}`,role:"dialog","aria-label":I,className:(0,n.classNames)("controller-panel flex-column w-100 h-100",{"d-none":!l||!x}),css:zn,ref:u,animate:v,onAnimationComplete:()=>{if(null==v?void 0:v.endsWith("hide")){const e=v.replace("hide","show");y(e)}else y("visible")},variants:R,children:[(0,g.jsx)(h.PanelHeader,{level:2,type:"primary",title:(0,g.jsx)(h.Typography,{variant:"title2",component:w,className:"title text-truncate mr-2 my-0",title:I,children:I}),actions:$,moveable:!1}),(0,g.jsxs)(h.Surface,{level:"paper",variant:"flat",className:"panel-content d-flex flex-grow-1",children:[!b&&(0,g.jsx)(h.Loading,{type:h.LoadingType.Donut}),j&&(0,g.jsx)("div",{className:"w-100 h-100 widget-content p-1",children:(0,g.jsx)(n.ErrorBoundary,{children:(0,g.jsx)(j,{widgetId:m,layoutId:t,layoutItemId:o})})}),(0,g.jsx)("div",{className:"sr-only last-virtual-node",tabIndex:0,onKeyUp:L})]})]})}const On=n.css`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100vh;
  transform: translateZ(0);
  z-index: 2;
  pointer-events: none;
  & > .panel-container {
    pointer-events: auto;
  }
`;function An(e){const{children:t}=e,o=n.React.useRef(null),{shouldWrapViewport:i,assistantDockSide:a}=n.ReactRedux.useSelector(e=>{var t,o,i,a;const r=e.appConfig.assistant,s=null==r?void 0:r.displayConfig;return{shouldWrapViewport:null!==(t=null==r?void 0:r.enableAiAssistant)&&void 0!==t&&t,assistantDockSide:e.browserSizeMode===n.BrowserSizeMode.Large&&(null===(o=e.appRuntimeInfo)||void 0===o?void 0:o.isAssistantPanelOpen)&&!(null==s?void 0:s.overlay)?null!==(a=null===(i=null==s?void 0:s.panel)||void 0===i?void 0:i.dockSide)&&void 0!==a?a:"right":void 0}},n.ReactRedux.shallowEqual);return n.React.useLayoutEffect(()=>{const e=o.current,t=document.querySelector(".page-renderer");if(!i||!e||!t)return;const n=()=>{const o=t.getBoundingClientRect();e.style.left=`${o.left+t.clientLeft}px`,e.style.width=`${t.clientWidth}px`};n();const a=new ResizeObserver(n);return a.observe(t),()=>{a.disconnect()}},[a,i]),i?(0,g.jsx)("div",{className:"controller-panel-viewport",ref:o,css:On,children:t}):(0,g.jsx)(n.React.Fragment,{children:t})}const En=e=>{const{children:t}=e,o=(0,h.useFullscreenElement)();return o?n.ReactDOM.createPortal(t,o):t};function Nn(e){const{controllerId:t}=e,[o,i]=n.React.useState(!1),a=n.ReactRedux.useSelector(e=>{const o=e.appConfig.widgets[t],i=o.manifest.layouts[0].name,a=o.layouts[i];return n.appConfigUtils.getLayoutIdInSizeMode(a,e.browserSizeMode,e.appConfig.mainSizeMode)}),r=n.ReactRedux.useSelector(e=>{var t;const o=e.appConfig.layouts[a];if(!o)return"";const n=e.appConfig.widgets,i=Object.keys(null!==(t=o.content)&&void 0!==t?t:{}).filter(e=>{const t=o.content[e],i=n[null==t?void 0:t.widgetId];return null!=(null==t?void 0:t.widgetId)&&!t.isPending&&!["offPanel","inController"].includes(null==i?void 0:i.inControllerUx)});return i.sort(),i.join(",")}),s=n.ReactRedux.useSelector(e=>{var t,o;const i=e.appConfig.widgets,r=Object.keys(null!==(t=e.widgetsRuntimeInfo)&&void 0!==t?t:{}).filter(t=>{var o;return e.widgetsRuntimeInfo[t].state===n.WidgetState.Opened&&!["offPanel","inController"].includes(null===(o=i[t])||void 0===o?void 0:o.inControllerUx)}),s=e.appConfig.layouts[a];return Object.keys(null!==(o=s.content)&&void 0!==o?o:{}).some(e=>{const t=s.content[e];return null!=(null==t?void 0:t.widgetId)&&!t.isPending&&r.includes(t.widgetId)})}),l=n.React.useMemo(()=>r.split(",").filter(e=>""!==e),[r]),d=n.ReactRedux.useSelector(e=>e.appConfig.controllerPanels[t]),u=n.React.useCallback((e,t)=>{e.stopPropagation(),(0,n.getAppStore)().dispatch(n.appActions.closeWidget(t))},[]),c=n.React.useCallback(()=>{i(!o)},[o]),p=n.React.useMemo(()=>n.css`
    ${jn(d)}
    height: ${o?"36px":null==d?void 0:d.height};
    transition: height 0.3s ease-in-out;
    transform: ${Mn(d)}
  `,[d,o]);return 0===l.length?null:(0,g.jsx)(En,{children:(0,g.jsx)(An,{children:(0,g.jsx)("div",{className:(0,n.classNames)("panel-container",{"d-none":!s}),css:p,children:(0,g.jsx)(n.React.Fragment,{children:l.map(e=>(0,g.jsx)(kn,{controllerId:t,layoutId:a,layoutItemId:e,minimized:o,onToggle:c,onClose:u},e))})})})})}function Bn(e){const{pageId:t}=e,o=n.ReactRedux.useSelector(e=>Tn(e.appConfig,t,e.browserSizeMode)),i=n.React.useMemo(()=>o.split(",").filter(e=>""!==e),[o]);return(0,g.jsx)(n.React.Fragment,{children:i.map(e=>(0,g.jsx)(Nn,{controllerId:e},e))})}function Fn(e){const{pageJson:t,visible:o,pageContext:i,browserSizeMode:a,isPrintPreview:r,headerFooterHeight:l}=e,[d,u]=n.React.useState(null),c=n.React.useRef(!1),p=t.layout,h=n.hooks.usePrevious(o),v=n.React.useMemo(()=>function(e,t){if(e){const o=(0,n.getAppStore)().getState().appConfig,i=e.layout[o.mainSizeMode],a=o.layouts[i];if((null==a?void 0:a.type)===n.LayoutType.GridLayout)return t>0?`calc(100% - ${t}px)`:"100%"}return"auto"}(t,l),[l]),y=!r&&t.oneByOneEffect&&t.oneByOneEffect.type!==n.AnimationType.None?t.oneByOneEffect:null,[f,m]=n.React.useMemo(()=>[(0,n.prepareOneByOneVariants)(y),(0,n.prepareOneByOneTransition)(y)],[y]);n.React.useEffect(()=>{u("hide")},[]);const x=t.a11yLandmark,I=t.label,w=Rn(e=>{var t;return null===(t=e.appConfig.attributes)||void 0===t?void 0:t.enableA11yForWidgetSettings}),b=n.React.useMemo(()=>w&&x?{role:x,"aria-label":I,tabIndex:-1}:{},[w,x,I]);let S;n.React.useEffect(()=>{var e;if(o&&p){const t=(0,n.getAppStore)().getState().appConfig,o=p[t.mainSizeMode],i=null===(e=t.layouts[o])||void 0===e?void 0:e.type,a=document.getElementsByTagName("html")[0];i===n.LayoutType.FlowLayout?a.classList.add("scrollable"):a.classList.remove("scrollable")}},[o,p]),n.React.useEffect(()=>{null!=h&&h!==o&&u(o?"show":"hide")},[o,h]),t.mode!==n.PageMode.FitWindow&&t.maxWidth>0&&(S=t.maxWidth);const C=n.React.useMemo(()=>{const e=(0,n.getAppStore)().getState();let o;return t.layout&&(o=n.appConfigUtils.getLayoutIdInSizeMode(t.layout,a,e.appConfig.mainSizeMode)),Object.assign(Object.assign({},i),{maxWidth:S,viewOnly:!0,rootLayoutId:o,pageId:t.id})},[i,S,t.id,t.layout,a]),R=n.React.useMemo(()=>({show:{opacity:1,transition:m},hide:{opacity:1,transition:{type:"tween",duration:0}}}),[m]);if(p)return(0,g.jsx)(n.motion.div,Object.assign({id:t.id,"data-pageid":t.id,className:"page jimu-outline-inside"},b,{css:n.css`
        display: ${o?"flex":"none"};
        background-color: ${t.bodyBackgroundColor||"var(--sys-color-surface-background)"};
        color: ${t.bodyTextColor||"var(--sys-color-surface-background-text)"};
        height: ${v};
        flex: 1 0 auto;
        z-index: 1;
      `,initial:c.current?void 0:"hide",animate:d,onAnimationComplete:()=>{o&&"hide"===d?(u("show"),c.current=!0):(null==d?void 0:d.endsWith("show"))&&u(null)},variants:R,children:(0,g.jsx)(n.AnimationContext.Provider,{value:{variants:f||n.DEFAULT_VARIANTS,oid:C.rootLayoutId},children:(0,g.jsx)(s.Provider,{value:C,children:(0,g.jsxs)(n.PageVisibilityContext.Provider,{value:o,children:[(0,g.jsx)(ct,{layouts:p,className:"w-100 flex-grow-1",css:n.css`
                margin: 0 auto;
                background-color: transparent;
                z-index: 0;
              `}),a!==n.BrowserSizeMode.Small&&(0,g.jsx)(Bn,{pageId:t.id})]})},t.id)})}))}function Hn(e){const{headerJson:t,browserSizeMode:o,theme:i,mainSizeMode:a,pageContext:r,showClassification:l,onHeightChange:d}=e,u=n.hooks.useTranslation(h.defaultMessages),c=t.height[o]||t.height[a]||50,p=t.layout;let v;t.backgroundIMage&&("string"==typeof t.backgroundIMage?v=t.backgroundIMage:"object"==typeof t.backgroundIMage&&(v=t.backgroundIMage.url)),v=n.appConfigUtils.processResourceUrl(v),n.hooks.useEffectOnce(()=>{d(parseInt(c))});const y=t.sticky&&!l,f=n.css`
    display: flex;
    position: ${y?"sticky":"relative"};
    z-index: ${y?2:"0"};
    top: 0;
    width: 100%;
    min-height: ${Math.round(parseFloat(c))}px;
    height: auto;
    overflow: hidden;
    background-color: ${t.backgroundColor||i.sys.color.surface.header||"transparent"};
    background-image: ${v};
    background-position: ${t.backgroundPosition};
    color: ${t.textColor||i.sys.color.surface.headerText};
    flex: 0 0 auto;
  `,m=n.React.useMemo(()=>Object.assign(Object.assign({},r),{viewOnly:!0}),[r]);return(0,g.jsx)(s.Provider,{value:m,children:(0,g.jsx)(n.PageVisibilityContext.Provider,{value:!0,children:(0,g.jsx)("header",{className:"header jimu-outline-inside",css:f,id:`${n.WIDGET_PREFIX_FOR_A11Y_SKIP}${p[o]}`,tabIndex:-1,"aria-label":u("header"),children:(0,g.jsx)(ct,{layouts:p,className:"w-100 flex-grow-1"})})})})}function Wn(e){const{footerJson:t,browserSizeMode:o,theme:i,mainSizeMode:a,pageContext:r,onHeightChange:l}=e,d=n.hooks.useTranslation(h.defaultMessages),u=t.height[o]||t.height[a]||50,c=t.layout;let p;t.backgroundIMage&&("string"==typeof t.backgroundIMage?p=t.backgroundIMage:"object"==typeof t.backgroundIMage&&(p=t.backgroundIMage.url)),p=n.appConfigUtils.processResourceUrl(p),n.hooks.useEffectOnce(()=>{l(parseInt(u))});const v=n.css`
    display: flex;
    width: 100%;
    height: ${Math.round(parseFloat(u))}px;
    flex-shrink: 0;
    overflow: hidden;
    background-color: ${t.backgroundColor||(null==i?void 0:i.sys.color.surface.footer)||"transparent"};
    background-image: ${p};
    background-position: ${t.backgroundPosition};
    color: ${t.textColor||(null==i?void 0:i.sys.color.surface.footerText)};
    z-index: 0;
  `,y=n.React.useMemo(()=>Object.assign(Object.assign({},r),{viewOnly:!0}),[r]);return(0,g.jsx)(s.Provider,{value:y,children:(0,g.jsx)(n.PageVisibilityContext.Provider,{value:!0,children:(0,g.jsx)("footer",{className:"footer jimu-outline-inside",css:v,id:`${n.WIDGET_PREFIX_FOR_A11Y_SKIP}${c[o]}`,tabIndex:-1,"aria-label":d("footer"),children:(0,g.jsx)(ct,{layouts:c,className:"w-100 flex-grow-1"})})})})}const Dn=n.css`
  display: flex;
  height: 100%;
  width: 100%;
  background: var(--ref-palette-neutral-1100);

  .jimu-btn {
    padding-left: 2rem;
    padding-right: 2rem;
  }

  .label {
    white-space: nowrap;
  }

  @media print {
    & {
      display: none;
    }
  }
`;function Un(){const e=n.i18n.getIntl(),t=n.React.useRef(void 0);n.React.useEffect(()=>{(0,n.focusElementInKeyboardMode)(t.current)},[]);const o=n.React.useCallback(t=>e.formatMessage({id:t}),[e]),i=n.hooks.useEventCallback(()=>{n.jimuHistory.changeQueryObject({print_preview:null}),(0,n.getAppStore)().dispatch(n.appActions.quitPrintPreview())}),a=n.hooks.useEventCallback(()=>{window.print()});return(0,g.jsxs)("div",{className:"print-preview-tool shadow-3",css:Dn,children:[(0,g.jsx)("div",{className:"d-flex justify-content-center align-items-center flex-grow-1",children:(0,g.jsx)(h.Button,{ref:t,"aria-label":o("printCurrentPage"),type:"primary",onClick:a,children:o("printCurrentPage")})}),(0,g.jsx)(h.Button,{className:"ml-auto",icon:!0,type:"tertiary","aria-label":o("close"),onClick:i,children:(0,g.jsx)(qt,{color:"var(--ref-palette-white)"})})]})}var Vn=function(e,t){var o={};for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&t.indexOf(n)<0&&(o[n]=e[n]);if(null!=e&&"function"==typeof Object.getOwnPropertySymbols){var i=0;for(n=Object.getOwnPropertySymbols(e);i<n.length;i++)t.indexOf(n[i])<0&&Object.prototype.propertyIsEnumerable.call(e,n[i])&&(o[n[i]]=e[n[i]])}return o};function Gn(e){const{showClassification:t}=e,o=Vn(e,["showClassification"]),i=n.ReactRedux.useSelector(e=>e.appInfo.id),[a,r]=n.React.useState(null);return n.React.useEffect(()=>{t&&!a&&(0,n.loadArcGISJSAPIModule)("esri/kernel").then(e=>{e&&n.moduleLoader.loadModule("jimu-ui/advanced/portal-components").then(r)}).catch(e=>{console.error("loadArcGISJSAPIModule error",e)})},[t]),(null==a?void 0:a.ClassificationBanner)&&(0,g.jsx)(a.ClassificationBanner,Object.assign({portalItemId:i},o))}const _n=Ve.styled.div(()=>"\n    position: sticky;\n    top: 0;\n    z-index: 2;\n  ");function Xn(e){const{headerJson:t,showClassification:o,classification:i,children:a}=e;return o?(0,g.jsxs)(n.React.Fragment,{children:[(0,g.jsxs)(_n,{className:"sticky-header-wrapper w-100",children:[(0,g.jsx)(Gn,{showClassification:o,position:"top",needSticky:!1,classification:i}),(null==t?void 0:t.sticky)&&a]}),!(null==t?void 0:t.sticky)&&a]}):a}st(n.LayoutType.FixedLayout,zt),st(n.LayoutType.FlowLayout,hn),st(n.LayoutType.GridLayout,po),st(n.LayoutType.ColumnLayout,Nt),st(n.LayoutType.AccordionLayout,$o),st(n.LayoutType.FlexRowLayout,Ao);class Yn extends n.React.PureComponent{constructor(e){super(e),this.updateHeaderHeight=e=>{this.setState({headerHeight:e})},this.updateFooterHeight=e=>{this.setState({footerHeight:e})},this.isMac=()=>{var e,t;return"macOS"===(null===(t=null===(e=window.jimuUA)||void 0===e?void 0:e.os)||void 0===t?void 0:t.name)},this.handlePrintEvent=e=>{(0,n.getAppStore)().dispatch(n.appActions.activePrintPreview()),n.jimuHistory.changeQueryObject({print_preview:String(!0)}),e.cancelBubble=!0,e.preventDefault(),e.stopImmediatePropagation()},this.state={headerHeight:0,footerHeight:0},n.ExtensionManager.getInstance().registerExtension({epName:n.extensionSpec.ExtensionPoints.LayoutTransformer,extension:new Bo}),n.ExtensionManager.getInstance().registerExtension({epName:n.extensionSpec.ExtensionPoints.LayoutTransformer,extension:new Ho}),n.ExtensionManager.getInstance().registerExtension({epName:n.extensionSpec.ExtensionPoints.LayoutTransformer,extension:new Do}),this.pageContext={theme:this.props.theme},window.jimuConfig.isBuilder||(this.isMac()?this.keyBindings={"command+keyp":this.handlePrintEvent}:this.keyBindings={"ctrl+keyp":this.handlePrintEvent})}componentDidUpdate(e){var t,o;if(qn(e.pageStatus)!==qn(this.props.pageStatus)){const e=(0,n.getAppStore)().getState(),i=null===(o=null===(t=e.appConfig)||void 0===t?void 0:t.assistant)||void 0===o?void 0:o.displayConfig;if(e.browserSizeMode===n.BrowserSizeMode.Large&&i&&!i.overlay)return void(this.pageRef.scrollTop=0);document.getElementsByTagName("html")[0].scrollTop=0}}render(){const{pageStatus:e,pages:t,theme:o,isPrintPreview:i,headerVisible:a,footerVisible:r,header:s,showClassification:l}=this.props,d=qn(e);if(!d||!(null==t?void 0:t[d]))return null;let u="100%";const c=t[d]||{};c&&!isNaN(+c.width)&&(u=+c.width+"px");const p=n.css`
      width: ${u};
      margin: 0 auto;
      min-height: 100%;
      overflow: auto;
      position: relative;
      z-index: 0;
      height: 100%;
      background-color: ${c&&c.backgroundColor};

      html.scrollable & {
        height: auto;
        overflow: unset;
        min-height: 100vh;
      }
    `;return(0,g.jsxs)("div",{className:"page-renderer d-flex flex-column align-items-center",css:p,ref:e=>{this.pageRef=e},"data-testid":"pageRenderer",children:[i&&(0,g.jsx)(h.Modal,{isOpen:!0,css:n.css`
            max-width: 100% !important;
            margin: 0 !important;

            .modal-body.print-preview-content {
              height: 64px;
              position: fixed;
              top: 0;
              left: 0;
              right: 0;
              padding: 0;
            }
          `,backdrop:!1,children:(0,g.jsx)(h.ModalBody,{className:"print-preview-content",children:(0,g.jsx)(Un,{})})}),this.renderDialog(),(0,g.jsx)(Xn,{headerJson:s,showClassification:l,children:a&&this.renderHeader()}),Object.keys(e).map(e=>this.renderPageBody(e,o)),r&&this.renderFooter(),l&&(0,g.jsx)(Gn,{showClassification:l,position:"bottom"}),(0,g.jsx)(n.Keyboard,{bindings:this.keyBindings})]})}renderHeader(){if(!this.props.header)return null;const{header:e,browserSizeMode:t,theme:o,mainSizeMode:n,showClassification:i}=this.props;return(0,g.jsx)(Hn,{headerJson:e,pageContext:this.pageContext,browserSizeMode:t,mainSizeMode:n,theme:o,showClassification:i,onHeightChange:this.updateHeaderHeight})}renderFooter(){if(!this.props.footer)return null;const{footer:e,browserSizeMode:t,mainSizeMode:o,theme:n}=this.props;return(0,g.jsx)(Wn,{footerJson:e,pageContext:this.pageContext,browserSizeMode:t,mainSizeMode:o,theme:n,onHeightChange:this.updateFooterHeight})}renderPageBody(e,t){const{pageStatus:o,pages:n,isPrintPreview:i}=this.props,a=n[e];if(!a)return;const r=!!o[e];return(0,g.jsx)(Fn,{pageJson:a,pageContext:this.pageContext,browserSizeMode:this.props.browserSizeMode,visible:r,isPrintPreview:i,headerFooterHeight:this.state.headerHeight+this.state.footerHeight},a.id)}renderDialog(){const{dialogs:e,openedDialogIds:t=[],urlDialogJson:o,splashDialogJson:i,isSplashClosed:a,isPageDlgClosed:r,pageDialogJson:l,pageDialogId:d}=this.props;return(0,g.jsxs)(n.React.Fragment,{children:[t.map(t=>{const i=e[t];return i&&i.mode===n.DialogMode.Fixed&&(0,g.jsx)(s.Provider,{value:Object.assign(Object.assign({},this.pageContext),{dialogId:i.id,viewOnly:!0}),children:(0,g.jsx)(n.AppDialog,{dialogJson:i,isCurrentDialog:i.id===(null==o?void 0:o.id),runtime:!0})},i.id)}),o&&o.mode===n.DialogMode.Fixed&&!t.includes(o.id)&&(0,g.jsx)(s.Provider,{value:Object.assign(Object.assign({},this.pageContext),{dialogId:o.id,viewOnly:!0}),children:(0,g.jsx)(n.AppDialog,{dialogJson:o,isCurrentDialog:!0,runtime:!0})},o.id),!r&&l&&(null==o?void 0:o.id)!==l.id&&(0,g.jsx)(s.Provider,{value:Object.assign(Object.assign({},this.pageContext),{dialogId:d,viewOnly:!0}),children:(0,g.jsx)(n.AppDialog,{dialogJson:l,runtime:!0,isOpenByPage:!0})}),!a&&i&&(null==o?void 0:o.id)!==i.id&&(0,g.jsx)(s.Provider,{value:Object.assign(Object.assign({},this.pageContext),{dialogId:i.id,viewOnly:!0}),children:(0,g.jsx)(n.AppDialog,{dialogJson:i,runtime:!0})})]})}}Yn.displayName="RuntimePageRenderer";const Jn=(0,n.createSelector)([e=>e.appConfig.pages,e=>e.appConfig.dialogs,e=>e.appConfig.header,e=>e.appConfig.footer,e=>e.browserSizeMode,e=>e.appConfig.mainSizeMode,e=>{var t;const o=window.jimuConfig.isBuilder?e.appStateInBuilder:e;return null===(t=null==o?void 0:o.appRuntimeInfo)||void 0===t?void 0:t.dialogInfos},e=>{var t;const o=window.jimuConfig.isBuilder?e.appStateInBuilder:e;return null===(t=null==o?void 0:o.appRuntimeInfo)||void 0===t?void 0:t.currentPageId},e=>{var t,o,n;const i=window.jimuConfig.isBuilder?e.appStateInBuilder:e,a=null===(t=null==i?void 0:i.appRuntimeInfo)||void 0===t?void 0:t.currentPageId;return null===(n=null===(o=null==i?void 0:i.appConfig)||void 0===o?void 0:o.pages[a])||void 0===n?void 0:n.autoOpenDialogId},e=>{var t;const o=window.jimuConfig.isBuilder?e.appStateInBuilder:e;return null===(t=null==o?void 0:o.appRuntimeInfo)||void 0===t?void 0:t.openedDialogIds},e=>{var t,o;return null!==(o=null===(t=e.appRuntimeInfo)||void 0===t?void 0:t.isPrintPreview)&&void 0!==o&&o},(e,t)=>qn(t.pageStatus),(e,t)=>t.dialogId,e=>n.portalUtils.shouldShowClassificationBanner(e)],(e,t,o,n,i,a,r,s,l,d,u,c,p,g)=>{var h,v;if(!c||!e[c])return{};const y=t[Object.keys(t).find(e=>t[e].isSplash)];return{pages:e,header:o,headerVisible:!!e[c].header,footer:n,footerVisible:!!e[c].footer,browserSizeMode:i,mainSizeMode:a,splashDialogJson:y,isSplashClosed:null===(h=null==r?void 0:r[null==y?void 0:y.id])||void 0===h?void 0:h.isClosed,dialogs:t,openedDialogIds:d,pageDialogId:l,pageDialogJson:t[l],isPageDlgClosed:null===(v=null==r?void 0:r[s+"-"+l])||void 0===v?void 0:v.isClosed,urlDialogJson:t[p],isPrintPreview:u,showClassification:g}});function qn(e){return Object.keys(e).find(t=>e[t])}const Kn=n.ReactRedux.connect(Jn)((0,Ve.withTheme)(Yn)),Zn=22.5;function Qn(e,t){const o=function(e){if(isNaN(e))return 0;const t=e%360;return t<0?t+360:t}(e+t);return o>=337.5||o<Zn||o>=157.5&&o<202.5?"ns-resize":o>=Zn&&o<67.5||o>=202.5&&o<247.5?"nesw-resize":o>=67.5&&o<112.5||o>=247.5&&o<292.5?"ew-resize":o>=112.5&&o<157.5||o>=292.5&&o<337.5?"nwse-resize":void 0}const ei=9,ti=n.css`
  width: ${ei}px;
  height: ${ei}px;
  background: transparent;
  position: absolute;
`;function oi(e){const{pos:t}=e,o=n.React.useRef(void 0);return n.hooks.useEffectOnce(()=>{var e;const n=null!==(e=window.devicePixelRatio)&&void 0!==e?e:1;o.current.width=ei*n,o.current.height=ei*n;const i=o.current.getContext("2d");i&&(i.scale(n,n),i.strokeStyle="#444",i.fillStyle="#fff",i.lineWidth=2,Wo.utils.isRTL()?("tl"===t&&(i.translate(ei,0),i.rotate(Math.PI/2)),"br"===t&&(i.translate(0,ei),i.rotate(-Math.PI/2)),"bl"===t&&(i.translate(ei,ei),i.rotate(Math.PI))):("tr"===t&&(i.translate(ei,0),i.rotate(Math.PI/2)),"br"===t&&(i.translate(ei,ei),i.rotate(Math.PI)),"bl"===t&&(i.translate(0,ei),i.rotate(-Math.PI/2))),i.beginPath(),i.moveTo(1,1),i.lineTo(ei-1,1),i.lineTo(ei-1,ei/3),i.lineTo(ei/3,ei/3),i.lineTo(ei/3,ei-1),i.lineTo(1,ei-1),i.closePath(),i.stroke(),i.fill())}),(0,g.jsx)("canvas",{css:ti,ref:o})}const ni=16,ii=4,ai=n.css`
  background: transparent;
  position: absolute;
`;function ri(e){const{direction:t}=e,o=n.React.useRef(void 0);return n.hooks.useEffectOnce(()=>{var e;const n=null!==(e=window.devicePixelRatio)&&void 0!==e?e:1;"h"===t?(o.current.width=ni*n,o.current.height=ii*n):(o.current.width=ii*n,o.current.height=ni*n);const i=o.current.getContext("2d");i&&(i.scale(n,n),i.strokeStyle="#444",i.fillStyle="#fff",i.lineWidth=2,"h"===t?i.rect(1,1,ni-2,ii-2):i.rect(1,1,ii-2,ni-2),i.stroke(),i.fill())}),(0,g.jsx)("canvas",{css:ai,ref:o})}const si=11,li=16,di=10,ui=e=>n.css`
  top: 0;
  left: 0;
  position: absolute;
  /* cursor: nwse-resize; */
  cursor: ${Qn(e,135)};
  .jimu-rtl & {
    /* cursor: nesw-resize; */
    cursor: ${Qn(e,225)};
  }
  > svg {
    position: absolute;
    top: 0;
    left: 0;
  }
`,ci=e=>n.css`
  top: 0;
  right: 0;
  position: absolute;
  /* cursor: nesw-resize; */
  cursor: ${Qn(e,225)};
  .jimu-rtl & {
    /* cursor: nwse-resize; */
    cursor: ${Qn(e,315)};
  }
`,pi=e=>n.css`
  bottom: 0;
  left: 0;
  position: absolute;
  /* cursor: nesw-resize; */
  cursor: ${Qn(e,45)};
  .jimu-rtl & {
    /* cursor: nwse-resize; */
    cursor: ${Qn(e,135)};
  }
`,gi=e=>n.css`
  bottom: 0;
  right: 0;
  position: absolute;
  /* cursor: nwse-resize; */
  cursor: ${Qn(e,315)};
  .jimu-rtl & {
    /* cursor: nesw-resize; */
    cursor: ${Qn(e,405)};
  }
`,hi=e=>n.css`
  height: ${10}px;
  left: ${di}px;
  right: ${di}px;
  top: 0px;
  position: absolute;
  /* cursor: ns-resize; */
  cursor: ${Qn(e,180)};

  canvas {
    left: 50%;
    top: 0;
    width: ${li}px;
    height: ${4}px;
    margin-left: ${-8}px;
    margin-top: 1px;
  }
`,vi=e=>n.css`
  width: ${10}px;
  top: ${di}px;
  bottom: ${di}px;
  right: 0;
  position: absolute;
  /* cursor: ew-resize; */
  cursor: ${Qn(e,270)};

  canvas {
    top: 50%;
    right: 0;
    width: ${4}px;
    height: ${li}px;
    margin-top: ${-8}px;
    margin-right: 1px;
  }
`,yi=e=>n.css`
  height: ${10}px;
  left: ${di}px;
  right: ${di}px;
  bottom: 0;
  position: absolute;
  /* cursor: ns-resize; */
  cursor: ${Qn(e,0)};

  canvas {
    left: 50%;
    bottom: 0;
    width: ${li}px;
    height: ${4}px;
    margin-left: ${-8}px;
    margin-bottom: 1px;
  }
`,fi=e=>n.css`
  width: ${10}px;
  top: ${di}px;
  bottom: ${di}px;
  left: 0;
  position: absolute;
  /* cursor: ew-resize; */
  cursor: ${Qn(e,90)};

  canvas {
    top: 50%;
    left: 0;
    width: ${4}px;
    height: ${li}px;
    margin-top: ${-8}px;
    margin-left: 1px;
  }
`;function mi(e){return e?n.css`display: block;`:n.css`display: none;`}function xi(e){const{top:t,right:o,bottom:i,left:a,rotation:r=0}=e,s=n.css`
    width: ${si}px;
    height: ${si}px;
    padding: 1px;
    z-index: ${Wo.LayoutZIndex.HandlerTools};
  `;return(0,g.jsxs)("div",{className:"w-100 h-100 action-area",children:[(0,g.jsx)("span",{"data-testid":"top",className:"rnd-resize-top handle no-drag-action",css:[mi(t),hi(r)],children:(0,g.jsx)(ri,{direction:"h"})},"2"),(0,g.jsx)("span",{"data-testid":"right",className:"rnd-resize-right handle no-drag-action",css:[mi(o),vi(r)],children:(0,g.jsx)(ri,{direction:"v"})},"4"),(0,g.jsx)("span",{"data-testid":"bottom",className:"rnd-resize-bottom handle no-drag-action",css:[mi(i),yi(r)],children:(0,g.jsx)(ri,{direction:"h"})},"6"),(0,g.jsx)("span",{"data-testid":"left",className:"rnd-resize-left handle no-drag-action",css:[mi(a),fi(r)],children:(0,g.jsx)(ri,{direction:"v"})},"8"),(0,g.jsx)("span",{"data-testid":"topLeft",className:"rnd-resize-top rnd-resize-left handle no-drag-action",css:[mi(t&&a),s,ui(r)],children:(0,g.jsx)(oi,{pos:"tl"})},"1"),(0,g.jsx)("span",{"data-testid":"topRight",className:"rnd-resize-top rnd-resize-right handle no-drag-action",css:[mi(t&&o),s,ci(r)],children:(0,g.jsx)(oi,{pos:"tr"})},"3"),(0,g.jsx)("span",{"data-testid":"bottomRight",className:"rnd-resize-bottom rnd-resize-right handle no-drag-action",css:[mi(i&&o),s,gi(r)],children:(0,g.jsx)(oi,{pos:"br"})},"5"),(0,g.jsx)("span",{"data-testid":"bottomLeft",className:"rnd-resize-bottom rnd-resize-left handle no-drag-action",css:[mi(i&&a),s,pi(r)],children:(0,g.jsx)(oi,{pos:"bl"})},"7")]})}var Ii=l(4386),wi=l.n(Ii);const bi=e=>(0,g.jsx)(Xe,Object.assign({},e,{src:wi()})),Si=e=>e>0||e<0?e:0,Ci=(e,t,o)=>{const i=Si(t),a=Si(o);return n.css`
    cursor: pointer !important;
    &.is-dragging {
      cursor: move !important;
    }
    position: fixed;
    left: ${e.includes("left")?`${i}px`:"auto"};
    right: ${e.includes("right")?-i+"px":"auto"};
    top: ${e.includes("top")?`${a}px`:"auto"};
    bottom: ${e.includes("bottom")?-a+"px":"auto"};
    color: white;
    width: 42px;
    height: 42px;

    border: 2px solid transparent;
    background-image: linear-gradient(201deg, #581B67 -1.51%, #00272E 99.68%), linear-gradient(135deg, #E14AFF -1.51%, #08FFE6 99.68%);
    background-origin: border-box;
    background-clip: padding-box, border-box;

    &:hover {
      background-image: linear-gradient(201deg, #8517A1 -1.51%, #035C6D 99.68%), linear-gradient(135deg, #FA61FF -1.51%, #35FFEB 99.68%);
      border-color: transparent;
    }

    &:disabled {
      background-image: var(--sys-color-action-disabled-default, #4B4B4B), linear-gradient(to right, #DEDEDE, #A9A9A9);
      box-shadow: 0 0 10px 1px rgba(0, 0, 0, 0.25) !important;
    }
  `};function Ri(e){var t,o,i,a;const{visible:r,onClick:s}=e,l=n.React.useRef(null),d=null!==(t=n.hooks.usePrevious(r))&&void 0!==t?t:r,u=n.ReactRedux.useSelector(e=>{var t,o;return null===(o=null===(t=null==e?void 0:e.appConfig)||void 0===t?void 0:t.assistant)||void 0===o?void 0:o.name}),c=n.ReactRedux.useSelector(e=>{var t,o;return null===(o=null===(t=e.appConfig)||void 0===t?void 0:t.assistant)||void 0===o?void 0:o.entryIcon}),p=n.ReactRedux.useSelector(e=>{var t,o;return null===(o=null===(t=e.appConfig)||void 0===t?void 0:t.assistant)||void 0===o?void 0:o.displayConfig}),v=n.ReactRedux.useSelector(e=>{var t,o,n,i,a;const r=e.appRuntimeInfo.currentDialogId;return!!r&&(!!(null===(n=null===(o=null===(t=e.appConfig)||void 0===t?void 0:t.dialogs)||void 0===o?void 0:o[r])||void 0===n?void 0:n.isSplash)||Object.values(null!==(a=null===(i=e.appConfig)||void 0===i?void 0:i.pages)&&void 0!==a?a:{}).some(e=>e.autoOpenDialogId===r))}),[y,f]=n.React.useState(!1),m=n.hooks.useTranslation(),x=u||m("aiChat"),{position:I,offsetX:w,offsetY:b}={position:null!==(o=p.position)&&void 0!==o?o:"bottom-right",offsetX:null!==(i=p.offsetX)&&void 0!==i?i:-20,offsetY:null!==(a=p.offsetY)&&void 0!==a?a:-20},S=n.React.useEffectEvent((e,t)=>{let o,i;return e(t).origin("parent").draggable({inertia:!1,modifiers:[e.modifiers.restrictRect({restriction:(e,t,o)=>{const n=o.element.parentElement.getBoundingClientRect();return{left:n.left+10,top:n.top+10,right:n.right-10,bottom:n.bottom-10}},elementRect:{top:0,left:0,bottom:1,right:1}})],listeners:{start:e=>{f(!0),e.stopPropagation();const t=e.target,n=+t.getAttribute("data-translatex"),a=+t.getAttribute("data-translatey");o=Number.isNaN(n)?0:n,i=Number.isNaN(a)?0:a},move:e=>{e.stopPropagation(),o+=e.dx,i+=e.dy,t.style.transform=`translate(${Math.round(o)}px, ${Math.round(i)}px) translateZ(0)`,t.setAttribute("data-translatex",`${Math.round(o)}`),t.setAttribute("data-translatey",`${Math.round(i)}`)},end:e=>{n.lodash.defer(()=>{f(!1)}),e.stopPropagation()}}})});n.React.useEffect(()=>{if(window.jimuConfig.isInBuilder)return;let e;return n.moduleLoader.loadModule("jimu-core/dnd").then(t=>{e=S(t.interact,l.current)}),()=>{e&&e.unset()}},[]),n.React.useEffect(()=>{var e;d||!r||v||null===(e=l.current)||void 0===e||e.focus({preventScroll:!0})},[r,d,v]);return(0,g.jsx)(h.Button,{ref:l,css:Ci(I,w,b),className:(0,n.classNames)("assistant-anchor rounded-circle shadow-2",{"is-dragging":y,"d-none":!r}),tabIndex:v?-1:void 0,icon:!0,type:"primary",size:"lg",disabled:v,title:m("openAiChat",{name:x}),"aria-label":m("openAiChat",{name:x}),"aria-haspopup":"true","aria-hidden":v,onClick:()=>{y||v||s()},children:Ti(c)})}function Ti(e){var t,o;const n=null==e?void 0:e.svg;if(!n)return(0,g.jsx)(bi,{style:{minWidth:"20px",minHeight:"20px"}});const i=null===(t=null==e?void 0:e.properties)||void 0===t?void 0:t.color;return(0,g.jsx)(h.Icon,{icon:n,color:i,size:20,currentColor:!(null===(o=null==e?void 0:e.properties)||void 0===o?void 0:o.isUploaded),style:{minWidth:"20px",minHeight:"20px"}})}const Mi=400,ji=(e,t,o="right",i=!1)=>{const a=`translateX(${"right"===o?"100%":"-100%"})`;return n.css`
    position: ${i?"fixed":"relative"};
    top: 0;
    left: ${i?"right"===o?"auto":0:"auto"};
    right: ${i&&"right"===o?0:"auto"};
    visibility: ${e?"hidden":"visible"};

    .rnd-resize-left, .rnd-resize-right, .rnd-resize-top {
      & > canvas { visibility: hidden; }
    }

    html.size-mode-SMALL &, html.size-mode-MEDIUM & {
      position: fixed; // use overlay only
    }

    html.size-mode-LARGE &, html.size-mode-MEDIUM & {
      min-width: unset;
      min-height: 100dvh;
      width: ${i?"400px":"auto"};
      height: 100%;
      z-index: 1;
      &.hide {
        transform: ${i?a:"none"};
        height: 100%;
      }
    }

    html.size-mode-SMALL & {
      min-height: unset;
      min-width: 100dvw;
      max-width: 100%;
      top: auto;
      bottom: 0;
      height: 40%;
      &.hide {
        width: 100%;
        transform: ${"translateY(100%)"};
      }
      &.assistant-panel {
        &.default-size {
          min-height: ${Mi}px;
        }
        &.max-size {
          .chat-body .jimu-chat[data-has-input-content='true'] .welcome {
            .prompt-list, .prompt-list-toggle {
              display: none;
            }
          }
        }
        .buddy-assistant-container {
          border-left: none;
          border-right: none;
          border-radius: 30px 30px 0 0;
          box-shadow: 0 15px 75px 0 rgba(0, 0, 0, 0.18);

        }
        .resize-handler {
          position: absolute;
          top: 5px;
          left: 50%;
          transform: translateX(-50%);
          cursor: ns-resize;
          width: 87px;
          height: 5px;
          border-radius: 2.5px;
          // handler is not under chat theme, so use fixed colors
          background: ${t?"#4A4A4A":"#D5D5D5"};
        }
      }
    }

    .action-area {
      .handle { touch-action: none; }
    }
    &.hide {
      overflow: hidden;
      visibility: hidden;
      .buddy-assistant-container {
        overflow: hidden;
        border-left: none;
      }
      .action-area {
        display: none;
      }
    }

    &.resizing { user-select: none; }
    &:not(.resizing) {
      transition-property: transform, width, height, visibility;
      transition-duration: 0.3s;
    }
  `},Li=(e,t)=>n.css`
  font-family: ${e.sys.typography.body.fontFamily};
  color: ${e.sys.color.surface.backgroundText};
  background-color: ${e.sys.color.surface.background};
  border-left: ${"right"===t?`1px solid ${e.sys.color.divider.primary}`:"none"};
  border-right: ${"left"===t?`1px solid ${e.sys.color.divider.primary}`:"none"};
`;function $i(){var e,t;const o=(0,Ve.useTheme)().sys.color.mode,i=n.React.useRef(null),a=n.ReactRedux.useDispatch(),r=n.React.useRef(null),s=n.ReactRedux.useSelector(e=>e.appRuntimeInfo.appMode),l=n.hooks.useTranslation(),d=n.ReactRedux.useSelector(e=>e.browserSizeMode),u=d===n.BrowserSizeMode.Small,[c,p]=n.React.useState("default-size"),[v,y]=n.React.useState(!1),f=n.ReactRedux.useSelector(e=>{var t,o;return null===(o=null===(t=null==e?void 0:e.appConfig)||void 0===t?void 0:t.assistant)||void 0===o?void 0:o.name})||l("aiChat"),m=n.ReactRedux.useSelector(e=>{var t,o;return!(null===(o=null===(t=null==e?void 0:e.appConfig)||void 0===t?void 0:t.assistant)||void 0===o?void 0:o.showForAnonymousUsers)&&!(null==e?void 0:e.user)}),x=n.ReactRedux.useSelector(e=>{var t,o,n,i,a;return null!==(a=null===(i=null===(n=null===(o=null===(t=null==e?void 0:e.appConfig)||void 0===t?void 0:t.assistant)||void 0===o?void 0:o.displayConfig)||void 0===n?void 0:n.panel)||void 0===i?void 0:i.dockSide)&&void 0!==a?a:"right"}),I=n.ReactRedux.useSelector(e=>{var t,o;return null===(o=null===(t=e.appConfig)||void 0===t?void 0:t.assistant)||void 0===o?void 0:o.displayConfig}),w=null!==(t=null===(e=I.panel)||void 0===e?void 0:e.defaultState)&&void 0!==t?t:"collapsed",b=n.ReactRedux.useSelector(e=>e.appRuntimeInfo.isAssistantPanelOpen),S=n.React.useEffectEvent((e,t)=>{let o,i,r,s,l;return e(t).origin("parent").resizable({inertia:!1,edges:{top:u?".chat-header":void 0,left:he()?".rnd-resize-right":".rnd-resize-left",bottom:".rnd-resize-bottom",right:he()?".rnd-resize-left":".rnd-resize-right"},modifiers:[e.modifiers.restrictEdges({outer:"parent"}),e.modifiers.restrictSize({min:{width:300,height:80}})],listeners:{start:e=>{e.stopPropagation(),o=0,i=0;const a=e.target;r=a.getBoundingClientRect(),s=a.parentElement.getBoundingClientRect(),t.classList.add("resizing"),d!==n.BrowserSizeMode.Large||(null==I?void 0:I.overlay)||(l=document.getElementById("app"),l.classList.add("resizing-assistant")),document.body.style.userSelect="none"},move:e=>{e.stopPropagation();const a=e.deltaRect;o+=a.width,i+=a.height,u&&r.height+i<s.height-20?t.style.height=`${r.height+i}px`:d!==n.BrowserSizeMode.Large||(null==I?void 0:I.overlay)?t.style.width=`${r.width+o}px`:l.style.setProperty("--assistant-w",`${r.width+o}px`)},end:e=>{e.stopPropagation(),t.classList.remove("resizing");const c=e.deltaRect;o+=c.width,i+=c.height;const g=s.height-20;if(u){const e=r.height+i,o=Math.max(.3*s.height,Mi);i>0&&e>o?(t.style.height=`${g}px`,p("max-size")):(t.style.height=null,p("default-size"),e<o&&a(n.appActions.assistantPanelOpenChanged(!1)))}else d!==n.BrowserSizeMode.Large||(null==I?void 0:I.overlay)?t.style.width=`${r.width+o}px`:l.classList.remove("resizing-assistant");document.body.style.userSelect=null}}})});n.React.useEffect(()=>{n.moduleLoader.loadModule("jimu-ai").then(e=>{y(!0),r.current=e})},[]),n.React.useEffect(()=>{if(!i.current||m)return;let e;return n.moduleLoader.loadModule("jimu-core/dnd").then(t=>{e=S(t.interact,i.current)}),()=>{e&&e.unset()}},[x,d,m,null==I?void 0:I.overlay]),n.React.useEffect(()=>{p("default-size"),i.current&&(i.current.style.width=null,i.current.style.height=null)},[d]),n.React.useEffect(()=>{void 0===b?a(n.appActions.assistantPanelOpenChanged(s!==n.AppMode.Design&&"collapsed"!==w)):s===n.AppMode.Design&&b&&a(n.appActions.assistantPanelOpenChanged(!1))},[s,w,a,b]);const C=()=>{s!==n.AppMode.Design&&a(n.appActions.assistantPanelOpenChanged(!b))};if(m)return null;const{Assistant:R,ChatThemeProvider:T,getChatThemeCssVars:M}=r.current||{};return(0,g.jsxs)(n.React.Fragment,{children:[n.ReactDOM.createPortal((0,g.jsx)(Ri,{visible:!b&&s!==n.AppMode.Design,onClick:C}),document.body),(0,g.jsxs)("div",{ref:i,id:"side-assistant-panel",role:"dialog","aria-modal":"false","aria-label":f||l("aiChat"),css:ji(s===n.AppMode.Design,"dark"===o,x,d!==n.BrowserSizeMode.Large||(null==I?void 0:I.overlay)),className:(0,n.classNames)("assistant-panel",`calcite-mode-${o}`,"flex-shrink-0",{open:b,hide:!b,[c]:u}),children:[(0,g.jsx)(n.GlobalCss,{styles:d!==n.BrowserSizeMode.Large||(null==I?void 0:I.overlay)?n.css`
      html { overflow-x: hidden !important; }
      overflow: hidden;
    `:n.css`
        html.scrollable {
          overflow: hidden !important;
          body {
            height: 100dvh !important;
            overflow: hidden !important;
          }
          div#app {
            height: 100% !important;
            overflow: hidde !important;
            .page-renderer {
              overflow: auto !important;
            }
          }

        }

        html.is-in-builder:has(body.design-mode) {
          height: auto;
          body { height: auto !important; }
        }

        @media print {
          html.scrollable {
            body {
              height: auto !important;
            }
            div#app {
              height: auto !important;
            }
          }
        }

        div#app {
          --assistant-w: 400px;
          display: grid !important;
          grid-template-columns: ${"left"===x?"var(--assistant-w) minmax(0, 1fr)":"minmax(0, 1fr) var(--assistant-w)"};
          overflow: hidden;
          transition: grid-template-columns 320ms cubic-bezier(0.4, 0, 0.2, 1);

          .page-renderer {
            order: ${"left"===x?2:1};
          }
          .assistant-panel {
            order: ${"left"===x?1:2};
            z-index: ${"left"===x?-1:0};
          }

          &.resizing-assistant {
            transition: none;
            .assistant-container { pointer-events: none; }
          }
          &:has(> .assistant-panel.hide) {
            grid-template-columns: ${"left"===x?"0px minmax(0, 1fr)":"minmax(0, 1fr) 0px"};
          }
          .assistant-container { width: var(--assistant-w); }
          #jimu-overlays-container, .arcade-global-datasources-component { position: absolute; }
        }
      `}),v&&R?(0,g.jsx)(T,{children:(0,g.jsx)(R,{css:e=>[M(e),Li(e,x)],className:"buddy-assistant-container",chatTitle:f,chatClose:C,autoFocus:Boolean(b&&!u),isSmallSizeMode:u})}):(0,g.jsx)(h.Loading,{useAriaLive:!0,css:n.css`
      background: var(--sys-color-surface-background);
    `,type:h.LoadingType.Secondary}),u&&(0,g.jsx)("div",{className:"resize-handler"}),(0,g.jsx)("div",{children:(0,g.jsx)(xi,{top:u,bottom:!1,left:!u&&"right"===x,right:!u&&"left"===x})})]})]})}var Pi=function(e,t,o,n){return new(o||(o=Promise))(function(i,a){function r(e){try{l(n.next(e))}catch(e){a(e)}}function s(e){try{l(n.throw(e))}catch(e){a(e)}}function l(e){var t;e.done?i(e.value):(t=e.value,t instanceof o?t:new o(function(e){e(t)})).then(r,s)}l((n=n.apply(e,t||[])).next())})};function zi(){return Pi(this,void 0,void 0,function*(){return yield Promise.all([r()])})}})(),d})())}}});