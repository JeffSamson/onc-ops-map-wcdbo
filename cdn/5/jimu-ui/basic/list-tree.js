System.register(["jimu-core","jimu-core/emotion","jimu-theme","jimu-ui"],function(e,t){var n={},i={},r={},o={};return{setters:[function(e){n.Immutable=e.Immutable,n.React=e.React,n.classNames=e.classNames,n.css=e.css,n.defaultMessages=e.defaultMessages,n.esri=e.esri,n.focusElementInKeyboardMode=e.focusElementInKeyboardMode,n.getAppStore=e.getAppStore,n.injectIntl=e.injectIntl,n.isKeyboardMode=e.isKeyboardMode,n.lodash=e.lodash,n.moduleLoader=e.moduleLoader,n.polished=e.polished},function(e){i.jsx=e.jsx,i.jsxs=e.jsxs},function(e){r.withTheme=e.withTheme},function(e){o.Button=e.Button,o.Checkbox=e.Checkbox,o.Collapse=e.Collapse,o.Icon=e.Icon,o.ListGroupItem=e.ListGroupItem,o.Popper=e.Popper,o.TextInput=e.TextInput,o.Tooltip=e.Tooltip,o.defaultMessages=e.defaultMessages}],execute:function(){e((()=>{var e={6983(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" fill-rule="evenodd" d="M16 2.443 5.851 14 0 8.115l1.45-1.538 4.31 4.334L14.463 1z" clip-rule="evenodd"></path></svg>'},4451(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" d="m14 4-6 8-6-8z"></path></svg>'},78420(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" d="M12 14 4 8l8-6z"></path></svg>'},78107(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" d="m4 2 8 6-8 6z"></path></svg>'},39785(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" fill-rule="evenodd" d="M2 7a1 1 0 1 0 0 2 1 1 0 0 0 0-2m5 1a1 1 0 1 1 2 0 1 1 0 0 1-2 0m6 0a1 1 0 1 1 2 0 1 1 0 0 1-2 0" clip-rule="evenodd"></path></svg>'},43852(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" d="m8.745 8 6.1 6.1a.527.527 0 1 1-.745.746L8 8.746l-6.1 6.1a.527.527 0 1 1-.746-.746l6.1-6.1-6.1-6.1a.527.527 0 0 1 .746-.746l6.1 6.1 6.1-6.1a.527.527 0 0 1 .746.746z"></path></svg>'},96045(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" fill-rule="evenodd" d="M14 8A6 6 0 1 1 2 8a6 6 0 0 1 12 0m1 0A7 7 0 1 1 1 8a7 7 0 0 1 14 0M4 8a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7A.5.5 0 0 1 4 8" clip-rule="evenodd"></path></svg>'},16373(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" fill-rule="evenodd" d="M14 8A6 6 0 1 1 2 8a6 6 0 0 1 12 0m1 0A7 7 0 1 1 1 8a7 7 0 0 1 14 0M7.5 4.5a.5.5 0 0 1 1 0v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3z" clip-rule="evenodd"></path></svg>'},81536(e){e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 4 16"><path fill="#000" d="M3 1H1v2h2zM3 5H1v2h2zM1 9h2v2H1zM3 13H1v2h2z"></path></svg>'},79244(e){"use strict";e.exports=n},67386(e){"use strict";e.exports=i},1888(e){"use strict";e.exports=r},14321(e){"use strict";e.exports=o}};const t={};function a(n){const i=t[n];if(void 0!==i)return i.exports;const r=t[n]={exports:{}};return e[n](r,r.exports,a),r.exports}a.n=e=>{const t=e&&e.__esModule?()=>e.default:()=>e;return a.d(t,{a:t}),t},a.d=(e,t)=>{if(Array.isArray(t))for(var n=0;n<t.length;){var i=t[n++],r=t[n++];a.o(e,i)?0===r&&n++:0===r?Object.defineProperty(e,i,{enumerable:!0,value:t[n++]}):Object.defineProperty(e,i,{enumerable:!0,get:r})}else for(var i in t)a.o(t,i)&&!a.o(e,i)&&Object.defineProperty(e,i,{enumerable:!0,get:t[i]})},a.o=(e,t)=>Object.prototype.hasOwnProperty.call(e,t),a.r=e=>{Symbol.toStringTag&&Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(e,"__esModule",{value:!0})};let l={};return(()=>{"use strict";a.r(l),a.d(l,{List:()=>ue,ListComponent:()=>ce,Tree:()=>de,TreeActionType:()=>o,TreeAlignmentType:()=>n,TreeCollapseStyle:()=>i,TreeItem:()=>ae,TreeItemActionType:()=>d,TreeMainActionType:()=>s,TreeSelectionStyle:()=>r,TreeStyle:()=>t,_Tree:()=>se,_TreeItem:()=>oe,treeUtils:()=>e});var e={};a.r(e),a.d(e,{getActionDataByCBXActionData:()=>v,getActionDataByChangeJson:()=>f,getActionDataByRadioActionData:()=>x,getCheckProgress:()=>u,getInvisibleActionMap:()=>b,getItemChildren:()=>p,getItemJsonsWithCheckState:()=>S,getPathOfItemJsons:()=>I,getSelectionStyle:()=>T,handleAction:()=>g,isTitleEditing:()=>O,shouldHandleKeyEvent:()=>h,showCheckbox:()=>_,showSquireMark:()=>k,updateStatesForParents:()=>C});var t,n,i,r,o,s,d,m=a(79244);!function(e){e.Basic="BASIC",e.Card="CARD"}(t||(t={})),function(e){e.Typical="TYPICAL",e.Intact="INTACT"}(n||(n={})),function(e){e.PlusMinus="PLUS_MINUS",e.Arrow="ARROW"}(i||(i={})),function(e){e.HighlightMark="HIGHLIGHT_MARK",e.CheckSelection="CHECK_SELECTION",e.BoxSelection="BOX_SELECTION",e.CheckboxSelection="CHECKBOX_SELECTION"}(r||(r={})),function(e){e.RenderOverride="renderOverride"}(o||(o={})),function(e){e.RenderOverrideMain="renderOverrideMain"}(s||(s={})),function(e){e.RenderOverrideItemChildrenToggle="renderOverrideItemChildrenToggle",e.RenderOverrideItemDragHandle="renderOverrideItemDragHandle",e.RenderOverrideItemDetailToggle="renderOverrideItemDetailToggle",e.RenderOverrideItemIcon="renderOverrideItemIcon",e.RenderOverrideItemTitle="renderOverrideItemTitle",e.RenderOverrideItemCommands="renderOverrideItemCommands",e.RenderOverrideItemDraggableContainer="renderOverrideItemDraggableContainer",e.RenderOverrideItemMainLine="renderOverrideItemMainLine",e.RenderOverrideItemDetailLine="renderOverrideItemDetailLine",e.RenderOverrideItemBody="renderOverrideItemBody",e.RenderOverrideItemContent="renderOverrideItemContent",e.RenderOverrideItemDroppableContainer="renderOverrideItemDroppableContainer",e.RenderOverrideItemSubitems="renderOverrideItemSubitems",e.RenderOverrideItem="renderOverrideItem",e.OverrideItemBlockInfo="overrideItemBlockInfo",e.HandleInitTreeItemDndDropZone="handleInitTreeItemDndDropZone",e.HandleInitTreeItemDndDrag="handleInitTreeItemDndDrag",e.HandleDidDrop="handleDidDrop",e.HandleDisabledItemRemoved="handleDisabledItemRemoved",e.HandleToggleDetail="handleToggleDetail",e.HandleExpandItem="handleExpandItem",e.HandleEditingTextChange="handleEditingTextChange",e.HandleExitEditing="handleExitEditing",e.HandleStartEditing="handleStartEditing",e.HandleCheckboxChanged="handleCheckboxChanged",e.HandleFindSearchText="handleFindSearchText",e.IsItemDisplayable="isItemDisplayable",e.IsItemFocused="isItemFocused",e.HandleClickItemBody="handleClickItemBody",e.HandleClickItemTitle="handleClickItemTitle",e.HandleDoubleClickItemTitle="handleDoubleClickItemTitle",e.HandleUpdateItem="handleUpdateItem",e.GetDragItemJsons="getDragItemJsons",e.SetDragItemJsons="setDragItemJsons",e.IsItemDroppable="isItemDroppable",e.IsFolder="isFolder",e.OnToggleDetail="onToggleDetail",e.OnExpandItem="onExpandItem",e.OnEditingTextChange="onEditingTextChange",e.OnExitEditing="onExitEditing",e.OnDidDrop="onDidDrop",e.OnClickItemBody="onClickItemBody",e.OnDoubleClickItemTitle="onDoubleClickItemTitle",e.OnClickItemCommand="onClickItemCommand",e.OnUpdateItem="onUpdateItem"}(d||(d={}));const c={},u=(e,t=c)=>{const{getItemChildren:n=([e])=>e.itemChildren,getItemStateChecked:i=([e])=>e.itemStateChecked}=t,r=n([e]),o=i([e]);if(!r)return!!o;const a=r.reduce((e,t)=>e+(!0===i([t])),0);return!!a&&(a===r.length||a)},p=e=>{const[t]=e;return t.itemChildren},g=(e,t,n)=>{var i,r;if(!n)return;const[o]=n.props.itemJsons||[];return"function"==typeof(null==o?void 0:o[e])?o[e](t,n):null===(r=(i=n.props)[e])||void 0===r?void 0:r.call(i,t,n)};function h(e){return!["INPUT","TEXTAREA","BUTTON"].includes(e.target.tagName)&&("Enter"===e.key||" "===e.key)}const b=e=>{if(!e||0===e.length)return;const t={};return e.forEach(e=>{t[e]=()=>null}),t},I=e=>e.reduceRight((t,n,i)=>i<1?t:[...t,Object.entries(p(e.slice(i))).find(([t,n])=>n===e[i-1])[0]],[]),f=(e,t)=>{const{itemJsons:n,currentItemJson:i,changeItemJson:r}=t;let o;if(e){const e=I(n).map(e=>["itemChildren",e]).flat();o=Object.entries(r).reduce((t,[n,i])=>t.setIn([...e,n],i),(0,m.Immutable)(n[n.length-1])),t=m.Immutable.setIn(t,["itemJsons"],[i,o])}else if(n.length>1){const e=n[1].indexOf(i);o=Object.entries(r).reduce((t,[n,i])=>t.setIn([e,n],i),(0,m.Immutable)(n[1])),t=m.Immutable.setIn(t,["itemJsons"],[i,o])}else o=[Object.assign(i,t.changeItemJson)],t=m.Immutable.setIn(t,["itemJsons"],[i]);return t.asMutable({deep:!0})},v=(e,t)=>{const{itemJsons:n,currentItemJson:i,changeItemJson:r}=t;let o;if(e){const e=Object.assign(r,{indeterminate:!1}),a=I(n).map(e=>["itemChildren",e]).flat();let l=(0,m.Immutable)(i).set("itemStateChecked",e.itemStateChecked).set("indeterminate",!1);l=j(l,e),o=(0,m.Immutable)(n[n.length-1]).setIn([...a],l);o=C(o,a.slice(0,a.length-2),r.itemStateChecked),t=(t=m.Immutable.setIn(t,["itemJsons"],[l,o])).asMutable({deep:!0})}else n.length>1&&(t=f(!1,t));return t},x=(e,t,n)=>{const{itemJsons:i,currentItemJson:r,changeItemJson:o}=n;let a;if(e){const e=Object.assign(o,{indeterminate:!1}),l=I(i).map(e=>["itemChildren",e]).flat();let s;t?(s=(0,m.Immutable)(r).set("itemStateChecked",e.itemStateChecked).set("indeterminate",!1),a=i[i.length-1]):(s=y(r),s=(0,m.Immutable)(s).set("itemStateChecked",e.itemStateChecked).set("indeterminate",!1),a=y(i[i.length-1])),a=(0,m.Immutable)(a).setIn([...l],s),n=(n=m.Immutable.setIn(n,["itemJsons"],[s,a])).asMutable({deep:!0})}else if(i.length>1){const e=i[1].indexOf(r);a=i[1].map((t,n)=>{const i=e===n&&o.itemStateChecked;return Object.assign({},t,{itemStateChecked:i})}),n=m.Immutable.setIn(n,["itemJsons"],[r,a])}return n};function y(e){var t;return(null===(t=e.itemChildren)||void 0===t?void 0:t.length)>0&&(e.itemChildren=e.itemChildren.map(e=>(e.itemStateChecked=!1,delete e.indeterminate,y(e)))),e}function j(e,t){var n;return(null===(n=e.itemChildren)||void 0===n?void 0:n.length)>0&&(e=e.set("itemChildren",e.itemChildren.map(e=>{var n;return j(e=e.set("itemStateChecked",!e.isCheckboxDisabled&&(!e.itemStateDisabled&&(null===(n=e.isItemSelectable)||void 0===n||n)&&t.itemStateChecked)).set("indeterminate",!1),t)}))),e}function C(e,t,n,i=!1){const r=i?t.slice(0,t.length-2):t;if(0===r.length)return e;let o=e.getIn([...r],e);const a=o.itemChildren.some(e=>e.indeterminate||!e.isCheckboxDisabled&&(!e.itemStateDisabled&&e.itemStateChecked!==n)),l=n&&!a;return o=o.set("itemStateChecked",l).set("indeterminate",a),C(e=e.setIn([...r],o),r,l,!0)}function S(e,t){var n;const{dragItemParentChildren:i,dragItemJsons:r,dragItemJson:o,itemJsons:a,targetDropItemJsons:l}=e;let s;if(t.props.isMultiSelection){const e=0===i.length&&(o.itemStateChecked||o.indeterminate);if(r[1].indeterminate||e){if(!i.some(e=>e.itemStateChecked===o.itemStateChecked&&e.indeterminate===o.indeterminate)){let e=i.filter(e=>e.indeterminate).length>0,t=!1;if(i.length>0&&!e){let n=0,r=0;i.forEach(e=>{e.itemStateChecked?n++:r++}),e=n>0&&r>0,t=n>0&&0===r}if(!e){const e=r.slice(1,r.length),n=I(e).map(e=>["itemChildren",e]).flat();s=C((0,m.Immutable)(a[a.length-1]),n,t)}}}if(!l[0].indeterminate&&l[0].itemStateChecked!==o.itemStateChecked){const e=I(l).map(e=>["itemChildren",e]).flat();s=s||a[a.length-1],s=0!==e.length||(null===(n=o.itemChildren)||void 0===n?void 0:n.length)>0?C((0,m.Immutable)(s),e,o.itemStateChecked):(0,m.Immutable)(s)}}return null==s?void 0:s.asMutable({deep:!0})}function _(e,t,n){return t&&(!e||n)}function T(e,n,i,o){let a;return e?(a=i===t.Card?r.BoxSelection:r.CheckSelection,n&&o&&(a=r.CheckboxSelection)):(a=i===t.Card?r.HighlightMark:r.CheckSelection,n&&(a=r.CheckboxSelection)),a}function k(e,t,n,i,o){return n===r.BoxSelection&&e&&i&&(t&&!o||!t)}function O(e){return Array.prototype.slice.call(e.target.querySelectorAll('input[type="text"]','input[type="number"]')).filter(e=>"true"!==e.getAttribute("data-draggable")).length}var w=a(67386),D=a(1888),J=a(14321),E=function(e,t){var n={};for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&t.indexOf(i)<0&&(n[i]=e[i]);if(null!=e&&"function"==typeof Object.getOwnPropertySymbols){var r=0;for(i=Object.getOwnPropertySymbols(e);r<i.length;r++)t.indexOf(i[r])<0&&Object.prototype.propertyIsEnumerable.call(e,i[r])&&(n[i[r]]=e[i[r]])}return n};const A=m.React.forwardRef((e,t)=>{const{onKeyDown:n,onClick:i}=e,r=E(e,["onKeyDown","onClick"]);return(0,w.jsx)(J.Button,Object.assign({ref:t},r,{onClick:i,onKeyDown:e=>{"Enter"!==e.key&&" "!==e.key||(e.preventDefault(),e.stopPropagation())},onKeyUp:e=>{"Enter"!==e.key&&" "!==e.key||(e.preventDefault(),e.stopPropagation(),null==i||i(e))}}))}),R=(0,D.withTheme)((0,m.injectIntl)(e=>{var t,n;const{className:i,theme:r,intl:o,itemCommands:l,data:s,moreCommand:d={key:Symbol(),label:o.formatMessage({id:"more",defaultMessage:J.defaultMessages.more}),iconProps:{icon:a(39785)},action:()=>null},maxIconCount:c=3,onClickItemCommand:u=()=>null}=e,p=!!(null===(n=null===(t=null==s?void 0:s.itemJsons)||void 0===t?void 0:t[0])||void 0===n?void 0:n.itemStateDisabled),[g,h]=m.React.useState(!1),[b,I]=m.React.useState(null),f=e=>e.map((e,t)=>{var n;const i=("function"==typeof e.iconProps?e.iconProps():e.iconProps)||{icon:null};return e&&!e.collapsed&&(0,w.jsx)(J.Tooltip,{title:e.label,children:(0,w.jsxs)(A,{icon:!0,type:"tertiary",variant:"text",disableHoverEffect:!0,disableRipple:!0,"data-testid":e.label,className:"jimu-tree-command-list__command-item",disabled:p,"aria-label":e.label,"aria-pressed":null!==(n=e.buttonAriaPressed)&&void 0!==n?n:null,onClick:t=>{var n;t.stopPropagation(),h(!g);const i={event:t,data:s,command:e,itemCommands:l};null===(n=e.action)||void 0===n||n.call(e,i),u(i)},children:[(0,w.jsx)(J.Icon,Object.assign({size:"m",className:"jimu-tree-command-list__command-item-icon"},i)),(0,w.jsx)("div",{className:"jimu-tree-command-list__command-item-label",children:e.label})]})},t)}),v=l.filter(e=>!e.collapsed),x=v.length>c,y=x?[...v.slice(0,c-1),d,...v.slice(c-1)]:v;return(0,w.jsxs)("div",{ref:e=>{I(e)},className:`jimu-tree-command-list ${i||""}`,css:j,children:[f(y.slice(0,c)),x&&(0,w.jsx)(J.Popper,{open:g,reference:b,toggle:()=>{h(!1)},css:j,children:(0,w.jsx)("div",{className:"jimu-tree-command-list-dropdown",children:f(y.slice(c))})})]});function j(){return m.css`
      color: ${r.ref.palette.neutral[1e3]};
      .jimu-tree-command-list-dropdown {
        display: flex;
        flex-flow: column;
        background-color: ${r.ref.palette.neutral[500]};
        padding: .25rem;
        .jimu-tree-command-list__command-item-label {
          display: flex;
        }
      }
      .jimu-tree-command-list__command-item {
        display: flex;
        cursor: pointer;
        margin: 0 0.25rem;
        &.icon-btn{
          padding: 0;
        }
        .icon-btn-sizer{
          min-width: 0;
          min-height: 0;
        }
      }
      .jimu-tree-command-list__command-item-icon {
      }
      .jimu-tree-command-list__command-item-label {
        display: none;
        color: ${r.ref.palette.black};
      }
    `}})),M=m.React.createContext({isTree:!1,uuid:"jimu-tree-0",selectionStyle:r.CheckSelection,multiLevel:!1,isRTL:!1});var B=function(e,t){var n={};for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&t.indexOf(i)<0&&(n[i]=e[i]);if(null!=e&&"function"==typeof Object.getOwnPropertySymbols){var r=0;for(i=Object.getOwnPropertySymbols(e);r<i.length;r++)t.indexOf(i[r])<0&&Object.prototype.propertyIsEnumerable.call(e,i[r])&&(n[i[r]]=e[i[r]])}return n};const H=e=>{const t=window.SVG,{className:n,src:i,srcRTL:r}=e,o=B(e,["className","src","srcRTL"]),a=(0,m.classNames)("jimu-icon jimu-icon-component",{"has-rtl-svg":r},n);return t?(0,w.jsx)(t,Object.assign({className:a,src:i,srcRTL:r},o)):(0,w.jsx)("svg",Object.assign({className:a},o))};var L=a(96045),N=a.n(L);const $=e=>(0,w.jsx)(H,Object.assign({},e,{src:N()}));var P=a(16373),z=a.n(P);const F=e=>(0,w.jsx)(H,Object.assign({},e,{src:z()}));var U=a(4451),K=a.n(U);const Z=e=>(0,w.jsx)(H,Object.assign({},e,{src:K()}));var V=a(78420),G=a.n(V);const q=e=>(0,w.jsx)(H,Object.assign({},e,{src:G()}));var X=a(78107),W=a.n(X);const Y=e=>(0,w.jsx)(H,Object.assign({},e,{src:W()}));var Q=a(43852),ee=a.n(Q);const te=e=>(0,w.jsx)(H,Object.assign({},e,{src:ee()}));var ne=a(6983),ie=a.n(ne);const re=e=>(0,w.jsx)(H,Object.assign({},e,{src:ie()}));class oe extends m.React.Component{constructor(e){super(e),this.loadDndModule=()=>{m.moduleLoader.loadModule("jimu-core/dnd").then(e=>{this.dndInteract=e.interact,this.props.handleAction(d.HandleInitTreeItemDndDropZone,{type:"mount"},this),this.props.handleAction(d.HandleInitTreeItemDndDrag,{type:"mount"},this)})},this.unLoadDndModule=()=>{this.dndInteract=null,this.props.handleAction(d.HandleInitTreeItemDndDropZone,{type:"unmount"},this),this.props.handleAction(d.HandleInitTreeItemDndDrag,{type:"unmount"},this)},this.state={},this.dropZoneRef=m.React.createRef(),this.dragRef=m.React.createRef(),this.dropZoneInteractable=null,this.dragInteractable=null,this.dndInteract=null,this.intl=this.props.intl;const t=m.esri.Sanitizer;this.sanitizer=new t}componentDidMount(){this.props.dndEnabled&&this.dragRef.current&&this.loadDndModule()}componentDidUpdate(){this.dragRef.current&&(!this.dndInteract&&this.props.dndEnabled?this.loadDndModule():this.dndInteract&&!this.props.dndEnabled&&this.unLoadDndModule())}componentWillUnmount(){this.dndInteract&&this.unLoadDndModule()}render(){const{handleAction:e}=this.props,t=this.props.itemBlockInfo||oe.itemBlockInfos[this.props.treeAlignmentType],n=e(d.OverrideItemBlockInfo,{itemBlockInfo:t},this);return this.renderChildBlocks({currentBlockInfo:{name:null,children:[n]}},this)}renderChildBlocks(e,t){const{handleAction:n}=t.props,{currentBlockInfo:i}=e;return(i.children||[]).filter(e=>!!e).map((i,r)=>(0,w.jsx)(m.React.Fragment,{children:n(i.name,Object.assign(Object.assign({},e),{currentBlockInfo:i}),t)},r))}}oe.contextType=M,oe.defaultHandleActionMap={overrideItemBlockInfo:(e,t)=>{const{itemBlockInfo:n}=e;return n},renderOverrideItemChildrenToggle:(e,t)=>{var o;const{itemJsons:a,collapseStyle:l,isMultiSelection:s,isSelectable:c,checkboxLinkage:u,treeAlignmentType:g,theme:b,itemJsons:[{itemStateExpanded:I,itemExpandIconShown:f=!1,itemStateChecked:v,indeterminate:x,isCheckboxDisabled:y,isItemSelectable:j=!0,itemStateTitle:C,itemChildren:S}],handleAction:T}=t.props,k=f||(null===(o=p(a))||void 0===o?void 0:o.length)>0,O=T(d.IsFolder,{draggingItemJsons:null,targetItemJsons:a},t),D=y||!j||t.context.isTree&&O&&(!S||0===(null==S?void 0:S.length))&&2===a.length,E=_(t.context.isTree,s,u);let A=null;if(c&&E?g===n.Intact&&(A=(0,w.jsx)("div",{className:"d-flex align-items-center pr-1",children:(0,w.jsx)(J.Checkbox,{"aria-label":C,checked:v,indeterminate:x,disabled:D,onChange:e=>{e.stopPropagation(),D||T(d.HandleCheckboxChanged,{itemStateChecked:e.target.checked},t)}})})):c&&t.context.selectionStyle===r.CheckSelection&&(A=(0,w.jsx)(J.Button,{icon:!0,type:"tertiary",variant:"text",disableHoverEffect:!0,disableRipple:!0,size:"sm",className:"mr-1",tabIndex:-1,onClick:e=>{e.stopPropagation(),T(d.HandleCheckboxChanged,{itemStateChecked:!v,isMultiSelection:s},t)},children:v&&!D?(0,w.jsx)(re,{size:"12",color:b.sys.color.primary.light}):(0,w.jsx)("div",{})})),!t.context.multiLevel)return A;const R=I?"collapse":"expand",M=t.intl.formatMessage({id:R,defaultMessage:J.defaultMessages[R]}),B=l===i.Arrow?(0,w.jsx)(Z,{size:"s"}):(0,w.jsx)($,{}),H=l===i.Arrow?t.context.isRTL?(0,w.jsx)(q,{size:"s"}):(0,w.jsx)(Y,{size:"s"}):(0,w.jsx)(F,{});return(0,w.jsxs)(m.React.Fragment,{children:[k?(0,w.jsx)(J.Button,{icon:!0,type:"tertiary",variant:"text",disableHoverEffect:!0,disableRipple:!0,className:"jimu-tree-item__children-toggle jimu-outline-inside",title:M,"aria-label":M,onClick:e=>{e.stopPropagation(),T(d.HandleExpandItem,{itemStateExpanded:!I},t)},onKeyDown:e=>{h(e)&&(e.preventDefault(),e.stopPropagation())},onKeyUp:e=>{h(e)&&(e.stopPropagation(),T(d.HandleExpandItem,{itemStateExpanded:!I},t))},css:function(){return m.css`
          &.jimu-tree-item__children-toggle {
            cursor: pointer;

            .icon-btn-sizer {
              min-width: 0.75rem;
              min-height: 0.75rem;
            }
          }
        `},children:I?B:H}):(0,w.jsx)("div",{className:"toggle-placeholder",css:m.css`width: ${l===i.Arrow?18:22}px;`}),A]})},renderOverrideItemDragHandle:(e,t)=>{if(!t.props.dndEnabled)return(0,w.jsx)("div",{className:"pl-2"});const n=a(81536),i=t.intl.formatMessage({id:"dragHandler",defaultMessage:J.defaultMessages.dragHandler});return(0,w.jsx)(A,{icon:!0,type:"tertiary","aria-label":i,className:"jimu-tree-item__drag-handle",css:function(){return m.css`
          &.jimu-tree-item__drag-handle {
            display: flex;
            align-items: center;
            touch-action: none;
            border: 0;

            .icon-btn-sizer {
              min-width: 0.25rem;
              min-height: 1rem;
            }
          }
        `},children:(0,w.jsx)(J.Icon,{icon:n,width:4,height:16})})},renderOverrideItemDetailToggle:(e,t)=>{const{itemJsons:[{itemStateDetailVisible:n,itemStateDetailContent:i,itemStateDisabled:r}],handleAction:o}=t.props,a=n?Z:Y,l=n?"collapse":"expand",s=t.intl.formatMessage({id:l,defaultMessage:J.defaultMessages[l]});return i?(0,w.jsx)(A,{icon:!0,type:"tertiary",title:s,"aria-label":s,disabled:!!r,className:"jimu-tree-item__detail-toggle",onClick:e=>{e.stopPropagation(),o(d.HandleToggleDetail,{itemStateDetailVisible:!n},t)},css:function(){return m.css`
          &.jimu-tree-item__detail-toggle {
            display: flex;
            align-items: center;
            cursor: pointer;

            .icon-btn-sizer {
              margin: 0;
              min-width: 0.5rem;
              min-height: 0.5rem;
            }
          }
        `},children:(0,w.jsx)(a,{size:"s",autoFlip:!n})}):null},renderOverrideItemIcon:(e,t)=>{var n;const{currentBlockInfo:{autoCollapsed:i=!1}}=e,{itemJsons:[{itemStateIcon:r}]}=t.props,o="function"==typeof r?r():r;return o?(0,w.jsx)("div",{className:"jimu-tree-item__icon",css:function(){return m.css`
          &.jimu-tree-item__icon {
            display: flex;
            align-items: center;
            opacity: ${(null==o?void 0:o.icon)?1:0};
          }
        `},style:i&&!o.icon?{display:"none"}:{},children:(0,w.jsx)(J.Icon,Object.assign({},o,{icon:null!==(n=o.icon)&&void 0!==n?n:a(81536),className:"mr-1"}))}):null},renderOverrideItemTitle:(e,t)=>{const{currentBlockInfo:{onClick:n=e=>c(d.HandleClickItemTitle,{},t),onDoubleClick:i=e=>{p||c(d.HandleDoubleClickItemTitle,{},t)}}}=e,{itemJsons:r,singleLineText:o,searchedText:a,itemJsons:[{itemStateTitle:l,itemStateEditingText:s}],handleAction:c,theme:u,disableDoubleClickTitle:p}=t.props,g=c(d.IsFolder,{draggingItemJsons:null,targetItemJsons:r},t);let h=null;if("string"==typeof s){m.lodash.debounce(()=>{(0,m.focusElementInKeyboardMode)(h,!0)},50)()}const b=a?l.replace(new RegExp(`(${a})`,"gi"),"<strong>$1</strong>"):l,I=t.sanitizer.sanitize(b);return(0,w.jsx)("div",{className:"jimu-tree-item__title",onClick:n,onDoubleClick:i,css:function(){const e=`${g&&!s?1:0}px solid ${u.ref.palette.neutral[700]}`;return m.css`
          &.jimu-tree-item__title {
            display: flex;
            flex: 1;
            align-items: center;
            &:hover {
              outline: ${e};
              outline-offset: 2px;
            }
            > .jimu-tree-item__title-text {
              overflow: hidden;
              text-overflow: ellipsis;
              display: -webkit-box;
              -webkit-box-orient: vertical;
              word-break: break-word;
              -webkit-line-clamp: ${o?1:2};
            }
          }
        `},children:"string"==typeof s?(0,w.jsx)(J.TextInput,{size:"sm",ref:e=>{h=e},className:"jimu-tree-item__editing-input",value:s,onChange:e=>{const n=e.target.value;c(d.HandleEditingTextChange,{itemStateEditingText:n},t)},onBlur:e=>{const n=e.target.value;c(d.HandleExitEditing,{itemStateEditingText:n},t)}}):(0,w.jsx)("div",{className:"jimu-tree-item__title-text",title:l,dangerouslySetInnerHTML:{__html:I}})})},renderOverrideItemCommands:(e,t)=>{const{currentBlockInfo:{commandListProps:n={}}}=e,{itemJsons:i,itemJsons:[{itemStateCommands:r=[]}],handleAction:o}=t.props;return(0,w.jsx)(R,Object.assign({className:"jimu-tree-item__commands",itemCommands:r,data:{refComponent:t,itemJsons:i},onClickItemCommand:e=>{o(d.OnClickItemCommand,e,t)},css:function(){return m.css`
          &.jimu-tree-item__commands {
            display: flex;
            flex: none;
            align-items: center;
          }
        `}},n))},renderOverrideItemDraggableContainer:(e,t)=>(0,w.jsx)("div",{ref:t.dragRef,className:"jimu-tree-item__draggable","data-dndzone-draggable":"true",children:t.renderChildBlocks(e,t)}),renderOverrideItemMainLine:(e,t)=>(0,w.jsx)("div",{className:"jimu-tree-item__main-line",css:function(){return m.css`
          &.jimu-tree-item__main-line {
            display: flex;
            flex: 1;
            align-items: center;
          }
        `},children:t.renderChildBlocks(e,t)}),renderOverrideItemDetailLine:(e,t)=>{const{itemJsons:[{itemStateDetailVisible:n,itemStateDetailContent:i}]}=t.props;return n&&(0,w.jsx)("div",{className:"jimu-tree-item__detail-line",css:function(){return m.css`
          &.jimu-tree-item__detail-line {
            display: flex;
            flex: 0 0 100%;
          }
        `},"aria-expanded":!0,children:i})},renderOverrideItemBody:(e,t)=>{const{handleAction:n,isMultiSelection:i,isSelectable:r,checkboxLinkage:o,onlyShowOnHover:a,itemJsons:[{itemStateTitle:l,itemStateChecked:s,isItemSelectable:c=!0,itemExpandIconShown:u=!1,isCheckboxDisabled:p}]}=t.props,g=k(t.context.isTree,i,t.context.selectionStyle,s,o);let b=c;t.context.isTree&&i&&o&&(b=!u);const I=["jimu-tree-item__body",`jimu-tree-item_selectable_${b}`,`jimu-tree-item_squire_${g}`,`jimu-tree-item_show-on-hover_${a}`].join(" ");return(0,w.jsxs)("div",{className:I,role:"treeitem",tabIndex:0,"aria-label":l,onClick:e=>{n(d.HandleClickItemBody,{isMultiSelection:i,isSelectable:r,checkboxLinkage:o,isItemSelectable:b,itemStateChecked:!s,isCheckboxDisabled:p,event:e},t)},onKeyDown:e=>{h(e)&&e.preventDefault()},onKeyUp:e=>{h(e)&&(e.preventDefault(),n(d.HandleClickItemBody,{isMultiSelection:i,isSelectable:r,checkboxLinkage:o,isItemSelectable:b,itemStateChecked:!s,isCheckboxDisabled:p,event:e},t))},css:function(){return m.css`
          &.jimu-tree-item__body {
            position: relative;
            display: flex;
            flex-flow: row wrap;
            flex: 1;
            align-items: center;
            &.jimu-tree-item_show-on-hover_true {
              .jimu-tree-item__commands {
                opacity: 0;
              }
              &:hover, &:focus-within {
                .jimu-tree-item__commands {
                  opacity: 1;
                }
              }
            }
          }
        `},children:[g&&(0,w.jsx)("div",{className:"item-active-icon-container item-active-icon-container456",children:(0,w.jsx)("div",{className:"item-active-icon"})}),t.renderChildBlocks(e,t)]})},renderOverrideItemContent:(e,t)=>{var i;const{itemJsons:r,handleAction:o,isMultiSelection:a,isSelectable:l,checkboxLinkage:s,treeAlignmentType:c,itemJsons:[{itemStateChecked:u,indeterminate:g,isCheckboxDisabled:h,itemExpandIconShown:b=!1,itemStateTitle:I,itemChildren:f}]}=t.props,[,...v]=r,x=b||(null===(i=p(r))||void 0===i?void 0:i.length)>0,y=1.25*(c===n.Typical?v.length-(x?1:0):v.length-1)+"rem",j=o(d.IsFolder,{draggingItemJsons:null,targetItemJsons:r},t),C=h||t.context.isTree&&j&&(!f||0===(null==f?void 0:f.length))&&2===r.length,S=_(t.context.isTree,a,s);return(0,w.jsxs)("div",{className:"jimu-tree-item__content",css:function(){return m.css`
          &.jimu-tree-item__content {
            display: flex;
            flex: 1;
          }
        `},children:[l&&S&&c===n.Typical&&(0,w.jsx)("div",{className:(0,m.classNames)("d-flex def align-items-center",{"pr-1":!t.context.multiLevel}),children:(0,w.jsx)(J.Checkbox,{"aria-label":I,checked:u,indeterminate:g,disabled:C,onChange:e=>{e.stopPropagation(),C||o(d.HandleCheckboxChanged,{itemStateChecked:e.target.checked},t)}})}),t.context.multiLevel&&(0,w.jsx)("div",{className:"jimu-tree-item__level-padding",style:{width:y}}),t.renderChildBlocks(e,t)]})},renderOverrideItemDroppableContainer:(e,t)=>{return(0,w.jsx)("div",{ref:t.dropZoneRef,className:"jimu-tree-item__droppable","data-dndzone-droppable":"true",css:function(){return m.css`
          &.jimu-tree-item__droppable {
            .jimu-tree-item__list-group-item {
              padding: 0;
              background: unset;
              border: none;
              display: flex;
              flex: 1;
            }
          }
        `},children:(n=t.renderChildBlocks(e,t),t.context.isTree?(0,w.jsx)(J.ListGroupItem,{className:"jimu-tree-item__list-group-item",children:n}):n)});var n},renderOverrideItemSubitems:(e,t)=>{const{itemJsons:[{itemStateExpanded:n,itemStateDisabled:i}],children:r}=t.props;return i?null:Array.isArray(r)&&r.length>0&&(0,w.jsx)(J.Collapse,{className:"jimu-tree-item__subitems",isOpen:!!n,role:"group",css:function(){return m.css`
          &.jimu-tree-item__subitems {
            display: flex;
            flex: 0 0 100%;
            flex-flow: wrap;
          }
        `},children:n&&r})},renderOverrideItem:(e,t)=>{const{currentBlockInfo:{additionalClassName:n=""}}=e,{className:i,theme:r,dndEnabled:o,isMultiSelection:a,isSelectable:l,checkboxLinkage:s,showRemoveIconForDisabledItem:c,itemJsons:[{itemStateDisabled:u,itemStateChecked:p}],handleAction:g,treeStyle:h}=t.props,b=g(d.HandleFindSearchText,{},t),I=g(d.IsItemDisplayable,{},t),f=!!p,v=!!u,x=[n,i,"jimu-tree-item","jimu-tree-item_template",`jimu-tree-item_template-${h.toLowerCase()}`,`jimu-tree-item_dnd-${o}`,`jimu-tree-item_non-selectable-${!l}`,`jimu-tree-item_focused-${f}`,`jimu-tree-item_disabled-${!!v}`].join(" ");return(0,w.jsxs)("div",{className:`jimu-tree-item ${x}`,css:function(){const{size:e="default"}=t.props,n="default"===e?6:"sm"===e?3:10;let i;i=a&&s?"default"===e?6:"sm"===e?4:11:"default"===e?2:"sm"===e?0:6;return m.css`
          &.jimu-tree-item {
            position: relative;
            display: flex;
            flex: 0 0 100%;
            flex-flow: wrap;
            user-select: none;
            &.jimu-tree-item_focused-true {
              .jimu-tree-item__body {
                &:after {
                  content: '';
                  position: absolute;
                  top: 0;
                  left: 0;
                  bottom: 0;
                }
              }
            }
            &.jimu-tree-item_disabled-true {
              .jimu-tree-item__droppable{
                opacity: .7;
                background-color: ${window.jimuConfig.isBuilder?r.ref.palette.neutral[400]:"unset"};
              }
              .jimu-tree-item__mask {
                position: absolute;
                width: 100%;
                height: calc(100% - 0.25rem);
                display: flex;
                align-items: center;
                justify-content: flex-end;
              }
            }
            &.jimu-tree-item_dnd-true {
              [data-dndzone-draggable=true]:hover {
                cursor: pointer !important;
                .jimu-tree-item__drag-handle {
                  opacity: 1;
                }
              }
            }
            [data-dndzone-draggable=true] {
              display: flex;
              flex: 0 0 100%;
              font-weight: 400;
              touch-action: none;
              &[data-dndon-dragging=true]{
                opacity: 0;
              }
            }
            [data-dndzone-droppable=true] {
              display: flex;
              flex: 0 0 100%;
              border: 2px solid transparent; /** space for focus ring */
              &[data-dndon-droppable=true] {
                border-color: transparent;
                &[data-dndon-drop-type=to-top] {
                  .jimu-tree-item__body {
                    box-shadow: 0 -2px 0 0 ${r.sys.color.primary.main};
                  }
                }
                &[data-dndon-drop-type=to-bottom] {
                  .jimu-tree-item__body {
                    box-shadow: 0 2px 0 0 ${r.sys.color.primary.main};
                  }
                }
                &[data-dndon-drop-type=to-inside] {
                  .jimu-tree-item__body {
                    outline: 2px solid ${r.sys.color.primary.main};
                    outline-offset: -2px;
                  }
                }
                &[data-dndon-drop-type=to-nowhere] {
                  opacity: .2;
                }
              }
            }
          }
          &.jimu-tree-item_template {
            padding-top: 0.25rem;
            &:first-of-type {
              padding-top: 0;
              &.jimu-tree-item_disabled-true {
                .jimu-tree-item__mask {
                  height: 100%;
                }
              }
            }
            .jimu-tree-item__detail-line {
            }
            .jimu-tree-item__body {
              line-height: 1.3;
              &:hover {
              }
              &:focus {
                outline-offset: 0;
              }
            }
            .jimu-tree-item__drag-handle {
              opacity: 0;
              &:focus {
                outline-offset: 1px;
                opacity: 1;
              }
            }
            .jimu-tree-item__children-toggle,
            .jimu-tree-item__drag-handle,
            .jimu-tree-item__detail-toggle,
            .jimu-tree-item__icon {
              padding: 0 .125rem;
            }
          }

          &.jimu-tree-item_template-basic {
            .jimu-tree-item__subitems .jimu-tree-item_template-basic:first-of-type {
              padding-top: 0.25rem;
            }
            .jimu-tree-item__content {
              color:${window.jimuConfig.isBuilder?r.ref.palette.black:"inherit"};
            }

            /*
            Can't add bgColor for the whole item since it could contain sub-items.
              &:hover {
                background-color: '';
              }
            */
            .jimu-tree-item__body {
              &:hover {
                background-color: ${window.jimuConfig.isBuilder?r.ref.palette.neutral[500]:"rgba(0, 0, 0, 0.20)"};
              }

              &.jimu-tree-item_selectable_true {
                border: ${o?"1px solid transparent":"none"};
              }
              &.jimu-tree-item_selectable_false {
                background: ${window.jimuConfig.isBuilder?r.ref.palette.neutral[500]:"rgba(0, 0, 0, 0.20)"};
                opacity: ${window.jimuConfig.isBuilder?.5:1};
              }
              .jimu-tree-item__main-line {
                padding: ${m.polished.rem(i)} 0.5rem ${m.polished.rem(i)} 0.125rem;
              }
            }
          }

          &.jimu-tree-item_template-card {
            &.jimu-tree-item_focused-true {
              .jimu-tree-item__body {
                &:after {
                  // Only for List & Single
                  border-left: ${t.context.isTree||a?"none":".125rem solid var(--sys-color-action-selected)"} ;
                }
                .item-active-icon-container {
                  position: absolute;
                  top: -1px;
                  right: -1px;
                  .item-active-icon {
                    width: 0;
                    height: 0;
                    border-top: 0.75rem var(--sys-color-action-selected) solid;
                    border-left: 0.75rem transparent solid;
                    background-color: transparent;
                  }
                }
              }
            }

            .jimu-tree-item__subitems .jimu-tree-item_template-card:first-of-type {
              padding-top: 0.25rem;
            }
            .jimu-tree-item__content {
              color:${window.jimuConfig.isBuilder?r.ref.palette.black:"inherit"};
            }
            .jimu-tree-item__body {
              background-color: ${window.jimuConfig.isBuilder?r.ref.palette.neutral[600]:"unset"};
              &.jimu-tree-item_selectable_true {
                border: ${window.jimuConfig.isBuilder?"none":"1px solid var(--sys-color-divider-secondary)"};
                border-radius: ${window.jimuConfig.isBuilder?"none":"var(--sys-shape-1)"};
                &.jimu-tree-item_squire_true {
                  border: 1px solid var(--sys-color-action-selected);
                }
                &:hover {
                  color:${window.jimuConfig.isBuilder?"inherit":"var(--sys-color-action-text)"};
                  background-color: ${window.jimuConfig.isBuilder?m.polished.rgba(r.ref.palette.neutral[600],.8):"var(--sys-color-action-hover)"};
                }
              }
              .jimu-tree-item__main-line {
                padding: ${m.polished.rem(n)} 0.5rem ${m.polished.rem(n)} 0.125rem;
              }
            }
            &.jimu-tree-item_disabled-false {
              .jimu-tree-item__content .jimu-tree-item__body:hover {
                cursor: default!important;
                color: inherit;
                background-color: ${window.jimuConfig.isBuilder?r.ref.palette.neutral[600]:"var(--sys-color-action-hover)"};
              }
            }
          }

          // isSelectable is false
          &.jimu-tree-item_non-selectable-true {
            &.jimu-tree-item_template-basic {
              .jimu-tree-item__body, .jimu-tree-item__body:hover {
                background-color: transparent !important;
              }
            }
            &.jimu-tree-item_template-card .jimu-tree-item__body:hover {
              /* color: inherit !important; */
              background-color: ${window.jimuConfig.isBuilder?r.ref.palette.neutral[600]:"unset"} !important;
            }
            .jimu-tree-item__title:hover {
              outline: none;
            }
          }
        `},style:{display:b&&I?void 0:"none"},children:[t.renderChildBlocks(e,t),v&&(0,w.jsx)("div",{className:"jimu-tree-item__mask",children:c&&(0,w.jsx)(J.Tooltip,{title:t.intl.formatMessage({id:"delete",defaultMessage:m.defaultMessages.delete}),children:(0,w.jsx)(J.Button,{icon:!0,type:"default",size:"sm",className:"mr-1",onClick:e=>{e.stopPropagation(),g(d.HandleDisabledItemRemoved,{},t)},children:(0,w.jsx)(te,{})})})})]})},handleInitTreeItemDndDropZone:(e,t)=>{const{type:n}=e;if("mount"===n){const e=t.dndInteract;e.dynamicDrop(!0),t.dropZoneInteractable=e(t.dropZoneRef.current).dropzone({accept:"[data-dndzone-draggable=true]",overlap:"pointer",ondropmove:e=>{const{target:n,relatedTarget:i}=e,{itemJsons:r,itemJsons:[{itemStateDisabled:o}],withStates:a,handleAction:l}=t.props,{searchForText:s}=a,m=i.getBoundingClientRect(),c=n.getBoundingClientRect(),u=+i.getAttribute("data-dndon-starty"),p=m.top+u,g=l(d.GetDragItemJsons,{dragEvent:e.dragEvent},t);if(!g)return;const[h]=g.itemJsons,b=["to-nowhere","to-top",...t.context.isTree&&!o?["to-inside"]:[],"to-bottom"].find((e,t,n)=>"to-nowhere"===e?r.includes(h)||!!s:p<c.top+c.height*t/(n.length-1)?e:null);let I=b;if(t.context.isTree&&!o&&"to-nowhere"!==b){l(d.IsItemDroppable,{draggingItemJsons:g.itemJsons,targetItemJsons:r,dropType:I},t)||(I="to-nowhere")}n.setAttribute("data-dndon-drop-type",I)},ondragenter:e=>{const{target:t}=e;t.setAttribute("data-dndon-droppable","true")},ondragleave:e=>{const{target:t}=e;t.removeAttribute("data-dndon-droppable"),t.removeAttribute("data-dndon-drop-type")},ondrop:e=>{m.lodash.defer(()=>{const{target:n}=e,{itemJsons:i,handleAction:r}=t.props,o=e.target.getAttribute("data-dndon-drop-type"),a=r(d.GetDragItemJsons,{dragEvent:e.dragEvent},t);r(d.SetDragItemJsons,{itemJsons:i,dragEvent:e.dragEvent,type:"dragend"},t),r(d.HandleDidDrop,{dropType:o,dragItem:a},t),n.removeAttribute("data-dndon-droppable"),n.removeAttribute("data-dndon-drop-type")})}})}"unmount"===n&&t.dropZoneInteractable&&(t.dropZoneInteractable.unset(),t.dropZoneInteractable=null)},handleInitTreeItemDndDrag:(e,t)=>{const{type:n}=e;if("mount"===n){const e=t.dndInteract;t.dragInteractable=e(t.dragRef.current).draggable({inertia:!1,modifiers:[],autoScroll:{container:document.getElementById(t.context.uuid)},onstart:e=>{if(O(e))return;t.dragTriggered=!0;const{target:n,clientX:i,clientY:r}=e;n.style.position="fixed";const{itemJsons:o,handleAction:a}=t.props;a(d.SetDragItemJsons,{itemJsons:o,dragEvent:e,type:"dragstart"},t);const l=n.getBoundingClientRect();n.setAttribute("data-dndon-limitx",Math.abs(l.right-l.left)/2),n.setAttribute("data-dndon-startx",i-l.left),n.setAttribute("data-dndon-starty",r-l.top),n.setAttribute("data-dndon-dragging","true")},onmove:e=>{if(O(e))return;const{target:t,clientX:n,clientY:i,clientX0:r,clientY0:o}=e;let a=n-r;const l=t.getAttribute("data-dndon-limitx");a=a>0?Math.min(a,l):Math.max(a,-l);const s=i-o;t.style.webkitTransform=`translate(${a}px, ${s}px)`,t.style.transform=`translate(${a}px, ${s}px)`},onend:e=>{if(O(e))return;const{target:t}=e;t.style.position=null,t.style.webkitTransform="",t.style.transform="",t.removeAttribute("data-dndon-startx"),t.removeAttribute("data-dndon-starty"),t.removeAttribute("data-dndon-dragging")}}).on("click",e=>{t.dragTriggered&&e.stopImmediatePropagation(),t.dragTriggered=!1})}"unmount"===n&&t.dragInteractable&&(t.dragInteractable.unset(),t.dragInteractable=null)},handleDidDrop:(e,t)=>{const{itemJsons:n}=t.props,{dropType:i,dragItem:r}=e;if(["to-top","to-inside","to-bottom"].includes(i)){const e=r.itemJsons,o=n,[a]=e,[l]=o,s=p(e.slice(1)),m=p(o.slice(1)),c=p(o),u=s.indexOf(a),g="to-inside"===i?o:o.slice(1);let h="to-top"===i?m.indexOf(l):"to-bottom"===i?m.indexOf(l)+1:(c||[]).length;const b=p(g);h+=s===b&&u<h?-1:0;const I=(e,t)=>{const{dragItemParentChildren:n,dragItemJson:i,dragItemIndex:r,targetDropItemChildren:o,targetDropItemJsons:a,targetDropItemIndex:l}=e;if(n.splice(r,1),o)o.splice(l,0,i);else{const[e]=a;e.itemChildren=[i]}};let f={updateType:d.HandleDidDrop,parentDragItemJsons:e.slice(1),dragItemParentChildren:s,dragItemIndex:u,dragItemJsons:e,dragItemJson:a,targetDropItemJsons:g,targetDropItemChildren:b,targetDropItemIndex:h,dropType:i,itemJsons:n,muteUpdate:I};I(f,t);const v=S(f,t);v&&(f=Object.assign(f,{itemJsons:[...n.slice(0,n.length-1),v]})),t.props.handleAction(d.HandleUpdateItem,f,t)}t.props.handleAction(d.OnDidDrop,e,t)},handleDisabledItemRemoved:(e,t)=>{const{itemJsons:n}=t.props,i=n,[r]=i,o=p(i.slice(1)),a=o.indexOf(r),l={updateType:d.HandleDisabledItemRemoved,itemJsons:n};o.splice(a,1),t.props.handleAction(d.HandleUpdateItem,l,t)},handleToggleDetail:(e,t)=>{const{itemStateDetailVisible:n}=e,{itemJsons:i}=t.props,[r]=i;t.props.handleAction(d.HandleUpdateItem,{updateType:d.HandleToggleDetail,changeItemJson:{itemStateDetailVisible:n},currentItemJson:r,itemJsons:i},t),t.props.handleAction(d.OnToggleDetail,e,t)},handleExpandItem:(e,t)=>{const{itemStateExpanded:n}=e,{itemJsons:i}=t.props,[r]=i;t.props.handleAction(d.HandleUpdateItem,{updateType:d.HandleExpandItem,changeItemJson:{itemStateExpanded:n},currentItemJson:r,itemJsons:i},t),t.props.handleAction(d.OnExpandItem,e,t)},handleEditingTextChange:(e,t)=>{const{itemStateEditingText:n}=e,{itemJsons:i}=t.props,[r]=i;t.props.handleAction(d.HandleUpdateItem,{updateType:d.HandleEditingTextChange,changeItemJson:{itemStateEditingText:n||""},currentItemJson:r,itemJsons:i},t),t.props.handleAction(d.OnEditingTextChange,e,t)},handleExitEditing:(e,t)=>{const{itemStateEditingText:n}=e,{itemJsons:i}=t.props,[r]=i;t.props.handleAction(d.HandleUpdateItem,{updateType:d.HandleExitEditing,changeItemJson:{itemStateEditingText:null,itemStateTitle:n||""},currentItemJson:r,itemJsons:i},t),t.props.handleAction(d.OnExitEditing,e,t)},handleFindSearchText:(e,t)=>{const{itemJsons:[{itemKey:n}],withStates:{searchForText:i}}=t.props;return(n||"").match(i||"")},isItemDisplayable:(e,t)=>!0,handleClickItemBody:(e,t)=>{const{itemStateChecked:n,isSelectable:i,isItemSelectable:r,isCheckboxDisabled:o,isMultiSelection:a,checkboxLinkage:l}=e;if(i)if(r&&!o){if(_(t.context.isTree,a,l))return e.isTriggeredByBodyClick=!0,void t.props.handleAction(d.HandleCheckboxChanged,e,t);{const{itemJsons:e}=t.props,[i]=e;let r={updateType:d.HandleCheckboxChanged,changeItemJson:{itemStateChecked:n||!1},currentItemJson:i,itemJsons:e};r=x(t.context.isTree,a,r),t.props.handleAction(d.OnUpdateItem,r,t)}t.props.handleAction(d.OnClickItemBody,{event:null==e?void 0:e.event},t)}else t.props.handleAction(d.OnClickItemBody,{},t)},handleDoubleClickItemTitle:(e,t)=>{const{itemJsons:[{itemStateTitle:n}]}=t.props;t.props.handleAction(d.HandleStartEditing,{itemStateEditingText:n},t),t.props.handleAction(d.OnDoubleClickItemTitle,e,t)},handleCheckboxChanged:(e,t)=>{const{itemStateChecked:n,isTriggeredByBodyClick:i,isMultiSelection:o}=e,{itemJsons:a}=t.props,[l]=a;let s={updateType:d.HandleCheckboxChanged,changeItemJson:{itemStateChecked:n||!1},currentItemJson:l,itemJsons:a};s=t.context.selectionStyle===r.CheckSelection?x(t.context.isTree,o,s):v(t.context.isTree,s),t.props.handleAction(d.OnUpdateItem,s,t),i&&t.props.handleAction(d.OnClickItemBody,s,t)},handleStartEditing:(e,t)=>{const{itemStateEditingText:n}=e,{itemJsons:i}=t.props,[r]=i;t.props.handleAction(d.HandleUpdateItem,{updateType:d.HandleStartEditing,changeItemJson:{itemStateEditingText:n||""},currentItemJson:r,itemJsons:i},t)},handleUpdateItem:(e,t)=>{e.changeItemJson&&(e=f(t.context.isTree,e)),t.props.handleAction(d.OnUpdateItem,e,t)},isItemDroppable:(e,t)=>!0,isFolder:(e,t)=>!1,getDragItemJsons:null,setDragItemJsons:null,handleClickItemTitle:null,handleFocusItem:null,onToggleDetail:null,onExpandItem:null,onEditingTextChange:null,onExitEditing:null,onDidDrop:null,onClickItemBody:null,onDoubleClickItemTitle:null,onClickItemCommand:null,onUpdateItem:null},oe.itemBlockInfos={[n.Typical]:{name:d.RenderOverrideItem,children:[{name:d.RenderOverrideItemDroppableContainer,children:[{name:d.RenderOverrideItemContent,children:[{name:d.RenderOverrideItemChildrenToggle},{name:d.RenderOverrideItemBody,children:[{name:d.RenderOverrideItemMainLine,children:[{name:d.RenderOverrideItemDraggableContainer,children:[{name:d.RenderOverrideItemDragHandle},{name:d.RenderOverrideItemDetailToggle},{name:d.RenderOverrideItemIcon},{name:d.RenderOverrideItemTitle},{name:d.RenderOverrideItemCommands}]}]},{name:d.RenderOverrideItemDetailLine}]}]}]},{name:d.RenderOverrideItemSubitems}]},[n.Intact]:{name:d.RenderOverrideItem,children:[{name:d.RenderOverrideItemDroppableContainer,children:[{name:d.RenderOverrideItemContent,children:[{name:d.RenderOverrideItemBody,children:[{name:d.RenderOverrideItemMainLine,children:[{name:d.RenderOverrideItemDraggableContainer,children:[{name:d.RenderOverrideItemDragHandle},{name:d.RenderOverrideItemChildrenToggle},{name:d.RenderOverrideItemDetailToggle},{name:d.RenderOverrideItemIcon},{name:d.RenderOverrideItemTitle},{name:d.RenderOverrideItemCommands}]}]},{name:d.RenderOverrideItemDetailLine}]}]}]},{name:d.RenderOverrideItemSubitems}]}},oe.defaultProps=Object.assign({theme:{},className:"",treeAlignmentType:n.Typical,treeStyle:t.Card,dndEnabled:!1,withStates:{},handleAction:g},oe.defaultHandleActionMap);const ae=(0,D.withTheme)((0,m.injectIntl)(oe));class le extends m.React.Component{constructor(e){super(e),this.state={dragItems:[]}}render(){return this.props.handleAction(s.RenderOverrideMain,{},this)}renderItemJson(e){const{treeAlignmentType:t,treeStyle:n,collapseStyle:i,isSelectable:r,isMultiSelection:o,singleLineText:a,searchedText:l,checkboxLinkage:s,dndEnabled:m,onlyShowOnHover:c,disableDoubleClickTitle:u,withStates:g,size:h="default",showRemoveIconForDisabledItem:b}=this.props,[I,...f]=e,{itemKey:v,itemStateExpanded:x,itemStateEditingText:y}=I,j=p(e),C=["jimu-tree-main__item",`jimu-tree-main__item_level-${f.length}`,`jimu-tree-main__item_editing-${"string"==typeof y}`,...j?[`jimu-tree-main__item_expandable-${!!j}`,`jimu-tree-main__item_expanded-${!!x}`]:[]].join(" ");return(0,w.jsx)(ae,Object.assign({className:C,treeAlignmentType:t,treeStyle:n,singleLineText:a,searchedText:l,collapseStyle:i,isSelectable:r,isMultiSelection:r&&o,checkboxLinkage:s,itemJsons:e,size:h,dndEnabled:m,onlyShowOnHover:c,disableDoubleClickTitle:u,showRemoveIconForDisabledItem:b,withStates:g},Object.assign({},...Object.values(d).map(e=>{var t;return{[e]:null===(t=this.props[e])||void 0===t?void 0:t.bind(this)}})),{children:(j||[]).map(t=>this.renderItemJson([t,...e]))}),v)}}le.defaultHandleActionMap={renderOverrideMain:(e,t)=>{var n,i,r,o;const{className:a,topTag:l,isTree:s,uuid:d,rootItemVisible:c,rootItemJson:u,isMultiSelection:g,checkboxLinkage:h,treeStyle:b}=t.props,I=u?p([u]):null,f=(null===(i=null===(n=null==u?void 0:u.itemChildren)||void 0===n?void 0:n.filter(e=>{var t;return(null===(t=null==e?void 0:e.itemChildren)||void 0===t?void 0:t.length)>0}))||void 0===i?void 0:i.length)>0,v=l,x=T(s,g,b,h),y=null===(o=null===(r=(0,m.getAppStore)().getState())||void 0===r?void 0:r.appContext)||void 0===o?void 0:o.isRTL;return(0,w.jsx)(M.Provider,{value:{isTree:s,selectionStyle:x,multiLevel:f,uuid:d,isRTL:y},children:(0,w.jsx)(v,{className:`jimu-tree-main ${a||""}`,css:function(){return m.css`
          &.jimu-tree-main {
            width: 100%;
            overflow-x: hidden;
          }
        `},role:"tree",children:c?t.renderItemJson([u]):(I||[]).map(e=>(0,w.jsx)(m.React.Fragment,{children:t.renderItemJson([e,u])},e.itemKey))})})},setDragItemJsons(e,t){this.setState(({dragItems:t})=>({dragItems:[...t.filter(t=>t.dragEvent.target!==e.dragEvent.target),..."dragstart"===e.type?[e]:[]]}))},getDragItemJsons(e,t){return this.state.dragItems.find(t=>t.dragEvent.target===e.dragEvent.target)}},le.defaultProps=Object.assign({className:"",topTag:"div",treeAlignmentType:n.Typical,singleLineText:!1,treeStyle:t.Card,rootItemVisible:!1,dndEnabled:!1,withStates:{},handleAction:g},le.defaultHandleActionMap);class se extends m.React.Component{constructor(e){super(e),se.count++,this.localRandomId="jimu-tree-"+se.count,this.state={searchForText:"",filterEnabled:!1}}render(){return this.props.handleAction(o.RenderOverride,{},this)}}se.count=-1,se.defaultHandleActionMap={renderOverride:(e,t)=>{var n;const{className:i,size:r,topTag:o,isTree:a=!0,treeAlignmentType:l,collapseStyle:c,showCheckbox:u=!0,isSelectable:p=!0,isMultiSelection:g=!0,checkboxLinkage:h=!0,treeStyle:b,singleLineText:I,searchedText:f,disableDoubleClickTitle:v=!1,rootItemJson:x,rootItemVisible:y,dndEnabled:j,onlyShowOnHover:C,showRemoveIconForDisabledItem:S,intl:_,forwardRef:T}=t.props,{searchForText:k,filterEnabled:O}=t.state,D=["jimu-tree",i,`jimu-tree_template-${b.toLowerCase()}`,`jimu-tree_searched-text-${!!k}`,`jimu-tree_filter-enabled-${!!O}`].join(" ");let J="";a||(null===(n=null==x?void 0:x.itemChildren)||void 0===n?void 0:n.length)>0||(J=_.formatMessage({id:"emptyListWarning",defaultMessage:"emptyListWarning"}));const E=o;return(0,w.jsxs)(E,{ref:T,className:D,id:t.localRandomId,tabIndex:-1,css:function(){return m.css`
          &.jimu-tree {
            display: flex;
            flex-flow: wrap;
            height: 100%;
            overflow-y: auto;
            &.jimu-tree_is-list-false {
              .jimu-tree-search,
              .jimu-tree-mod__widget_filter {
                visibility: hidden;
              }
            }
            &.jimu-tree_searched-text-true,
            &.jimu-tree_filter-enabled-true {
              .jimu-tree-mod__widget_add {
                visibility: hidden;
              }
            }
          }
        `},children:[J&&(0,w.jsx)("div",{"aria-live":"polite",className:"sr-only",children:J}),(0,w.jsx)(le,Object.assign({className:"",uuid:t.localRandomId,treeAlignmentType:l,collapseStyle:c,isSelectable:p,isMultiSelection:null!=g?g:u,checkboxLinkage:h,treeStyle:b,singleLineText:I,searchedText:f,topTag:E,size:r,isTree:a,rootItemJson:x,rootItemVisible:y,dndEnabled:j,onlyShowOnHover:C,disableDoubleClickTitle:v,showRemoveIconForDisabledItem:S,withStates:t.state},Object.assign({},...[...Object.values(d),...Object.values(s)].map(e=>{var n;return{[e]:null===(n=t.props[e])||void 0===n?void 0:n.bind(t)}}))))]})},isItemDisplayable(e,t){const{itemJsons:[{itemStateChecked:n}]}=t.props;return!this.state.filterEnabled||!!n}},se.defaultProps=Object.assign({theme:(0,m.Immutable)({}),className:"",topTag:"div",treeAlignmentType:n.Typical,treeStyle:t.Card,rootItemVisible:!1,dndEnabled:!1,onlyShowOnHover:!1,handleAction:g},se.defaultHandleActionMap);const de=(0,D.withTheme)((0,m.injectIntl)(se));var me=function(e,t){var n={};for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&t.indexOf(i)<0&&(n[i]=e[i]);if(null!=e&&"function"==typeof Object.getOwnPropertySymbols){var r=0;for(i=Object.getOwnPropertySymbols(e);r<i.length;r++)t.indexOf(i[r])<0&&Object.prototype.propertyIsEnumerable.call(e,i[r])&&(n[i[r]]=e[i[r]])}return n};function ce(e){const{className:i="",itemsJson:r=[],showCheckbox:o=!1,isSelectable:a=!0,isMultiSelection:l=!1,autoHandleFocus:s=!0,treeAlignmentType:d=n.Intact,treeStyle:c=t.Card,forwardRef:u}=e,p=me(e,["className","itemsJson","showCheckbox","isSelectable","isMultiSelection","autoHandleFocus","treeAlignmentType","treeStyle","forwardRef"]),g=m.React.useRef(null),h=m.React.useRef(e.itemsJson);return m.React.useEffect(()=>{if(s&&window.jimuConfig.isBuilder&&(0,m.isKeyboardMode)()&&h.current.length>e.itemsJson.length){const t=document.querySelector(`#${g.current.id}`),n=t.querySelectorAll(".jimu-tree-item__body.jimu-tree-item_selectable_true"),i=e=>{const{itemStateCommands:t}=e;return me(e,["itemStateCommands"])},r=h.current.findIndex(t=>!e.itemsJson.some(e=>m.lodash.isDeepEqual(i(e),i(t))));let o;o=n.length>r?n[r]:n.length>0?n[n.length-1]:t,(0,m.focusElementInKeyboardMode)(o,!0)}h.current=e.itemsJson},[e.itemsJson,s]),(0,w.jsx)(de,Object.assign({},p,{className:`${i} jimu-list`,isTree:!1,forwardRef:e=>{g.current=e,null==u||u(e)},isSelectable:a,isMultiSelection:l||o,checkboxLinkage:!1,treeAlignmentType:d,treeStyle:c,rootItemJson:(b=[...r],Object.assign(b,{itemKey:"",itemChildren:b}))}));var b}const ue=(0,D.withTheme)(ce)})(),l})())}}});