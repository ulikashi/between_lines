"use strict";var ReaderViews=(()=>{var Wc=Object.create;var ir=Object.defineProperty;var Hc=Object.getOwnPropertyDescriptor;var $c=Object.getOwnPropertyNames;var Qc=Object.getPrototypeOf,Kc=Object.prototype.hasOwnProperty;var Ae=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),Yc=(e,t)=>{for(var n in t)ir(e,n,{get:t[n],enumerable:!0})},eu=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let l of $c(t))!Kc.call(e,l)&&l!==n&&ir(e,l,{get:()=>t[l],enumerable:!(r=Hc(t,l))||r.enumerable});return e};var fn=(e,t,n)=>(n=e!=null?Wc(Qc(e)):{},eu(t||!e||!e.__esModule?ir(n,"default",{value:e,enumerable:!0}):n,e)),Xc=e=>eu(ir({},"__esModule",{value:!0}),e);var fu=Ae(P=>{"use strict";var pn=Symbol.for("react.element"),Gc=Symbol.for("react.portal"),Zc=Symbol.for("react.fragment"),Jc=Symbol.for("react.strict_mode"),qc=Symbol.for("react.profiler"),bc=Symbol.for("react.provider"),ed=Symbol.for("react.context"),td=Symbol.for("react.forward_ref"),nd=Symbol.for("react.suspense"),rd=Symbol.for("react.memo"),ld=Symbol.for("react.lazy"),tu=Symbol.iterator;function id(e){return e===null||typeof e!="object"?null:(e=tu&&e[tu]||e["@@iterator"],typeof e=="function"?e:null)}var lu={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},iu=Object.assign,ou={};function It(e,t,n){this.props=e,this.context=t,this.refs=ou,this.updater=n||lu}It.prototype.isReactComponent={};It.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};It.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function uu(){}uu.prototype=It.prototype;function Ol(e,t,n){this.props=e,this.context=t,this.refs=ou,this.updater=n||lu}var Dl=Ol.prototype=new uu;Dl.constructor=Ol;iu(Dl,It.prototype);Dl.isPureReactComponent=!0;var nu=Array.isArray,su=Object.prototype.hasOwnProperty,Il={current:null},au={key:!0,ref:!0,__self:!0,__source:!0};function cu(e,t,n){var r,l={},i=null,o=null;if(t!=null)for(r in t.ref!==void 0&&(o=t.ref),t.key!==void 0&&(i=""+t.key),t)su.call(t,r)&&!au.hasOwnProperty(r)&&(l[r]=t[r]);var s=arguments.length-2;if(s===1)l.children=n;else if(1<s){for(var a=Array(s),d=0;d<s;d++)a[d]=arguments[d+2];l.children=a}if(e&&e.defaultProps)for(r in s=e.defaultProps,s)l[r]===void 0&&(l[r]=s[r]);return{$$typeof:pn,type:e,key:i,ref:o,props:l,_owner:Il.current}}function od(e,t){return{$$typeof:pn,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function Fl(e){return typeof e=="object"&&e!==null&&e.$$typeof===pn}function ud(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var ru=/\/+/g;function Ml(e,t){return typeof e=="object"&&e!==null&&e.key!=null?ud(""+e.key):t.toString(36)}function ur(e,t,n,r,l){var i=typeof e;(i==="undefined"||i==="boolean")&&(e=null);var o=!1;if(e===null)o=!0;else switch(i){case"string":case"number":o=!0;break;case"object":switch(e.$$typeof){case pn:case Gc:o=!0}}if(o)return o=e,l=l(o),e=r===""?"."+Ml(o,0):r,nu(l)?(n="",e!=null&&(n=e.replace(ru,"$&/")+"/"),ur(l,t,n,"",function(d){return d})):l!=null&&(Fl(l)&&(l=od(l,n+(!l.key||o&&o.key===l.key?"":(""+l.key).replace(ru,"$&/")+"/")+e)),t.push(l)),1;if(o=0,r=r===""?".":r+":",nu(e))for(var s=0;s<e.length;s++){i=e[s];var a=r+Ml(i,s);o+=ur(i,t,n,a,l)}else if(a=id(e),typeof a=="function")for(e=a.call(e),s=0;!(i=e.next()).done;)i=i.value,a=r+Ml(i,s++),o+=ur(i,t,n,a,l);else if(i==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return o}function or(e,t,n){if(e==null)return e;var r=[],l=0;return ur(e,r,"","",function(i){return t.call(n,i,l++)}),r}function sd(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var ne={current:null},sr={transition:null},ad={ReactCurrentDispatcher:ne,ReactCurrentBatchConfig:sr,ReactCurrentOwner:Il};function du(){throw Error("act(...) is not supported in production builds of React.")}P.Children={map:or,forEach:function(e,t,n){or(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return or(e,function(){t++}),t},toArray:function(e){return or(e,function(t){return t})||[]},only:function(e){if(!Fl(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};P.Component=It;P.Fragment=Zc;P.Profiler=qc;P.PureComponent=Ol;P.StrictMode=Jc;P.Suspense=nd;P.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ad;P.act=du;P.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=iu({},e.props),l=e.key,i=e.ref,o=e._owner;if(t!=null){if(t.ref!==void 0&&(i=t.ref,o=Il.current),t.key!==void 0&&(l=""+t.key),e.type&&e.type.defaultProps)var s=e.type.defaultProps;for(a in t)su.call(t,a)&&!au.hasOwnProperty(a)&&(r[a]=t[a]===void 0&&s!==void 0?s[a]:t[a])}var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){s=Array(a);for(var d=0;d<a;d++)s[d]=arguments[d+2];r.children=s}return{$$typeof:pn,type:e.type,key:l,ref:i,props:r,_owner:o}};P.createContext=function(e){return e={$$typeof:ed,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:bc,_context:e},e.Consumer=e};P.createElement=cu;P.createFactory=function(e){var t=cu.bind(null,e);return t.type=e,t};P.createRef=function(){return{current:null}};P.forwardRef=function(e){return{$$typeof:td,render:e}};P.isValidElement=Fl;P.lazy=function(e){return{$$typeof:ld,_payload:{_status:-1,_result:e},_init:sd}};P.memo=function(e,t){return{$$typeof:rd,type:e,compare:t===void 0?null:t}};P.startTransition=function(e){var t=sr.transition;sr.transition={};try{e()}finally{sr.transition=t}};P.unstable_act=du;P.useCallback=function(e,t){return ne.current.useCallback(e,t)};P.useContext=function(e){return ne.current.useContext(e)};P.useDebugValue=function(){};P.useDeferredValue=function(e){return ne.current.useDeferredValue(e)};P.useEffect=function(e,t){return ne.current.useEffect(e,t)};P.useId=function(){return ne.current.useId()};P.useImperativeHandle=function(e,t,n){return ne.current.useImperativeHandle(e,t,n)};P.useInsertionEffect=function(e,t){return ne.current.useInsertionEffect(e,t)};P.useLayoutEffect=function(e,t){return ne.current.useLayoutEffect(e,t)};P.useMemo=function(e,t){return ne.current.useMemo(e,t)};P.useReducer=function(e,t,n){return ne.current.useReducer(e,t,n)};P.useRef=function(e){return ne.current.useRef(e)};P.useState=function(e){return ne.current.useState(e)};P.useSyncExternalStore=function(e,t,n){return ne.current.useSyncExternalStore(e,t,n)};P.useTransition=function(){return ne.current.useTransition()};P.version="18.3.1"});var ar=Ae((Vp,pu)=>{"use strict";pu.exports=fu()});var Nu=Ae(M=>{"use strict";function Al(e,t){var n=e.length;e.push(t);e:for(;0<n;){var r=n-1>>>1,l=e[r];if(0<cr(l,t))e[r]=t,e[n]=l,n=r;else break e}}function xe(e){return e.length===0?null:e[0]}function fr(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;e:for(var r=0,l=e.length,i=l>>>1;r<i;){var o=2*(r+1)-1,s=e[o],a=o+1,d=e[a];if(0>cr(s,n))a<l&&0>cr(d,s)?(e[r]=d,e[a]=n,r=a):(e[r]=s,e[o]=n,r=o);else if(a<l&&0>cr(d,n))e[r]=d,e[a]=n,r=a;else break e}}return t}function cr(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}typeof performance=="object"&&typeof performance.now=="function"?(mu=performance,M.unstable_now=function(){return mu.now()}):(jl=Date,vu=jl.now(),M.unstable_now=function(){return jl.now()-vu});var mu,jl,vu,Oe=[],qe=[],cd=1,ye=null,J=3,pr=!1,kt=!1,vn=!1,yu=typeof setTimeout=="function"?setTimeout:null,ku=typeof clearTimeout=="function"?clearTimeout:null,hu=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function Bl(e){for(var t=xe(qe);t!==null;){if(t.callback===null)fr(qe);else if(t.startTime<=e)fr(qe),t.sortIndex=t.expirationTime,Al(Oe,t);else break;t=xe(qe)}}function Wl(e){if(vn=!1,Bl(e),!kt)if(xe(Oe)!==null)kt=!0,$l(Hl);else{var t=xe(qe);t!==null&&Ql(Wl,t.startTime-e)}}function Hl(e,t){kt=!1,vn&&(vn=!1,ku(hn),hn=-1),pr=!0;var n=J;try{for(Bl(t),ye=xe(Oe);ye!==null&&(!(ye.expirationTime>t)||e&&!Eu());){var r=ye.callback;if(typeof r=="function"){ye.callback=null,J=ye.priorityLevel;var l=r(ye.expirationTime<=t);t=M.unstable_now(),typeof l=="function"?ye.callback=l:ye===xe(Oe)&&fr(Oe),Bl(t)}else fr(Oe);ye=xe(Oe)}if(ye!==null)var i=!0;else{var o=xe(qe);o!==null&&Ql(Wl,o.startTime-t),i=!1}return i}finally{ye=null,J=n,pr=!1}}var mr=!1,dr=null,hn=-1,wu=5,Su=-1;function Eu(){return!(M.unstable_now()-Su<wu)}function Ul(){if(dr!==null){var e=M.unstable_now();Su=e;var t=!0;try{t=dr(!0,e)}finally{t?mn():(mr=!1,dr=null)}}else mr=!1}var mn;typeof hu=="function"?mn=function(){hu(Ul)}:typeof MessageChannel<"u"?(Vl=new MessageChannel,gu=Vl.port2,Vl.port1.onmessage=Ul,mn=function(){gu.postMessage(null)}):mn=function(){yu(Ul,0)};var Vl,gu;function $l(e){dr=e,mr||(mr=!0,mn())}function Ql(e,t){hn=yu(function(){e(M.unstable_now())},t)}M.unstable_IdlePriority=5;M.unstable_ImmediatePriority=1;M.unstable_LowPriority=4;M.unstable_NormalPriority=3;M.unstable_Profiling=null;M.unstable_UserBlockingPriority=2;M.unstable_cancelCallback=function(e){e.callback=null};M.unstable_continueExecution=function(){kt||pr||(kt=!0,$l(Hl))};M.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):wu=0<e?Math.floor(1e3/e):5};M.unstable_getCurrentPriorityLevel=function(){return J};M.unstable_getFirstCallbackNode=function(){return xe(Oe)};M.unstable_next=function(e){switch(J){case 1:case 2:case 3:var t=3;break;default:t=J}var n=J;J=t;try{return e()}finally{J=n}};M.unstable_pauseExecution=function(){};M.unstable_requestPaint=function(){};M.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=J;J=e;try{return t()}finally{J=n}};M.unstable_scheduleCallback=function(e,t,n){var r=M.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?r+n:r):n=r,e){case 1:var l=-1;break;case 2:l=250;break;case 5:l=1073741823;break;case 4:l=1e4;break;default:l=5e3}return l=n+l,e={id:cd++,callback:t,priorityLevel:e,startTime:n,expirationTime:l,sortIndex:-1},n>r?(e.sortIndex=n,Al(qe,e),xe(Oe)===null&&e===xe(qe)&&(vn?(ku(hn),hn=-1):vn=!0,Ql(Wl,n-r))):(e.sortIndex=l,Al(Oe,e),kt||pr||(kt=!0,$l(Hl))),e};M.unstable_shouldYield=Eu;M.unstable_wrapCallback=function(e){var t=J;return function(){var n=J;J=t;try{return e.apply(this,arguments)}finally{J=n}}}});var xu=Ae((Bp,Cu)=>{"use strict";Cu.exports=Nu()});var Lc=Ae(he=>{"use strict";var dd=ar(),me=xu();function g(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Ms=new Set,Un={};function Mt(e,t){nn(e,t),nn(e+"Capture",t)}function nn(e,t){for(Un[e]=t,e=0;e<t.length;e++)Ms.add(t[e])}var Ke=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),mi=Object.prototype.hasOwnProperty,fd=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,_u={},Pu={};function pd(e){return mi.call(Pu,e)?!0:mi.call(_u,e)?!1:fd.test(e)?Pu[e]=!0:(_u[e]=!0,!1)}function md(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function vd(e,t,n,r){if(t===null||typeof t>"u"||md(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function ie(e,t,n,r,l,i,o){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=l,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=i,this.removeEmptyString=o}var Z={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){Z[e]=new ie(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];Z[t]=new ie(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){Z[e]=new ie(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){Z[e]=new ie(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){Z[e]=new ie(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){Z[e]=new ie(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){Z[e]=new ie(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){Z[e]=new ie(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){Z[e]=new ie(e,5,!1,e.toLowerCase(),null,!1,!1)});var oo=/[\-:]([a-z])/g;function uo(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(oo,uo);Z[t]=new ie(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(oo,uo);Z[t]=new ie(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(oo,uo);Z[t]=new ie(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){Z[e]=new ie(e,1,!1,e.toLowerCase(),null,!1,!1)});Z.xlinkHref=new ie("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){Z[e]=new ie(e,1,!1,e.toLowerCase(),null,!0,!0)});function so(e,t,n,r){var l=Z.hasOwnProperty(t)?Z[t]:null;(l!==null?l.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(vd(t,n,l,r)&&(n=null),r||l===null?pd(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):l.mustUseProperty?e[l.propertyName]=n===null?l.type===3?!1:"":n:(t=l.attributeName,r=l.attributeNamespace,n===null?e.removeAttribute(t):(l=l.type,n=l===3||l===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var Ze=dd.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,vr=Symbol.for("react.element"),Ut=Symbol.for("react.portal"),Vt=Symbol.for("react.fragment"),ao=Symbol.for("react.strict_mode"),vi=Symbol.for("react.profiler"),Os=Symbol.for("react.provider"),Ds=Symbol.for("react.context"),co=Symbol.for("react.forward_ref"),hi=Symbol.for("react.suspense"),gi=Symbol.for("react.suspense_list"),fo=Symbol.for("react.memo"),et=Symbol.for("react.lazy");Symbol.for("react.scope");Symbol.for("react.debug_trace_mode");var Is=Symbol.for("react.offscreen");Symbol.for("react.legacy_hidden");Symbol.for("react.cache");Symbol.for("react.tracing_marker");var zu=Symbol.iterator;function gn(e){return e===null||typeof e!="object"?null:(e=zu&&e[zu]||e["@@iterator"],typeof e=="function"?e:null)}var V=Object.assign,Kl;function xn(e){if(Kl===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Kl=t&&t[1]||""}return`
`+Kl+e}var Yl=!1;function Xl(e,t){if(!e||Yl)return"";Yl=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(d){var r=d}Reflect.construct(e,[],t)}else{try{t.call()}catch(d){r=d}e.call(t.prototype)}else{try{throw Error()}catch(d){r=d}e()}}catch(d){if(d&&r&&typeof d.stack=="string"){for(var l=d.stack.split(`
`),i=r.stack.split(`
`),o=l.length-1,s=i.length-1;1<=o&&0<=s&&l[o]!==i[s];)s--;for(;1<=o&&0<=s;o--,s--)if(l[o]!==i[s]){if(o!==1||s!==1)do if(o--,s--,0>s||l[o]!==i[s]){var a=`
`+l[o].replace(" at new "," at ");return e.displayName&&a.includes("<anonymous>")&&(a=a.replace("<anonymous>",e.displayName)),a}while(1<=o&&0<=s);break}}}finally{Yl=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?xn(e):""}function hd(e){switch(e.tag){case 5:return xn(e.type);case 16:return xn("Lazy");case 13:return xn("Suspense");case 19:return xn("SuspenseList");case 0:case 2:case 15:return e=Xl(e.type,!1),e;case 11:return e=Xl(e.type.render,!1),e;case 1:return e=Xl(e.type,!0),e;default:return""}}function yi(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Vt:return"Fragment";case Ut:return"Portal";case vi:return"Profiler";case ao:return"StrictMode";case hi:return"Suspense";case gi:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case Ds:return(e.displayName||"Context")+".Consumer";case Os:return(e._context.displayName||"Context")+".Provider";case co:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case fo:return t=e.displayName||null,t!==null?t:yi(e.type)||"Memo";case et:t=e._payload,e=e._init;try{return yi(e(t))}catch{}}return null}function gd(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return yi(t);case 8:return t===ao?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function mt(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Fs(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function yd(e){var t=Fs(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var l=n.get,i=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return l.call(this)},set:function(o){r=""+o,i.call(this,o)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(o){r=""+o},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function hr(e){e._valueTracker||(e._valueTracker=yd(e))}function js(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=Fs(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function $r(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function ki(e,t){var n=t.checked;return V({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function Lu(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=mt(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function Us(e,t){t=t.checked,t!=null&&so(e,"checked",t,!1)}function wi(e,t){Us(e,t);var n=mt(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?Si(e,t.type,n):t.hasOwnProperty("defaultValue")&&Si(e,t.type,mt(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function Tu(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function Si(e,t,n){(t!=="number"||$r(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var _n=Array.isArray;function Zt(e,t,n,r){if(e=e.options,t){t={};for(var l=0;l<n.length;l++)t["$"+n[l]]=!0;for(n=0;n<e.length;n++)l=t.hasOwnProperty("$"+e[n].value),e[n].selected!==l&&(e[n].selected=l),l&&r&&(e[n].defaultSelected=!0)}else{for(n=""+mt(n),t=null,l=0;l<e.length;l++){if(e[l].value===n){e[l].selected=!0,r&&(e[l].defaultSelected=!0);return}t!==null||e[l].disabled||(t=e[l])}t!==null&&(t.selected=!0)}}function Ei(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(g(91));return V({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Ru(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(g(92));if(_n(n)){if(1<n.length)throw Error(g(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:mt(n)}}function Vs(e,t){var n=mt(t.value),r=mt(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function Mu(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function As(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ni(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?As(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var gr,Bs=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,l){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,l)})}:e})(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(gr=gr||document.createElement("div"),gr.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=gr.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Vn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Ln={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},kd=["Webkit","ms","Moz","O"];Object.keys(Ln).forEach(function(e){kd.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Ln[t]=Ln[e]})});function Ws(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||Ln.hasOwnProperty(e)&&Ln[e]?(""+t).trim():t+"px"}function Hs(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,l=Ws(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,l):e[n]=l}}var wd=V({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Ci(e,t){if(t){if(wd[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(g(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(g(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(g(61))}if(t.style!=null&&typeof t.style!="object")throw Error(g(62))}}function xi(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var _i=null;function po(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Pi=null,Jt=null,qt=null;function Ou(e){if(e=rr(e)){if(typeof Pi!="function")throw Error(g(280));var t=e.stateNode;t&&(t=yl(t),Pi(e.stateNode,e.type,t))}}function $s(e){Jt?qt?qt.push(e):qt=[e]:Jt=e}function Qs(){if(Jt){var e=Jt,t=qt;if(qt=Jt=null,Ou(e),t)for(e=0;e<t.length;e++)Ou(t[e])}}function Ks(e,t){return e(t)}function Ys(){}var Gl=!1;function Xs(e,t,n){if(Gl)return e(t,n);Gl=!0;try{return Ks(e,t,n)}finally{Gl=!1,(Jt!==null||qt!==null)&&(Ys(),Qs())}}function An(e,t){var n=e.stateNode;if(n===null)return null;var r=yl(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(g(231,t,typeof n));return n}var zi=!1;if(Ke)try{Ft={},Object.defineProperty(Ft,"passive",{get:function(){zi=!0}}),window.addEventListener("test",Ft,Ft),window.removeEventListener("test",Ft,Ft)}catch{zi=!1}var Ft;function Sd(e,t,n,r,l,i,o,s,a){var d=Array.prototype.slice.call(arguments,3);try{t.apply(n,d)}catch(h){this.onError(h)}}var Tn=!1,Qr=null,Kr=!1,Li=null,Ed={onError:function(e){Tn=!0,Qr=e}};function Nd(e,t,n,r,l,i,o,s,a){Tn=!1,Qr=null,Sd.apply(Ed,arguments)}function Cd(e,t,n,r,l,i,o,s,a){if(Nd.apply(this,arguments),Tn){if(Tn){var d=Qr;Tn=!1,Qr=null}else throw Error(g(198));Kr||(Kr=!0,Li=d)}}function Ot(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function Gs(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Du(e){if(Ot(e)!==e)throw Error(g(188))}function xd(e){var t=e.alternate;if(!t){if(t=Ot(e),t===null)throw Error(g(188));return t!==e?null:e}for(var n=e,r=t;;){var l=n.return;if(l===null)break;var i=l.alternate;if(i===null){if(r=l.return,r!==null){n=r;continue}break}if(l.child===i.child){for(i=l.child;i;){if(i===n)return Du(l),e;if(i===r)return Du(l),t;i=i.sibling}throw Error(g(188))}if(n.return!==r.return)n=l,r=i;else{for(var o=!1,s=l.child;s;){if(s===n){o=!0,n=l,r=i;break}if(s===r){o=!0,r=l,n=i;break}s=s.sibling}if(!o){for(s=i.child;s;){if(s===n){o=!0,n=i,r=l;break}if(s===r){o=!0,r=i,n=l;break}s=s.sibling}if(!o)throw Error(g(189))}}if(n.alternate!==r)throw Error(g(190))}if(n.tag!==3)throw Error(g(188));return n.stateNode.current===n?e:t}function Zs(e){return e=xd(e),e!==null?Js(e):null}function Js(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Js(e);if(t!==null)return t;e=e.sibling}return null}var qs=me.unstable_scheduleCallback,Iu=me.unstable_cancelCallback,_d=me.unstable_shouldYield,Pd=me.unstable_requestPaint,B=me.unstable_now,zd=me.unstable_getCurrentPriorityLevel,mo=me.unstable_ImmediatePriority,bs=me.unstable_UserBlockingPriority,Yr=me.unstable_NormalPriority,Ld=me.unstable_LowPriority,ea=me.unstable_IdlePriority,ml=null,je=null;function Td(e){if(je&&typeof je.onCommitFiberRoot=="function")try{je.onCommitFiberRoot(ml,e,void 0,(e.current.flags&128)===128)}catch{}}var Te=Math.clz32?Math.clz32:Od,Rd=Math.log,Md=Math.LN2;function Od(e){return e>>>=0,e===0?32:31-(Rd(e)/Md|0)|0}var yr=64,kr=4194304;function Pn(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Xr(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,l=e.suspendedLanes,i=e.pingedLanes,o=n&268435455;if(o!==0){var s=o&~l;s!==0?r=Pn(s):(i&=o,i!==0&&(r=Pn(i)))}else o=n&~l,o!==0?r=Pn(o):i!==0&&(r=Pn(i));if(r===0)return 0;if(t!==0&&t!==r&&(t&l)===0&&(l=r&-r,i=t&-t,l>=i||l===16&&(i&4194240)!==0))return t;if((r&4)!==0&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-Te(t),l=1<<n,r|=e[n],t&=~l;return r}function Dd(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Id(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,l=e.expirationTimes,i=e.pendingLanes;0<i;){var o=31-Te(i),s=1<<o,a=l[o];a===-1?((s&n)===0||(s&r)!==0)&&(l[o]=Dd(s,t)):a<=t&&(e.expiredLanes|=s),i&=~s}}function Ti(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function ta(){var e=yr;return yr<<=1,(yr&4194240)===0&&(yr=64),e}function Zl(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function tr(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-Te(t),e[t]=n}function Fd(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var l=31-Te(n),i=1<<l;t[l]=0,r[l]=-1,e[l]=-1,n&=~i}}function vo(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Te(n),l=1<<r;l&t|e[r]&t&&(e[r]|=t),n&=~l}}var T=0;function na(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var ra,ho,la,ia,oa,Ri=!1,wr=[],ot=null,ut=null,st=null,Bn=new Map,Wn=new Map,nt=[],jd="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Fu(e,t){switch(e){case"focusin":case"focusout":ot=null;break;case"dragenter":case"dragleave":ut=null;break;case"mouseover":case"mouseout":st=null;break;case"pointerover":case"pointerout":Bn.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Wn.delete(t.pointerId)}}function yn(e,t,n,r,l,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:i,targetContainers:[l]},t!==null&&(t=rr(t),t!==null&&ho(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,l!==null&&t.indexOf(l)===-1&&t.push(l),e)}function Ud(e,t,n,r,l){switch(t){case"focusin":return ot=yn(ot,e,t,n,r,l),!0;case"dragenter":return ut=yn(ut,e,t,n,r,l),!0;case"mouseover":return st=yn(st,e,t,n,r,l),!0;case"pointerover":var i=l.pointerId;return Bn.set(i,yn(Bn.get(i)||null,e,t,n,r,l)),!0;case"gotpointercapture":return i=l.pointerId,Wn.set(i,yn(Wn.get(i)||null,e,t,n,r,l)),!0}return!1}function ua(e){var t=Et(e.target);if(t!==null){var n=Ot(t);if(n!==null){if(t=n.tag,t===13){if(t=Gs(n),t!==null){e.blockedOn=t,oa(e.priority,function(){la(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Dr(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Mi(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);_i=r,n.target.dispatchEvent(r),_i=null}else return t=rr(n),t!==null&&ho(t),e.blockedOn=n,!1;t.shift()}return!0}function ju(e,t,n){Dr(e)&&n.delete(t)}function Vd(){Ri=!1,ot!==null&&Dr(ot)&&(ot=null),ut!==null&&Dr(ut)&&(ut=null),st!==null&&Dr(st)&&(st=null),Bn.forEach(ju),Wn.forEach(ju)}function kn(e,t){e.blockedOn===t&&(e.blockedOn=null,Ri||(Ri=!0,me.unstable_scheduleCallback(me.unstable_NormalPriority,Vd)))}function Hn(e){function t(l){return kn(l,e)}if(0<wr.length){kn(wr[0],e);for(var n=1;n<wr.length;n++){var r=wr[n];r.blockedOn===e&&(r.blockedOn=null)}}for(ot!==null&&kn(ot,e),ut!==null&&kn(ut,e),st!==null&&kn(st,e),Bn.forEach(t),Wn.forEach(t),n=0;n<nt.length;n++)r=nt[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<nt.length&&(n=nt[0],n.blockedOn===null);)ua(n),n.blockedOn===null&&nt.shift()}var bt=Ze.ReactCurrentBatchConfig,Gr=!0;function Ad(e,t,n,r){var l=T,i=bt.transition;bt.transition=null;try{T=1,go(e,t,n,r)}finally{T=l,bt.transition=i}}function Bd(e,t,n,r){var l=T,i=bt.transition;bt.transition=null;try{T=4,go(e,t,n,r)}finally{T=l,bt.transition=i}}function go(e,t,n,r){if(Gr){var l=Mi(e,t,n,r);if(l===null)ri(e,t,r,Zr,n),Fu(e,r);else if(Ud(l,e,t,n,r))r.stopPropagation();else if(Fu(e,r),t&4&&-1<jd.indexOf(e)){for(;l!==null;){var i=rr(l);if(i!==null&&ra(i),i=Mi(e,t,n,r),i===null&&ri(e,t,r,Zr,n),i===l)break;l=i}l!==null&&r.stopPropagation()}else ri(e,t,r,null,n)}}var Zr=null;function Mi(e,t,n,r){if(Zr=null,e=po(r),e=Et(e),e!==null)if(t=Ot(e),t===null)e=null;else if(n=t.tag,n===13){if(e=Gs(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Zr=e,null}function sa(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(zd()){case mo:return 1;case bs:return 4;case Yr:case Ld:return 16;case ea:return 536870912;default:return 16}default:return 16}}var lt=null,yo=null,Ir=null;function aa(){if(Ir)return Ir;var e,t=yo,n=t.length,r,l="value"in lt?lt.value:lt.textContent,i=l.length;for(e=0;e<n&&t[e]===l[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===l[i-r];r++);return Ir=l.slice(e,1<r?1-r:void 0)}function Fr(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Sr(){return!0}function Uu(){return!1}function ve(e){function t(n,r,l,i,o){this._reactName=n,this._targetInst=l,this.type=r,this.nativeEvent=i,this.target=o,this.currentTarget=null;for(var s in e)e.hasOwnProperty(s)&&(n=e[s],this[s]=n?n(i):i[s]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Sr:Uu,this.isPropagationStopped=Uu,this}return V(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Sr)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Sr)},persist:function(){},isPersistent:Sr}),t}var cn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ko=ve(cn),nr=V({},cn,{view:0,detail:0}),Wd=ve(nr),Jl,ql,wn,vl=V({},nr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:wo,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==wn&&(wn&&e.type==="mousemove"?(Jl=e.screenX-wn.screenX,ql=e.screenY-wn.screenY):ql=Jl=0,wn=e),Jl)},movementY:function(e){return"movementY"in e?e.movementY:ql}}),Vu=ve(vl),Hd=V({},vl,{dataTransfer:0}),$d=ve(Hd),Qd=V({},nr,{relatedTarget:0}),bl=ve(Qd),Kd=V({},cn,{animationName:0,elapsedTime:0,pseudoElement:0}),Yd=ve(Kd),Xd=V({},cn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Gd=ve(Xd),Zd=V({},cn,{data:0}),Au=ve(Zd),Jd={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},qd={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},bd={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function ef(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=bd[e])?!!t[e]:!1}function wo(){return ef}var tf=V({},nr,{key:function(e){if(e.key){var t=Jd[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Fr(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?qd[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:wo,charCode:function(e){return e.type==="keypress"?Fr(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Fr(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),nf=ve(tf),rf=V({},vl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Bu=ve(rf),lf=V({},nr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:wo}),of=ve(lf),uf=V({},cn,{propertyName:0,elapsedTime:0,pseudoElement:0}),sf=ve(uf),af=V({},vl,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),cf=ve(af),df=[9,13,27,32],So=Ke&&"CompositionEvent"in window,Rn=null;Ke&&"documentMode"in document&&(Rn=document.documentMode);var ff=Ke&&"TextEvent"in window&&!Rn,ca=Ke&&(!So||Rn&&8<Rn&&11>=Rn),Wu=" ",Hu=!1;function da(e,t){switch(e){case"keyup":return df.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function fa(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var At=!1;function pf(e,t){switch(e){case"compositionend":return fa(t);case"keypress":return t.which!==32?null:(Hu=!0,Wu);case"textInput":return e=t.data,e===Wu&&Hu?null:e;default:return null}}function mf(e,t){if(At)return e==="compositionend"||!So&&da(e,t)?(e=aa(),Ir=yo=lt=null,At=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return ca&&t.locale!=="ko"?null:t.data;default:return null}}var vf={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function $u(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!vf[e.type]:t==="textarea"}function pa(e,t,n,r){$s(r),t=Jr(t,"onChange"),0<t.length&&(n=new ko("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var Mn=null,$n=null;function hf(e){Ca(e,0)}function hl(e){var t=Ht(e);if(js(t))return e}function gf(e,t){if(e==="change")return t}var ma=!1;Ke&&(Ke?(Nr="oninput"in document,Nr||(ei=document.createElement("div"),ei.setAttribute("oninput","return;"),Nr=typeof ei.oninput=="function"),Er=Nr):Er=!1,ma=Er&&(!document.documentMode||9<document.documentMode));var Er,Nr,ei;function Qu(){Mn&&(Mn.detachEvent("onpropertychange",va),$n=Mn=null)}function va(e){if(e.propertyName==="value"&&hl($n)){var t=[];pa(t,$n,e,po(e)),Xs(hf,t)}}function yf(e,t,n){e==="focusin"?(Qu(),Mn=t,$n=n,Mn.attachEvent("onpropertychange",va)):e==="focusout"&&Qu()}function kf(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return hl($n)}function wf(e,t){if(e==="click")return hl(t)}function Sf(e,t){if(e==="input"||e==="change")return hl(t)}function Ef(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Me=typeof Object.is=="function"?Object.is:Ef;function Qn(e,t){if(Me(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var l=n[r];if(!mi.call(t,l)||!Me(e[l],t[l]))return!1}return!0}function Ku(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Yu(e,t){var n=Ku(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Ku(n)}}function ha(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?ha(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function ga(){for(var e=window,t=$r();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=$r(e.document)}return t}function Eo(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function Nf(e){var t=ga(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&ha(n.ownerDocument.documentElement,n)){if(r!==null&&Eo(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var l=n.textContent.length,i=Math.min(r.start,l);r=r.end===void 0?i:Math.min(r.end,l),!e.extend&&i>r&&(l=r,r=i,i=l),l=Yu(n,i);var o=Yu(n,r);l&&o&&(e.rangeCount!==1||e.anchorNode!==l.node||e.anchorOffset!==l.offset||e.focusNode!==o.node||e.focusOffset!==o.offset)&&(t=t.createRange(),t.setStart(l.node,l.offset),e.removeAllRanges(),i>r?(e.addRange(t),e.extend(o.node,o.offset)):(t.setEnd(o.node,o.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Cf=Ke&&"documentMode"in document&&11>=document.documentMode,Bt=null,Oi=null,On=null,Di=!1;function Xu(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Di||Bt==null||Bt!==$r(r)||(r=Bt,"selectionStart"in r&&Eo(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),On&&Qn(On,r)||(On=r,r=Jr(Oi,"onSelect"),0<r.length&&(t=new ko("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=Bt)))}function Cr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Wt={animationend:Cr("Animation","AnimationEnd"),animationiteration:Cr("Animation","AnimationIteration"),animationstart:Cr("Animation","AnimationStart"),transitionend:Cr("Transition","TransitionEnd")},ti={},ya={};Ke&&(ya=document.createElement("div").style,"AnimationEvent"in window||(delete Wt.animationend.animation,delete Wt.animationiteration.animation,delete Wt.animationstart.animation),"TransitionEvent"in window||delete Wt.transitionend.transition);function gl(e){if(ti[e])return ti[e];if(!Wt[e])return e;var t=Wt[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in ya)return ti[e]=t[n];return e}var ka=gl("animationend"),wa=gl("animationiteration"),Sa=gl("animationstart"),Ea=gl("transitionend"),Na=new Map,Gu="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function ht(e,t){Na.set(e,t),Mt(t,[e])}for(xr=0;xr<Gu.length;xr++)_r=Gu[xr],Zu=_r.toLowerCase(),Ju=_r[0].toUpperCase()+_r.slice(1),ht(Zu,"on"+Ju);var _r,Zu,Ju,xr;ht(ka,"onAnimationEnd");ht(wa,"onAnimationIteration");ht(Sa,"onAnimationStart");ht("dblclick","onDoubleClick");ht("focusin","onFocus");ht("focusout","onBlur");ht(Ea,"onTransitionEnd");nn("onMouseEnter",["mouseout","mouseover"]);nn("onMouseLeave",["mouseout","mouseover"]);nn("onPointerEnter",["pointerout","pointerover"]);nn("onPointerLeave",["pointerout","pointerover"]);Mt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Mt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Mt("onBeforeInput",["compositionend","keypress","textInput","paste"]);Mt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Mt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Mt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var zn="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),xf=new Set("cancel close invalid load scroll toggle".split(" ").concat(zn));function qu(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,Cd(r,t,void 0,e),e.currentTarget=null}function Ca(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],l=r.event;r=r.listeners;e:{var i=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],a=s.instance,d=s.currentTarget;if(s=s.listener,a!==i&&l.isPropagationStopped())break e;qu(l,s,d),i=a}else for(o=0;o<r.length;o++){if(s=r[o],a=s.instance,d=s.currentTarget,s=s.listener,a!==i&&l.isPropagationStopped())break e;qu(l,s,d),i=a}}}if(Kr)throw e=Li,Kr=!1,Li=null,e}function D(e,t){var n=t[Vi];n===void 0&&(n=t[Vi]=new Set);var r=e+"__bubble";n.has(r)||(xa(t,e,2,!1),n.add(r))}function ni(e,t,n){var r=0;t&&(r|=4),xa(n,e,r,t)}var Pr="_reactListening"+Math.random().toString(36).slice(2);function Kn(e){if(!e[Pr]){e[Pr]=!0,Ms.forEach(function(n){n!=="selectionchange"&&(xf.has(n)||ni(n,!1,e),ni(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Pr]||(t[Pr]=!0,ni("selectionchange",!1,t))}}function xa(e,t,n,r){switch(sa(t)){case 1:var l=Ad;break;case 4:l=Bd;break;default:l=go}n=l.bind(null,t,n,e),l=void 0,!zi||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(l=!0),r?l!==void 0?e.addEventListener(t,n,{capture:!0,passive:l}):e.addEventListener(t,n,!0):l!==void 0?e.addEventListener(t,n,{passive:l}):e.addEventListener(t,n,!1)}function ri(e,t,n,r,l){var i=r;if((t&1)===0&&(t&2)===0&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var s=r.stateNode.containerInfo;if(s===l||s.nodeType===8&&s.parentNode===l)break;if(o===4)for(o=r.return;o!==null;){var a=o.tag;if((a===3||a===4)&&(a=o.stateNode.containerInfo,a===l||a.nodeType===8&&a.parentNode===l))return;o=o.return}for(;s!==null;){if(o=Et(s),o===null)return;if(a=o.tag,a===5||a===6){r=i=o;continue e}s=s.parentNode}}r=r.return}Xs(function(){var d=i,h=po(n),v=[];e:{var m=Na.get(e);if(m!==void 0){var k=ko,w=e;switch(e){case"keypress":if(Fr(n)===0)break e;case"keydown":case"keyup":k=nf;break;case"focusin":w="focus",k=bl;break;case"focusout":w="blur",k=bl;break;case"beforeblur":case"afterblur":k=bl;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":k=Vu;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":k=$d;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":k=of;break;case ka:case wa:case Sa:k=Yd;break;case Ea:k=sf;break;case"scroll":k=Wd;break;case"wheel":k=cf;break;case"copy":case"cut":case"paste":k=Gd;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":k=Bu}var E=(t&4)!==0,R=!E&&e==="scroll",f=E?m!==null?m+"Capture":null:m;E=[];for(var c=d,p;c!==null;){p=c;var y=p.stateNode;if(p.tag===5&&y!==null&&(p=y,f!==null&&(y=An(c,f),y!=null&&E.push(Yn(c,y,p)))),R)break;c=c.return}0<E.length&&(m=new k(m,w,null,n,h),v.push({event:m,listeners:E}))}}if((t&7)===0){e:{if(m=e==="mouseover"||e==="pointerover",k=e==="mouseout"||e==="pointerout",m&&n!==_i&&(w=n.relatedTarget||n.fromElement)&&(Et(w)||w[Ye]))break e;if((k||m)&&(m=h.window===h?h:(m=h.ownerDocument)?m.defaultView||m.parentWindow:window,k?(w=n.relatedTarget||n.toElement,k=d,w=w?Et(w):null,w!==null&&(R=Ot(w),w!==R||w.tag!==5&&w.tag!==6)&&(w=null)):(k=null,w=d),k!==w)){if(E=Vu,y="onMouseLeave",f="onMouseEnter",c="mouse",(e==="pointerout"||e==="pointerover")&&(E=Bu,y="onPointerLeave",f="onPointerEnter",c="pointer"),R=k==null?m:Ht(k),p=w==null?m:Ht(w),m=new E(y,c+"leave",k,n,h),m.target=R,m.relatedTarget=p,y=null,Et(h)===d&&(E=new E(f,c+"enter",w,n,h),E.target=p,E.relatedTarget=R,y=E),R=y,k&&w)t:{for(E=k,f=w,c=0,p=E;p;p=jt(p))c++;for(p=0,y=f;y;y=jt(y))p++;for(;0<c-p;)E=jt(E),c--;for(;0<p-c;)f=jt(f),p--;for(;c--;){if(E===f||f!==null&&E===f.alternate)break t;E=jt(E),f=jt(f)}E=null}else E=null;k!==null&&bu(v,m,k,E,!1),w!==null&&R!==null&&bu(v,R,w,E,!0)}}e:{if(m=d?Ht(d):window,k=m.nodeName&&m.nodeName.toLowerCase(),k==="select"||k==="input"&&m.type==="file")var N=gf;else if($u(m))if(ma)N=Sf;else{N=kf;var x=yf}else(k=m.nodeName)&&k.toLowerCase()==="input"&&(m.type==="checkbox"||m.type==="radio")&&(N=wf);if(N&&(N=N(e,d))){pa(v,N,n,h);break e}x&&x(e,m,d),e==="focusout"&&(x=m._wrapperState)&&x.controlled&&m.type==="number"&&Si(m,"number",m.value)}switch(x=d?Ht(d):window,e){case"focusin":($u(x)||x.contentEditable==="true")&&(Bt=x,Oi=d,On=null);break;case"focusout":On=Oi=Bt=null;break;case"mousedown":Di=!0;break;case"contextmenu":case"mouseup":case"dragend":Di=!1,Xu(v,n,h);break;case"selectionchange":if(Cf)break;case"keydown":case"keyup":Xu(v,n,h)}var C;if(So)e:{switch(e){case"compositionstart":var _="onCompositionStart";break e;case"compositionend":_="onCompositionEnd";break e;case"compositionupdate":_="onCompositionUpdate";break e}_=void 0}else At?da(e,n)&&(_="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(_="onCompositionStart");_&&(ca&&n.locale!=="ko"&&(At||_!=="onCompositionStart"?_==="onCompositionEnd"&&At&&(C=aa()):(lt=h,yo="value"in lt?lt.value:lt.textContent,At=!0)),x=Jr(d,_),0<x.length&&(_=new Au(_,e,null,n,h),v.push({event:_,listeners:x}),C?_.data=C:(C=fa(n),C!==null&&(_.data=C)))),(C=ff?pf(e,n):mf(e,n))&&(d=Jr(d,"onBeforeInput"),0<d.length&&(h=new Au("onBeforeInput","beforeinput",null,n,h),v.push({event:h,listeners:d}),h.data=C))}Ca(v,t)})}function Yn(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Jr(e,t){for(var n=t+"Capture",r=[];e!==null;){var l=e,i=l.stateNode;l.tag===5&&i!==null&&(l=i,i=An(e,n),i!=null&&r.unshift(Yn(e,i,l)),i=An(e,t),i!=null&&r.push(Yn(e,i,l))),e=e.return}return r}function jt(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function bu(e,t,n,r,l){for(var i=t._reactName,o=[];n!==null&&n!==r;){var s=n,a=s.alternate,d=s.stateNode;if(a!==null&&a===r)break;s.tag===5&&d!==null&&(s=d,l?(a=An(n,i),a!=null&&o.unshift(Yn(n,a,s))):l||(a=An(n,i),a!=null&&o.push(Yn(n,a,s)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var _f=/\r\n?/g,Pf=/\u0000|\uFFFD/g;function es(e){return(typeof e=="string"?e:""+e).replace(_f,`
`).replace(Pf,"")}function zr(e,t,n){if(t=es(t),es(e)!==t&&n)throw Error(g(425))}function qr(){}var Ii=null,Fi=null;function ji(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Ui=typeof setTimeout=="function"?setTimeout:void 0,zf=typeof clearTimeout=="function"?clearTimeout:void 0,ts=typeof Promise=="function"?Promise:void 0,Lf=typeof queueMicrotask=="function"?queueMicrotask:typeof ts<"u"?function(e){return ts.resolve(null).then(e).catch(Tf)}:Ui;function Tf(e){setTimeout(function(){throw e})}function li(e,t){var n=t,r=0;do{var l=n.nextSibling;if(e.removeChild(n),l&&l.nodeType===8)if(n=l.data,n==="/$"){if(r===0){e.removeChild(l),Hn(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=l}while(n);Hn(t)}function at(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function ns(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var dn=Math.random().toString(36).slice(2),Fe="__reactFiber$"+dn,Xn="__reactProps$"+dn,Ye="__reactContainer$"+dn,Vi="__reactEvents$"+dn,Rf="__reactListeners$"+dn,Mf="__reactHandles$"+dn;function Et(e){var t=e[Fe];if(t)return t;for(var n=e.parentNode;n;){if(t=n[Ye]||n[Fe]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=ns(e);e!==null;){if(n=e[Fe])return n;e=ns(e)}return t}e=n,n=e.parentNode}return null}function rr(e){return e=e[Fe]||e[Ye],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Ht(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(g(33))}function yl(e){return e[Xn]||null}var Ai=[],$t=-1;function gt(e){return{current:e}}function I(e){0>$t||(e.current=Ai[$t],Ai[$t]=null,$t--)}function O(e,t){$t++,Ai[$t]=e.current,e.current=t}var vt={},te=gt(vt),se=gt(!1),Pt=vt;function rn(e,t){var n=e.type.contextTypes;if(!n)return vt;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var l={},i;for(i in n)l[i]=t[i];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=l),l}function ae(e){return e=e.childContextTypes,e!=null}function br(){I(se),I(te)}function rs(e,t,n){if(te.current!==vt)throw Error(g(168));O(te,t),O(se,n)}function _a(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var l in r)if(!(l in t))throw Error(g(108,gd(e)||"Unknown",l));return V({},n,r)}function el(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||vt,Pt=te.current,O(te,e),O(se,se.current),!0}function ls(e,t,n){var r=e.stateNode;if(!r)throw Error(g(169));n?(e=_a(e,t,Pt),r.__reactInternalMemoizedMergedChildContext=e,I(se),I(te),O(te,e)):I(se),O(se,n)}var We=null,kl=!1,ii=!1;function Pa(e){We===null?We=[e]:We.push(e)}function Of(e){kl=!0,Pa(e)}function yt(){if(!ii&&We!==null){ii=!0;var e=0,t=T;try{var n=We;for(T=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}We=null,kl=!1}catch(l){throw We!==null&&(We=We.slice(e+1)),qs(mo,yt),l}finally{T=t,ii=!1}}return null}var Qt=[],Kt=0,tl=null,nl=0,ke=[],we=0,zt=null,He=1,$e="";function wt(e,t){Qt[Kt++]=nl,Qt[Kt++]=tl,tl=e,nl=t}function za(e,t,n){ke[we++]=He,ke[we++]=$e,ke[we++]=zt,zt=e;var r=He;e=$e;var l=32-Te(r)-1;r&=~(1<<l),n+=1;var i=32-Te(t)+l;if(30<i){var o=l-l%5;i=(r&(1<<o)-1).toString(32),r>>=o,l-=o,He=1<<32-Te(t)+l|n<<l|r,$e=i+e}else He=1<<i|n<<l|r,$e=e}function No(e){e.return!==null&&(wt(e,1),za(e,1,0))}function Co(e){for(;e===tl;)tl=Qt[--Kt],Qt[Kt]=null,nl=Qt[--Kt],Qt[Kt]=null;for(;e===zt;)zt=ke[--we],ke[we]=null,$e=ke[--we],ke[we]=null,He=ke[--we],ke[we]=null}var pe=null,fe=null,F=!1,Le=null;function La(e,t){var n=Se(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function is(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,pe=e,fe=at(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,pe=e,fe=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=zt!==null?{id:He,overflow:$e}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=Se(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,pe=e,fe=null,!0):!1;default:return!1}}function Bi(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Wi(e){if(F){var t=fe;if(t){var n=t;if(!is(e,t)){if(Bi(e))throw Error(g(418));t=at(n.nextSibling);var r=pe;t&&is(e,t)?La(r,n):(e.flags=e.flags&-4097|2,F=!1,pe=e)}}else{if(Bi(e))throw Error(g(418));e.flags=e.flags&-4097|2,F=!1,pe=e}}}function os(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;pe=e}function Lr(e){if(e!==pe)return!1;if(!F)return os(e),F=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!ji(e.type,e.memoizedProps)),t&&(t=fe)){if(Bi(e))throw Ta(),Error(g(418));for(;t;)La(e,t),t=at(t.nextSibling)}if(os(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(g(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){fe=at(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}fe=null}}else fe=pe?at(e.stateNode.nextSibling):null;return!0}function Ta(){for(var e=fe;e;)e=at(e.nextSibling)}function ln(){fe=pe=null,F=!1}function xo(e){Le===null?Le=[e]:Le.push(e)}var Df=Ze.ReactCurrentBatchConfig;function Sn(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(g(309));var r=n.stateNode}if(!r)throw Error(g(147,e));var l=r,i=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===i?t.ref:(t=function(o){var s=l.refs;o===null?delete s[i]:s[i]=o},t._stringRef=i,t)}if(typeof e!="string")throw Error(g(284));if(!n._owner)throw Error(g(290,e))}return e}function Tr(e,t){throw e=Object.prototype.toString.call(t),Error(g(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function us(e){var t=e._init;return t(e._payload)}function Ra(e){function t(f,c){if(e){var p=f.deletions;p===null?(f.deletions=[c],f.flags|=16):p.push(c)}}function n(f,c){if(!e)return null;for(;c!==null;)t(f,c),c=c.sibling;return null}function r(f,c){for(f=new Map;c!==null;)c.key!==null?f.set(c.key,c):f.set(c.index,c),c=c.sibling;return f}function l(f,c){return f=pt(f,c),f.index=0,f.sibling=null,f}function i(f,c,p){return f.index=p,e?(p=f.alternate,p!==null?(p=p.index,p<c?(f.flags|=2,c):p):(f.flags|=2,c)):(f.flags|=1048576,c)}function o(f){return e&&f.alternate===null&&(f.flags|=2),f}function s(f,c,p,y){return c===null||c.tag!==6?(c=fi(p,f.mode,y),c.return=f,c):(c=l(c,p),c.return=f,c)}function a(f,c,p,y){var N=p.type;return N===Vt?h(f,c,p.props.children,y,p.key):c!==null&&(c.elementType===N||typeof N=="object"&&N!==null&&N.$$typeof===et&&us(N)===c.type)?(y=l(c,p.props),y.ref=Sn(f,c,p),y.return=f,y):(y=Hr(p.type,p.key,p.props,null,f.mode,y),y.ref=Sn(f,c,p),y.return=f,y)}function d(f,c,p,y){return c===null||c.tag!==4||c.stateNode.containerInfo!==p.containerInfo||c.stateNode.implementation!==p.implementation?(c=pi(p,f.mode,y),c.return=f,c):(c=l(c,p.children||[]),c.return=f,c)}function h(f,c,p,y,N){return c===null||c.tag!==7?(c=_t(p,f.mode,y,N),c.return=f,c):(c=l(c,p),c.return=f,c)}function v(f,c,p){if(typeof c=="string"&&c!==""||typeof c=="number")return c=fi(""+c,f.mode,p),c.return=f,c;if(typeof c=="object"&&c!==null){switch(c.$$typeof){case vr:return p=Hr(c.type,c.key,c.props,null,f.mode,p),p.ref=Sn(f,null,c),p.return=f,p;case Ut:return c=pi(c,f.mode,p),c.return=f,c;case et:var y=c._init;return v(f,y(c._payload),p)}if(_n(c)||gn(c))return c=_t(c,f.mode,p,null),c.return=f,c;Tr(f,c)}return null}function m(f,c,p,y){var N=c!==null?c.key:null;if(typeof p=="string"&&p!==""||typeof p=="number")return N!==null?null:s(f,c,""+p,y);if(typeof p=="object"&&p!==null){switch(p.$$typeof){case vr:return p.key===N?a(f,c,p,y):null;case Ut:return p.key===N?d(f,c,p,y):null;case et:return N=p._init,m(f,c,N(p._payload),y)}if(_n(p)||gn(p))return N!==null?null:h(f,c,p,y,null);Tr(f,p)}return null}function k(f,c,p,y,N){if(typeof y=="string"&&y!==""||typeof y=="number")return f=f.get(p)||null,s(c,f,""+y,N);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case vr:return f=f.get(y.key===null?p:y.key)||null,a(c,f,y,N);case Ut:return f=f.get(y.key===null?p:y.key)||null,d(c,f,y,N);case et:var x=y._init;return k(f,c,p,x(y._payload),N)}if(_n(y)||gn(y))return f=f.get(p)||null,h(c,f,y,N,null);Tr(c,y)}return null}function w(f,c,p,y){for(var N=null,x=null,C=c,_=c=0,Q=null;C!==null&&_<p.length;_++){C.index>_?(Q=C,C=null):Q=C.sibling;var L=m(f,C,p[_],y);if(L===null){C===null&&(C=Q);break}e&&C&&L.alternate===null&&t(f,C),c=i(L,c,_),x===null?N=L:x.sibling=L,x=L,C=Q}if(_===p.length)return n(f,C),F&&wt(f,_),N;if(C===null){for(;_<p.length;_++)C=v(f,p[_],y),C!==null&&(c=i(C,c,_),x===null?N=C:x.sibling=C,x=C);return F&&wt(f,_),N}for(C=r(f,C);_<p.length;_++)Q=k(C,f,_,p[_],y),Q!==null&&(e&&Q.alternate!==null&&C.delete(Q.key===null?_:Q.key),c=i(Q,c,_),x===null?N=Q:x.sibling=Q,x=Q);return e&&C.forEach(function(Je){return t(f,Je)}),F&&wt(f,_),N}function E(f,c,p,y){var N=gn(p);if(typeof N!="function")throw Error(g(150));if(p=N.call(p),p==null)throw Error(g(151));for(var x=N=null,C=c,_=c=0,Q=null,L=p.next();C!==null&&!L.done;_++,L=p.next()){C.index>_?(Q=C,C=null):Q=C.sibling;var Je=m(f,C,L.value,y);if(Je===null){C===null&&(C=Q);break}e&&C&&Je.alternate===null&&t(f,C),c=i(Je,c,_),x===null?N=Je:x.sibling=Je,x=Je,C=Q}if(L.done)return n(f,C),F&&wt(f,_),N;if(C===null){for(;!L.done;_++,L=p.next())L=v(f,L.value,y),L!==null&&(c=i(L,c,_),x===null?N=L:x.sibling=L,x=L);return F&&wt(f,_),N}for(C=r(f,C);!L.done;_++,L=p.next())L=k(C,f,_,L.value,y),L!==null&&(e&&L.alternate!==null&&C.delete(L.key===null?_:L.key),c=i(L,c,_),x===null?N=L:x.sibling=L,x=L);return e&&C.forEach(function(Bc){return t(f,Bc)}),F&&wt(f,_),N}function R(f,c,p,y){if(typeof p=="object"&&p!==null&&p.type===Vt&&p.key===null&&(p=p.props.children),typeof p=="object"&&p!==null){switch(p.$$typeof){case vr:e:{for(var N=p.key,x=c;x!==null;){if(x.key===N){if(N=p.type,N===Vt){if(x.tag===7){n(f,x.sibling),c=l(x,p.props.children),c.return=f,f=c;break e}}else if(x.elementType===N||typeof N=="object"&&N!==null&&N.$$typeof===et&&us(N)===x.type){n(f,x.sibling),c=l(x,p.props),c.ref=Sn(f,x,p),c.return=f,f=c;break e}n(f,x);break}else t(f,x);x=x.sibling}p.type===Vt?(c=_t(p.props.children,f.mode,y,p.key),c.return=f,f=c):(y=Hr(p.type,p.key,p.props,null,f.mode,y),y.ref=Sn(f,c,p),y.return=f,f=y)}return o(f);case Ut:e:{for(x=p.key;c!==null;){if(c.key===x)if(c.tag===4&&c.stateNode.containerInfo===p.containerInfo&&c.stateNode.implementation===p.implementation){n(f,c.sibling),c=l(c,p.children||[]),c.return=f,f=c;break e}else{n(f,c);break}else t(f,c);c=c.sibling}c=pi(p,f.mode,y),c.return=f,f=c}return o(f);case et:return x=p._init,R(f,c,x(p._payload),y)}if(_n(p))return w(f,c,p,y);if(gn(p))return E(f,c,p,y);Tr(f,p)}return typeof p=="string"&&p!==""||typeof p=="number"?(p=""+p,c!==null&&c.tag===6?(n(f,c.sibling),c=l(c,p),c.return=f,f=c):(n(f,c),c=fi(p,f.mode,y),c.return=f,f=c),o(f)):n(f,c)}return R}var on=Ra(!0),Ma=Ra(!1),rl=gt(null),ll=null,Yt=null,_o=null;function Po(){_o=Yt=ll=null}function zo(e){var t=rl.current;I(rl),e._currentValue=t}function Hi(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function en(e,t){ll=e,_o=Yt=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(ue=!0),e.firstContext=null)}function Ne(e){var t=e._currentValue;if(_o!==e)if(e={context:e,memoizedValue:t,next:null},Yt===null){if(ll===null)throw Error(g(308));Yt=e,ll.dependencies={lanes:0,firstContext:e}}else Yt=Yt.next=e;return t}var Nt=null;function Lo(e){Nt===null?Nt=[e]:Nt.push(e)}function Oa(e,t,n,r){var l=t.interleaved;return l===null?(n.next=n,Lo(t)):(n.next=l.next,l.next=n),t.interleaved=n,Xe(e,r)}function Xe(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var tt=!1;function To(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Da(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Qe(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function ct(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(z&2)!==0){var l=r.pending;return l===null?t.next=t:(t.next=l.next,l.next=t),r.pending=t,Xe(e,n)}return l=r.interleaved,l===null?(t.next=t,Lo(r)):(t.next=l.next,l.next=t),r.interleaved=t,Xe(e,n)}function jr(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,vo(e,n)}}function ss(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var l=null,i=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};i===null?l=i=o:i=i.next=o,n=n.next}while(n!==null);i===null?l=i=t:i=i.next=t}else l=i=t;n={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:i,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function il(e,t,n,r){var l=e.updateQueue;tt=!1;var i=l.firstBaseUpdate,o=l.lastBaseUpdate,s=l.shared.pending;if(s!==null){l.shared.pending=null;var a=s,d=a.next;a.next=null,o===null?i=d:o.next=d,o=a;var h=e.alternate;h!==null&&(h=h.updateQueue,s=h.lastBaseUpdate,s!==o&&(s===null?h.firstBaseUpdate=d:s.next=d,h.lastBaseUpdate=a))}if(i!==null){var v=l.baseState;o=0,h=d=a=null,s=i;do{var m=s.lane,k=s.eventTime;if((r&m)===m){h!==null&&(h=h.next={eventTime:k,lane:0,tag:s.tag,payload:s.payload,callback:s.callback,next:null});e:{var w=e,E=s;switch(m=t,k=n,E.tag){case 1:if(w=E.payload,typeof w=="function"){v=w.call(k,v,m);break e}v=w;break e;case 3:w.flags=w.flags&-65537|128;case 0:if(w=E.payload,m=typeof w=="function"?w.call(k,v,m):w,m==null)break e;v=V({},v,m);break e;case 2:tt=!0}}s.callback!==null&&s.lane!==0&&(e.flags|=64,m=l.effects,m===null?l.effects=[s]:m.push(s))}else k={eventTime:k,lane:m,tag:s.tag,payload:s.payload,callback:s.callback,next:null},h===null?(d=h=k,a=v):h=h.next=k,o|=m;if(s=s.next,s===null){if(s=l.shared.pending,s===null)break;m=s,s=m.next,m.next=null,l.lastBaseUpdate=m,l.shared.pending=null}}while(!0);if(h===null&&(a=v),l.baseState=a,l.firstBaseUpdate=d,l.lastBaseUpdate=h,t=l.shared.interleaved,t!==null){l=t;do o|=l.lane,l=l.next;while(l!==t)}else i===null&&(l.shared.lanes=0);Tt|=o,e.lanes=o,e.memoizedState=v}}function as(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],l=r.callback;if(l!==null){if(r.callback=null,r=n,typeof l!="function")throw Error(g(191,l));l.call(r)}}}var lr={},Ue=gt(lr),Gn=gt(lr),Zn=gt(lr);function Ct(e){if(e===lr)throw Error(g(174));return e}function Ro(e,t){switch(O(Zn,t),O(Gn,e),O(Ue,lr),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:Ni(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=Ni(t,e)}I(Ue),O(Ue,t)}function un(){I(Ue),I(Gn),I(Zn)}function Ia(e){Ct(Zn.current);var t=Ct(Ue.current),n=Ni(t,e.type);t!==n&&(O(Gn,e),O(Ue,n))}function Mo(e){Gn.current===e&&(I(Ue),I(Gn))}var j=gt(0);function ol(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var oi=[];function Oo(){for(var e=0;e<oi.length;e++)oi[e]._workInProgressVersionPrimary=null;oi.length=0}var Ur=Ze.ReactCurrentDispatcher,ui=Ze.ReactCurrentBatchConfig,Lt=0,U=null,H=null,K=null,ul=!1,Dn=!1,Jn=0,If=0;function q(){throw Error(g(321))}function Do(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Me(e[n],t[n]))return!1;return!0}function Io(e,t,n,r,l,i){if(Lt=i,U=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Ur.current=e===null||e.memoizedState===null?Vf:Af,e=n(r,l),Dn){i=0;do{if(Dn=!1,Jn=0,25<=i)throw Error(g(301));i+=1,K=H=null,t.updateQueue=null,Ur.current=Bf,e=n(r,l)}while(Dn)}if(Ur.current=sl,t=H!==null&&H.next!==null,Lt=0,K=H=U=null,ul=!1,t)throw Error(g(300));return e}function Fo(){var e=Jn!==0;return Jn=0,e}function Ie(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return K===null?U.memoizedState=K=e:K=K.next=e,K}function Ce(){if(H===null){var e=U.alternate;e=e!==null?e.memoizedState:null}else e=H.next;var t=K===null?U.memoizedState:K.next;if(t!==null)K=t,H=e;else{if(e===null)throw Error(g(310));H=e,e={memoizedState:H.memoizedState,baseState:H.baseState,baseQueue:H.baseQueue,queue:H.queue,next:null},K===null?U.memoizedState=K=e:K=K.next=e}return K}function qn(e,t){return typeof t=="function"?t(e):t}function si(e){var t=Ce(),n=t.queue;if(n===null)throw Error(g(311));n.lastRenderedReducer=e;var r=H,l=r.baseQueue,i=n.pending;if(i!==null){if(l!==null){var o=l.next;l.next=i.next,i.next=o}r.baseQueue=l=i,n.pending=null}if(l!==null){i=l.next,r=r.baseState;var s=o=null,a=null,d=i;do{var h=d.lane;if((Lt&h)===h)a!==null&&(a=a.next={lane:0,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null}),r=d.hasEagerState?d.eagerState:e(r,d.action);else{var v={lane:h,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null};a===null?(s=a=v,o=r):a=a.next=v,U.lanes|=h,Tt|=h}d=d.next}while(d!==null&&d!==i);a===null?o=r:a.next=s,Me(r,t.memoizedState)||(ue=!0),t.memoizedState=r,t.baseState=o,t.baseQueue=a,n.lastRenderedState=r}if(e=n.interleaved,e!==null){l=e;do i=l.lane,U.lanes|=i,Tt|=i,l=l.next;while(l!==e)}else l===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function ai(e){var t=Ce(),n=t.queue;if(n===null)throw Error(g(311));n.lastRenderedReducer=e;var r=n.dispatch,l=n.pending,i=t.memoizedState;if(l!==null){n.pending=null;var o=l=l.next;do i=e(i,o.action),o=o.next;while(o!==l);Me(i,t.memoizedState)||(ue=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),n.lastRenderedState=i}return[i,r]}function Fa(){}function ja(e,t){var n=U,r=Ce(),l=t(),i=!Me(r.memoizedState,l);if(i&&(r.memoizedState=l,ue=!0),r=r.queue,jo(Aa.bind(null,n,r,e),[e]),r.getSnapshot!==t||i||K!==null&&K.memoizedState.tag&1){if(n.flags|=2048,bn(9,Va.bind(null,n,r,l,t),void 0,null),Y===null)throw Error(g(349));(Lt&30)!==0||Ua(n,t,l)}return l}function Ua(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=U.updateQueue,t===null?(t={lastEffect:null,stores:null},U.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Va(e,t,n,r){t.value=n,t.getSnapshot=r,Ba(t)&&Wa(e)}function Aa(e,t,n){return n(function(){Ba(t)&&Wa(e)})}function Ba(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Me(e,n)}catch{return!0}}function Wa(e){var t=Xe(e,1);t!==null&&Re(t,e,1,-1)}function cs(e){var t=Ie();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:qn,lastRenderedState:e},t.queue=e,e=e.dispatch=Uf.bind(null,U,e),[t.memoizedState,e]}function bn(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=U.updateQueue,t===null?(t={lastEffect:null,stores:null},U.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function Ha(){return Ce().memoizedState}function Vr(e,t,n,r){var l=Ie();U.flags|=e,l.memoizedState=bn(1|t,n,void 0,r===void 0?null:r)}function wl(e,t,n,r){var l=Ce();r=r===void 0?null:r;var i=void 0;if(H!==null){var o=H.memoizedState;if(i=o.destroy,r!==null&&Do(r,o.deps)){l.memoizedState=bn(t,n,i,r);return}}U.flags|=e,l.memoizedState=bn(1|t,n,i,r)}function ds(e,t){return Vr(8390656,8,e,t)}function jo(e,t){return wl(2048,8,e,t)}function $a(e,t){return wl(4,2,e,t)}function Qa(e,t){return wl(4,4,e,t)}function Ka(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Ya(e,t,n){return n=n!=null?n.concat([e]):null,wl(4,4,Ka.bind(null,t,e),n)}function Uo(){}function Xa(e,t){var n=Ce();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Do(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Ga(e,t){var n=Ce();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Do(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function Za(e,t,n){return(Lt&21)===0?(e.baseState&&(e.baseState=!1,ue=!0),e.memoizedState=n):(Me(n,t)||(n=ta(),U.lanes|=n,Tt|=n,e.baseState=!0),t)}function Ff(e,t){var n=T;T=n!==0&&4>n?n:4,e(!0);var r=ui.transition;ui.transition={};try{e(!1),t()}finally{T=n,ui.transition=r}}function Ja(){return Ce().memoizedState}function jf(e,t,n){var r=ft(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},qa(e))ba(t,n);else if(n=Oa(e,t,n,r),n!==null){var l=le();Re(n,e,r,l),ec(n,t,r)}}function Uf(e,t,n){var r=ft(e),l={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(qa(e))ba(t,l);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var o=t.lastRenderedState,s=i(o,n);if(l.hasEagerState=!0,l.eagerState=s,Me(s,o)){var a=t.interleaved;a===null?(l.next=l,Lo(t)):(l.next=a.next,a.next=l),t.interleaved=l;return}}catch{}finally{}n=Oa(e,t,l,r),n!==null&&(l=le(),Re(n,e,r,l),ec(n,t,r))}}function qa(e){var t=e.alternate;return e===U||t!==null&&t===U}function ba(e,t){Dn=ul=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function ec(e,t,n){if((n&4194240)!==0){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,vo(e,n)}}var sl={readContext:Ne,useCallback:q,useContext:q,useEffect:q,useImperativeHandle:q,useInsertionEffect:q,useLayoutEffect:q,useMemo:q,useReducer:q,useRef:q,useState:q,useDebugValue:q,useDeferredValue:q,useTransition:q,useMutableSource:q,useSyncExternalStore:q,useId:q,unstable_isNewReconciler:!1},Vf={readContext:Ne,useCallback:function(e,t){return Ie().memoizedState=[e,t===void 0?null:t],e},useContext:Ne,useEffect:ds,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,Vr(4194308,4,Ka.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Vr(4194308,4,e,t)},useInsertionEffect:function(e,t){return Vr(4,2,e,t)},useMemo:function(e,t){var n=Ie();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=Ie();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=jf.bind(null,U,e),[r.memoizedState,e]},useRef:function(e){var t=Ie();return e={current:e},t.memoizedState=e},useState:cs,useDebugValue:Uo,useDeferredValue:function(e){return Ie().memoizedState=e},useTransition:function(){var e=cs(!1),t=e[0];return e=Ff.bind(null,e[1]),Ie().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=U,l=Ie();if(F){if(n===void 0)throw Error(g(407));n=n()}else{if(n=t(),Y===null)throw Error(g(349));(Lt&30)!==0||Ua(r,t,n)}l.memoizedState=n;var i={value:n,getSnapshot:t};return l.queue=i,ds(Aa.bind(null,r,i,e),[e]),r.flags|=2048,bn(9,Va.bind(null,r,i,n,t),void 0,null),n},useId:function(){var e=Ie(),t=Y.identifierPrefix;if(F){var n=$e,r=He;n=(r&~(1<<32-Te(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=Jn++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=If++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},Af={readContext:Ne,useCallback:Xa,useContext:Ne,useEffect:jo,useImperativeHandle:Ya,useInsertionEffect:$a,useLayoutEffect:Qa,useMemo:Ga,useReducer:si,useRef:Ha,useState:function(){return si(qn)},useDebugValue:Uo,useDeferredValue:function(e){var t=Ce();return Za(t,H.memoizedState,e)},useTransition:function(){var e=si(qn)[0],t=Ce().memoizedState;return[e,t]},useMutableSource:Fa,useSyncExternalStore:ja,useId:Ja,unstable_isNewReconciler:!1},Bf={readContext:Ne,useCallback:Xa,useContext:Ne,useEffect:jo,useImperativeHandle:Ya,useInsertionEffect:$a,useLayoutEffect:Qa,useMemo:Ga,useReducer:ai,useRef:Ha,useState:function(){return ai(qn)},useDebugValue:Uo,useDeferredValue:function(e){var t=Ce();return H===null?t.memoizedState=e:Za(t,H.memoizedState,e)},useTransition:function(){var e=ai(qn)[0],t=Ce().memoizedState;return[e,t]},useMutableSource:Fa,useSyncExternalStore:ja,useId:Ja,unstable_isNewReconciler:!1};function Pe(e,t){if(e&&e.defaultProps){t=V({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function $i(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:V({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Sl={isMounted:function(e){return(e=e._reactInternals)?Ot(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=le(),l=ft(e),i=Qe(r,l);i.payload=t,n!=null&&(i.callback=n),t=ct(e,i,l),t!==null&&(Re(t,e,l,r),jr(t,e,l))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=le(),l=ft(e),i=Qe(r,l);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=ct(e,i,l),t!==null&&(Re(t,e,l,r),jr(t,e,l))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=le(),r=ft(e),l=Qe(n,r);l.tag=2,t!=null&&(l.callback=t),t=ct(e,l,r),t!==null&&(Re(t,e,r,n),jr(t,e,r))}};function fs(e,t,n,r,l,i,o){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,i,o):t.prototype&&t.prototype.isPureReactComponent?!Qn(n,r)||!Qn(l,i):!0}function tc(e,t,n){var r=!1,l=vt,i=t.contextType;return typeof i=="object"&&i!==null?i=Ne(i):(l=ae(t)?Pt:te.current,r=t.contextTypes,i=(r=r!=null)?rn(e,l):vt),t=new t(n,i),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=Sl,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=l,e.__reactInternalMemoizedMaskedChildContext=i),t}function ps(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Sl.enqueueReplaceState(t,t.state,null)}function Qi(e,t,n,r){var l=e.stateNode;l.props=n,l.state=e.memoizedState,l.refs={},To(e);var i=t.contextType;typeof i=="object"&&i!==null?l.context=Ne(i):(i=ae(t)?Pt:te.current,l.context=rn(e,i)),l.state=e.memoizedState,i=t.getDerivedStateFromProps,typeof i=="function"&&($i(e,t,i,n),l.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof l.getSnapshotBeforeUpdate=="function"||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(t=l.state,typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount(),t!==l.state&&Sl.enqueueReplaceState(l,l.state,null),il(e,n,l,r),l.state=e.memoizedState),typeof l.componentDidMount=="function"&&(e.flags|=4194308)}function sn(e,t){try{var n="",r=t;do n+=hd(r),r=r.return;while(r);var l=n}catch(i){l=`
Error generating stack: `+i.message+`
`+i.stack}return{value:e,source:t,stack:l,digest:null}}function ci(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function Ki(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var Wf=typeof WeakMap=="function"?WeakMap:Map;function nc(e,t,n){n=Qe(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){cl||(cl=!0,no=r),Ki(e,t)},n}function rc(e,t,n){n=Qe(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var l=t.value;n.payload=function(){return r(l)},n.callback=function(){Ki(e,t)}}var i=e.stateNode;return i!==null&&typeof i.componentDidCatch=="function"&&(n.callback=function(){Ki(e,t),typeof r!="function"&&(dt===null?dt=new Set([this]):dt.add(this));var o=t.stack;this.componentDidCatch(t.value,{componentStack:o!==null?o:""})}),n}function ms(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new Wf;var l=new Set;r.set(t,l)}else l=r.get(t),l===void 0&&(l=new Set,r.set(t,l));l.has(n)||(l.add(n),e=np.bind(null,e,t,n),t.then(e,e))}function vs(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function hs(e,t,n,r,l){return(e.mode&1)===0?(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=Qe(-1,1),t.tag=2,ct(n,t,1))),n.lanes|=1),e):(e.flags|=65536,e.lanes=l,e)}var Hf=Ze.ReactCurrentOwner,ue=!1;function re(e,t,n,r){t.child=e===null?Ma(t,null,n,r):on(t,e.child,n,r)}function gs(e,t,n,r,l){n=n.render;var i=t.ref;return en(t,l),r=Io(e,t,n,r,i,l),n=Fo(),e!==null&&!ue?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~l,Ge(e,t,l)):(F&&n&&No(t),t.flags|=1,re(e,t,r,l),t.child)}function ys(e,t,n,r,l){if(e===null){var i=n.type;return typeof i=="function"&&!Ko(i)&&i.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=i,lc(e,t,i,r,l)):(e=Hr(n.type,null,r,t,t.mode,l),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,(e.lanes&l)===0){var o=i.memoizedProps;if(n=n.compare,n=n!==null?n:Qn,n(o,r)&&e.ref===t.ref)return Ge(e,t,l)}return t.flags|=1,e=pt(i,r),e.ref=t.ref,e.return=t,t.child=e}function lc(e,t,n,r,l){if(e!==null){var i=e.memoizedProps;if(Qn(i,r)&&e.ref===t.ref)if(ue=!1,t.pendingProps=r=i,(e.lanes&l)!==0)(e.flags&131072)!==0&&(ue=!0);else return t.lanes=e.lanes,Ge(e,t,l)}return Yi(e,t,n,r,l)}function ic(e,t,n){var r=t.pendingProps,l=r.children,i=e!==null?e.memoizedState:null;if(r.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},O(Gt,de),de|=n;else{if((n&1073741824)===0)return e=i!==null?i.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,O(Gt,de),de|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=i!==null?i.baseLanes:n,O(Gt,de),de|=r}else i!==null?(r=i.baseLanes|n,t.memoizedState=null):r=n,O(Gt,de),de|=r;return re(e,t,l,n),t.child}function oc(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function Yi(e,t,n,r,l){var i=ae(n)?Pt:te.current;return i=rn(t,i),en(t,l),n=Io(e,t,n,r,i,l),r=Fo(),e!==null&&!ue?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~l,Ge(e,t,l)):(F&&r&&No(t),t.flags|=1,re(e,t,n,l),t.child)}function ks(e,t,n,r,l){if(ae(n)){var i=!0;el(t)}else i=!1;if(en(t,l),t.stateNode===null)Ar(e,t),tc(t,n,r),Qi(t,n,r,l),r=!0;else if(e===null){var o=t.stateNode,s=t.memoizedProps;o.props=s;var a=o.context,d=n.contextType;typeof d=="object"&&d!==null?d=Ne(d):(d=ae(n)?Pt:te.current,d=rn(t,d));var h=n.getDerivedStateFromProps,v=typeof h=="function"||typeof o.getSnapshotBeforeUpdate=="function";v||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(s!==r||a!==d)&&ps(t,o,r,d),tt=!1;var m=t.memoizedState;o.state=m,il(t,r,o,l),a=t.memoizedState,s!==r||m!==a||se.current||tt?(typeof h=="function"&&($i(t,n,h,r),a=t.memoizedState),(s=tt||fs(t,n,s,r,m,a,d))?(v||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(t.flags|=4194308)):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=a),o.props=r,o.state=a,o.context=d,r=s):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{o=t.stateNode,Da(e,t),s=t.memoizedProps,d=t.type===t.elementType?s:Pe(t.type,s),o.props=d,v=t.pendingProps,m=o.context,a=n.contextType,typeof a=="object"&&a!==null?a=Ne(a):(a=ae(n)?Pt:te.current,a=rn(t,a));var k=n.getDerivedStateFromProps;(h=typeof k=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(s!==v||m!==a)&&ps(t,o,r,a),tt=!1,m=t.memoizedState,o.state=m,il(t,r,o,l);var w=t.memoizedState;s!==v||m!==w||se.current||tt?(typeof k=="function"&&($i(t,n,k,r),w=t.memoizedState),(d=tt||fs(t,n,d,r,m,w,a)||!1)?(h||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(r,w,a),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(r,w,a)),typeof o.componentDidUpdate=="function"&&(t.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof o.componentDidUpdate!="function"||s===e.memoizedProps&&m===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&m===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=w),o.props=r,o.state=w,o.context=a,r=d):(typeof o.componentDidUpdate!="function"||s===e.memoizedProps&&m===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&m===e.memoizedState||(t.flags|=1024),r=!1)}return Xi(e,t,n,r,i,l)}function Xi(e,t,n,r,l,i){oc(e,t);var o=(t.flags&128)!==0;if(!r&&!o)return l&&ls(t,n,!1),Ge(e,t,i);r=t.stateNode,Hf.current=t;var s=o&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&o?(t.child=on(t,e.child,null,i),t.child=on(t,null,s,i)):re(e,t,s,i),t.memoizedState=r.state,l&&ls(t,n,!0),t.child}function uc(e){var t=e.stateNode;t.pendingContext?rs(e,t.pendingContext,t.pendingContext!==t.context):t.context&&rs(e,t.context,!1),Ro(e,t.containerInfo)}function ws(e,t,n,r,l){return ln(),xo(l),t.flags|=256,re(e,t,n,r),t.child}var Gi={dehydrated:null,treeContext:null,retryLane:0};function Zi(e){return{baseLanes:e,cachePool:null,transitions:null}}function sc(e,t,n){var r=t.pendingProps,l=j.current,i=!1,o=(t.flags&128)!==0,s;if((s=o)||(s=e!==null&&e.memoizedState===null?!1:(l&2)!==0),s?(i=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(l|=1),O(j,l&1),e===null)return Wi(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((t.mode&1)===0?t.lanes=1:e.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(o=r.children,e=r.fallback,i?(r=t.mode,i=t.child,o={mode:"hidden",children:o},(r&1)===0&&i!==null?(i.childLanes=0,i.pendingProps=o):i=Cl(o,r,0,null),e=_t(e,r,n,null),i.return=t,e.return=t,i.sibling=e,t.child=i,t.child.memoizedState=Zi(n),t.memoizedState=Gi,e):Vo(t,o));if(l=e.memoizedState,l!==null&&(s=l.dehydrated,s!==null))return $f(e,t,o,r,s,l,n);if(i){i=r.fallback,o=t.mode,l=e.child,s=l.sibling;var a={mode:"hidden",children:r.children};return(o&1)===0&&t.child!==l?(r=t.child,r.childLanes=0,r.pendingProps=a,t.deletions=null):(r=pt(l,a),r.subtreeFlags=l.subtreeFlags&14680064),s!==null?i=pt(s,i):(i=_t(i,o,n,null),i.flags|=2),i.return=t,r.return=t,r.sibling=i,t.child=r,r=i,i=t.child,o=e.child.memoizedState,o=o===null?Zi(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},i.memoizedState=o,i.childLanes=e.childLanes&~n,t.memoizedState=Gi,r}return i=e.child,e=i.sibling,r=pt(i,{mode:"visible",children:r.children}),(t.mode&1)===0&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function Vo(e,t){return t=Cl({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function Rr(e,t,n,r){return r!==null&&xo(r),on(t,e.child,null,n),e=Vo(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function $f(e,t,n,r,l,i,o){if(n)return t.flags&256?(t.flags&=-257,r=ci(Error(g(422))),Rr(e,t,o,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(i=r.fallback,l=t.mode,r=Cl({mode:"visible",children:r.children},l,0,null),i=_t(i,l,o,null),i.flags|=2,r.return=t,i.return=t,r.sibling=i,t.child=r,(t.mode&1)!==0&&on(t,e.child,null,o),t.child.memoizedState=Zi(o),t.memoizedState=Gi,i);if((t.mode&1)===0)return Rr(e,t,o,null);if(l.data==="$!"){if(r=l.nextSibling&&l.nextSibling.dataset,r)var s=r.dgst;return r=s,i=Error(g(419)),r=ci(i,r,void 0),Rr(e,t,o,r)}if(s=(o&e.childLanes)!==0,ue||s){if(r=Y,r!==null){switch(o&-o){case 4:l=2;break;case 16:l=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:l=32;break;case 536870912:l=268435456;break;default:l=0}l=(l&(r.suspendedLanes|o))!==0?0:l,l!==0&&l!==i.retryLane&&(i.retryLane=l,Xe(e,l),Re(r,e,l,-1))}return Qo(),r=ci(Error(g(421))),Rr(e,t,o,r)}return l.data==="$?"?(t.flags|=128,t.child=e.child,t=rp.bind(null,e),l._reactRetry=t,null):(e=i.treeContext,fe=at(l.nextSibling),pe=t,F=!0,Le=null,e!==null&&(ke[we++]=He,ke[we++]=$e,ke[we++]=zt,He=e.id,$e=e.overflow,zt=t),t=Vo(t,r.children),t.flags|=4096,t)}function Ss(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Hi(e.return,t,n)}function di(e,t,n,r,l){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:l}:(i.isBackwards=t,i.rendering=null,i.renderingStartTime=0,i.last=r,i.tail=n,i.tailMode=l)}function ac(e,t,n){var r=t.pendingProps,l=r.revealOrder,i=r.tail;if(re(e,t,r.children,n),r=j.current,(r&2)!==0)r=r&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Ss(e,n,t);else if(e.tag===19)Ss(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(O(j,r),(t.mode&1)===0)t.memoizedState=null;else switch(l){case"forwards":for(n=t.child,l=null;n!==null;)e=n.alternate,e!==null&&ol(e)===null&&(l=n),n=n.sibling;n=l,n===null?(l=t.child,t.child=null):(l=n.sibling,n.sibling=null),di(t,!1,l,n,i);break;case"backwards":for(n=null,l=t.child,t.child=null;l!==null;){if(e=l.alternate,e!==null&&ol(e)===null){t.child=l;break}e=l.sibling,l.sibling=n,n=l,l=e}di(t,!0,n,null,i);break;case"together":di(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Ar(e,t){(t.mode&1)===0&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function Ge(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Tt|=t.lanes,(n&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(g(153));if(t.child!==null){for(e=t.child,n=pt(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=pt(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Qf(e,t,n){switch(t.tag){case 3:uc(t),ln();break;case 5:Ia(t);break;case 1:ae(t.type)&&el(t);break;case 4:Ro(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,l=t.memoizedProps.value;O(rl,r._currentValue),r._currentValue=l;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(O(j,j.current&1),t.flags|=128,null):(n&t.child.childLanes)!==0?sc(e,t,n):(O(j,j.current&1),e=Ge(e,t,n),e!==null?e.sibling:null);O(j,j.current&1);break;case 19:if(r=(n&t.childLanes)!==0,(e.flags&128)!==0){if(r)return ac(e,t,n);t.flags|=128}if(l=t.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),O(j,j.current),r)break;return null;case 22:case 23:return t.lanes=0,ic(e,t,n)}return Ge(e,t,n)}var cc,Ji,dc,fc;cc=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Ji=function(){};dc=function(e,t,n,r){var l=e.memoizedProps;if(l!==r){e=t.stateNode,Ct(Ue.current);var i=null;switch(n){case"input":l=ki(e,l),r=ki(e,r),i=[];break;case"select":l=V({},l,{value:void 0}),r=V({},r,{value:void 0}),i=[];break;case"textarea":l=Ei(e,l),r=Ei(e,r),i=[];break;default:typeof l.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=qr)}Ci(n,r);var o;n=null;for(d in l)if(!r.hasOwnProperty(d)&&l.hasOwnProperty(d)&&l[d]!=null)if(d==="style"){var s=l[d];for(o in s)s.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else d!=="dangerouslySetInnerHTML"&&d!=="children"&&d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&d!=="autoFocus"&&(Un.hasOwnProperty(d)?i||(i=[]):(i=i||[]).push(d,null));for(d in r){var a=r[d];if(s=l?.[d],r.hasOwnProperty(d)&&a!==s&&(a!=null||s!=null))if(d==="style")if(s){for(o in s)!s.hasOwnProperty(o)||a&&a.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in a)a.hasOwnProperty(o)&&s[o]!==a[o]&&(n||(n={}),n[o]=a[o])}else n||(i||(i=[]),i.push(d,n)),n=a;else d==="dangerouslySetInnerHTML"?(a=a?a.__html:void 0,s=s?s.__html:void 0,a!=null&&s!==a&&(i=i||[]).push(d,a)):d==="children"?typeof a!="string"&&typeof a!="number"||(i=i||[]).push(d,""+a):d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&(Un.hasOwnProperty(d)?(a!=null&&d==="onScroll"&&D("scroll",e),i||s===a||(i=[])):(i=i||[]).push(d,a))}n&&(i=i||[]).push("style",n);var d=i;(t.updateQueue=d)&&(t.flags|=4)}};fc=function(e,t,n,r){n!==r&&(t.flags|=4)};function En(e,t){if(!F)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function b(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var l=e.child;l!==null;)n|=l.lanes|l.childLanes,r|=l.subtreeFlags&14680064,r|=l.flags&14680064,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)n|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function Kf(e,t,n){var r=t.pendingProps;switch(Co(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return b(t),null;case 1:return ae(t.type)&&br(),b(t),null;case 3:return r=t.stateNode,un(),I(se),I(te),Oo(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(Lr(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Le!==null&&(io(Le),Le=null))),Ji(e,t),b(t),null;case 5:Mo(t);var l=Ct(Zn.current);if(n=t.type,e!==null&&t.stateNode!=null)dc(e,t,n,r,l),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(g(166));return b(t),null}if(e=Ct(Ue.current),Lr(t)){r=t.stateNode,n=t.type;var i=t.memoizedProps;switch(r[Fe]=t,r[Xn]=i,e=(t.mode&1)!==0,n){case"dialog":D("cancel",r),D("close",r);break;case"iframe":case"object":case"embed":D("load",r);break;case"video":case"audio":for(l=0;l<zn.length;l++)D(zn[l],r);break;case"source":D("error",r);break;case"img":case"image":case"link":D("error",r),D("load",r);break;case"details":D("toggle",r);break;case"input":Lu(r,i),D("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!i.multiple},D("invalid",r);break;case"textarea":Ru(r,i),D("invalid",r)}Ci(n,i),l=null;for(var o in i)if(i.hasOwnProperty(o)){var s=i[o];o==="children"?typeof s=="string"?r.textContent!==s&&(i.suppressHydrationWarning!==!0&&zr(r.textContent,s,e),l=["children",s]):typeof s=="number"&&r.textContent!==""+s&&(i.suppressHydrationWarning!==!0&&zr(r.textContent,s,e),l=["children",""+s]):Un.hasOwnProperty(o)&&s!=null&&o==="onScroll"&&D("scroll",r)}switch(n){case"input":hr(r),Tu(r,i,!0);break;case"textarea":hr(r),Mu(r);break;case"select":case"option":break;default:typeof i.onClick=="function"&&(r.onclick=qr)}r=l,t.updateQueue=r,r!==null&&(t.flags|=4)}else{o=l.nodeType===9?l:l.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=As(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=o.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=o.createElement(n,{is:r.is}):(e=o.createElement(n),n==="select"&&(o=e,r.multiple?o.multiple=!0:r.size&&(o.size=r.size))):e=o.createElementNS(e,n),e[Fe]=t,e[Xn]=r,cc(e,t,!1,!1),t.stateNode=e;e:{switch(o=xi(n,r),n){case"dialog":D("cancel",e),D("close",e),l=r;break;case"iframe":case"object":case"embed":D("load",e),l=r;break;case"video":case"audio":for(l=0;l<zn.length;l++)D(zn[l],e);l=r;break;case"source":D("error",e),l=r;break;case"img":case"image":case"link":D("error",e),D("load",e),l=r;break;case"details":D("toggle",e),l=r;break;case"input":Lu(e,r),l=ki(e,r),D("invalid",e);break;case"option":l=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},l=V({},r,{value:void 0}),D("invalid",e);break;case"textarea":Ru(e,r),l=Ei(e,r),D("invalid",e);break;default:l=r}Ci(n,l),s=l;for(i in s)if(s.hasOwnProperty(i)){var a=s[i];i==="style"?Hs(e,a):i==="dangerouslySetInnerHTML"?(a=a?a.__html:void 0,a!=null&&Bs(e,a)):i==="children"?typeof a=="string"?(n!=="textarea"||a!=="")&&Vn(e,a):typeof a=="number"&&Vn(e,""+a):i!=="suppressContentEditableWarning"&&i!=="suppressHydrationWarning"&&i!=="autoFocus"&&(Un.hasOwnProperty(i)?a!=null&&i==="onScroll"&&D("scroll",e):a!=null&&so(e,i,a,o))}switch(n){case"input":hr(e),Tu(e,r,!1);break;case"textarea":hr(e),Mu(e);break;case"option":r.value!=null&&e.setAttribute("value",""+mt(r.value));break;case"select":e.multiple=!!r.multiple,i=r.value,i!=null?Zt(e,!!r.multiple,i,!1):r.defaultValue!=null&&Zt(e,!!r.multiple,r.defaultValue,!0);break;default:typeof l.onClick=="function"&&(e.onclick=qr)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return b(t),null;case 6:if(e&&t.stateNode!=null)fc(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(g(166));if(n=Ct(Zn.current),Ct(Ue.current),Lr(t)){if(r=t.stateNode,n=t.memoizedProps,r[Fe]=t,(i=r.nodeValue!==n)&&(e=pe,e!==null))switch(e.tag){case 3:zr(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&zr(r.nodeValue,n,(e.mode&1)!==0)}i&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[Fe]=t,t.stateNode=r}return b(t),null;case 13:if(I(j),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(F&&fe!==null&&(t.mode&1)!==0&&(t.flags&128)===0)Ta(),ln(),t.flags|=98560,i=!1;else if(i=Lr(t),r!==null&&r.dehydrated!==null){if(e===null){if(!i)throw Error(g(318));if(i=t.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(g(317));i[Fe]=t}else ln(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;b(t),i=!1}else Le!==null&&(io(Le),Le=null),i=!0;if(!i)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,(t.mode&1)!==0&&(e===null||(j.current&1)!==0?$===0&&($=3):Qo())),t.updateQueue!==null&&(t.flags|=4),b(t),null);case 4:return un(),Ji(e,t),e===null&&Kn(t.stateNode.containerInfo),b(t),null;case 10:return zo(t.type._context),b(t),null;case 17:return ae(t.type)&&br(),b(t),null;case 19:if(I(j),i=t.memoizedState,i===null)return b(t),null;if(r=(t.flags&128)!==0,o=i.rendering,o===null)if(r)En(i,!1);else{if($!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(o=ol(e),o!==null){for(t.flags|=128,En(i,!1),r=o.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)i=n,e=r,i.flags&=14680066,o=i.alternate,o===null?(i.childLanes=0,i.lanes=e,i.child=null,i.subtreeFlags=0,i.memoizedProps=null,i.memoizedState=null,i.updateQueue=null,i.dependencies=null,i.stateNode=null):(i.childLanes=o.childLanes,i.lanes=o.lanes,i.child=o.child,i.subtreeFlags=0,i.deletions=null,i.memoizedProps=o.memoizedProps,i.memoizedState=o.memoizedState,i.updateQueue=o.updateQueue,i.type=o.type,e=o.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return O(j,j.current&1|2),t.child}e=e.sibling}i.tail!==null&&B()>an&&(t.flags|=128,r=!0,En(i,!1),t.lanes=4194304)}else{if(!r)if(e=ol(o),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),En(i,!0),i.tail===null&&i.tailMode==="hidden"&&!o.alternate&&!F)return b(t),null}else 2*B()-i.renderingStartTime>an&&n!==1073741824&&(t.flags|=128,r=!0,En(i,!1),t.lanes=4194304);i.isBackwards?(o.sibling=t.child,t.child=o):(n=i.last,n!==null?n.sibling=o:t.child=o,i.last=o)}return i.tail!==null?(t=i.tail,i.rendering=t,i.tail=t.sibling,i.renderingStartTime=B(),t.sibling=null,n=j.current,O(j,r?n&1|2:n&1),t):(b(t),null);case 22:case 23:return $o(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&(t.mode&1)!==0?(de&1073741824)!==0&&(b(t),t.subtreeFlags&6&&(t.flags|=8192)):b(t),null;case 24:return null;case 25:return null}throw Error(g(156,t.tag))}function Yf(e,t){switch(Co(t),t.tag){case 1:return ae(t.type)&&br(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return un(),I(se),I(te),Oo(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 5:return Mo(t),null;case 13:if(I(j),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(g(340));ln()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return I(j),null;case 4:return un(),null;case 10:return zo(t.type._context),null;case 22:case 23:return $o(),null;case 24:return null;default:return null}}var Mr=!1,ee=!1,Xf=typeof WeakSet=="function"?WeakSet:Set,S=null;function Xt(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){A(e,t,r)}else n.current=null}function qi(e,t,n){try{n()}catch(r){A(e,t,r)}}var Es=!1;function Gf(e,t){if(Ii=Gr,e=ga(),Eo(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var l=r.anchorOffset,i=r.focusNode;r=r.focusOffset;try{n.nodeType,i.nodeType}catch{n=null;break e}var o=0,s=-1,a=-1,d=0,h=0,v=e,m=null;t:for(;;){for(var k;v!==n||l!==0&&v.nodeType!==3||(s=o+l),v!==i||r!==0&&v.nodeType!==3||(a=o+r),v.nodeType===3&&(o+=v.nodeValue.length),(k=v.firstChild)!==null;)m=v,v=k;for(;;){if(v===e)break t;if(m===n&&++d===l&&(s=o),m===i&&++h===r&&(a=o),(k=v.nextSibling)!==null)break;v=m,m=v.parentNode}v=k}n=s===-1||a===-1?null:{start:s,end:a}}else n=null}n=n||{start:0,end:0}}else n=null;for(Fi={focusedElem:e,selectionRange:n},Gr=!1,S=t;S!==null;)if(t=S,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,S=e;else for(;S!==null;){t=S;try{var w=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if(w!==null){var E=w.memoizedProps,R=w.memoizedState,f=t.stateNode,c=f.getSnapshotBeforeUpdate(t.elementType===t.type?E:Pe(t.type,E),R);f.__reactInternalSnapshotBeforeUpdate=c}break;case 3:var p=t.stateNode.containerInfo;p.nodeType===1?p.textContent="":p.nodeType===9&&p.documentElement&&p.removeChild(p.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(g(163))}}catch(y){A(t,t.return,y)}if(e=t.sibling,e!==null){e.return=t.return,S=e;break}S=t.return}return w=Es,Es=!1,w}function In(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var l=r=r.next;do{if((l.tag&e)===e){var i=l.destroy;l.destroy=void 0,i!==void 0&&qi(t,n,i)}l=l.next}while(l!==r)}}function El(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function bi(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function pc(e){var t=e.alternate;t!==null&&(e.alternate=null,pc(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Fe],delete t[Xn],delete t[Vi],delete t[Rf],delete t[Mf])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function mc(e){return e.tag===5||e.tag===3||e.tag===4}function Ns(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||mc(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function eo(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=qr));else if(r!==4&&(e=e.child,e!==null))for(eo(e,t,n),e=e.sibling;e!==null;)eo(e,t,n),e=e.sibling}function to(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(to(e,t,n),e=e.sibling;e!==null;)to(e,t,n),e=e.sibling}var X=null,ze=!1;function be(e,t,n){for(n=n.child;n!==null;)vc(e,t,n),n=n.sibling}function vc(e,t,n){if(je&&typeof je.onCommitFiberUnmount=="function")try{je.onCommitFiberUnmount(ml,n)}catch{}switch(n.tag){case 5:ee||Xt(n,t);case 6:var r=X,l=ze;X=null,be(e,t,n),X=r,ze=l,X!==null&&(ze?(e=X,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):X.removeChild(n.stateNode));break;case 18:X!==null&&(ze?(e=X,n=n.stateNode,e.nodeType===8?li(e.parentNode,n):e.nodeType===1&&li(e,n),Hn(e)):li(X,n.stateNode));break;case 4:r=X,l=ze,X=n.stateNode.containerInfo,ze=!0,be(e,t,n),X=r,ze=l;break;case 0:case 11:case 14:case 15:if(!ee&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){l=r=r.next;do{var i=l,o=i.destroy;i=i.tag,o!==void 0&&((i&2)!==0||(i&4)!==0)&&qi(n,t,o),l=l.next}while(l!==r)}be(e,t,n);break;case 1:if(!ee&&(Xt(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(s){A(n,t,s)}be(e,t,n);break;case 21:be(e,t,n);break;case 22:n.mode&1?(ee=(r=ee)||n.memoizedState!==null,be(e,t,n),ee=r):be(e,t,n);break;default:be(e,t,n)}}function Cs(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new Xf),t.forEach(function(r){var l=lp.bind(null,e,r);n.has(r)||(n.add(r),r.then(l,l))})}}function _e(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var l=n[r];try{var i=e,o=t,s=o;e:for(;s!==null;){switch(s.tag){case 5:X=s.stateNode,ze=!1;break e;case 3:X=s.stateNode.containerInfo,ze=!0;break e;case 4:X=s.stateNode.containerInfo,ze=!0;break e}s=s.return}if(X===null)throw Error(g(160));vc(i,o,l),X=null,ze=!1;var a=l.alternate;a!==null&&(a.return=null),l.return=null}catch(d){A(l,t,d)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)hc(t,e),t=t.sibling}function hc(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(_e(t,e),De(e),r&4){try{In(3,e,e.return),El(3,e)}catch(E){A(e,e.return,E)}try{In(5,e,e.return)}catch(E){A(e,e.return,E)}}break;case 1:_e(t,e),De(e),r&512&&n!==null&&Xt(n,n.return);break;case 5:if(_e(t,e),De(e),r&512&&n!==null&&Xt(n,n.return),e.flags&32){var l=e.stateNode;try{Vn(l,"")}catch(E){A(e,e.return,E)}}if(r&4&&(l=e.stateNode,l!=null)){var i=e.memoizedProps,o=n!==null?n.memoizedProps:i,s=e.type,a=e.updateQueue;if(e.updateQueue=null,a!==null)try{s==="input"&&i.type==="radio"&&i.name!=null&&Us(l,i),xi(s,o);var d=xi(s,i);for(o=0;o<a.length;o+=2){var h=a[o],v=a[o+1];h==="style"?Hs(l,v):h==="dangerouslySetInnerHTML"?Bs(l,v):h==="children"?Vn(l,v):so(l,h,v,d)}switch(s){case"input":wi(l,i);break;case"textarea":Vs(l,i);break;case"select":var m=l._wrapperState.wasMultiple;l._wrapperState.wasMultiple=!!i.multiple;var k=i.value;k!=null?Zt(l,!!i.multiple,k,!1):m!==!!i.multiple&&(i.defaultValue!=null?Zt(l,!!i.multiple,i.defaultValue,!0):Zt(l,!!i.multiple,i.multiple?[]:"",!1))}l[Xn]=i}catch(E){A(e,e.return,E)}}break;case 6:if(_e(t,e),De(e),r&4){if(e.stateNode===null)throw Error(g(162));l=e.stateNode,i=e.memoizedProps;try{l.nodeValue=i}catch(E){A(e,e.return,E)}}break;case 3:if(_e(t,e),De(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Hn(t.containerInfo)}catch(E){A(e,e.return,E)}break;case 4:_e(t,e),De(e);break;case 13:_e(t,e),De(e),l=e.child,l.flags&8192&&(i=l.memoizedState!==null,l.stateNode.isHidden=i,!i||l.alternate!==null&&l.alternate.memoizedState!==null||(Wo=B())),r&4&&Cs(e);break;case 22:if(h=n!==null&&n.memoizedState!==null,e.mode&1?(ee=(d=ee)||h,_e(t,e),ee=d):_e(t,e),De(e),r&8192){if(d=e.memoizedState!==null,(e.stateNode.isHidden=d)&&!h&&(e.mode&1)!==0)for(S=e,h=e.child;h!==null;){for(v=S=h;S!==null;){switch(m=S,k=m.child,m.tag){case 0:case 11:case 14:case 15:In(4,m,m.return);break;case 1:Xt(m,m.return);var w=m.stateNode;if(typeof w.componentWillUnmount=="function"){r=m,n=m.return;try{t=r,w.props=t.memoizedProps,w.state=t.memoizedState,w.componentWillUnmount()}catch(E){A(r,n,E)}}break;case 5:Xt(m,m.return);break;case 22:if(m.memoizedState!==null){_s(v);continue}}k!==null?(k.return=m,S=k):_s(v)}h=h.sibling}e:for(h=null,v=e;;){if(v.tag===5){if(h===null){h=v;try{l=v.stateNode,d?(i=l.style,typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"):(s=v.stateNode,a=v.memoizedProps.style,o=a!=null&&a.hasOwnProperty("display")?a.display:null,s.style.display=Ws("display",o))}catch(E){A(e,e.return,E)}}}else if(v.tag===6){if(h===null)try{v.stateNode.nodeValue=d?"":v.memoizedProps}catch(E){A(e,e.return,E)}}else if((v.tag!==22&&v.tag!==23||v.memoizedState===null||v===e)&&v.child!==null){v.child.return=v,v=v.child;continue}if(v===e)break e;for(;v.sibling===null;){if(v.return===null||v.return===e)break e;h===v&&(h=null),v=v.return}h===v&&(h=null),v.sibling.return=v.return,v=v.sibling}}break;case 19:_e(t,e),De(e),r&4&&Cs(e);break;case 21:break;default:_e(t,e),De(e)}}function De(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(mc(n)){var r=n;break e}n=n.return}throw Error(g(160))}switch(r.tag){case 5:var l=r.stateNode;r.flags&32&&(Vn(l,""),r.flags&=-33);var i=Ns(e);to(e,i,l);break;case 3:case 4:var o=r.stateNode.containerInfo,s=Ns(e);eo(e,s,o);break;default:throw Error(g(161))}}catch(a){A(e,e.return,a)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Zf(e,t,n){S=e,gc(e,t,n)}function gc(e,t,n){for(var r=(e.mode&1)!==0;S!==null;){var l=S,i=l.child;if(l.tag===22&&r){var o=l.memoizedState!==null||Mr;if(!o){var s=l.alternate,a=s!==null&&s.memoizedState!==null||ee;s=Mr;var d=ee;if(Mr=o,(ee=a)&&!d)for(S=l;S!==null;)o=S,a=o.child,o.tag===22&&o.memoizedState!==null?Ps(l):a!==null?(a.return=o,S=a):Ps(l);for(;i!==null;)S=i,gc(i,t,n),i=i.sibling;S=l,Mr=s,ee=d}xs(e,t,n)}else(l.subtreeFlags&8772)!==0&&i!==null?(i.return=l,S=i):xs(e,t,n)}}function xs(e){for(;S!==null;){var t=S;if((t.flags&8772)!==0){var n=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:ee||El(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!ee)if(n===null)r.componentDidMount();else{var l=t.elementType===t.type?n.memoizedProps:Pe(t.type,n.memoizedProps);r.componentDidUpdate(l,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var i=t.updateQueue;i!==null&&as(t,i,r);break;case 3:var o=t.updateQueue;if(o!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}as(t,o,n)}break;case 5:var s=t.stateNode;if(n===null&&t.flags&4){n=s;var a=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":a.autoFocus&&n.focus();break;case"img":a.src&&(n.src=a.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var d=t.alternate;if(d!==null){var h=d.memoizedState;if(h!==null){var v=h.dehydrated;v!==null&&Hn(v)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(g(163))}ee||t.flags&512&&bi(t)}catch(m){A(t,t.return,m)}}if(t===e){S=null;break}if(n=t.sibling,n!==null){n.return=t.return,S=n;break}S=t.return}}function _s(e){for(;S!==null;){var t=S;if(t===e){S=null;break}var n=t.sibling;if(n!==null){n.return=t.return,S=n;break}S=t.return}}function Ps(e){for(;S!==null;){var t=S;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{El(4,t)}catch(a){A(t,n,a)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var l=t.return;try{r.componentDidMount()}catch(a){A(t,l,a)}}var i=t.return;try{bi(t)}catch(a){A(t,i,a)}break;case 5:var o=t.return;try{bi(t)}catch(a){A(t,o,a)}}}catch(a){A(t,t.return,a)}if(t===e){S=null;break}var s=t.sibling;if(s!==null){s.return=t.return,S=s;break}S=t.return}}var Jf=Math.ceil,al=Ze.ReactCurrentDispatcher,Ao=Ze.ReactCurrentOwner,Ee=Ze.ReactCurrentBatchConfig,z=0,Y=null,W=null,G=0,de=0,Gt=gt(0),$=0,er=null,Tt=0,Nl=0,Bo=0,Fn=null,oe=null,Wo=0,an=1/0,Be=null,cl=!1,no=null,dt=null,Or=!1,it=null,dl=0,jn=0,ro=null,Br=-1,Wr=0;function le(){return(z&6)!==0?B():Br!==-1?Br:Br=B()}function ft(e){return(e.mode&1)===0?1:(z&2)!==0&&G!==0?G&-G:Df.transition!==null?(Wr===0&&(Wr=ta()),Wr):(e=T,e!==0||(e=window.event,e=e===void 0?16:sa(e.type)),e)}function Re(e,t,n,r){if(50<jn)throw jn=0,ro=null,Error(g(185));tr(e,n,r),((z&2)===0||e!==Y)&&(e===Y&&((z&2)===0&&(Nl|=n),$===4&&rt(e,G)),ce(e,r),n===1&&z===0&&(t.mode&1)===0&&(an=B()+500,kl&&yt()))}function ce(e,t){var n=e.callbackNode;Id(e,t);var r=Xr(e,e===Y?G:0);if(r===0)n!==null&&Iu(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&Iu(n),t===1)e.tag===0?Of(zs.bind(null,e)):Pa(zs.bind(null,e)),Lf(function(){(z&6)===0&&yt()}),n=null;else{switch(na(r)){case 1:n=mo;break;case 4:n=bs;break;case 16:n=Yr;break;case 536870912:n=ea;break;default:n=Yr}n=xc(n,yc.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function yc(e,t){if(Br=-1,Wr=0,(z&6)!==0)throw Error(g(327));var n=e.callbackNode;if(tn()&&e.callbackNode!==n)return null;var r=Xr(e,e===Y?G:0);if(r===0)return null;if((r&30)!==0||(r&e.expiredLanes)!==0||t)t=fl(e,r);else{t=r;var l=z;z|=2;var i=wc();(Y!==e||G!==t)&&(Be=null,an=B()+500,xt(e,t));do try{ep();break}catch(s){kc(e,s)}while(!0);Po(),al.current=i,z=l,W!==null?t=0:(Y=null,G=0,t=$)}if(t!==0){if(t===2&&(l=Ti(e),l!==0&&(r=l,t=lo(e,l))),t===1)throw n=er,xt(e,0),rt(e,r),ce(e,B()),n;if(t===6)rt(e,r);else{if(l=e.current.alternate,(r&30)===0&&!qf(l)&&(t=fl(e,r),t===2&&(i=Ti(e),i!==0&&(r=i,t=lo(e,i))),t===1))throw n=er,xt(e,0),rt(e,r),ce(e,B()),n;switch(e.finishedWork=l,e.finishedLanes=r,t){case 0:case 1:throw Error(g(345));case 2:St(e,oe,Be);break;case 3:if(rt(e,r),(r&130023424)===r&&(t=Wo+500-B(),10<t)){if(Xr(e,0)!==0)break;if(l=e.suspendedLanes,(l&r)!==r){le(),e.pingedLanes|=e.suspendedLanes&l;break}e.timeoutHandle=Ui(St.bind(null,e,oe,Be),t);break}St(e,oe,Be);break;case 4:if(rt(e,r),(r&4194240)===r)break;for(t=e.eventTimes,l=-1;0<r;){var o=31-Te(r);i=1<<o,o=t[o],o>l&&(l=o),r&=~i}if(r=l,r=B()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*Jf(r/1960))-r,10<r){e.timeoutHandle=Ui(St.bind(null,e,oe,Be),r);break}St(e,oe,Be);break;case 5:St(e,oe,Be);break;default:throw Error(g(329))}}}return ce(e,B()),e.callbackNode===n?yc.bind(null,e):null}function lo(e,t){var n=Fn;return e.current.memoizedState.isDehydrated&&(xt(e,t).flags|=256),e=fl(e,t),e!==2&&(t=oe,oe=n,t!==null&&io(t)),e}function io(e){oe===null?oe=e:oe.push.apply(oe,e)}function qf(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var l=n[r],i=l.getSnapshot;l=l.value;try{if(!Me(i(),l))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function rt(e,t){for(t&=~Bo,t&=~Nl,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-Te(t),r=1<<n;e[n]=-1,t&=~r}}function zs(e){if((z&6)!==0)throw Error(g(327));tn();var t=Xr(e,0);if((t&1)===0)return ce(e,B()),null;var n=fl(e,t);if(e.tag!==0&&n===2){var r=Ti(e);r!==0&&(t=r,n=lo(e,r))}if(n===1)throw n=er,xt(e,0),rt(e,t),ce(e,B()),n;if(n===6)throw Error(g(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,St(e,oe,Be),ce(e,B()),null}function Ho(e,t){var n=z;z|=1;try{return e(t)}finally{z=n,z===0&&(an=B()+500,kl&&yt())}}function Rt(e){it!==null&&it.tag===0&&(z&6)===0&&tn();var t=z;z|=1;var n=Ee.transition,r=T;try{if(Ee.transition=null,T=1,e)return e()}finally{T=r,Ee.transition=n,z=t,(z&6)===0&&yt()}}function $o(){de=Gt.current,I(Gt)}function xt(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,zf(n)),W!==null)for(n=W.return;n!==null;){var r=n;switch(Co(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&br();break;case 3:un(),I(se),I(te),Oo();break;case 5:Mo(r);break;case 4:un();break;case 13:I(j);break;case 19:I(j);break;case 10:zo(r.type._context);break;case 22:case 23:$o()}n=n.return}if(Y=e,W=e=pt(e.current,null),G=de=t,$=0,er=null,Bo=Nl=Tt=0,oe=Fn=null,Nt!==null){for(t=0;t<Nt.length;t++)if(n=Nt[t],r=n.interleaved,r!==null){n.interleaved=null;var l=r.next,i=n.pending;if(i!==null){var o=i.next;i.next=l,r.next=o}n.pending=r}Nt=null}return e}function kc(e,t){do{var n=W;try{if(Po(),Ur.current=sl,ul){for(var r=U.memoizedState;r!==null;){var l=r.queue;l!==null&&(l.pending=null),r=r.next}ul=!1}if(Lt=0,K=H=U=null,Dn=!1,Jn=0,Ao.current=null,n===null||n.return===null){$=1,er=t,W=null;break}e:{var i=e,o=n.return,s=n,a=t;if(t=G,s.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){var d=a,h=s,v=h.tag;if((h.mode&1)===0&&(v===0||v===11||v===15)){var m=h.alternate;m?(h.updateQueue=m.updateQueue,h.memoizedState=m.memoizedState,h.lanes=m.lanes):(h.updateQueue=null,h.memoizedState=null)}var k=vs(o);if(k!==null){k.flags&=-257,hs(k,o,s,i,t),k.mode&1&&ms(i,d,t),t=k,a=d;var w=t.updateQueue;if(w===null){var E=new Set;E.add(a),t.updateQueue=E}else w.add(a);break e}else{if((t&1)===0){ms(i,d,t),Qo();break e}a=Error(g(426))}}else if(F&&s.mode&1){var R=vs(o);if(R!==null){(R.flags&65536)===0&&(R.flags|=256),hs(R,o,s,i,t),xo(sn(a,s));break e}}i=a=sn(a,s),$!==4&&($=2),Fn===null?Fn=[i]:Fn.push(i),i=o;do{switch(i.tag){case 3:i.flags|=65536,t&=-t,i.lanes|=t;var f=nc(i,a,t);ss(i,f);break e;case 1:s=a;var c=i.type,p=i.stateNode;if((i.flags&128)===0&&(typeof c.getDerivedStateFromError=="function"||p!==null&&typeof p.componentDidCatch=="function"&&(dt===null||!dt.has(p)))){i.flags|=65536,t&=-t,i.lanes|=t;var y=rc(i,s,t);ss(i,y);break e}}i=i.return}while(i!==null)}Ec(n)}catch(N){t=N,W===n&&n!==null&&(W=n=n.return);continue}break}while(!0)}function wc(){var e=al.current;return al.current=sl,e===null?sl:e}function Qo(){($===0||$===3||$===2)&&($=4),Y===null||(Tt&268435455)===0&&(Nl&268435455)===0||rt(Y,G)}function fl(e,t){var n=z;z|=2;var r=wc();(Y!==e||G!==t)&&(Be=null,xt(e,t));do try{bf();break}catch(l){kc(e,l)}while(!0);if(Po(),z=n,al.current=r,W!==null)throw Error(g(261));return Y=null,G=0,$}function bf(){for(;W!==null;)Sc(W)}function ep(){for(;W!==null&&!_d();)Sc(W)}function Sc(e){var t=Cc(e.alternate,e,de);e.memoizedProps=e.pendingProps,t===null?Ec(e):W=t,Ao.current=null}function Ec(e){var t=e;do{var n=t.alternate;if(e=t.return,(t.flags&32768)===0){if(n=Kf(n,t,de),n!==null){W=n;return}}else{if(n=Yf(n,t),n!==null){n.flags&=32767,W=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{$=6,W=null;return}}if(t=t.sibling,t!==null){W=t;return}W=t=e}while(t!==null);$===0&&($=5)}function St(e,t,n){var r=T,l=Ee.transition;try{Ee.transition=null,T=1,tp(e,t,n,r)}finally{Ee.transition=l,T=r}return null}function tp(e,t,n,r){do tn();while(it!==null);if((z&6)!==0)throw Error(g(327));n=e.finishedWork;var l=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(g(177));e.callbackNode=null,e.callbackPriority=0;var i=n.lanes|n.childLanes;if(Fd(e,i),e===Y&&(W=Y=null,G=0),(n.subtreeFlags&2064)===0&&(n.flags&2064)===0||Or||(Or=!0,xc(Yr,function(){return tn(),null})),i=(n.flags&15990)!==0,(n.subtreeFlags&15990)!==0||i){i=Ee.transition,Ee.transition=null;var o=T;T=1;var s=z;z|=4,Ao.current=null,Gf(e,n),hc(n,e),Nf(Fi),Gr=!!Ii,Fi=Ii=null,e.current=n,Zf(n,e,l),Pd(),z=s,T=o,Ee.transition=i}else e.current=n;if(Or&&(Or=!1,it=e,dl=l),i=e.pendingLanes,i===0&&(dt=null),Td(n.stateNode,r),ce(e,B()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)l=t[n],r(l.value,{componentStack:l.stack,digest:l.digest});if(cl)throw cl=!1,e=no,no=null,e;return(dl&1)!==0&&e.tag!==0&&tn(),i=e.pendingLanes,(i&1)!==0?e===ro?jn++:(jn=0,ro=e):jn=0,yt(),null}function tn(){if(it!==null){var e=na(dl),t=Ee.transition,n=T;try{if(Ee.transition=null,T=16>e?16:e,it===null)var r=!1;else{if(e=it,it=null,dl=0,(z&6)!==0)throw Error(g(331));var l=z;for(z|=4,S=e.current;S!==null;){var i=S,o=i.child;if((S.flags&16)!==0){var s=i.deletions;if(s!==null){for(var a=0;a<s.length;a++){var d=s[a];for(S=d;S!==null;){var h=S;switch(h.tag){case 0:case 11:case 15:In(8,h,i)}var v=h.child;if(v!==null)v.return=h,S=v;else for(;S!==null;){h=S;var m=h.sibling,k=h.return;if(pc(h),h===d){S=null;break}if(m!==null){m.return=k,S=m;break}S=k}}}var w=i.alternate;if(w!==null){var E=w.child;if(E!==null){w.child=null;do{var R=E.sibling;E.sibling=null,E=R}while(E!==null)}}S=i}}if((i.subtreeFlags&2064)!==0&&o!==null)o.return=i,S=o;else e:for(;S!==null;){if(i=S,(i.flags&2048)!==0)switch(i.tag){case 0:case 11:case 15:In(9,i,i.return)}var f=i.sibling;if(f!==null){f.return=i.return,S=f;break e}S=i.return}}var c=e.current;for(S=c;S!==null;){o=S;var p=o.child;if((o.subtreeFlags&2064)!==0&&p!==null)p.return=o,S=p;else e:for(o=c;S!==null;){if(s=S,(s.flags&2048)!==0)try{switch(s.tag){case 0:case 11:case 15:El(9,s)}}catch(N){A(s,s.return,N)}if(s===o){S=null;break e}var y=s.sibling;if(y!==null){y.return=s.return,S=y;break e}S=s.return}}if(z=l,yt(),je&&typeof je.onPostCommitFiberRoot=="function")try{je.onPostCommitFiberRoot(ml,e)}catch{}r=!0}return r}finally{T=n,Ee.transition=t}}return!1}function Ls(e,t,n){t=sn(n,t),t=nc(e,t,1),e=ct(e,t,1),t=le(),e!==null&&(tr(e,1,t),ce(e,t))}function A(e,t,n){if(e.tag===3)Ls(e,e,n);else for(;t!==null;){if(t.tag===3){Ls(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(dt===null||!dt.has(r))){e=sn(n,e),e=rc(t,e,1),t=ct(t,e,1),e=le(),t!==null&&(tr(t,1,e),ce(t,e));break}}t=t.return}}function np(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=le(),e.pingedLanes|=e.suspendedLanes&n,Y===e&&(G&n)===n&&($===4||$===3&&(G&130023424)===G&&500>B()-Wo?xt(e,0):Bo|=n),ce(e,t)}function Nc(e,t){t===0&&((e.mode&1)===0?t=1:(t=kr,kr<<=1,(kr&130023424)===0&&(kr=4194304)));var n=le();e=Xe(e,t),e!==null&&(tr(e,t,n),ce(e,n))}function rp(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Nc(e,n)}function lp(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,l=e.memoizedState;l!==null&&(n=l.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(g(314))}r!==null&&r.delete(t),Nc(e,n)}var Cc;Cc=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||se.current)ue=!0;else{if((e.lanes&n)===0&&(t.flags&128)===0)return ue=!1,Qf(e,t,n);ue=(e.flags&131072)!==0}else ue=!1,F&&(t.flags&1048576)!==0&&za(t,nl,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;Ar(e,t),e=t.pendingProps;var l=rn(t,te.current);en(t,n),l=Io(null,t,r,e,l,n);var i=Fo();return t.flags|=1,typeof l=="object"&&l!==null&&typeof l.render=="function"&&l.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,ae(r)?(i=!0,el(t)):i=!1,t.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,To(t),l.updater=Sl,t.stateNode=l,l._reactInternals=t,Qi(t,r,e,n),t=Xi(null,t,r,!0,i,n)):(t.tag=0,F&&i&&No(t),re(null,t,l,n),t=t.child),t;case 16:r=t.elementType;e:{switch(Ar(e,t),e=t.pendingProps,l=r._init,r=l(r._payload),t.type=r,l=t.tag=op(r),e=Pe(r,e),l){case 0:t=Yi(null,t,r,e,n);break e;case 1:t=ks(null,t,r,e,n);break e;case 11:t=gs(null,t,r,e,n);break e;case 14:t=ys(null,t,r,Pe(r.type,e),n);break e}throw Error(g(306,r,""))}return t;case 0:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:Pe(r,l),Yi(e,t,r,l,n);case 1:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:Pe(r,l),ks(e,t,r,l,n);case 3:e:{if(uc(t),e===null)throw Error(g(387));r=t.pendingProps,i=t.memoizedState,l=i.element,Da(e,t),il(t,r,null,n);var o=t.memoizedState;if(r=o.element,i.isDehydrated)if(i={element:r,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){l=sn(Error(g(423)),t),t=ws(e,t,r,n,l);break e}else if(r!==l){l=sn(Error(g(424)),t),t=ws(e,t,r,n,l);break e}else for(fe=at(t.stateNode.containerInfo.firstChild),pe=t,F=!0,Le=null,n=Ma(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(ln(),r===l){t=Ge(e,t,n);break e}re(e,t,r,n)}t=t.child}return t;case 5:return Ia(t),e===null&&Wi(t),r=t.type,l=t.pendingProps,i=e!==null?e.memoizedProps:null,o=l.children,ji(r,l)?o=null:i!==null&&ji(r,i)&&(t.flags|=32),oc(e,t),re(e,t,o,n),t.child;case 6:return e===null&&Wi(t),null;case 13:return sc(e,t,n);case 4:return Ro(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=on(t,null,r,n):re(e,t,r,n),t.child;case 11:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:Pe(r,l),gs(e,t,r,l,n);case 7:return re(e,t,t.pendingProps,n),t.child;case 8:return re(e,t,t.pendingProps.children,n),t.child;case 12:return re(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,l=t.pendingProps,i=t.memoizedProps,o=l.value,O(rl,r._currentValue),r._currentValue=o,i!==null)if(Me(i.value,o)){if(i.children===l.children&&!se.current){t=Ge(e,t,n);break e}}else for(i=t.child,i!==null&&(i.return=t);i!==null;){var s=i.dependencies;if(s!==null){o=i.child;for(var a=s.firstContext;a!==null;){if(a.context===r){if(i.tag===1){a=Qe(-1,n&-n),a.tag=2;var d=i.updateQueue;if(d!==null){d=d.shared;var h=d.pending;h===null?a.next=a:(a.next=h.next,h.next=a),d.pending=a}}i.lanes|=n,a=i.alternate,a!==null&&(a.lanes|=n),Hi(i.return,n,t),s.lanes|=n;break}a=a.next}}else if(i.tag===10)o=i.type===t.type?null:i.child;else if(i.tag===18){if(o=i.return,o===null)throw Error(g(341));o.lanes|=n,s=o.alternate,s!==null&&(s.lanes|=n),Hi(o,n,t),o=i.sibling}else o=i.child;if(o!==null)o.return=i;else for(o=i;o!==null;){if(o===t){o=null;break}if(i=o.sibling,i!==null){i.return=o.return,o=i;break}o=o.return}i=o}re(e,t,l.children,n),t=t.child}return t;case 9:return l=t.type,r=t.pendingProps.children,en(t,n),l=Ne(l),r=r(l),t.flags|=1,re(e,t,r,n),t.child;case 14:return r=t.type,l=Pe(r,t.pendingProps),l=Pe(r.type,l),ys(e,t,r,l,n);case 15:return lc(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:Pe(r,l),Ar(e,t),t.tag=1,ae(r)?(e=!0,el(t)):e=!1,en(t,n),tc(t,r,l),Qi(t,r,l,n),Xi(null,t,r,!0,e,n);case 19:return ac(e,t,n);case 22:return ic(e,t,n)}throw Error(g(156,t.tag))};function xc(e,t){return qs(e,t)}function ip(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Se(e,t,n,r){return new ip(e,t,n,r)}function Ko(e){return e=e.prototype,!(!e||!e.isReactComponent)}function op(e){if(typeof e=="function")return Ko(e)?1:0;if(e!=null){if(e=e.$$typeof,e===co)return 11;if(e===fo)return 14}return 2}function pt(e,t){var n=e.alternate;return n===null?(n=Se(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function Hr(e,t,n,r,l,i){var o=2;if(r=e,typeof e=="function")Ko(e)&&(o=1);else if(typeof e=="string")o=5;else e:switch(e){case Vt:return _t(n.children,l,i,t);case ao:o=8,l|=8;break;case vi:return e=Se(12,n,t,l|2),e.elementType=vi,e.lanes=i,e;case hi:return e=Se(13,n,t,l),e.elementType=hi,e.lanes=i,e;case gi:return e=Se(19,n,t,l),e.elementType=gi,e.lanes=i,e;case Is:return Cl(n,l,i,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case Os:o=10;break e;case Ds:o=9;break e;case co:o=11;break e;case fo:o=14;break e;case et:o=16,r=null;break e}throw Error(g(130,e==null?e:typeof e,""))}return t=Se(o,n,t,l),t.elementType=e,t.type=r,t.lanes=i,t}function _t(e,t,n,r){return e=Se(7,e,r,t),e.lanes=n,e}function Cl(e,t,n,r){return e=Se(22,e,r,t),e.elementType=Is,e.lanes=n,e.stateNode={isHidden:!1},e}function fi(e,t,n){return e=Se(6,e,null,t),e.lanes=n,e}function pi(e,t,n){return t=Se(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function up(e,t,n,r,l){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Zl(0),this.expirationTimes=Zl(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Zl(0),this.identifierPrefix=r,this.onRecoverableError=l,this.mutableSourceEagerHydrationData=null}function Yo(e,t,n,r,l,i,o,s,a){return e=new up(e,t,n,s,a),t===1?(t=1,i===!0&&(t|=8)):t=0,i=Se(3,null,null,t),e.current=i,i.stateNode=e,i.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},To(i),e}function sp(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Ut,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function _c(e){if(!e)return vt;e=e._reactInternals;e:{if(Ot(e)!==e||e.tag!==1)throw Error(g(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(ae(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(g(171))}if(e.tag===1){var n=e.type;if(ae(n))return _a(e,n,t)}return t}function Pc(e,t,n,r,l,i,o,s,a){return e=Yo(n,r,!0,e,l,i,o,s,a),e.context=_c(null),n=e.current,r=le(),l=ft(n),i=Qe(r,l),i.callback=t??null,ct(n,i,l),e.current.lanes=l,tr(e,l,r),ce(e,r),e}function xl(e,t,n,r){var l=t.current,i=le(),o=ft(l);return n=_c(n),t.context===null?t.context=n:t.pendingContext=n,t=Qe(i,o),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=ct(l,t,o),e!==null&&(Re(e,l,o,i),jr(e,l,o)),o}function pl(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Ts(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Xo(e,t){Ts(e,t),(e=e.alternate)&&Ts(e,t)}function ap(){return null}var zc=typeof reportError=="function"?reportError:function(e){console.error(e)};function Go(e){this._internalRoot=e}_l.prototype.render=Go.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(g(409));xl(e,t,null,null)};_l.prototype.unmount=Go.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Rt(function(){xl(null,e,null,null)}),t[Ye]=null}};function _l(e){this._internalRoot=e}_l.prototype.unstable_scheduleHydration=function(e){if(e){var t=ia();e={blockedOn:null,target:e,priority:t};for(var n=0;n<nt.length&&t!==0&&t<nt[n].priority;n++);nt.splice(n,0,e),n===0&&ua(e)}};function Zo(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Pl(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Rs(){}function cp(e,t,n,r,l){if(l){if(typeof r=="function"){var i=r;r=function(){var d=pl(o);i.call(d)}}var o=Pc(t,r,e,0,null,!1,!1,"",Rs);return e._reactRootContainer=o,e[Ye]=o.current,Kn(e.nodeType===8?e.parentNode:e),Rt(),o}for(;l=e.lastChild;)e.removeChild(l);if(typeof r=="function"){var s=r;r=function(){var d=pl(a);s.call(d)}}var a=Yo(e,0,!1,null,null,!1,!1,"",Rs);return e._reactRootContainer=a,e[Ye]=a.current,Kn(e.nodeType===8?e.parentNode:e),Rt(function(){xl(t,a,n,r)}),a}function zl(e,t,n,r,l){var i=n._reactRootContainer;if(i){var o=i;if(typeof l=="function"){var s=l;l=function(){var a=pl(o);s.call(a)}}xl(t,o,e,l)}else o=cp(n,t,e,l,r);return pl(o)}ra=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=Pn(t.pendingLanes);n!==0&&(vo(t,n|1),ce(t,B()),(z&6)===0&&(an=B()+500,yt()))}break;case 13:Rt(function(){var r=Xe(e,1);if(r!==null){var l=le();Re(r,e,1,l)}}),Xo(e,1)}};ho=function(e){if(e.tag===13){var t=Xe(e,134217728);if(t!==null){var n=le();Re(t,e,134217728,n)}Xo(e,134217728)}};la=function(e){if(e.tag===13){var t=ft(e),n=Xe(e,t);if(n!==null){var r=le();Re(n,e,t,r)}Xo(e,t)}};ia=function(){return T};oa=function(e,t){var n=T;try{return T=e,t()}finally{T=n}};Pi=function(e,t,n){switch(t){case"input":if(wi(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var l=yl(r);if(!l)throw Error(g(90));js(r),wi(r,l)}}}break;case"textarea":Vs(e,n);break;case"select":t=n.value,t!=null&&Zt(e,!!n.multiple,t,!1)}};Ks=Ho;Ys=Rt;var dp={usingClientEntryPoint:!1,Events:[rr,Ht,yl,$s,Qs,Ho]},Nn={findFiberByHostInstance:Et,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},fp={bundleType:Nn.bundleType,version:Nn.version,rendererPackageName:Nn.rendererPackageName,rendererConfig:Nn.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Ze.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Zs(e),e===null?null:e.stateNode},findFiberByHostInstance:Nn.findFiberByHostInstance||ap,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Cn=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Cn.isDisabled&&Cn.supportsFiber))try{ml=Cn.inject(fp),je=Cn}catch{}var Cn;he.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=dp;he.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Zo(t))throw Error(g(200));return sp(e,t,null,n)};he.createRoot=function(e,t){if(!Zo(e))throw Error(g(299));var n=!1,r="",l=zc;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(l=t.onRecoverableError)),t=Yo(e,1,!1,null,null,n,!1,r,l),e[Ye]=t.current,Kn(e.nodeType===8?e.parentNode:e),new Go(t)};he.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(g(188)):(e=Object.keys(e).join(","),Error(g(268,e)));return e=Zs(t),e=e===null?null:e.stateNode,e};he.flushSync=function(e){return Rt(e)};he.hydrate=function(e,t,n){if(!Pl(t))throw Error(g(200));return zl(null,e,t,!0,n)};he.hydrateRoot=function(e,t,n){if(!Zo(e))throw Error(g(405));var r=n!=null&&n.hydratedSources||null,l=!1,i="",o=zc;if(n!=null&&(n.unstable_strictMode===!0&&(l=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),t=Pc(t,null,e,1,n??null,l,!1,i,o),e[Ye]=t.current,Kn(e),r)for(e=0;e<r.length;e++)n=r[e],l=n._getVersion,l=l(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,l]:t.mutableSourceEagerHydrationData.push(n,l);return new _l(t)};he.render=function(e,t,n){if(!Pl(t))throw Error(g(200));return zl(null,e,t,!1,n)};he.unmountComponentAtNode=function(e){if(!Pl(e))throw Error(g(40));return e._reactRootContainer?(Rt(function(){zl(null,null,e,!1,function(){e._reactRootContainer=null,e[Ye]=null})}),!0):!1};he.unstable_batchedUpdates=Ho;he.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!Pl(n))throw Error(g(200));if(e==null||e._reactInternals===void 0)throw Error(g(38));return zl(e,t,n,!1,r)};he.version="18.3.1-next-f1338f8080-20240426"});var Jo=Ae((Hp,Rc)=>{"use strict";function Tc(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Tc)}catch(e){console.error(e)}}Tc(),Rc.exports=Lc()});var Oc=Ae(qo=>{"use strict";var Mc=Jo();qo.createRoot=Mc.createRoot,qo.hydrateRoot=Mc.hydrateRoot;var $p});var Ic=Ae(Ll=>{"use strict";var pp=ar(),mp=Symbol.for("react.element"),vp=Symbol.for("react.fragment"),hp=Object.prototype.hasOwnProperty,gp=pp.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,yp={key:!0,ref:!0,__self:!0,__source:!0};function Dc(e,t,n){var r,l={},i=null,o=null;n!==void 0&&(i=""+n),t.key!==void 0&&(i=""+t.key),t.ref!==void 0&&(o=t.ref);for(r in t)hp.call(t,r)&&!yp.hasOwnProperty(r)&&(l[r]=t[r]);if(e&&e.defaultProps)for(r in t=e.defaultProps,t)l[r]===void 0&&(l[r]=t[r]);return{$$typeof:mp,type:e,key:i,ref:o,props:l,_owner:gp.current}}Ll.Fragment=vp;Ll.jsx=Dc;Ll.jsxs=Dc});var bo=Ae((Yp,Fc)=>{"use strict";Fc.exports=Ic()});var Fp={};Yc(Fp,{applicationShell:()=>kp,choices:()=>xp,clear:()=>Rp,feature:()=>Sp,finale:()=>Ip,fitting:()=>_p,library:()=>Np,nameForm:()=>Dp,preview:()=>Cp,profile:()=>zp,readerStage:()=>Mp,readingMenu:()=>Op,wallet:()=>Tp});var Dt=fn(ar()),Uc=fn(Oc()),Vc=fn(Jo()),u=fn(bo());function Ac({story:e,edition:t}){return(0,u.jsxs)("details",{className:"season-archive",children:[(0,u.jsxs)("summary",{children:[(0,u.jsx)("img",{src:t.image,alt:"",loading:"lazy"}),(0,u.jsxs)("span",{children:[e.title,(0,u.jsxs)("small",{children:["\u0421\u0435\u0437\u043E\u043D ",t.season," \xB7 10 \u0438\u0437 10"]})]}),(0,u.jsx)("b",{children:"\u2713 \u0417\u0430\u0432\u0435\u0440\u0448\u0451\u043D"})]}),(0,u.jsx)("p",{children:t.description}),(0,u.jsx)("ol",{children:t.titles.map((n,r)=>(0,u.jsx)("li",{children:n},r))})]})}var Rl=new WeakMap;function ge(e,t){let n=Rl.get(e);n||(n=(0,Uc.createRoot)(e),Rl.set(e,n));let r=n;(0,Vc.flushSync)(()=>r.render(t))}function kp(e){ge(e,(0,u.jsxs)(u.Fragment,{children:[(0,u.jsxs)("header",{children:[(0,u.jsxs)("a",{className:"logo",href:"#","aria-label":"\u041D\u0430 \u0433\u043B\u0430\u0432\u043D\u0443\u044E",children:[(0,u.jsx)("span",{className:"mark",children:"M"}),"\u043C\u0435\u0436\u0434\u0443",(0,u.jsx)("br",{}),"\u0441\u0442\u0440\u043E\u043A",(0,u.jsx)("span",{className:"logo-dot",children:"\xAE"})]}),(0,u.jsx)("button",{id:"profile",className:"profile","aria-label":"\u041C\u043E\u0439 \u0447\u0438\u0442\u0430\u0442\u0435\u043B\u044C\u0441\u043A\u0438\u0439 \u043F\u0440\u043E\u0444\u0438\u043B\u044C"})]}),(0,u.jsxs)("main",{children:[(0,u.jsx)("section",{id:"frontispiece","aria-labelledby":"feature-title"}),(0,u.jsxs)("section",{className:"library",id:"library",hidden:!0,children:[(0,u.jsx)("div",{className:"section-heading",children:(0,u.jsxs)("h2",{id:"section-title",children:["\u041A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044F \u0438\u0441\u0442\u043E\u0440\u0438\u0439",(0,u.jsx)("span",{children:"03"})]})}),(0,u.jsxs)("div",{className:"filter-row",children:[(0,u.jsxs)("div",{className:"filters",children:[(0,u.jsx)("button",{className:"chip selected","data-filter":"\u0412\u0441\u0435",children:"\u0412\u0441\u0435 \u0438\u0441\u0442\u043E\u0440\u0438\u0438"}),(0,u.jsx)("button",{className:"chip","data-filter":"\u0420\u043E\u043C\u0430\u043D\u0442\u0438\u043A\u0430",children:"\u0420\u043E\u043C\u0430\u043D\u0442\u0438\u043A\u0430"}),(0,u.jsx)("button",{className:"chip","data-filter":"\u041C\u0438\u0441\u0442\u0438\u043A\u0430",children:"\u041C\u0438\u0441\u0442\u0438\u043A\u0430"}),(0,u.jsx)("button",{className:"chip","data-filter":"\u0414\u0440\u0430\u043C\u0430",children:"\u0414\u0440\u0430\u043C\u0430"}),(0,u.jsx)("button",{className:"chip","data-filter":"\u041F\u0440\u0438\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u044F",children:"\u041F\u0440\u0438\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u044F"})]}),(0,u.jsxs)("label",{className:"search",children:["\u2315 ",(0,u.jsx)("input",{placeholder:"\u041D\u0430\u0439\u0442\u0438 \u0438\u0441\u0442\u043E\u0440\u0438\u044E","aria-label":"\u041D\u0430\u0439\u0442\u0438 \u0438\u0441\u0442\u043E\u0440\u0438\u044E"})]})]}),(0,u.jsx)("div",{id:"cards",className:"cards"})]})]}),(0,u.jsxs)("footer",{children:[(0,u.jsx)("span",{children:"\u043C\u0435\u0436\u0434\u0443 \u0441\u0442\u0440\u043E\u043A \xA9 2026"}),(0,u.jsx)("button",{id:"about",children:"\u041E \u043F\u0440\u043E\u0435\u043A\u0442\u0435 "})]}),(0,u.jsxs)("nav",{className:"library-tabs","aria-label":"\u0420\u0430\u0437\u0434\u0435\u043B\u044B \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0438",children:[(0,u.jsxs)("button",{className:"nav active","data-home":"",children:[(0,u.jsx)("svg",{"aria-hidden":"true",viewBox:"0 0 24 24",children:(0,u.jsx)("path",{d:"M3 11 12 3l9 8 M5 10v11h5v-7h4v7h5V10"})}),"\u0413\u043B\u0430\u0432\u043D\u0430\u044F"]}),(0,u.jsxs)("button",{className:"nav","data-view":"all",children:[(0,u.jsx)("svg",{"aria-hidden":"true",viewBox:"0 0 24 24",children:(0,u.jsx)("path",{d:"M12 6Q7 2 2 4v15q5-2 10 2 5-4 10-2V4q-5-2-10 2v15"})}),"\u0418\u0441\u0442\u043E\u0440\u0438\u0438"]}),(0,u.jsxs)("button",{className:"nav","data-view":"mine",children:[(0,u.jsx)("svg",{"aria-hidden":"true",viewBox:"0 0 24 24",children:(0,u.jsx)("path",{d:"M20 4H7a3 3 0 0 0 0 6h13 M18 4v6 M20 13H6a3 3 0 0 0 0 6h14 M18 13v6"})}),"\u041C\u043E\u0438 ",(0,u.jsx)("span",{id:"mycount",children:"0"})]}),(0,u.jsxs)("button",{className:"nav","data-view":"saved",children:[(0,u.jsx)("svg",{"aria-hidden":"true",viewBox:"0 0 24 24",children:(0,u.jsx)("path",{d:"M12 21S2 15 2 8a5 5 0 0 1 10-1A5 5 0 0 1 22 8c0 7-10 13-10 13Z"})}),"\u0418\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435"]})]}),(0,u.jsxs)("dialog",{id:"reader",children:[(0,u.jsxs)("div",{className:"reader-top",children:[(0,u.jsx)("button",{id:"exit","aria-label":"\u0417\u0430\u043A\u0440\u044B\u0442\u044C \u0438\u0441\u0442\u043E\u0440\u0438\u044E",children:" \u0412 \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0443"}),(0,u.jsx)("span",{id:"reader-title"}),(0,u.jsx)("button",{id:"restart",children:"\u041D\u0430\u0447\u0430\u0442\u044C \u0437\u0430\u043D\u043E\u0432\u043E "})]}),(0,u.jsx)("div",{className:"progress",children:(0,u.jsx)("div",{id:"bar"})}),(0,u.jsxs)("div",{className:"reader-layout",children:[(0,u.jsxs)("div",{className:"reader-art",children:[(0,u.jsx)("img",{id:"scene-image",alt:"\u0410\u0442\u043C\u043E\u0441\u0444\u0435\u0440\u0430 \u0438\u0441\u0442\u043E\u0440\u0438\u0438"}),(0,u.jsxs)("div",{children:[(0,u.jsx)("span",{id:"chapter-label"}),(0,u.jsx)("h2",{id:"scene-title"})]})]}),(0,u.jsxs)("article",{children:[(0,u.jsx)("div",{id:"stats"}),(0,u.jsx)("div",{id:"story-text"}),(0,u.jsx)("div",{id:"choices"}),(0,u.jsx)("p",{className:"autosave",children:"\u25E6 \u041F\u0440\u043E\u0433\u0440\u0435\u0441\u0441 \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u0435\u0442\u0441\u044F \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438 \u0432 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435"})]})]})]}),(0,u.jsxs)("dialog",{id:"info",children:[(0,u.jsx)("button",{className:"close","aria-label":"\u0417\u0430\u043A\u0440\u044B\u0442\u044C",children:"\xD7"}),(0,u.jsx)("div",{id:"info-content"})]})]}))}function Tl(){return(0,u.jsx)("svg",{"aria-hidden":"true",width:"18",height:"16",viewBox:"0 0 18 16",fill:"none",stroke:"currentColor",children:(0,u.jsx)("path",{d:"M1 8h15m-6-6 6 6-6 6"})})}function jc({count:e,goal:t}){return(0,u.jsxs)("svg",{className:"goal-ring",viewBox:"0 0 100 100","aria-hidden":"true",children:[(0,u.jsx)("circle",{cx:"50",cy:"50",r:"44"}),e>0&&(0,u.jsx)("circle",{cx:"50",cy:"50",r:"44",pathLength:"100",strokeDasharray:Math.min(e/t,1)*100+" 100"})]})}function wp({goal:e,save:t}){let[n,r]=(0,Dt.useState)(!1),[l,i]=(0,Dt.useState)(String(e));return n?(0,u.jsxs)("form",{className:"goal-form",onSubmit:o=>{o.preventDefault();let s=Number(l);Number.isSafeInteger(s)&&s>0&&(r(!1),t(s))},children:[(0,u.jsxs)("label",{children:["\u0421\u0435\u0440\u0438\u0439 \u0432 \u0434\u0435\u043D\u044C ",(0,u.jsx)("input",{autoFocus:!0,"aria-label":"\u0421\u0435\u0440\u0438\u0439 \u0432 \u0434\u0435\u043D\u044C",type:"number",step:"1",min:"1",max:Number.MAX_SAFE_INTEGER,required:!0,inputMode:"numeric",value:l,onChange:o=>i(o.target.value)})]}),(0,u.jsx)("button",{children:"\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C"}),(0,u.jsx)("button",{type:"button",onClick:()=>r(!1),children:"\u041E\u0442\u043C\u0435\u043D\u0430"})]}):(0,u.jsx)("button",{className:"goal-edit",onClick:()=>{i(String(e)),r(!0)},children:"\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u0446\u0435\u043B\u044C"})}function Sp(e,t,n,r,l,i,o,s,a,d,h){let v=i[6].count,m=i.reduce((k,w)=>k+w.count,0);ge(e,(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)("article",{className:"reading-slip","data-story-theme":["city","riviera","moon"][t.id],style:{backgroundImage:`linear-gradient(0deg,#170f17 0%,#20151ba6 42%,transparent 87%),url(${l})`},children:(0,u.jsxs)("div",{children:[(0,u.jsx)("p",{className:"folio",children:n?"\u0422\u0432\u043E\u044F \u0437\u0430\u043A\u043B\u0430\u0434\u043A\u0430":"\u041F\u0435\u0440\u0432\u0430\u044F \u0438\u0441\u0442\u043E\u0440\u0438\u044F"}),(0,u.jsx)("h1",{id:"feature-title",children:t.title}),(0,u.jsx)("p",{children:n?"\u0421\u0435\u0437\u043E\u043D "+(Math.floor((r??n.episode??0)/10)+1)+" \xB7 \u0421\u0435\u0440\u0438\u044F "+((r??n.episode??0)%10+1):t.place}),(0,u.jsx)("button",{className:"feature-action","data-play":n?t.id:void 0,"data-preview":n?void 0:t.id,children:r!==null?(0,u.jsxs)(u.Fragment,{children:["\u041D\u0430\u0447\u0430\u0442\u044C \u0437\u0430 1 ",(0,u.jsx)(Ve,{kind:"bookmark"})]}):n?"\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C":"\u041E\u0431 \u0438\u0441\u0442\u043E\u0440\u0438\u0438"})]})}),(0,u.jsxs)("section",{className:"reading-week",children:[(0,u.jsxs)("div",{className:"daily-summary",children:[(0,u.jsxs)("div",{children:[(0,u.jsx)("h2",{children:"\u0421\u0435\u0433\u043E\u0434\u043D\u044F \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u043D\u043E"}),(0,u.jsx)("p",{children:v>=o?"\u0426\u0435\u043B\u044C \u043D\u0430 \u0434\u0435\u043D\u044C \u0434\u043E\u0441\u0442\u0438\u0433\u043D\u0443\u0442\u0430":"\u0417\u0430\u0432\u0435\u0440\u0448\u0451\u043D\u043D\u044B\u0435 \u0441\u0435\u0440\u0438\u0438"})]}),(0,u.jsxs)("div",{className:"today-goal",children:[(0,u.jsx)(jc,{count:v,goal:o}),(0,u.jsxs)("div",{children:[(0,u.jsx)("b",{children:v}),(0,u.jsxs)("small",{children:["\u0438\u0437 ",o]})]})]})]}),(0,u.jsx)(wp,{goal:o,save:s}),(0,u.jsxs)("div",{className:"week-heading",children:["\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0435 7 \u0434\u043D\u0435\u0439 ",(0,u.jsxs)("b",{children:["\u0421\u0435\u0440\u0438\u0439: ",m]})]}),(0,u.jsx)("div",{className:"week-days",children:i.map((k,w)=>(0,u.jsxs)("div",{children:[(0,u.jsxs)("span",{children:[(0,u.jsx)(jc,{count:k.count,goal:o}),(0,u.jsx)("b",{children:k.count})]}),(0,u.jsx)("small",{children:k.label})]},w))})]}),(0,u.jsxs)("button",{className:"balance-slip",onClick:d,children:[(0,u.jsxs)("strong",{children:["\u0411\u0430\u043B\u0430\u043D\u0441 ",(0,u.jsx)(Tl,{})]}),(0,u.jsxs)("span",{children:[(0,u.jsx)(Ve,{kind:"bookmark"}),(0,u.jsx)("b",{id:"home-marks",children:"\u2014"}),(0,u.jsx)("small",{children:"\u0411\u0438\u043B\u0435\u0442\u044B"})]}),(0,u.jsxs)("span",{children:[(0,u.jsx)(Ve,{kind:"pearl"}),(0,u.jsx)("b",{id:"home-pearls",children:"\u2014"}),(0,u.jsx)("small",{children:"\u0416\u0435\u043C\u0447\u0443\u0436\u0438\u043D\u044B"})]})]}),(0,u.jsxs)("button",{className:"home-shop",onClick:h,children:[(0,u.jsxs)("span",{children:[(0,u.jsx)("strong",{children:"\u041B\u0430\u0432\u043A\u0430"}),(0,u.jsx)("small",{children:"\u041D\u0430\u0431\u043E\u0440\u044B \u0431\u0438\u043B\u0435\u0442\u043E\u0432 \u0438 \u0436\u0435\u043C\u0447\u0443\u0436\u0438\u043D \u0437\u0430 \u0437\u0432\u0451\u0437\u0434\u044B"})]}),(0,u.jsx)(Tl,{})]}),(0,u.jsxs)("div",{className:"collection-link",children:[(0,u.jsxs)("div",{children:[(0,u.jsx)("h2",{children:"\u041A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044F \u0438\u0441\u0442\u043E\u0440\u0438\u0439"}),(0,u.jsx)("p",{children:"\u0412\u0441\u0435 \u0438\u0441\u0442\u043E\u0440\u0438\u0438, \u0436\u0430\u043D\u0440\u044B \u0438 \u043F\u043E\u0438\u0441\u043A."})]}),(0,u.jsx)("button",{"aria-label":"\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044E \u0438\u0441\u0442\u043E\u0440\u0438\u0439",onClick:a,children:(0,u.jsx)(Tl,{})})]})]}))}function Ep({story:e,saved:t,image:n}){return(0,u.jsxs)("article",{className:"card",children:[(0,u.jsxs)("div",{className:"cover",children:[(0,u.jsx)("img",{src:n,alt:"",loading:"lazy"}),(0,u.jsxs)("span",{className:"season-tag",children:["\u0421\u0435\u0437\u043E\u043D ",e.season]}),(0,u.jsx)("button",{className:"card-open","data-preview":e.id,"aria-label":"\u041E\u0431 \u0438\u0441\u0442\u043E\u0440\u0438\u0438 \xAB"+e.title+"\xBB"}),(0,u.jsx)("button",{className:"bookmark","data-save":e.id,"aria-label":"\u0418\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435: "+e.title,"aria-pressed":t,children:(0,u.jsx)("svg",{"aria-hidden":"true",width:"21",height:"21",viewBox:"0 0 24 24",children:(0,u.jsx)("path",{d:"M12 20S3 14.3 3 8.6C3 3.8 9.3 2.8 12 7c2.7-4.2 9-3.2 9 1.6C21 14.3 12 20 12 20Z"})})})]}),(0,u.jsx)("h3",{children:(0,u.jsx)("button",{className:"preview-name","data-preview":e.id,children:e.title})}),(0,u.jsxs)("div",{className:"story-summary",children:[(0,u.jsx)("p",{children:e.description}),(0,u.jsxs)("button",{className:"story-details","data-preview":e.id,children:["\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0438\u0441\u0442\u043E\u0440\u0438\u044E ",(0,u.jsx)(Tl,{})]})]})]})}function Np(e,t,n,r,l,i,o,s){let a=n.filter(m=>(l==="all"||(l==="saved"?r.saved.includes(m.id):r.runs[m.id]))&&(i==="\u0412\u0441\u0435"||m.tags.includes(i))&&m.title.toLowerCase().includes(o)),d=!!o||i!=="\u0412\u0441\u0435",h=d?"\u0418\u0441\u0442\u043E\u0440\u0438\u0439 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E":l==="saved"?"\u041F\u043E\u043A\u0430 \u043D\u0435\u0442 \u0438\u0437\u0431\u0440\u0430\u043D\u043D\u044B\u0445 \u0438\u0441\u0442\u043E\u0440\u0438\u0439":"\u0417\u0434\u0435\u0441\u044C \u0431\u0443\u0434\u0443\u0442 \u043D\u0430\u0447\u0430\u0442\u044B\u0435 \u0438\u0441\u0442\u043E\u0440\u0438\u0438",v=d?"\u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0434\u0440\u0443\u0433\u043E\u0435 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0438\u043B\u0438 \u0432\u044B\u0431\u0435\u0440\u0438 \u0432\u0441\u0435 \u0436\u0430\u043D\u0440\u044B.":l==="saved"?"\u041D\u0430\u0436\u043C\u0438 \u043D\u0430 \u0441\u0435\u0440\u0434\u0435\u0447\u043A\u043E \u043D\u0430 \u043E\u0431\u043B\u043E\u0436\u043A\u0435, \u0447\u0442\u043E\u0431\u044B \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0438\u0441\u0442\u043E\u0440\u0438\u044E.":"\u041D\u0430\u0447\u043D\u0438 \u0447\u0438\u0442\u0430\u0442\u044C, \u0438 \u0437\u0434\u0435\u0441\u044C \u043F\u043E\u044F\u0432\u0438\u0442\u0441\u044F \u0442\u0432\u043E\u044F \u0437\u0430\u043A\u043B\u0430\u0434\u043A\u0430.";ge(e,a.length?(0,u.jsxs)(u.Fragment,{children:[a.map(m=>(0,u.jsx)(Ep,{story:m,saved:r.saved.includes(m.id),image:m.image},m.id)),a.some(m=>m.completed.length>0)&&(0,u.jsxs)("section",{className:"season-shelf",children:[(0,u.jsx)("h3",{children:"\u0417\u0430\u0432\u0435\u0440\u0448\u0451\u043D\u043D\u044B\u0435 \u0441\u0435\u0437\u043E\u043D\u044B"}),a.map(m=>m.completed.map(k=>(0,u.jsx)(Ac,{story:m,edition:k},m.id+"-"+k.season)))]})]}):(0,u.jsxs)("div",{className:"empty","data-empty-shelf":!d&&l!=="all"||void 0,children:[(0,u.jsx)("h3",{children:h}),(0,u.jsx)("p",{children:v}),(0,u.jsx)("button",{onClick:s,children:d?"\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u043F\u043E\u0438\u0441\u043A \u0438 \u0436\u0430\u043D\u0440":"\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0438\u0441\u0442\u043E\u0440\u0438\u044E"})]})),ge(t,(0,u.jsxs)(u.Fragment,{children:[l==="mine"?"\u041C\u043E\u0438 \u0438\u0441\u0442\u043E\u0440\u0438\u0438":l==="saved"?"\u0418\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435":"\u041A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044F \u0438\u0441\u0442\u043E\u0440\u0438\u0439",(0,u.jsx)("span",{children:String(a.length).padStart(2,"0")})]}))}function Cp(e,t,n){ge(e,(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)("button",{className:"preview-close","aria-label":"\u0417\u0430\u043A\u0440\u044B\u0442\u044C",onClick:()=>e.close(),children:"\xD7"}),(0,u.jsxs)("div",{className:"preview-heading",children:[(0,u.jsx)("img",{src:t.image,width:"1024",height:"1536",alt:""}),(0,u.jsxs)("div",{children:[(0,u.jsx)("p",{className:"preview-genre",children:t.tags.join(" \xB7 ")}),(0,u.jsx)("h2",{id:"preview-title",children:t.title}),(0,u.jsxs)("p",{className:"preview-status",children:["\u0421\u0435\u0437\u043E\u043D ",t.season," \xB7 \u0421\u0435\u0440\u0438\u044F ",t.current," \u0438\u0437 10",t.titles.length<10&&(0,u.jsxs)(u.Fragment,{children:[" \xB7 \u0414\u043E\u0441\u0442\u0443\u043F\u043D\u043E ",t.titles.length]})]}),(0,u.jsx)("p",{className:"preview-description",children:t.description}),(0,u.jsx)("button",{className:"primary preview-start",onClick:()=>{e.close(),n()},children:t.finished?"\u0418\u0442\u043E\u0433\u0438 \u0441\u0435\u0440\u0438\u0438":t.ticket?(0,u.jsxs)(u.Fragment,{children:[t.current===1?"\u041D\u0430\u0447\u0430\u0442\u044C \u0441\u0435\u0437\u043E\u043D":"\u041D\u0430\u0447\u0430\u0442\u044C \u0441\u0435\u0440\u0438\u044E"," \xB7 1 ",(0,u.jsx)("img",{className:"currency-icon",src:"assets/ornaments/bookmark.svg",width:"24",height:"24",alt:"\u0411\u0438\u043B\u0435\u0442"})]}):"\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C \u0447\u0442\u0435\u043D\u0438\u0435"})]})]}),t.completed.map(r=>(0,u.jsx)(Ac,{story:t,edition:r},r.season))]})),e.showModal(),e.scrollTop=0,e.focus({preventScroll:!0})}function xp(e,t){ge(e,t.map((n,r)=>(0,u.jsx)("button",{"data-choice":r,children:n},r)))}function Ve({kind:e}){return(0,u.jsx)("img",{className:"currency-icon",width:"24",height:"24",src:"assets/ornaments/"+e+".svg",alt:e==="bookmark"?"\u0411\u0438\u043B\u0435\u0442":"\u0416\u0435\u043C\u0447\u0443\u0436\u0438\u043D\u0430"})}function _p(e,t,n,r){ge(e,(0,u.jsxs)("section",{"data-browsing":t.browsing,children:[(0,u.jsx)("button",{type:"button",id:"close-wardrobe","aria-label":"\u0417\u0430\u043A\u0440\u044B\u0442\u044C \u0433\u0430\u0440\u0434\u0435\u0440\u043E\u0431",hidden:!t.browsing,onClick:()=>e.close(),children:"\xD7"}),(0,u.jsx)("h2",{id:"fitting-title",children:t.title}),(0,u.jsxs)("div",{className:"fitting-mirror",children:[(0,u.jsx)("button",{type:"button","data-turn":"-1","aria-label":"\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0439 \u043D\u0430\u0440\u044F\u0434",disabled:t.single,onClick:()=>n(-1),children:"\u2039"}),(0,u.jsx)("img",{id:"fitting-figure",draggable:!1,src:t.image,alt:t.name+" \u0432 \u043F\u043E\u043B\u043D\u044B\u0439 \u0440\u043E\u0441\u0442"}),(0,u.jsx)("button",{type:"button","data-turn":"1","aria-label":"\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u043D\u0430\u0440\u044F\u0434",disabled:t.single,onClick:()=>n(1),children:"\u203A"})]}),(0,u.jsxs)("div",{className:"fitting-details","aria-live":"polite",children:[(0,u.jsx)("h3",{id:"look-name",children:t.name}),!t.browsing&&(0,u.jsx)("p",{id:"look-terms",children:t.price?t.owned?"\u041E\u0442\u043A\u0440\u044B\u0442\u043E":(0,u.jsxs)(u.Fragment,{children:[t.price,(0,u.jsx)(Ve,{kind:"pearl"})]}):"\u0411\u0435\u0441\u043F\u043B\u0430\u0442\u043D\u043E"}),!t.browsing&&(0,u.jsx)("p",{className:"purchase-note",style:{visibility:t.price&&!t.owned?"visible":"hidden"},children:"\u041F\u043E\u0441\u043B\u0435 \u043F\u043E\u043A\u0443\u043F\u043A\u0438 \u043D\u0430\u0440\u044F\u0434 \u043D\u0430\u0432\u0441\u0435\u0433\u0434\u0430 \u043E\u0441\u0442\u0430\u043D\u0435\u0442\u0441\u044F \u0432 \u0433\u0430\u0440\u0434\u0435\u0440\u043E\u0431\u0435."})]}),(0,u.jsx)("button",{id:"wear-look",onClick:r,children:"\u041D\u0430\u0434\u0435\u0442\u044C"})]}))}function Pp({name:e,url:t}){let[n,r]=(0,Dt.useState)(!1);return(0,u.jsxs)("span",{className:"portrait",children:[!n&&Array.from(e)[0],t?.startsWith("https://")&&(0,u.jsx)("img",{alt:"",hidden:!n,referrerPolicy:"no-referrer",src:t,onLoad:()=>r(!0),onError:()=>r(!1)})]})}function zp(e,t,n,r){let l=t?.first_name||"\u041C\u043E\u0439 \u043F\u0440\u043E\u0444\u0438\u043B\u044C";ge(e,(0,u.jsxs)("div",{className:"reader-profile",children:[(0,u.jsxs)("div",{className:"identity",children:[(0,u.jsx)(Pp,{name:l,url:t?.photo_url}),(0,u.jsx)("h2",{children:l})]}),(0,u.jsxs)("div",{className:"account-grid",children:[(0,u.jsxs)("button",{onClick:()=>r("mine"),children:[(0,u.jsx)("strong",{children:Object.keys(n.runs).length}),"\u041C\u043E\u0438 \u0438\u0441\u0442\u043E\u0440\u0438\u0438"]}),(0,u.jsxs)("button",{onClick:()=>r("saved"),children:[(0,u.jsx)("strong",{children:n.saved.length}),"\u0412 \u0438\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u043C"]})]}),(0,u.jsxs)("div",{className:"account-line",children:[(0,u.jsx)("b",{children:"\u041F\u043E\u0434\u043F\u0438\u0441\u043A\u0430 Premium"}),(0,u.jsx)("span",{children:"\u041D\u0435 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0430"})]})]}))}function Lp({shop:e,available:t,giftToday:n,nextGift:r,wallet:l,next:i,message:o,missing:s,purchase:a}){let[d,h]=(0,Dt.useState)(!1),[v,m]=(0,Dt.useState)(!1),k=Object.entries(l?.packs??{}),[w,E]=(0,Dt.useState)(""),R=l?.packs?.[w];return e?(0,u.jsxs)("section",{className:"shop-catalog",children:[(0,u.jsx)("h2",{children:"\u041B\u0430\u0432\u043A\u0430"}),o&&(0,u.jsx)("p",{role:"status",children:o}),R?(0,u.jsxs)(u.Fragment,{children:[(0,u.jsxs)("h3",{children:[R.marks?"\u0411\u0438\u043B\u0435\u0442\u044B":"\u0416\u0435\u043C\u0447\u0443\u0436\u0438\u043D\u044B"," \xB7 ",R.marks||R.pearls]}),(0,u.jsxs)("p",{children:["\u0421\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u044C \u0432 \u0437\u0432\u0451\u0437\u0434\u0430\u0445: ",R.stars]}),(0,u.jsxs)("label",{className:"purchase-terms",children:[(0,u.jsx)("input",{type:"checkbox",checked:d,onChange:f=>h(f.target.checked)})," \u041F\u0440\u0438\u043D\u0438\u043C\u0430\u044E \u0443\u0441\u043B\u043E\u0432\u0438\u044F \u043F\u043E\u043A\u0443\u043F\u043A\u0438. \u041D\u0430\u0431\u043E\u0440 \u0437\u0430\u0447\u0438\u0441\u043B\u044F\u0435\u0442\u0441\u044F \u043D\u0430 \u044D\u0442\u043E\u0442 \u0430\u043A\u043A\u0430\u0443\u043D\u0442 \u043F\u043E\u0441\u043B\u0435 \u043E\u043F\u043B\u0430\u0442\u044B. \u041F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0430 \u0438 \u0432\u043E\u0437\u0432\u0440\u0430\u0442\u044B \u2014 /paysupport \u0432 \u0431\u043E\u0442\u0435."]}),(0,u.jsx)("button",{className:"pack",disabled:!d||v,onClick:async()=>{m(!0);try{await a(w)}finally{m(!1)}},children:"\u041F\u0435\u0440\u0435\u0439\u0442\u0438 \u043A \u043E\u043F\u043B\u0430\u0442\u0435"}),(0,u.jsx)("button",{className:"story-details",disabled:v,onClick:()=>{E(""),h(!1)},children:"\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0434\u0440\u0443\u0433\u043E\u0439 \u043D\u0430\u0431\u043E\u0440"})]}):(0,u.jsxs)(u.Fragment,{children:[k.map(([f,c])=>{let p=c.marks?"marks":"pearls",y=k.map(([,C])=>C).filter(C=>C[p]).sort((C,_)=>C[p]-_[p])[0],N=y.stars*c[p]/y[p],x=Math.round(100*(1-c.stars/N));return(0,u.jsxs)("button",{className:"pack offer "+p,disabled:!t,onClick:()=>E(f),children:[(0,u.jsx)(Ve,{kind:c.marks?"bookmark":"pearl"}),(0,u.jsxs)("span",{children:[(0,u.jsx)("strong",{children:c.marks||c.pearls})," ",c.marks?new Intl.PluralRules("ru").select(c.marks)==="few"?"\u0431\u0438\u043B\u0435\u0442\u0430":"\u0431\u0438\u043B\u0435\u0442\u043E\u0432":"\u0436\u0435\u043C\u0447\u0443\u0436\u0438\u043D",x>0&&(0,u.jsxs)("small",{className:"pack-saving",children:["\u2212",x,"%"]})]}),(0,u.jsxs)("b",{children:[x>0&&(0,u.jsx)("del",{"aria-label":"\u0426\u0435\u043D\u0430 \u0432 \u043C\u0430\u043B\u044B\u0445 \u043D\u0430\u0431\u043E\u0440\u0430\u0445: "+N+" \u0437\u0432\u0451\u0437\u0434",children:N}),c.stars," \u0437\u0432\u0451\u0437\u0434"]})]},f)}),!t&&(0,u.jsxs)("p",{children:["\u0414\u043B\u044F \u043F\u043E\u043A\u0443\u043F\u043A\u0438 \u043E\u0442\u043A\u0440\u043E\u0439 \u043B\u0430\u0432\u043A\u0443 \u0432 Telegram. ",(0,u.jsx)("a",{href:"https://t.me/BetweenLinesApp",children:"\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0431\u043E\u0442\u0430"})]})]})]}):(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)("h2",{className:"wallet-title",children:"\u0411\u0430\u043B\u0430\u043D\u0441"}),(0,u.jsxs)("div",{className:"account-grid wallet-grid",children:[(0,u.jsxs)("div",{children:[(0,u.jsx)(Ve,{kind:"bookmark"}),(0,u.jsx)("strong",{children:l?.unlimited?"\u221E":l?.marks??"\u2014"}),(0,u.jsx)("b",{children:"\u0411\u0438\u043B\u0435\u0442\u044B"}),(0,u.jsx)("small",{children:"\u0414\u043B\u044F \u043D\u043E\u0432\u044B\u0445 \u0441\u0435\u0440\u0438\u0439"})]}),(0,u.jsxs)("div",{children:[(0,u.jsx)(Ve,{kind:"pearl"}),(0,u.jsx)("strong",{children:l?.unlimited?"\u221E":l?.pearls??"\u2014"}),(0,u.jsx)("b",{children:"\u0416\u0435\u043C\u0447\u0443\u0436\u0438\u043D\u044B"}),(0,u.jsx)("small",{children:"\u0414\u043B\u044F \u0433\u0430\u0440\u0434\u0435\u0440\u043E\u0431\u0430"})]})]}),o&&(0,u.jsxs)("p",{role:"status",children:[o,s&&(0,u.jsx)(Ve,{kind:s})]}),(0,u.jsxs)("div",{className:"account-line",children:[(0,u.jsx)("b",{children:"\u0411\u0438\u043B\u0435\u0442 \u043A\u0430\u0436\u0434\u044B\u0435 4 \u0447\u0430\u0441\u0430"}),(0,u.jsx)("span",{children:i})]}),l&&(0,u.jsxs)("div",{className:"account-line login-streak",children:[(0,u.jsxs)("b",{children:["\u0414\u043D\u0435\u0439 \u043F\u043E\u0434\u0440\u044F\u0434 \xB7 ",l.streak??0]}),(0,u.jsxs)("span",{children:[n?"\u0417\u0430\u0432\u0442\u0440\u0430":"\u0417\u0430 \u0432\u0445\u043E\u0434"," \xB7 ",r," \u0436\u0435\u043C\u0447\u0443\u0436\u0438\u043D \u0438 1 \u0431\u0438\u043B\u0435\u0442"]}),(0,u.jsx)("small",{children:"\u041A\u0430\u0436\u0434\u0443\u044E \u043D\u0435\u0434\u0435\u043B\u044E \u043E\u0442 5 \u0434\u043E 11 \u0436\u0435\u043C\u0447\u0443\u0436\u0438\u043D. \u041F\u043E\u0441\u043B\u0435 \u043F\u0440\u043E\u043F\u0443\u0441\u043A\u0430 \u043D\u0430\u0447\u0438\u043D\u0430\u0435\u0448\u044C \u0441 5."})]})]})}function Tp(e,t){ge(e,(0,u.jsx)(Lp,{...t}))}function Rp(e){Rl.get(e)?.unmount(),Rl.delete(e)}function Mp(e){ge(e,(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)("button",{id:"vn-menu-toggle","aria-label":"\u041C\u0435\u043D\u044E \u0438\u0441\u0442\u043E\u0440\u0438\u0438","aria-haspopup":"dialog",children:(0,u.jsx)("svg",{viewBox:"0 0 24 24",width:"22",height:"22","aria-hidden":"true",children:(0,u.jsx)("path",{d:"M5 8h14M5 16h14",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"})})}),(0,u.jsxs)("div",{className:"vn-stage",tabIndex:0,"aria-label":"\u0418\u0441\u0442\u043E\u0440\u0438\u044F. \u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u0434\u043B\u044F \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u0439 \u0440\u0435\u043F\u043B\u0438\u043A\u0438",children:[(0,u.jsx)("div",{className:"vn-background","aria-hidden":"true"}),(0,u.jsx)("div",{className:"vn-vignette","aria-hidden":"true"}),(0,u.jsx)("div",{id:"vn-character",role:"img",hidden:!0}),(0,u.jsxs)("section",{className:"vn-dialogue","aria-label":"\u0422\u0435\u043A\u0441\u0442 \u0438\u0441\u0442\u043E\u0440\u0438\u0438",children:[(0,u.jsx)("div",{className:"vn-speaker",hidden:!0,children:(0,u.jsx)("span",{id:"vn-name"})}),(0,u.jsxs)("div",{className:"vn-dialogue-content",children:[(0,u.jsx)("div",{id:"vn-live","aria-live":"polite","aria-atomic":"true",children:(0,u.jsx)("p",{id:"story-text"})}),(0,u.jsx)("div",{id:"choices"})]})]})]})]}))}function Op(e){ge(e,(0,u.jsxs)(u.Fragment,{children:[(0,u.jsxs)("header",{className:"reading-cover",children:[(0,u.jsx)("span",{id:"menu-story"}),(0,u.jsx)("h2",{id:"menu-episode"})]}),(0,u.jsxs)("div",{className:"reading-controls",children:[(0,u.jsx)("h3",{children:"\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0447\u0442\u0435\u043D\u0438\u044F"}),(0,u.jsxs)("label",{className:"reading-option",children:[(0,u.jsx)("span",{children:"\u0417\u0432\u0443\u043A\u0438 \u0438\u0441\u0442\u043E\u0440\u0438\u0438"}),(0,u.jsx)("input",{type:"range",id:"reading-sound",min:"0",max:"100","aria-label":"\u0417\u0432\u0443\u043A\u0438 \u0438\u0441\u0442\u043E\u0440\u0438\u0438"})]}),(0,u.jsxs)("label",{className:"reading-option",children:[(0,u.jsx)("span",{children:"\u041C\u0443\u0437\u044B\u043A\u0430"}),(0,u.jsx)("input",{type:"range",id:"reading-music",min:"0",max:"100","aria-label":"\u041C\u0443\u0437\u044B\u043A\u0430"})]}),(0,u.jsxs)("label",{className:"reading-option",children:["\u041A\u0440\u0443\u043F\u043D\u044B\u0439 \u0448\u0440\u0438\u0444\u0442 ",(0,u.jsx)("input",{type:"checkbox",id:"reading-large",role:"switch"})]}),(0,u.jsx)("button",{id:"vn-resume",autoFocus:!0,children:"\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C \u0447\u0442\u0435\u043D\u0438\u0435"}),(0,u.jsxs)("div",{className:"reading-links",children:[(0,u.jsx)("button",{id:"vn-home",children:"\u041D\u0430 \u0433\u043B\u0430\u0432\u043D\u044B\u0439 \u044D\u043A\u0440\u0430\u043D"}),(0,u.jsx)("button",{id:"vn-reset",children:"\u041D\u0430\u0447\u0430\u0442\u044C \u0437\u0430\u043D\u043E\u0432\u043E"})]})]})]}))}function Dp(e){ge(e,(0,u.jsx)(u.Fragment,{children:(0,u.jsxs)("form",{id:"name-form",children:[(0,u.jsx)("button",{type:"button",className:"name-close","aria-label":"\u0417\u0430\u043A\u0440\u044B\u0442\u044C",children:"\xD7"}),(0,u.jsx)("p",{className:"eyebrow",children:"\u0412\u0410\u0428\u0410 \u0418\u0421\u0422\u041E\u0420\u0418\u042F"}),(0,u.jsx)("h2",{id:"name-title",children:"\u041A\u0430\u043A \u0432\u0430\u0441 \u0437\u043E\u0432\u0443\u0442?"}),(0,u.jsx)("p",{id:"name-context"}),(0,u.jsx)("label",{htmlFor:"hero-name",children:"\u0418\u043C\u044F \u0433\u0435\u0440\u043E\u0438\u043D\u0438"}),(0,u.jsx)("input",{id:"hero-name",name:"hero-name",maxLength:32,autoComplete:"given-name",placeholder:"\u0412\u0430\u0448\u0435 \u0438\u043C\u044F"}),(0,u.jsx)("p",{className:"name-hint",id:"name-hint"}),(0,u.jsx)("button",{className:"name-start",type:"submit",children:"\u041D\u0430\u0447\u0430\u0442\u044C \u0438\u0441\u0442\u043E\u0440\u0438\u044E"})]})}))}function Ip(e,t){let{city:n,title:r,number:l,note:i,decision:o,totals:s,baseline:a}=t,d=(0,u.jsxs)(u.Fragment,{children:[t.next&&(0,u.jsx)("button",{id:"episode-next",onClick:t.next,children:l===10?(0,u.jsxs)(u.Fragment,{children:["\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0441\u0435\u0437\u043E\u043D ",t.season+1]}):(0,u.jsxs)(u.Fragment,{children:["\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0430\u044F \u0441\u0435\u0440\u0438\u044F \xB7 1 ",(0,u.jsx)(Ve,{kind:"bookmark"})]})}),(0,u.jsxs)("button",{id:"episode-replay",onClick:t.replay,children:["\u041F\u0440\u043E\u0439\u0442\u0438 \u0441\u0435\u0440\u0438\u044E \u0437\u0430\u043D\u043E\u0432\u043E \xB7 1 ",(0,u.jsx)(Ve,{kind:"bookmark"})]}),(0,u.jsx)("button",{id:"episode-home",onClick:t.home,children:"\u041D\u0430 \u0433\u043B\u0430\u0432\u043D\u044B\u0439 \u044D\u043A\u0440\u0430\u043D"})]}),h=t.traits.map(v=>{let m=s[v.key]??0;return{...v,total:m,gain:m-(a[v.key]??0)}});ge(e,(0,u.jsx)("div",{className:"finale-postcard",children:(0,u.jsxs)("section",{className:"finale-letter",children:[(0,u.jsx)("p",{className:"finale-kicker",children:l===10?(0,u.jsxs)(u.Fragment,{children:["\u0421\u0435\u0437\u043E\u043D ",t.season," \u0437\u0430\u0432\u0435\u0440\u0448\u0451\u043D"]}):(0,u.jsxs)(u.Fragment,{children:["\u0421\u0435\u0437\u043E\u043D ",t.season," \xB7 \u0421\u0435\u0440\u0438\u044F ",l," \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u0430"]})}),(0,u.jsx)("h2",{id:"finale-title",children:r}),(0,u.jsx)("div",{className:"finale-stats","aria-label":"\u0425\u0430\u0440\u0430\u043A\u0442\u0435\u0440 \u0433\u0435\u0440\u043E\u0438\u043D\u0438",children:h.map(v=>(0,u.jsxs)("div",{className:"finale-stat",children:[(0,u.jsx)("img",{className:"stat-icon",src:"assets/traits/"+v.icon+".svg",alt:""}),(0,u.jsx)("span",{className:"stat-label",children:v.label}),(0,u.jsx)("span",{className:"stat-value","aria-label":"\u0412\u0441\u0435\u0433\u043E "+v.total,children:v.total}),(0,u.jsxs)("span",{className:"stat-gain","aria-label":"\u0417\u0430 \u0441\u0435\u0440\u0438\u044E \u043F\u043B\u044E\u0441 "+v.gain,children:["(+",v.gain,")"]})]},v.key))}),(0,u.jsx)("div",{className:"finale-actions",children:d}),(0,u.jsx)("div",{className:"finale-flourish","aria-hidden":"true"})]})}))}return Xc(Fp);})();
/*! Bundled license information:

react/cjs/react.production.min.js:
  (**
   * @license React
   * react.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.min.js:
  (**
   * @license React
   * scheduler.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.min.js:
  (**
   * @license React
   * react-dom.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.min.js:
  (**
   * @license React
   * react-jsx-runtime.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/

;
// Stable purchase IDs survive edits to story order. Positions are zero-based.
const sceneCatalog = [
 // {id:'scene:city:station',story:0,step:3,choice:1,kind:'dialogue',cost:8},
];
function createRules(catalog){
 const ranges={dialogue:[5,10],secret:[10,15],bond:[15,25],romance:[25,35],
  intimate:[35,50],turningPoint:[40,50],unique:[50,80]};
 const positions=new Map(), scenePrices=new Map();
 for(const {id,story,step,choice,kind,cost} of catalog){
  const key=[story,step,choice].join(':');
  if(!/^scene:[a-z0-9:-]+$/.test(id)||!Object.hasOwn(ranges,kind)||
     !Number.isInteger(cost)||cost<ranges[kind][0]||cost>ranges[kind][1]||
     positions.has(key)||scenePrices.has(id))throw Error('Invalid premium scene: '+id);
  positions.set(key,id);
  scenePrices.set(id,cost);
 }
 const sceneAt=(story,step,choice)=>positions.get([story,step,choice].join(':'));
 const interval=4*3600000, cap=3;
 const prices={linen:0,rose:15,coral:35,ivory:0,silk:15,couture:35,citycoat:0,citytweed:15,citywine:35,moonwork:0,moonblue:15,moonpearl:35};
 const day=now=>new Date(now+3*3600000).toISOString().slice(0,10);
 function create(state,now){
  const owned=['linen'];
  for(const id of state?.summerOwnedLooks||[])if(Object.hasOwn(prices,id))owned.push(id);
  for(const [step,looks] of [[6,['linen','rose','coral']],[11,['ivory','silk','couture']]]){
   const look=looks[state?.runs?.[1]?.outfits?.[step]];
   if(look)owned.push(look);
  }
  for(const story of [0,1,2]){
   const run=state?.runs?.[story];
   if(run)for(let i=0;i<=Math.min(run.episode||0,99);i++)owned.push(story+'-'+i);
  }
  return {marks:cap,pearls:15,next:0,day:'',owned:[...new Set(owned)]};
 }
 function refresh(w,now){
  if(w.next && now>=w.next){
   const count=1+Math.floor((now-w.next)/interval);
   w.marks=Math.min(cap,w.marks+count);
   w.next=w.marks===cap?0:w.next+count*interval;
  }
 }
 const giftPearls=streak=>5+(streak-1)%7;
 function claimGift(w,now){
  const today=day(now);
  if(w.day>=today)return false;
  w.streak=w.day===day(now-86400000)?(w.streak||0)+1:1;
  w.day=today;
  w.pearls+=giftPearls(w.streak);
  w.marks+=1;
  if(w.marks>=cap)w.next=0;
  w.giftDay=today;
  return true;
 }
 function buy(w,id,now,unlimited){
  // A saved sequence number makes a retried episode start a single purchase.
  const visit=typeof id==='string'&&/^read-([012])-(\d{1,2})-([1-9]\d{0,9})$/.exec(id);
  if(visit){
   const [,story,episode,sequence]=visit;
   const last=w.visits?.[story];
   if(last?.sequence===Number(sequence)&&last.episode===episode)return 200;
   if(Number(sequence)!==(last?.sequence||0)+1)return 409;
   if(!unlimited){
    if(w.marks<=0)return 402;
    w.marks--;
    if(w.marks<cap&&!w.next)w.next=now+interval;
   }
   w.visits??={};
   w.visits[story]={sequence:Number(sequence),episode};
   return 200;
  }
  const episode=typeof id==='string'&&/^[012]-\d{1,2}$/.test(id);
  const cost=scenePrices.get(id)??(Object.hasOwn(prices,id)?prices[id]:undefined);
  if(!episode&&cost===undefined)return 400;
  if(w.owned.includes(id))return 200;
  if(!unlimited){
   if(episode){
    if(w.marks<=0)return 402;
    w.marks--;
    if(w.marks<cap&&!w.next)w.next=now+interval;
   }else{
    if(w.pearls<cost)return 402;
    w.pearls-=cost;
   }
  }
  w.owned.push(id);
  return 200;
 }
 const packs={
  "marks-3-v1":{marks:3,pearls:0,stars:25}, "marks-12-v1":{marks:12,pearls:0,stars:80},
  "pearls-35-v1":{marks:0,pearls:35,stars:50}, "pearls-140-v1":{marks:0,pearls:140,stars:160}
 };
 return {sceneAt,sceneCost:id=>scenePrices.get(id),packs,create,refresh,claimGift,giftPearls,buy,prices,cap,interval};
}
const economyRules=createRules(sceneCatalog);

;
const stories=[{"id":0,"title":"Пока город спит","tags":["Мистика","Романтика"],"image":"photo-1519608487953-e999c86e7455","label":"НОВАЯ ИСТОРИЯ","description":"Ты возвращаешься в город, который обещала забыть. Но кто-то всё это время ждал.","place":"АНГЛИЯ • 1958","scenes":[]},{"id":1,"title":"Не случайные","tags":["Романтика","Драма"],"image":"photo-1516483638261-f4dbaf036963","label":"ЛЕТНИЙ ВАЙБ","description":"Месяц у моря, квартира на двоих и договор — ни во что серьёзное не ввязываться.","place":"ЛИГУРИЯ • 1937","scenes":[]},{"id":2,"title":"Тёмная сторона Луны","tags":["Приключения","Драма"],"image":"photo-1446776811953-b23d57bd21aa","label":"ДАЛЕКО ОТ ЗЕМЛИ","description":"На орбитальной станции исчезает связь. В невесомости сложнее всего держать дистанцию.","place":"СТАНЦИЯ «ЛУНА-9» • 04:06","scenes":[]}];

;
"use strict";
ReaderViews.applicationShell(document.getElementById("app"));
const tgReaderId = window.Telegram?.WebApp?.initDataUnsafe?.user?.id;
const storageKey = Number.isSafeInteger(tgReaderId) ? "between-lines-tg-" + tgReaderId : "between-lines-episodes-v2";
function readLibrary() {
  try {
    const value = JSON.parse(localStorage.getItem(storageKey) ?? "null");
    if (value && Array.isArray(value.saved) && value.runs && typeof value.runs === "object") return value;
  } catch {
  }
  return { saved: [], runs: {} };
}
let state = readLibrary();
let view = "all";
let filter = "\u0412\u0441\u0435";
let query = "";
let active = 0;
function $(selector) {
  const element = document.querySelector(selector);
  return element;
}
const imageUrl = (story) => ["assets/city.png", "assets/summer.png", "assets/moon.png"][story.id];
function seasonStory(story) {
  const id = story.id, run = state.runs[id], episodes = episodesFor(id);
  const next = nextUnreadEpisode(id);
  const index = next ?? run?.episode ?? 0;
  const season = Math.floor(index / 10) + 1;
  const covers = [imageUrl(story), ["assets/city-season-2.png", "assets/summer-season-2.png"][id]];
  const descriptions = [story.description, [
    "\u0412 \u0423\u0438\u0442\u043A\u043E\u043C\u0431\u0435 \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u044E\u0442\u0441\u044F \u043B\u044E\u0434\u0438, \u043A\u043E\u0442\u043E\u0440\u044B\u0445 \u0433\u043E\u0440\u043E\u0434 \u0443\u0441\u043F\u0435\u043B \u0437\u0430\u0431\u044B\u0442\u044C. \u0412\u044B \u0441 \u0420\u0443\u0442 \u0438\u0449\u0435\u0442\u0435 \u0441\u043B\u0435\u0434\u044B \u0441\u0432\u043E\u0435\u0433\u043E \u0434\u0435\u0442\u0441\u0442\u0432\u0430 \u043D\u0430\u0434 \u0440\u044B\u0431\u043D\u043E\u0439 \u043B\u0430\u0432\u043A\u043E\u0439. \u041F\u043E\u0447\u0435\u043C\u0443 \u0432 \u0447\u0443\u0436\u043E\u043C \u043E\u043A\u043D\u0435 \u0441\u0443\u0448\u0430\u0442\u0441\u044F \u0447\u0443\u043B\u043A\u0438 \u0442\u0432\u043E\u0435\u0439 \u043A\u0443\u043A\u043B\u044B?",
    "\u0422\u0435\u043F\u0435\u0440\u044C \u0442\u0432\u043E\u0438 \u0440\u0430\u0441\u0441\u043A\u0430\u0437\u044B \u0447\u0438\u0442\u0430\u044E\u0442 \u0432\u0441\u043B\u0443\u0445 \u043F\u043E \u0432\u043E\u0441\u043A\u0440\u0435\u0441\u0435\u043D\u044C\u044F\u043C. \u0418\u0437 \u0422\u0443\u0440\u0438\u043D\u0430 \u043F\u0440\u0438\u0445\u043E\u0434\u0438\u0442 \u043F\u0440\u0435\u0434\u043B\u043E\u0436\u0435\u043D\u0438\u0435 \u0438\u0437\u0434\u0430\u0442\u044C \u043A\u043D\u0438\u0433\u0443, \u041B\u0443\u043A\u0430 \u0441\u043E\u0431\u0438\u0440\u0430\u0435\u0442\u0441\u044F \u0443\u0435\u0445\u0430\u0442\u044C, \u0430 \u041A\u0430\u0440\u043B\u043E \u0441\u043D\u043E\u0432\u0430 \u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0440\u044F\u0434\u043E\u043C. \u041A\u043E\u0433\u043E \u0442\u044B \u0432\u043F\u0443\u0441\u0442\u0438\u0448\u044C \u0432 \u0441\u0432\u043E\u044E \u043D\u043E\u0432\u0443\u044E \u0436\u0438\u0437\u043D\u044C?"
  ][id]];
  const edition = (n) => ({
    season: n,
    image: covers[n - 1] || imageUrl(story),
    description: descriptions[n - 1] || story.description,
    titles: episodes.slice((n - 1) * 10, n * 10).map((e) => e.title)
  });
  return {
    ...story,
    ...edition(season),
    current: index % 10 + 1,
    ticket: !run || next !== null,
    finished: !!run && next === null && run.step >= episodes[index].end,
    completed: Array.from({ length: season - 1 }, (_, i) => edition(season - 1 - i))
  };
}
function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
  } catch {
  }
  $("#mycount").textContent = String(Object.keys(state.runs).length);
}
function render() {
  renderFeature();
  ReaderViews.library($("#cards"), $("#section-title"), stories.map(seasonStory), state, view, filter, query, recoverLibrary);
  save();
}
const readerDialog = $("#reader");
function newRun(readSequence) {
  return { readSequence, step: 0, trust: 0, truth: 0, boundary: 0 };
}
function play(id, readSequence = 0) {
  var _a;
  active = id;
  state.lastStory = id;
  (_a = state.runs)[id] ?? (_a[id] = newRun(readSequence));
  save();
  showScene();
  if (!readerDialog.open) readerDialog.showModal();
  document.body.style.overflow = "hidden";
  requestAnimationFrame(() => {
    readerDialog.scrollTop = state.runs[id].scroll ?? 0;
  });
}
function recordFinishedEpisode() {
  var _a;
  const run = state.runs[active];
  if (run.step !== readingEnd()) return;
  const key = active + "/" + (run.episode ?? 0);
  state.finishes ?? (state.finishes = {});
  (_a = state.finishes)[key] ?? (_a[key] = localDay(/* @__PURE__ */ new Date()));
}
function localDay(date) {
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-");
}
function showScene() {
  renderReadingScene();
}
function closeReader() {
  readerDialog.close();
  document.body.style.overflow = "";
  render();
}
function choose(index) {
  const run = state.runs[active];
  if (consequencesFor(active)[run.step]) {
    chooseSummer(index);
    return;
  }
  const choice = stories[active].scenes[run.step][2][index];
  run[choice[1]]++;
  run.step++;
  recordFinishedEpisode();
  run.beat = run.scroll = 0;
  save();
  showScene();
}
document.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;
  const button = event.target.closest("[data-play],[data-save],[data-choice],[data-replay],[data-library]");
  if (!button) return;
  const data = button.dataset;
  if (data.play !== void 0) play(Number(data.play));
  if (data.save !== void 0) {
    const id = Number(data.save);
    state.saved = state.saved.includes(id) ? state.saved.filter((x) => x !== id) : [...state.saved, id];
    render();
  }
  if (data.choice !== void 0) selectChoice(Number(data.choice));
  if (data.replay !== void 0) restart();
  if (data.library !== void 0) closeReader();
});
document.querySelectorAll("[data-view]").forEach((button) => button.onclick = () => {
  showLibraryPage(true);
  view = button.dataset.view;
  document.querySelectorAll(".nav").forEach((nav) => nav.classList.toggle("active", nav === button));
  render();
});
document.querySelectorAll("[data-filter]").forEach((button) => button.onclick = () => {
  filter = button.dataset.filter ?? "\u0412\u0441\u0435";
  document.querySelectorAll(".chip").forEach((chip) => chip.classList.toggle("selected", chip === button));
  render();
});
const searchInput = $(".search input");
searchInput.oninput = () => {
  query = searchInput.value.toLowerCase().trim();
  render();
};
function recoverLibrary() {
  if (query || filter !== "\u0412\u0441\u0435") {
    searchInput.value = "";
    query = "";
    $('[data-filter="\u0412\u0441\u0435"]').click();
    searchInput.focus();
  } else {
    const catalog = $('[data-view="all"]');
    catalog.click();
    catalog.focus();
  }
}
function restart() {
  payForReading(active, 0, (sequence) => {
    state.runs[active] = newRun(sequence);
    save();
    showScene();
    if (readingMenu.open) readingMenu.close();
  });
}
$("#restart").onclick = restart;
$("#exit").onclick = closeReader;
readerDialog.addEventListener("close", () => {
  document.body.style.overflow = "";
  render();
});
function info(html) {
  const box = $("#info-content");
  ReaderViews.clear(box);
  box.innerHTML = html;
  $("#info").showModal();
}
$("#about").onclick = () => info('<div class="eyebrow">\u041C\u0415\u0416\u0414\u0423 \u0421\u0422\u0420\u041E\u041A</div><h2>\u0422\u0432\u043E\u044F \u0432\u0435\u0440\u0441\u0438\u044F \u0432\u0430\u0436\u043D\u0430.</h2><p>\u041F\u0435\u0440\u0432\u044B\u0435 \u0441\u0435\u0440\u0438\u0438 \u0442\u0440\u0451\u0445 \u043E\u0440\u0438\u0433\u0438\u043D\u0430\u043B\u044C\u043D\u044B\u0445 \u0438\u043D\u0442\u0435\u0440\u0430\u043A\u0442\u0438\u0432\u043D\u044B\u0445 \u0438\u0441\u0442\u043E\u0440\u0438\u0439 \u043E \u0431\u043B\u0438\u0437\u043E\u0441\u0442\u0438, \u0447\u0435\u0441\u0442\u043D\u043E\u0441\u0442\u0438 \u0438 \u043B\u0438\u0447\u043D\u044B\u0445 \u0433\u0440\u0430\u043D\u0438\u0446\u0430\u0445. \u0412\u0441\u0435 \u043F\u0435\u0440\u0441\u043E\u043D\u0430\u0436\u0438 \u2014 \u0432\u0437\u0440\u043E\u0441\u043B\u044B\u0435.</p><p>\u0412\u044B\u0431\u043E\u0440\u044B \u0444\u043E\u0440\u043C\u0438\u0440\u0443\u044E\u0442 \u0445\u0430\u0440\u0430\u043A\u0442\u0435\u0440 \u0433\u0435\u0440\u043E\u0438\u043D\u0438 \u0438 \u043E\u0442\u043D\u043E\u0448\u0435\u043D\u0438\u044F. \u041D\u043E\u0432\u0430\u044F \u0441\u0435\u0440\u0438\u044F \u0441\u0442\u043E\u0438\u0442 1 ' + currencyIcon("bookmark") + ". \u041F\u043E\u0432\u0442\u043E\u0440\u043D\u043E\u0435 \u043F\u0440\u043E\u0445\u043E\u0436\u0434\u0435\u043D\u0438\u0435 \u0442\u043E\u0436\u0435 \u0441\u0442\u043E\u0438\u0442 1 " + currencyIcon("bookmark") + ". \u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C \u0441 \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D\u043D\u043E\u0433\u043E \u043C\u0435\u0441\u0442\u0430 \u043C\u043E\u0436\u043D\u043E \u0431\u0435\u0441\u043F\u043B\u0430\u0442\u043D\u043E.</p>");
$("#info .close").onclick = () => $("#info").close();
let scrollSaveTimer;
$("#reader").addEventListener("scroll", () => {
  clearTimeout(scrollSaveTimer);
  scrollSaveTimer = window.setTimeout(() => {
    if (readerDialog.open && state.runs[active]) {
      state.runs[active].scroll = $("#reader").scrollTop;
      save();
    }
  }, 200);
});
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {
  }));
}

;
// Story-specific rewards use the three existing save slots to preserve accumulated points.
const cityTrait = { skepticism: 'truth', loyalty: 'trust', sixthSense: 'boundary' };
const summerTrait = { voice: 'truth', zest: 'trust', business: 'boundary' };
const moonTrait = { ingenuity: 'truth', humanism: 'trust', training: 'boundary' };
const storyTraits = [
  [
    {key:cityTrait.skepticism, label:'Скептицизм', icon:'city-loupe'},
    {key:cityTrait.sixthSense, label:'Чутьё', icon:'city-eye'},
    {key:cityTrait.loyalty, label:'Преданность', icon:'city-linked-rings'}
  ],
  [
    {key:summerTrait.voice, label:'Самобытность', icon:'riviera-quill'},
    {key:summerTrait.zest, label:'Жизнелюбие', icon:'riviera-sun'},
    {key:summerTrait.business, label:'Хватка', icon:'riviera-fist'}
  ],
  [
    {key:moonTrait.training, label:'Выучка', icon:'orbital-chevrons'},
    {key:moonTrait.ingenuity, label:'Смекалка', icon:'orbital-bulb'},
    {key:moonTrait.humanism, label:'Гуманизм', icon:'orbital-pulse'}
  ]
];
// Public content: episode one only. Future outlines are kept outside dist.
const episodeScenes = [
  [
    [
      "Последний поезд",
      "На станционном календаре октябрь 1958 года. Вода стекает с отлива за воротник, пока ты разбираешь за дождём название станции: Уиткомб. Последний вагон уходит за поворот, оставляя тебе перрон, дождь и внезапную возможность передумать. Семь лет назад ты обещала себе, что вернёшься в Уиткомб только на похороны. Теперь стоишь здесь с дорожной сумкой и письмом от человека, который, по всем официальным сведениям, жив.\nРут никогда не писала от руки. Даже в день рождения звонила из красной будки у почты: считала, что бумага делает обычные слова слишком окончательными. Поэтому три неровные строчки на обороте аптечного рецепта испугали тебя сильнее любого звонка.\n«Приезжай последним поездом. Если встретишь Джеймса, спроси про маяк. И пожалуйста, не звони маме».\nРецепт выписан на твоё имя. Дата — завтрашняя. Ты проверяла её уже пять раз.",
      [
        [
          "Ещё раз рассмотреть рецепт.",
          cityTrait.skepticism
        ],
        [
          "Убрать письмо: сначала найти Рут.",
          cityTrait.loyalty
        ]
      ]
    ],
    [
      "Человек у выхода",
      "У выхода курит мужчина в тёмном пальто. Увидев тебя, он гасит сигарету о край урны и прячет руки в карманы, словно заранее отказывается от права прикоснуться.\n— Элис? Я Джеймс.\nГолос у него усталый, без той нарочитой мягкости, которой здесь разговаривают с приезжими. Ты замечаешь маленький белый шрам у губы и чёрную нитку на манжете: кто-то наскоро зашил разрыв.\n— Рут попросила встретить. Машина за вокзалом.\nОн произносит имя сестры совершенно буднично. Тебе хочется обнять его за одну эту обыденность, но вместо этого ты крепче сжимаешь ручку сумки.\nВ здании вокзала гаснет свет. Женщина за стеклом кассы, не отрывая от тебя взгляда, переворачивает табличку «Закрыто».",
      [
        [
          "«Что случилось на маяке?»",
          cityTrait.sixthSense
        ],
        [
          "«Покажешь телеграмму от сестры?»",
          cityTrait.skepticism
        ]
      ]
    ],
    [
      "Неправильный час",
      "Джеймс разворачивает телеграмму. Всего одна строчка: «Встреть Элис. Не говори за меня». Отправлено сегодня в половине девятого.\n— На маяке пропал смотритель, — говорит он. — Рут искала его. Потом перестала отвечать.\nНа твоих наручных часах без четверти два. Часы над вокзалом показывают два семнадцать. Секундная стрелка стоит.\nТы помнишь эти часы исправными: отец поднимал тебя на плечи, и огромная чёрная стрелка проплывала над крышей как стрела строительного крана. Воспоминание возникает так ясно, что на мгновение чувствуешь шерсть его свитера под ладонями.\n— Давно остановились?\nДжеймс смотрит на циферблат слишком быстро.\n— После шторма. Пойдём, замёрзнешь.\nТы не уточняешь, какого именно шторма. Пока.",
      [
        [
          "Запомнить время: 02:17.",
          cityTrait.skepticism
        ],
        [
          "Попросить Джеймса рассказать всё по дороге.",
          cityTrait.loyalty
        ]
      ]
    ],
    [
      "Дом с заколоченным окном",
      "В машине пахнет кофе и мокрой кожей. На пассажирском сиденье лежат рабочие перчатки; Джеймс убирает их и расстилает на холодном сиденье свой шерстяной шарф. Такой простой жест оказывается почти невыносимым после ночи, проведённой на жёсткой скамье в вагоне.\nГород проходит за стеклом: закрытая булочная, аптека, школьный двор. На месте кинотеатра теперь бакалейная лавка; над витриной ещё видны дырки от букв «Одеон». Только дом на углу всё ещё стоит с одним заколоченным окном.\n— Там жила семья Кэтрин, — говоришь ты.\n— Кто?\n— Девочка училась со мной. Кэтрин.\nДжеймс сбавляет скорость.\n— Этот дом пустовал ещё до моего рождения.\nТы почти смеёшься. Потом замечаешь на доске, закрывающей окно, свежую ладонь: кто-то провёл по пыли изнутри. Пальцев шесть.",
      [
        [
          "Попросить остановиться у дома.",
          cityTrait.sixthSense
        ],
        [
          "Сказать, что вернётесь сюда днём.",
          cityTrait.skepticism
        ]
      ]
    ],
    [
      "Соль на подоконнике",
      "Джеймс останавливается, но из машины вы не выходите. За домом слышится тяжёлый плеск, хотя до моря ещё три квартала. Он говорит, что после дождя переполняется старый водосток. Ты позволяешь этому объяснению остаться между вами.\nКвартира Рут встречает запахом апельсиновой кожуры. В прихожей стоят две пары обуви, на столе — недопитый чай. Сестра собиралась вернуться: даже гроссбух оставила раскрытым.\nПо всем подоконникам рассыпана крупная соль. Не ровной полосой, а впопыхах, горстями. В детстве бабушка говорила, что соль удерживает дом на месте. Ты думала, это выражение.\nДжеймс замирает на пороге кухни.\n— Я здесь был вчера. Соли не было.\nВ чашке Рут чай ещё тёплый.",
      [
        [
          "Раскрыть гроссбух сестры.",
          cityTrait.skepticism
        ],
        [
          "Сначала вместе осмотреть квартиру.",
          cityTrait.sixthSense
        ]
      ]
    ],
    [
      "Архив тишины",
      "Лист расчерчен под линейку. Имена, даты, адреса. Девятнадцать строк. Восемнадцать перечёркнуты; последняя — твоя.\nРядом папка с газетными вырезками. На первой странице фотография набережной после шторма. Ты узнаёшь отца по нелепому клетчатому шарфу, который он носил даже летом. Он держит за руку ребёнка.\nТы берёшь со стола лупу. Девочка смотрит прямо в объектив. Пальто, шапка с двумя помпонами, сбитые колени — всё твоё, вплоть до криво завязанного шнурка. Но тебе на фотографии лет девять, а газета выпущена за двенадцать лет до твоего рождения.\nДжеймс не пытается объяснить.\n— Рут показывала мне это вчера, — произносит он. — Только девочки там не было.",
      [
        [
          "Сохранить копию фотографии себе.",
          cityTrait.skepticism
        ],
        [
          "Попросить Джеймса остаться рядом.",
          cityTrait.loyalty
        ]
      ]
    ],
    [
      "То, что помнит тело",
      "На холодильнике висит детский рисунок. Три человечка у моря. Ты, Рут, отец. У четвёртой фигуры лицо выскоблено так тщательно, что бумага стала прозрачной.\nТы проводишь пальцем по дырочке и вдруг чувствуешь боль в правом плече. Не сильную, давно знакомую: так ноет старая травма перед дождём. Только никакой травмы у тебя никогда не было.\nДжеймс ставит перед тобой стакан воды. Садится напротив, оставляя свободным проход к двери.\n— Смотритель говорил, что город не умеет забывать. Только перекладывает воспоминания с одного человека на другого.\n— И ты поверил?\n— Нет. А потом нашёл фотографию своего брата.\nОн смотрит на стакан.\n— У меня никогда не было брата.",
      [
        [
          "«Что именно ты о нём помнишь?»",
          cityTrait.skepticism
        ],
        [
          "Молча накрыть его ладонь своей.",
          cityTrait.loyalty
        ]
      ]
    ],
    [
      "Запись номер девять",
      "На катушке магнитофона карандашом выведены твои инициалы. Ты нажимаешь клавишу. Сначала слышен ветер, потом голос сестры, раздражённый и совершенно живой.\n«Не повторяй за ним своё имя. Пока не узнаешь, кто спрашивает. И не смотри в окна маяка, если там горит свет».\nДругой голос отвечает издалека. Мужской. Ты узнаёшь его прежде, чем успеваешь понять слова.\nОтец умер семь лет назад. Ты сама выбирала рубашку, потому что мама не могла открыть шкаф.\n«Элис всегда была упрямая», — говорит он на записи.\nПод конец Рут шепчет: «Она уже едет. Мы обещали, что больше не будем выбирать вместо неё».\nЛента срывается с катушки. Тишина кухни становится плотной, как вода. Джеймс не задаёт ни одного вопроса, и за это ты благодарна ему больше всего.",
      [
        [
          "Проверить дату и место записи.",
          cityTrait.skepticism
        ],
        [
          "Рассказать Джеймсу об отце.",
          cityTrait.loyalty
        ]
      ]
    ],
    [
      "Ни шагу за меня",
      "Запись сделана у старого разводного моста сегодня вечером. Вы решаете ехать туда: это единственное место, где у Рут есть не только след, но и голос.\nПеред выходом Джеймс снимает с вешалки шарф сестры и протягивает тебе. Ты уже собираешься отказаться, когда замечаешь, что он совсем не уверен в своём праве заботиться.\n— Мне не нужен человек, который будет спасать меня без спроса, — говоришь ты.\n— Хорошо.\n— И обещания, что всё закончится нормально, тоже.\n— Этого я как раз обещать не собирался.\nТы впервые улыбаешься. Улыбка выходит короткой, неловкой, но твоей.\nДжеймс открывает дверь.\n— Я могу идти рядом. Если подходит.\nЗа порогом пахнет морем. Теперь слишком сильно.",
      [
        [
          "«Подходит. Но решения принимаем вместе».",
          cityTrait.skepticism
        ],
        [
          "«Идём. Спасибо за шарф».",
          cityTrait.loyalty
        ]
      ]
    ],
    [
      "Старый маршрут",
      "До моста вы идёте пешком. Машину приходится оставить у пекарни: дальше дорогу перегородили бетонными блоками. На одном мелом нарисован домик, такой же, какие Рут рисовала на полях твоих школьных тетрадей. Квадрат, крыша и обязательно дым из трубы, даже если на дворе было лето.\nТы рассказываешь об этом Джеймсу и сама удивляешься, зачем. Он слушает внимательно, словно в этой ненужной подробности может оказаться единственное надёжное свидетельство существования сестры.\n— Она приносила смотрителю хлеб, — говорит он. — Каждую среду. Делала вид, что просто идёт мимо.\n— Это на неё похоже.\n— Он делал вид, что верит.\nНа несколько шагов вам становится легче. Ты представляешь Рут с пакетом тёплого хлеба, её раздражение, когда благодарят слишком долго. Человек состоит из таких мелочей, думаешь ты. Не из дат в паспорте и не из фотографий. Из того, как отворачивается, пряча улыбку, как режет яблоко, как говорит «ничего», когда на самом деле важно всё.\nТы обещаешь себе запомнить каждую мелочь. Даже если город попробует возразить.",
      [
        [
          "Рассказать Джеймсу ещё одно воспоминание о Рут.",
          cityTrait.loyalty
        ],
        [
          "Сохранить воспоминания в записной книжке.",
          cityTrait.loyalty
        ]
      ]
    ],
    [
      "Мост",
      "У моста вода подступила почти к дороге. Стальные пролёты растворяются в тумане. На противоположном берегу стоит маяк, чёрный и узкий; ты помнишь его меньше. Или в детстве всё остальное казалось больше.\nНа перилах привязана красная лента. Рут всегда отмечала так вещи, которые нельзя потерять: ключи, чемодан, твою первую перьевую ручку. Под лентой — жестяная коробка из-под леденцов.\nВнутри ключ и школьный значок. На обороте значка нацарапано: «Кэтрин. Уиткомбская школа».\nИз тумана доносится детский смех. Ты прижимаешь коробку к груди прежде, чем успеваешь рассердиться на собственный страх.\n— Я помню её, — говоришь ты.\nДжеймс кивает.\n— Значит, кто-то ещё остался.",
      [
        [
          "Назвать вслух всё, что помнишь о Кэтрин.",
          cityTrait.sixthSense
        ],
        [
          "Взять Джеймса за руку и слушать.",
          cityTrait.loyalty
        ]
      ]
    ],
    [
      "Не верь свету",
      "В маяке загорается окно. Не фонарь наверху, а маленькое квадратное окно на втором этаже. За ним движется женщина.\nРут.\nТы узнаёшь привычку откидывать волосы тыльной стороной ладони, когда руки заняты. Она ставит что-то на стол, поворачивается к стеклу и улыбается. Улыбка спокойная, домашняя. Как будто вы встретились случайно в продуктовом.\nВ будке у перил звонит телефон. Ты открываешь тяжёлую дверь и берёшь трубку.\n— Не смотри туда, — говорит сестра в трубке.\nТы закрываешь глаза. Джеймс чувствует, как напряглась твоя рука, и встаёт чуть ближе.\n— Рут, где ты?\n— В квартире. Ты забыла закрыть дверь.\nЗа спиной, со стороны города, хлопает дверь автомобиля. Ваша машина стоит пустая, с выключенным двигателем.",
      [
        [
          "Спросить то, что знает только сестра.",
          cityTrait.skepticism
        ],
        [
          "Попросить Рут продолжать говорить.",
          cityTrait.sixthSense
        ]
      ]
    ],
    [
      "Та, что приехала",
      "— Что ты сказала, когда я уезжала? — спрашиваешь ты.\nРут молчит ровно столько, сколько нужно, чтобы тебе стало страшно.\n— Что ненавижу тебя. А потом попросила маму не передавать тебе это.\nТы выдыхаешь. Об этом не знал даже отец. Никто, кроме вас двоих.\n— Элис, слушай внимательно. Джеймс сейчас рядом?\nТы открываешь глаза. В окне маяка женщина больше не улыбается. Она кладёт ладони на стекло.\n— Рядом.\n— Не отпускай его. В прошлый раз ты отпустила.\nНа перилах под твоей рукой медленно проступают буквы, будто соль вытягивает их из ржавчины. Твоё имя. Дата. Сегодняшняя.\nА ниже — ещё одна строка: «Приехала вторично».\nДжеймс смотрит туда же. Его пальцы сжимаются вокруг твоих.\nС противоположного берега раздаётся первый удар колокола.",
      [
        [
          "«Расскажи мне про прошлый раз».",
          cityTrait.sixthSense
        ],
        [
          "Не отпускать его руку.",
          cityTrait.loyalty
        ]
      ]
    ]
  ],
  [
    [
      "Две фамилии в одной строке",
      "Ключ поворачивается с третьей попытки. Ты успеваешь решить, что квартира окажется такой же упрямой, как её хозяйка, когда дверь открывается изнутри.\nНа пороге мужчина с мокрыми волосами и кофейной чашкой. За его плечом сверкает море — так бесстыдно красиво, что первые несколько секунд ты злишься именно на море.\n— Вы, кажется, этажом ошиблись, — говорит он с таким же туринским выговором, как у тебя.\nТы поднимаешь ключ.\nЧерез десять минут выясняется, что синьора Бьянки перепутала июнь с июлем, а ваши фамилии — с фамилиями совершенно других людей. Она говорит быстро и с таким отчаянием, будто вы оба приехали специально, чтобы испортить ей старость.\nМужчина слушает, кивая. Потом прикрывает трубку ладонью.\n— Я Лука. Предлагаю сначала поставить чемодан. Судя по интонации, мы здесь надолго.",
      [
        [
          "Попросить хозяйку найти другой вариант.",
          summerTrait.business
        ],
        [
          "Согласиться обсудить решение за кофе.",
          summerTrait.zest
        ]
      ]
    ],
    [
      "Вид, который можно поделить",
      "Других квартир нет: завтра в городе начинается кинофестиваль. Синьора Бьянки предлагает вернуть половину денег. В квартире две спальни, общий балкон и дверь в ванную, которая закрывается только с характерным толчком бедром.\nЛука показывает комнаты и остаётся в коридоре, пока ты выбираешь.\n— Мне всё равно, — говорит он. — Я здесь в основном спать.\n— Обычно так говорят люди, которым очень не всё равно.\n— Тогда выбирай быстрее, пока я хороший.\nТы смеёшься против воли. За окном кричат чайки, на кухне шипит кофеварка. Впервые за несколько месяцев утро принадлежит тебе: в издательстве даже не знают адреса пансиона.\nМесяц у моря. Ни планов, ни типографских сроков. Так было написано в заметке, которую ты составляла под названием «Новая жизнь».\nПро соседа там ничего не было.",
      [
        [
          "Выбрать комнату с закрывающейся дверью.",
          summerTrait.business
        ],
        [
          "Предложить разделить балкон поровну.",
          summerTrait.zest
        ]
      ]
    ],
    [
      "Правила на обороте чека",
      "Вы записываете правила на чеке из пекарни. Стучать. Не брать чужое. Гостей предупреждать заранее. Не разговаривать до первого кофе, если второй человек не подаёт признаков жизни.\nЛука добавляет последнюю строку: «Не обещать приготовить ужин, если умеешь только варить яйца».\n— Личный опыт?\n— Судебное решение бывшей соседки.\nТы берёшь ручку и пишешь: «Не спрашивать о работе».\nОн читает, затем прикалывает чек к дверце буфета. Не уточняет ни срок запрета, ни причину. От этого простого уважения у тебя вдруг щиплет глаза.\nВ Турине ты редактировала чужие романы, возвращая героям голоса и убирая из признаний лишние слова. Собственный роман уже три года лежал в папке с названием «Потом». Ты никому здесь не собираешься об этом рассказывать.",
      [
        [
          "Сказать, что правило касается только тебя.",
          summerTrait.voice
        ],
        [
          "Поблагодарить за отсутствие вопросов.",
          summerTrait.voice
        ]
      ]
    ],
    [
      "Человек вне кадра",
      "Лука оказывается фотографом. Это выясняется само собой: камера лежит на кухонном столе между хлебом и персиками, а сушиться над ванной висят не носки, а плёнки.\nОн приехал снимать гостей фестиваля, но больше интересуется грузчиками, продавщицей льда и человеком, который каждый вечер расставляет стулья на площади.\n— Звёзд фотографируют и без меня, — говорит он. — А этот мужчина однажды перестанет приходить. И никто не заметит, сколько лет держал для остальных свободное место.\nТы смотришь на его контактные отпечатки. На одном старуха смеётся, закинув голову, и солнечный свет касается глубоких складок её шеи.\n— Можно?\nТы берёшь снимок только после его кивка.\n— Она прекрасна.\n— Она сказала, что я бездельник, и заставила носить ящики.\n— У неё хороший глаз.",
      [
        [
          "Спросить, на что он бережёт последний кадр.",
          summerTrait.zest
        ],
        [
          "Предложить помочь выбрать снимки.",
          summerTrait.voice
        ]
      ]
    ],
    [
      "Рынок",
      "Вечером вы идёте за продуктами. Лука спорит с продавцом о спелости помидоров, хотя итальянского знает ровно столько, чтобы обидеть помидоры и извиниться перед продавцом.\nТы помогаешь. Когда-то язык понадобился для перевода писем одной актрисы; потом остался в тебе запасной комнатой, куда можно было уходить от привычной жизни.\nУ рыбной лавки он поднимает камеру и останавливается.\n— Можно тебя снять?\nТы уже приготовилась прикрыть лицо. На рабочих фотографиях ты всегда выглядела человеком, который извиняется за то, что оказался между объективом и кем-то более важным.\nНо Лука ждёт ответа, не держит палец на кнопке и не говорит, что ты должна расслабиться.\nЗа его плечом солнце попадает в стекло аптеки. Свет вспыхивает между вами, как случайное согласие.",
      [
        [
          "Согласиться, но попросить показать снимок первой.",
          summerTrait.business
        ],
        [
          "Отказаться и предложить снять рынок вместе.",
          summerTrait.voice
        ]
      ]
    ],
    [
      "Письмо без адреса",
      "Дома ты находишь в сумке запечатанный конверт. Его положила туда подруга перед отъездом: «Откроешь, когда перестанешь проверять почту каждые пять минут».\nВнутри машинопись первых страниц твоего романа. На полях её почерк: «Я помню, как ты это читала. Ты тогда говорила совсем другим голосом».\nТы садишься на пол у кровати. Внизу кто-то тащит по мостовой мусорный бак, за стеной Лука напевает мотив, который всё время забывает. Мир не требует от тебя немедленного ответа.\nПоследний раз ты открывала рукопись зимой. Тогда издатель сказал, что материал сильный, но продаваться будет имя другого человека. Ты согласилась «подумать», потому что отказ показался роскошью.\nТеперь перед тобой лежат твои слова. И впервые за долгое время они не выглядят чужими.",
      [
        [
          "Открыть рукопись в дорожной папке.",
          summerTrait.voice
        ],
        [
          "Пока оставить страницы на виду.",
          summerTrait.voice
        ]
      ]
    ],
    [
      "Ужин на двоих",
      "Лука стучит в дверь и сообщает, что помидоры оправдали доверие, а паста, возможно, уже нет. На балконе накрыто на двоих. Стол кривой, свеча стоит в банке из-под оливок; от этого всё кажется удивительно настоящим.\nВы разговариваете о неудачных путешествиях. Ты рассказываешь, как однажды уехала не на тот вокзал. Он — как снял целую свадьбу без плёнки и потом неделю собирал фотографии гостей.\n— Молодожёны развелись, — добавляет он. — Но не из-за меня. Я уточнял.\nТы смеёшься так громко, что соседка закрывает окно.\nКогда смех проходит, Лука не спешит заполнять паузу. Он просто сидит напротив, и тебе впервые не нужно придумывать версию себя, которая заслуживала бы этот вечер.",
      [
        [
          "Рассказать, почему ты всё-таки уехала.",
          summerTrait.voice
        ],
        [
          "Спросить, что он любит в своей работе.",
          summerTrait.zest
        ]
      ]
    ],
    [
      "Имя на афише",
      "На следующее утро площадь завешивают афишами. На самой большой — лицо Карло Риччи. Режиссёр, писатель, любимец интервьюеров. Человек, рядом с которым ты пять лет отвечала за правильные слова.\nТы останавливаешься так резко, что Лука почти налетает на тебя.\nПод фотографией название нового фильма: «Комната для моря».\nТак назывался твой роман. Рабочее название, нигде не опубликованное. Ты произносила его только дома, когда Карло ещё жил с тобой и слушал, как ты читаешь черновик, лёжа на диване с закрытыми глазами.\nЛука ничего не спрашивает. Смотрит на афишу, потом на тебя.\n— Тебе нужно сесть?\nТы качаешь головой. Если сядешь сейчас, придётся признать, что земля действительно перестала держать.",
      [
        [
          "Переписать с афиши имена и время премьеры.",
          summerTrait.business
        ],
        [
          "Попросить Луку отвести тебя к воде.",
          summerTrait.zest
        ]
      ]
    ],
    [
      "Слова, которые украли",
      "В киоске у порта ты покупаешь программу. Садишься на нагретые ступени и разворачиваешь её на странице с отрывком из сценария. Первая же фраза принадлежит твоей героине. Ты помнишь, где сидела, когда написала её: на кухне, в три часа ночи, пока за стеной Карло репетировал благодарственную речь.\nВторая фраза тоже твоя. И третья.\nТы дочитываешь до конца. В строке сценариста стоит его имя.\nЛука слушает молча. Когда ты заканчиваешь, он не предлагает немедленно разрушить чью-то карьеру и не говорит, что всё обязательно удастся доказать.\n— У тебя остались черновики с датами?\n— Да.\n— Тогда сегодня мы ни одного листа не выбрасываем и никому не пишем сгоряча.\n— Мы?\nОн смотрит на море.\n— Если ты не против. Я могу быть человеком, который принесёт чернила и проверит, что ты поела.",
      [
        [
          "Начать собирать черновики и переписку.",
          summerTrait.business
        ],
        [
          "Принять помощь, не объясняя больше ничего.",
          summerTrait.zest
        ]
      ]
    ],
    [
      "Другая сторона объектива",
      "К вечеру на столе лежат копии писем, старые черновики и договор, который ты так и не подписала. Страх постепенно обретает края. С конкретной датой можно спорить. С расплывчатым ощущением собственной глупости — гораздо труднее.\nЛука приносит еду и фестивальный пропуск.\n— Завтра я снимаю закрытый показ. Могу провести тебя как ассистента, если захочешь.\nТы берёшь картонку с тиснёной печатью. На обратной стороне название агентства. Ты видела его в переписке Карло.\n— Ты работаешь на его команду?\nЛука замолкает.\n— На фестиваль. Но да, его вечер у меня в расписании.\nВпервые за сутки между вами появляется что-то холодное. Ты понимаешь, что почти ничего о нём не знаешь. Даже того, насколько дорого ему обойдётся помощь.",
      [
        [
          "Спросить прямо, знал ли он тебя раньше.",
          summerTrait.voice
        ],
        [
          "Попросить время, чтобы решить самой.",
          summerTrait.business
        ]
      ]
    ],
    [
      "Без красивого ответа",
      "— Твою фамилию я увидел в книге постояльцев, — говорит Лука. — Она ничего мне не сказала. Фильм я ещё не смотрел. Знал бы — сказал.\nОн не делает шага к тебе. Не обижается на вопрос. И всё же его честность не отменяет того, что завтра он будет фотографировать улыбку человека, который взял твою жизнь и превратил её в собственную премьеру.\n— Я не прошу тебя бросать работу.\n— А я не прошу тебя делать вид, что тебе удобно.\nНа кухне тикает дешёвый таймер, хотя никто его не заводил. Вы оба смотрите на него и одновременно смеётесь — коротко, без радости, но напряжение немного отпускает.\nТы оставляешь пропуск на столе.\n— Завтра пойду. Как зритель. Своим именем.",
      [
        [
          "Сказать Луке, что доверие придётся заслужить.",
          summerTrait.voice
        ],
        [
          "Попросить его встретить тебя после показа.",
          summerTrait.zest
        ]
      ]
    ],
    [
      "Платье для себя",
      "Перед показом ты долго выбираешь, что надеть, и сердишься на себя за эту мелкую, почти постыдную заботу. Потом понимаешь: дело не в том, как посмотрит Карло. Тебе хочется узнать себя в зеркале.\nТы надеваешь простое светлое платье, которое купила в первый день и собиралась вернуть: слишком нарядное для походов за хлебом. Волосы оставляешь распущенными. Подруга, приехавшая на премьеру, смотрит на тебя и говорит только:\n— Вот теперь вижу.\n— Что?\n— Тебя. Давно не видела.\nТы не спрашиваешь, почему она раньше молчала. Наверное, потому что раньше ты не смогла бы услышать.\nВ коридоре Лука возится с ремнём камеры. При виде тебя встаёт, будто ты вошла в его дом гостьей, которую давно ждали.\n— Хорошо выглядишь.\n— Это не для него.\n— Я и не подумал.\nОн произносит это без улыбки. Серьёзно. Ты неожиданно веришь.\nНа лестнице ваши плечи соприкасаются. Никто не отстраняется сразу, но никто и не пытается превратить случайное прикосновение в обещание.",
      [
        [
          "Попросить Луку сегодня не снимать тебя без разрешения.",
          summerTrait.business
        ],
        [
          "Предложить после показа вместе вернуться домой.",
          summerTrait.zest
        ]
      ]
    ],
    [
      "Первый ряд",
      "На премьере пахнет дорогими духами и нагретым бархатом. Ты сидишь в последнем ряду, хотя билет оказался в первом: желание остаться незамеченной пока сильнее принципов.\nКарло выходит на сцену. Говорит о море, о памяти, о женщинах, которые научили его слушать. Ты впервые слышишь эту речь снаружи и замечаешь, как ловко в ней устроены паузы.\nЗа минуту до начала к тебе подсаживается женщина лет пятидесяти. Представляется продюсером. В руках у неё папка с твоим именем.\n— Хорошо, что вы приехали сами, — говорит она тихо. — Он уверял, что вы не хотите публичности.\nТы открываешь папку. На первой странице договор уступки прав. Под ним — подпись, удивительно похожая на твою.\nГаснет свет. Сначала идёт киножурнал Luce. Диктор перечисляет фамилии, на полотне один за другим встают мужчины в мундирах. Ты разглаживаешь программку на колене. Когда в зале темнеет снова, на экране появляется первая строка твоего романа.\nБилетёр передаёт сложенную программку. На полях почерк Карло: «Нам нужно поговорить до финальных титров».",
      [
        [
          "Сохранить договор и досмотреть фильм.",
          summerTrait.business
        ],
        [
          "Ответить: «Теперь разговор будет на моих условиях».",
          summerTrait.voice
        ]
      ]
    ]
  ],
  [
    [
      "Четырнадцать минут до рассвета",
      "На орбитальной станции рассвет наступает слишком часто, чтобы к нему привыкнуть. Земля появляется за стеклом, как чьё-то внезапное воспоминание: синяя, тонко подсвеченная по краю, совершенно равнодушная к тому, успела ли ты поспать.\nДо следующего восхода четырнадцать минут. Ты держишь пакет с кофе и читаешь сообщение от матери, пришедшее ещё вчера. Она пишет про сломавшийся чайник, потом добавляет: «Не отвечай сразу. Я знаю, что ты занята». Именно на эту фразу ответить труднее всего.\nСтанция «Луна-9» работает на дальней орбите третий месяц. Шесть человек, семнадцать лабораторных модулей и столько регламентов, что ими можно было бы утеплить корпус.\nКогда гаснет индикатор связи, ты сначала решаешь, что перегорел светодиод.\nПотом замолкает вентилятор.",
      [
        [
          "Проверить состояние станции на пульте.",
          moonTrait.training
        ],
        [
          "Сразу связаться с дежурным инженером.",
          moonTrait.training
        ]
      ]
    ],
    [
      "Голос в наушнике",
      "Рен отвечает после второго вызова.\n— Вижу. Дышать можно, резервный контур работает. Не трогай пока панель у окна.\nТы убираешь руку. Успокаивает не приказ, а то, что он знает, где ты стоишь: вы столько раз проходили учебные тревоги, что привычки стали частью схемы станции.\nЧерез минуту Рен появляется в проёме. На щеке отпечаталась складка подушки; воротник застёгнут криво. Он выглядит человеком, которого вытащили из сна раньше, чем сон успел отпустить.\n— Центр молчит шесть часов, — говорит он.\n— Почему я узнаю сейчас?\n— Потому что до этой минуты система считала ответы настоящими.\nНа экране бежит зелёная строка подтверждений. Каждые тридцать секунд Земля сообщает, что всё нормально.\nПоследний пакет пришёл из соседнего модуля.",
      [
        [
          "Сохранить исходные пакеты связи.",
          moonTrait.ingenuity
        ],
        [
          "Попросить Рена объяснять действия вслух.",
          moonTrait.training
        ]
      ]
    ],
    [
      "Чужой пропуск",
      "В журнале доступа твоё имя повторяется одиннадцать раз. Ты входила в передающий модуль, отключала внешний канал, меняла адрес шлюза. По крайней мере, так считает система.\nСогласно браслету сна, в эти часы ты спала. Согласно видеозаписи, браслет лежал на кровати один.\nКапитан Воронова приходит без лишних вопросов. Она умеет смотреть на людей так, что невольно выпрямляешься даже в невесомости.\n— Пропуск блокируем. До выяснения обстоятельств работаешь в сопровождении.\nТы киваешь. Возмущение хочется потратить на что-нибудь полезное, но пока подходящего занятия нет.\nРен берёт второй терминал.\n— Я буду сопровождать.\nВоронова смотрит на него чуть дольше обычного.\n— Ты будешь чинить связь. Не путай задачи.\nЗа иллюминатором начинается рассвет. Никто не поворачивает головы.",
      [
        [
          "Попросить копию журналов для проверки.",
          moonTrait.training
        ],
        [
          "Согласиться работать с Реном под наблюдением.",
          moonTrait.ingenuity
        ]
      ]
    ],
    [
      "Слепая зона",
      "Камера в коридоре показывает, как ты выходишь из каюты в три семнадцать. Идёшь уверенно, не держась за поручни. На станции это невозможно: ты всегда цепляешься левой рукой, ещё с первых тренировок.\nНа записи женщина с твоим лицом поворачивает направо. В передающий модуль. Там камера отключена на ремонт.\nРен останавливает кадр.\n— Посмотри на рукав.\nМанжета отогнута наружу. Твой комбинезон порван в этом месте, ты зашила его серой нитью. На изображении шва нет.\n— Подмена видео?\n— Возможно. Но хорошая. Лучше, чем нужно для обычной диверсии.\nТы замечаешь, что он говорит «возможно» каждый раз, когда не знает наверняка. За три месяца это стало одной из причин, по которым тебе спокойно рядом с ним.\nСегодня спокойствия хватает ровно на следующий вдох.",
      [
        [
          "Сравнить запись с архивом прошлой недели.",
          moonTrait.ingenuity
        ],
        [
          "Рассказать Рену, что именно тебя пугает.",
          moonTrait.humanism
        ]
      ]
    ],
    [
      "Старый контур",
      "В резервном узле стоит оборудование старше вас обоих. Его оставили на случай полного отказа цифровой сети: механические переключатели, бумажные схемы, блоки с потёртыми ручками.\nРен открывает панель. На внутренней стороне кто-то карандашом написал: «Не верь автоматике, когда она слишком спокойна».\n— Мой преподаватель, — говорит он. — Работал на первой сборке.\n— Хороший совет.\n— Он ещё советовал не жениться до окончания аспирантуры. Тут мнения разошлись.\nТы невольно улыбаешься. Рен ловит улыбку и тоже чуть расслабляется.\nНа автономном приёмнике обнаруживается сигнал. Слабый, рваный, зато настоящий. Он идёт не с Земли. Координаты указывают на транспортный корабль «Орион», который должен прилететь только через девять дней.\nСигнал повторяет одно слово: «Откажитесь».",
      [
        [
          "Записать частоту и координаты сигнала.",
          moonTrait.ingenuity
        ],
        [
          "Позвать капитана, прежде чем отвечать.",
          moonTrait.training
        ]
      ]
    ],
    [
      "Пассажир, которого нет",
      "Воронова проверяет таблицу орбит. «Орион» ещё на стартовом комплексе. Его экипаж сейчас проходит карантин, а топливные баки не заправлены.\n— Значит, кто-то использует его идентификатор, — говорит она.\nНа экране появляется короткий видеопакет. Мужчина в аварийном кресле держится за край пульта. За его спиной мигает красный свет. Лица почти не видно.\n«Не принимайте груз. Не открывайте третий контейнер. Мы не знали, что он…»\nПомеха разрезает фразу.\nТы узнаёшь голос. Рен стоит рядом, но голос принадлежит ему. На несколько лет старше, грубее, с тем же коротким вдохом перед длинной фразой.\nКапитан переводит взгляд с экрана на инженера.\nОн не говорит ничего. Только медленно снимает наушник, словно тот стал слишком тяжёлым.",
      [
        [
          "Спросить Рена, был ли он на «Орионе».",
          moonTrait.ingenuity
        ],
        [
          "Поставить запись на паузу и дать ему время.",
          moonTrait.humanism
        ]
      ]
    ],
    [
      "То, о чём молчат",
      "— Я проходил отбор, — наконец говорит Рен. — Меня сняли с программы после травмы. На корабле я был только в тренажёре.\nОн расстёгивает манжету. Вдоль запястья идёт светлый шрам; ты видела его раньше, но никогда не спрашивала.\n— Мой голос есть в учебных материалах. Его можно скопировать.\nЭто объяснение удобное, проверяемое и почти достаточное. Но мужчина на записи держит левую руку так же, как Рен после долгой смены: бережёт сухожилие, даже не замечая этого.\nКапитан отдаёт приказ изолировать исследовательский модуль. Там находится контейнер, доставленный предыдущим рейсом.\nТы вспоминаешь накладную. Третий контейнер значился пустым. Его использовали для обратной отправки оборудования.\nВчера ты сама подписала акт приёмки.",
      [
        [
          "Проверить массу контейнера по журналу.",
          moonTrait.training
        ],
        [
          "Предложить Рену вместе восстановить маршрут груза.",
          moonTrait.ingenuity
        ]
      ]
    ],
    [
      "Лишние девять граммов",
      "Масса отличается на девять граммов. Для транспортного отдела это погрешность упаковки. Для станции, где каждый винт имеет собственную строку в ведомости, — достаточно, чтобы пересчитать всё заново.\nВнутри контейнера лежит чёрная пластина размером с ладонь. Ни маркировки, ни разъёмов. Она отражает свет с небольшой задержкой: ты двигаешь фонарь, а блик ещё мгновение остаётся на прежнем месте.\nНикто не произносит слово «невозможно». На станции оно не помогает работать.\nВоронова закрывает контейнер и отключает питание модуля. Свет гаснет. Пластина продолжает светиться сквозь щель, хотя секунду назад была совершенно чёрной.\nРен тихо произносит твоё имя.\nНа внутренней стороне крышки проступают цифры. Дата. Завтрашний день.\nИ время, до которого остаётся ровно сорок минут.",
      [
        [
          "Зафиксировать наблюдение без предположений.",
          moonTrait.ingenuity
        ],
        [
          "Отойти вместе с Реном и закрыть шлюз.",
          moonTrait.training
        ]
      ]
    ],
    [
      "Цена приказа",
      "Капитан решает сбросить контейнер через грузовой шлюз. По инструкции неизвестный объект должен быть изолирован до прибытия специалистов. По здравому смыслу специалисты слишком далеко.\nРен возражает: грузовой шлюз связан с внешней антенной. Если запустить сброс сейчас, вы потеряете единственный шанс восстановить связь с Землёй.\n— Сначала выжить, потом докладывать, — отвечает Воронова.\nТы смотришь на схему. Есть ручной обход, но переключатель находится снаружи. Нужен выход в открытый космос. Подготовка займёт двадцать минут, работа — ещё десять. Если всё пойдёт правильно.\nТы специалист по внешним системам. Рен уже открывает шкаф со скафандрами, но останавливается, встретившись с тобой взглядом.\n— Твой участок, — говорит он. — Решение твоё.\nОт этого признания становится страшнее и легче одновременно.",
      [
        [
          "Предложить выход с жёстким лимитом времени.",
          moonTrait.training
        ],
        [
          "Попросить Рена провести проверку скафандра.",
          moonTrait.training
        ]
      ]
    ],
    [
      "По ту сторону стекла",
      "Шлюз закрывается мягко, почти вежливо. Самое страшное в космосе — не пустота, а отсутствие драматического звука. Ты оказываешься снаружи без грома, без ветра, без последнего предупреждения.\nСтанция под рукой выглядит хрупкой. Швы, следы ремонта, царапина у поручня. Дом, который держится на точности чужой работы.\n— Вижу тебя, — говорит Рен в наушнике.\nТы двигаешься к антенне. Земля уходит за плечо. На миг кажется, что не ты обходишь станцию, а вся вселенная медленно поворачивается вокруг твоего карабина.\nПереключатель не поддаётся. Металл сжался от холода.\n— Не торопись. Есть семь минут.\n— Ты всегда так говоришь перед плохими новостями?\n— Нет. Перед плохими я обычно предлагаю кофе.\nТы смеёшься и наконец чувствуешь собственные пальцы.",
      [
        [
          "Проверить крепление и повторить попытку.",
          moonTrait.ingenuity
        ],
        [
          "Попросить Рена продолжать говорить.",
          moonTrait.training
        ]
      ]
    ],
    [
      "Контрольная фраза",
      "Пока ты закрепляешь страховочный карабин на следующей секции, Рен просит проверить резервный канал. В голосе у него появляется напряжение, которого он не позволяет себе на общей частоте.\n— Если связь начнёт повторяться, нужно отличать живой разговор от записи.\n— Контрольный вопрос?\n— Только не девичья фамилия матери. Её знает половина отдела кадров.\nТы смотришь на крошечную царапину на стекле шлема. Вспоминаешь кухню станции, липкую ленту на пакете с чаем и вечер, когда Рен пытался приготовить настоящий кофе в центрифуге. Капитан потом неделю запрещала ему подходить к лабораторному оборудованию.\n— Чем пахнет второй модуль после твоих экспериментов?\nОн отвечает без паузы:\n— Несбывшимися надеждами и жжёным кардамоном.\nТы улыбаешься. Это было сказано между вами однажды, случайно, в отсутствие камер и протоколов. Всего лишь неудачная шутка. Теперь у неё есть вес, координаты, почти физическая прочность.\n— Запомнили, — говоришь ты.\n— Запомнили. А теперь возвращаем антенну.\nПеред тобой снова только металл и задача. Это проще, чем думать о том, сколько чужой жизни может удержать одна фраза.",
      [
        [
          "Повторить контрольную фразу перед переключением.",
          moonTrait.training
        ],
        [
          "Сказать Рену, что его голос помогает.",
          moonTrait.humanism
        ]
      ]
    ],
    [
      "Обратная сторона сигнала",
      "На третьей попытке рычаг встаёт на место. В шлеме раздаётся резкий писк: внешний канал открыт.\nСначала приходит голос диспетчера. Обычный, раздражённый, земной. Ты никогда не думала, что можешь заплакать от просьбы назвать служебный идентификатор.\nПотом поверх него возникает другая передача.\nТы видишь собственное изображение на маленьком экране у запястья. Камера показывает тебя внутри станции, у обзорного окна. Без скафандра. За спиной стоят Рен и капитан.\nДата записи — завтрашняя.\n«Если вы это слышите, не сбрасывайте контейнер», — говоришь ты.\nРен в наушнике резко замолкает.\nНа передаче ты подходишь ближе к камере. У тебя на губе кровь, но голос спокоен.\n«И что бы он ни сказал, не позволяйте Рену выйти за мной».",
      [
        [
          "Потребовать остановить сброс до объяснения.",
          moonTrait.training
        ],
        [
          "Позвать Рена по имени и проверить связь.",
          moonTrait.training
        ]
      ]
    ],
    [
      "Нулевой отсчёт",
      "Капитан приостанавливает процедуру. Рен отвечает не сразу.\n— Я здесь. Возвращайся по страховке. Медленно.\nТы поворачиваешься к шлюзу и видишь на корпусе второй трос. Он закреплён рядом с твоим, но уходит за край солнечной панели. Там никого не должно быть.\nПо тросу ползёт фигура в скафандре. На плече тот же служебный номер, что у тебя. Человек поднимает руку, требуя остановиться.\nТы не двигаешься. На внутреннем канале слышен собственный вдох — дважды, с крошечной задержкой.\n— Рен. Скажи капитану не открывать шлюз.\n— Лера, ты уже внутри, — отвечает он.\nНа запястье обнуляется таймер. Все окна станции загораются одновременно, как окна дома, куда наконец вернулись хозяева.\nВторой человек поворачивает шлем. За стеклом твоё лицо.\nОн произносит беззвучно, одними губами: «Выбирай».",
      [
        [
          "Остаться на внешней связи и назвать свой идентификатор.",
          moonTrait.training
        ],
        [
          "Попросить Рена вспомнить ваш разговор перед выходом.",
          moonTrait.humanism
        ]
      ]
    ]
  ]
];
stories.forEach((story,i)=>{story.scenes=episodeScenes[i];story.episodeTitle=["Та, что приехала","Своим именем","Нулевой отсчёт"][i];});

;
// Static reader asset map, sourced from assets/art-manifest.json.
const visualAssets = {"version":1,"scope":"Первые опубликованные серии: 3 × 13 сцен. Не утверждает содержание будущих серий.","grid":{"columns":3,"rows":3,"order":"row-major","cellIndexBase":0},"emotions":[{"id":"neutral","label":"Спокойствие","cell":0},{"id":"smile","label":"Радость / улыбка","cell":1},{"id":"tender","label":"Нежность / сочувствие","cell":2},{"id":"suspicious","label":"Недоверие","cell":3},{"id":"angry","label":"Гнев","cell":4},{"id":"surprised","label":"Удивление","cell":5},{"id":"afraid","label":"Страх / тревога","cell":6},{"id":"sad","label":"Грусть / боль","cell":7},{"id":"determined","label":"Решимость","cell":8}],"stories":["Пока город спит","Не случайные","Тёмная сторона Луны"],"characters":[{"id":"city-lera","name":"Элис","story":0,"role":"Главная героиня","variants":[{"id":"travel","file":"assets/characters/city-lera.png","width":1259,"height":1249}]},{"id":"city-mark","name":"Джеймс","story":0,"role":"Попутчик и союзник","variants":[{"id":"coat","file":"assets/characters/city-mark.png","width":1254,"height":1254}]},{"id":"city-nina","name":"Рут","story":0,"role":"Сестра; запись, телефон и двойник в окне","variants":[{"id":"cardigan","file":"assets/characters/city-nina.png","width":1254,"height":1254}]},{"id":"city-father","name":"Отец Элис и Рут","story":0,"role":"Фотография и аудиозапись","variants":[{"id":"scarf","file":"assets/characters/city-father.png","width":1254,"height":1254}]},{"id":"summer-heroine","name":"Героиня","story":1,"role":"Редактор и автор романа; имя не названо","variants":[{"id":"linen","file":"assets/characters/summer-heroine.png","width":1254,"height":1254},{"id":"evening","file":"assets/characters/summer-heroine-evening.png","width":1254,"height":1254}]},{"id":"summer-sasha","name":"Лука","story":1,"role":"Фотограф","variants":[{"id":"linen","file":"assets/characters/summer-sasha.png","width":1254,"height":1254}]},{"id":"summer-bianchi","name":"Синьора Бьянки","story":1,"role":"Хозяйка квартиры; телефон","variants":[{"id":"blouse","file":"assets/characters/summer-bianchi.png","width":1254,"height":1254}]},{"id":"summer-friend","name":"Подруга","story":1,"role":"Имя не названо; письмо и телефонный разговор","variants":[{"id":"shirt","file":"assets/characters/summer-friend.png","width":1254,"height":1254}]},{"id":"summer-kirill","name":"Карло Риччи","story":1,"role":"Режиссёр, бывший партнёр героини","variants":[{"id":"suit","file":"assets/characters/summer-kirill.png","width":1254,"height":1254}]},{"id":"summer-producer","name":"Продюсер","story":1,"role":"Имя не названо; встреча на премьере","variants":[{"id":"blazer","file":"assets/characters/summer-producer.png","width":1261,"height":1247}]},{"id":"moon-lera","name":"Лера","story":2,"role":"Специалист по внешним системам; отдельная героиня","variants":[{"id":"flight","file":"assets/characters/moon-lera.png","width":1260,"height":1248},{"id":"eva","file":"assets/characters/moon-lera-eva.png","width":1254,"height":1254},{"id":"future","file":"assets/characters/moon-lera-future.png","width":1254,"height":1254}]},{"id":"moon-ren","name":"Рен","story":2,"role":"Инженер; также голос на записи","variants":[{"id":"flight","file":"assets/characters/moon-ren.png","width":1254,"height":1254},{"id":"future","file":"assets/characters/moon-ren-future.png","width":1254,"height":1254}]},{"id":"moon-voronova","name":"Капитан Воронова","story":2,"role":"Командир станции","variants":[{"id":"uniform","file":"assets/characters/moon-voronova.png","width":1263,"height":1245}]},{"id":"moon-dispatcher","name":"Диспетчер Земли","story":2,"role":"Радиосвязь; пол и внешность — художественное решение","variants":[{"id":"headset","file":"assets/characters/moon-dispatcher.png","width":1216,"height":1293}]}],"backgrounds":[{"id":"city-01","story":0,"name":"Ночной перрон","file":"assets/backgrounds/city-01-hd.jpg","cell":null,"width":1672,"height":941},{"id":"city-02","story":0,"name":"Выход с вокзала и остановившиеся часы","file":"assets/backgrounds/city-02-hd.jpg","cell":null,"width":1672,"height":941},{"id":"city-03","story":0,"name":"Машина у дома Кэтрин","file":"assets/backgrounds/city-03-hd.jpg","cell":null,"width":1672,"height":941},{"id":"city-04","story":0,"name":"Кухня Рут с солью на подоконнике","file":"assets/backgrounds/city-04-hd.jpg","cell":null,"width":1672,"height":941},{"id":"city-05","story":0,"name":"Гроссбух и семейный архив","file":"assets/backgrounds/city-05-hd.jpg","cell":null,"width":1672,"height":941},{"id":"city-06","story":0,"name":"Прихожая квартиры Рут","file":"assets/backgrounds/city-06-hd.jpg","cell":null,"width":1672,"height":941},{"id":"city-07","story":0,"name":"Улица у пекарни и бетонные блоки","file":"assets/backgrounds/city-07-hd.jpg","cell":null,"width":1672,"height":941},{"id":"city-08","story":0,"name":"Старый мост: маяк погашен","file":"assets/backgrounds/city-08-hd.jpg","cell":null,"width":1672,"height":941},{"id":"city-09","story":0,"name":"Старый мост: окно маяка горит","file":"assets/backgrounds/city-09-hd.jpg","cell":null,"width":1672,"height":941},{"id":"summer-01","story":1,"name":"Прихожая приморской квартиры","file":"assets/backgrounds/summer-01-hd.jpg","cell":null,"width":1672,"height":941},{"id":"summer-02","story":1,"name":"Кухня с фотографиями и чеком на холодильнике","file":"assets/backgrounds/summer-02-hd.jpg","cell":null,"width":1672,"height":941},{"id":"summer-03","story":1,"name":"Балкон днём","file":"assets/backgrounds/summer-03-hd.jpg","cell":null,"width":1672,"height":941},{"id":"summer-04","story":1,"name":"Вечерний рынок","file":"assets/backgrounds/summer-04-hd.jpg","cell":null,"width":1672,"height":941},{"id":"summer-05","story":1,"name":"Спальня с рукописью","file":"assets/backgrounds/summer-05-hd.jpg","cell":null,"width":1672,"height":941},{"id":"summer-06","story":1,"name":"Ужин на балконе","file":"assets/backgrounds/summer-06-hd.jpg","cell":null,"width":1672,"height":941},{"id":"summer-07","story":1,"name":"Фестивальная площадь","file":"assets/backgrounds/summer-07-hd.jpg","cell":null,"width":1672,"height":941},{"id":"summer-08","story":1,"name":"Ступени у порта","file":"assets/backgrounds/summer-08-hd.jpg","cell":null,"width":1672,"height":941},{"id":"summer-09","story":1,"name":"Кинозал перед премьерой","file":"assets/backgrounds/summer-09-hd.jpg","cell":null,"width":1672,"height":941},{"id":"moon-01","story":2,"name":"Обзорный модуль перед рассветом","file":"assets/backgrounds/moon-01-hd.jpg","cell":null,"width":1672,"height":941},{"id":"moon-02","story":2,"name":"Пульт связи и журналы доступа","file":"assets/backgrounds/moon-02-hd.jpg","cell":null,"width":1672,"height":941},{"id":"moon-03","story":2,"name":"Коридор у передающего модуля","file":"assets/backgrounds/moon-03-hd.jpg","cell":null,"width":1672,"height":941},{"id":"moon-04","story":2,"name":"Резервный узел с аналоговой аппаратурой","file":"assets/backgrounds/moon-04-hd.jpg","cell":null,"width":1672,"height":941},{"id":"moon-05","story":2,"name":"Терминал с аварийной видеозаписью","file":"assets/backgrounds/moon-05-hd.jpg","cell":null,"width":1672,"height":941},{"id":"moon-06","story":2,"name":"Исследовательский модуль с контейнером","file":"assets/backgrounds/moon-06-hd.jpg","cell":null,"width":1672,"height":941},{"id":"moon-07","story":2,"name":"Грузовой шлюз и шкаф скафандров","file":"assets/backgrounds/moon-07-hd.jpg","cell":null,"width":1672,"height":941},{"id":"moon-08","story":2,"name":"Обшивка станции и антенна","file":"assets/backgrounds/moon-08-hd.jpg","cell":null,"width":1672,"height":941},{"id":"moon-09","story":2,"name":"Обшивка станции: освещённые окна и второй трос","file":"assets/backgrounds/moon-09-hd.jpg","cell":null,"width":1672,"height":941}],"scenes":[{"story":0,"scene":0,"title":"Последний поезд","background":"city-01","characters":["city-lera"],"emotions":["afraid","determined"]},{"story":0,"scene":1,"title":"Человек у выхода","background":"city-02","characters":["city-lera","city-mark"],"emotions":["suspicious","neutral"]},{"story":0,"scene":2,"title":"Неправильный час","background":"city-02","characters":["city-lera","city-mark"],"emotions":["suspicious","sad"]},{"story":0,"scene":3,"title":"Дом с заколоченным окном","background":"city-03","characters":["city-lera","city-mark"],"emotions":["surprised","suspicious"]},{"story":0,"scene":4,"title":"Соль на подоконнике","background":"city-04","characters":["city-lera","city-mark"],"emotions":["afraid","surprised"]},{"story":0,"scene":5,"title":"Архив тишины","background":"city-05","characters":["city-lera","city-mark","city-father"],"emotions":["surprised","sad"]},{"story":0,"scene":6,"title":"То, что помнит тело","background":"city-04","characters":["city-lera","city-mark"],"emotions":["sad","tender"]},{"story":0,"scene":7,"title":"Запись номер девять","background":"city-05","characters":["city-lera","city-mark","city-nina","city-father"],"emotions":["afraid","sad","determined"]},{"story":0,"scene":8,"title":"Ни шагу за меня","background":"city-06","characters":["city-lera","city-mark"],"emotions":["determined","smile","tender"]},{"story":0,"scene":9,"title":"Старый маршрут","background":"city-07","characters":["city-lera","city-mark"],"emotions":["sad","smile"]},{"story":0,"scene":10,"title":"Мост","background":"city-08","characters":["city-lera","city-mark"],"emotions":["afraid","determined"]},{"story":0,"scene":11,"title":"Не верь свету","background":"city-09","characters":["city-lera","city-mark","city-nina"],"emotions":["afraid","smile","surprised"]},{"story":0,"scene":12,"title":"Та, что приехала","background":"city-09","characters":["city-lera","city-mark","city-nina"],"emotions":["afraid","sad","determined"]},{"story":1,"scene":0,"title":"Две фамилии в одной строке","background":"summer-01","characters":["summer-heroine","summer-sasha","summer-bianchi"],"emotions":["surprised","smile","afraid"]},{"story":1,"scene":1,"title":"Вид, который можно поделить","background":"summer-03","characters":["summer-heroine","summer-sasha","summer-bianchi"],"emotions":["smile","suspicious"]},{"story":1,"scene":2,"title":"Правила на обороте чека","background":"summer-02","characters":["summer-heroine","summer-sasha"],"emotions":["smile","tender","sad"]},{"story":1,"scene":3,"title":"Человек вне кадра","background":"summer-02","characters":["summer-heroine","summer-sasha"],"emotions":["neutral","smile","tender"]},{"story":1,"scene":4,"title":"Рынок","background":"summer-04","characters":["summer-heroine","summer-sasha"],"emotions":["suspicious","tender","smile"]},{"story":1,"scene":5,"title":"Письмо без адреса","background":"summer-05","characters":["summer-heroine","summer-friend"],"emotions":["sad","determined"]},{"story":1,"scene":6,"title":"Ужин на двоих","background":"summer-06","characters":["summer-heroine","summer-sasha"],"emotions":["smile","tender"]},{"story":1,"scene":7,"title":"Имя на афише","background":"summer-07","characters":["summer-heroine","summer-sasha","summer-kirill"],"emotions":["surprised","afraid","tender"]},{"story":1,"scene":8,"title":"Слова, которые украли","background":"summer-08","characters":["summer-heroine","summer-sasha"],"emotions":["angry","sad","determined"]},{"story":1,"scene":9,"title":"Другая сторона объектива","background":"summer-02","characters":["summer-heroine","summer-sasha"],"emotions":["suspicious","surprised"]},{"story":1,"scene":10,"title":"Без красивого ответа","background":"summer-02","characters":["summer-heroine","summer-sasha"],"emotions":["sad","determined","smile"]},{"story":1,"scene":11,"title":"Платье для себя","background":"summer-05","characters":["summer-heroine","summer-sasha","summer-friend"],"emotions":["determined","tender","smile"],"costumes":{"summer-heroine":"evening"}},{"story":1,"scene":12,"title":"Первый ряд","background":"summer-09","characters":["summer-heroine","summer-kirill","summer-producer"],"emotions":["angry","suspicious","determined"],"costumes":{"summer-heroine":"evening"}},{"story":2,"scene":0,"title":"Четырнадцать минут до рассвета","background":"moon-01","characters":["moon-lera"],"emotions":["neutral","surprised"]},{"story":2,"scene":1,"title":"Голос в наушнике","background":"moon-02","characters":["moon-lera","moon-ren"],"emotions":["neutral","afraid"]},{"story":2,"scene":2,"title":"Чужой пропуск","background":"moon-02","characters":["moon-lera","moon-ren","moon-voronova"],"emotions":["angry","determined"]},{"story":2,"scene":3,"title":"Слепая зона","background":"moon-03","characters":["moon-lera","moon-ren"],"emotions":["suspicious","afraid"]},{"story":2,"scene":4,"title":"Старый контур","background":"moon-04","characters":["moon-lera","moon-ren"],"emotions":["smile","surprised"]},{"story":2,"scene":5,"title":"Пассажир, которого нет","background":"moon-05","characters":["moon-lera","moon-ren","moon-voronova"],"emotions":["surprised","afraid"],"inserts":[{"character":"moon-ren","costume":"future","delivery":"video","emotion":"afraid"}]},{"story":2,"scene":6,"title":"То, о чём молчат","background":"moon-05","characters":["moon-lera","moon-ren","moon-voronova"],"emotions":["sad","determined"]},{"story":2,"scene":7,"title":"Лишние девять граммов","background":"moon-06","characters":["moon-lera","moon-ren","moon-voronova"],"emotions":["afraid","surprised"]},{"story":2,"scene":8,"title":"Цена приказа","background":"moon-07","characters":["moon-lera","moon-ren","moon-voronova"],"emotions":["angry","determined","tender"]},{"story":2,"scene":9,"title":"По ту сторону стекла","background":"moon-08","characters":["moon-lera","moon-ren"],"emotions":["afraid","smile","determined"],"costumes":{"moon-lera":"eva"}},{"story":2,"scene":10,"title":"Контрольная фраза","background":"moon-08","characters":["moon-lera","moon-ren"],"emotions":["smile","tender","determined"],"costumes":{"moon-lera":"eva"}},{"story":2,"scene":11,"title":"Обратная сторона сигнала","background":"moon-08","characters":["moon-lera","moon-ren","moon-dispatcher"],"emotions":["surprised","afraid","determined"],"costumes":{"moon-lera":"eva"},"inserts":[{"character":"moon-lera","costume":"future","delivery":"video","emotion":"determined"}]},{"story":2,"scene":12,"title":"Нулевой отсчёт","background":"moon-09","characters":["moon-lera","moon-ren"],"emotions":["afraid","surprised","determined"],"costumes":{"moon-lera":"eva"}}]};

;
// Editorial speaker direction. Paragraph indices match episodes.js. Unmarked paragraphs are narration.
const dialogueDirection = [
  [
    {
      "2": {
        "speaker": "city-nina",
        "emotion": "afraid",
        "delivery": "letter"
      }
    },
    {
      "1": {
        "speaker": "city-mark",
        "emotion": "neutral",
        "delivery": "speech"
      },
      "3": {
        "speaker": "city-mark",
        "emotion": "tender",
        "delivery": "speech"
      }
    },
    {
      "0": {
        "speaker": "city-nina",
        "emotion": "determined",
        "delivery": "message"
      },
      "1": {
        "speaker": "city-mark",
        "emotion": "sad",
        "delivery": "speech"
      },
      "4": {
        "speaker": "city-lera",
        "emotion": "suspicious",
        "delivery": "speech"
      },
      "6": {
        "speaker": "city-mark",
        "emotion": "tender",
        "delivery": "speech"
      }
    },
    {
      "2": {
        "speaker": "city-lera",
        "emotion": "neutral",
        "delivery": "speech"
      },
      "3": {
        "speaker": "city-mark",
        "emotion": "surprised",
        "delivery": "speech"
      },
      "4": {
        "speaker": "city-lera",
        "emotion": "neutral",
        "delivery": "speech"
      },
      "6": {
        "speaker": "city-mark",
        "emotion": "suspicious",
        "delivery": "speech"
      }
    },
    {
      "4": {
        "speaker": "city-mark",
        "emotion": "surprised",
        "delivery": "speech"
      }
    },
    {
      "4": {
        "speaker": "city-mark",
        "emotion": "afraid",
        "delivery": "speech"
      }
    },
    {
      "3": {
        "speaker": "city-mark",
        "emotion": "sad",
        "delivery": "speech"
      },
      "4": {
        "speaker": "city-lera",
        "emotion": "suspicious",
        "delivery": "speech"
      },
      "5": {
        "speaker": "city-mark",
        "emotion": "sad",
        "delivery": "speech"
      },
      "7": {
        "speaker": "city-mark",
        "emotion": "sad",
        "delivery": "speech"
      }
    },
    {
      "1": {
        "speaker": "city-nina",
        "emotion": "afraid",
        "delivery": "recording"
      },
      "4": {
        "speaker": "city-father",
        "emotion": "tender",
        "delivery": "recording"
      },
      "5": {
        "speaker": "city-nina",
        "emotion": "sad",
        "delivery": "recording"
      }
    },
    {
      "2": {
        "speaker": "city-lera",
        "emotion": "determined",
        "delivery": "speech"
      },
      "3": {
        "speaker": "city-mark",
        "emotion": "neutral",
        "delivery": "speech"
      },
      "4": {
        "speaker": "city-lera",
        "emotion": "determined",
        "delivery": "speech"
      },
      "5": {
        "speaker": "city-mark",
        "emotion": "smile",
        "delivery": "speech"
      },
      "8": {
        "speaker": "city-mark",
        "emotion": "tender",
        "delivery": "speech"
      }
    },
    {
      "2": {
        "speaker": "city-mark",
        "emotion": "tender",
        "delivery": "speech"
      },
      "3": {
        "speaker": "city-lera",
        "emotion": "smile",
        "delivery": "speech"
      },
      "4": {
        "speaker": "city-mark",
        "emotion": "smile",
        "delivery": "speech"
      }
    },
    {
      "4": {
        "speaker": "city-lera",
        "emotion": "determined",
        "delivery": "speech"
      },
      "6": {
        "speaker": "city-mark",
        "emotion": "tender",
        "delivery": "speech"
      }
    },
    {
      "4": {
        "speaker": "city-nina",
        "emotion": "afraid",
        "delivery": "phone"
      },
      "6": {
        "speaker": "city-lera",
        "emotion": "afraid",
        "delivery": "speech"
      },
      "7": {
        "speaker": "city-nina",
        "emotion": "neutral",
        "delivery": "phone"
      }
    },
    {
      "0": {
        "speaker": "city-lera",
        "emotion": "suspicious",
        "delivery": "speech"
      },
      "2": {
        "speaker": "city-nina",
        "emotion": "sad",
        "delivery": "phone"
      },
      "4": {
        "speaker": "city-nina",
        "emotion": "afraid",
        "delivery": "phone"
      },
      "6": {
        "speaker": "city-lera",
        "emotion": "afraid",
        "delivery": "speech"
      },
      "7": {
        "speaker": "city-nina",
        "emotion": "afraid",
        "delivery": "phone"
      }
    }
  ],
  [
    {
      "2": {
        "speaker": "summer-sasha",
        "emotion": "surprised",
        "delivery": "speech"
      },
      "6": {
        "speaker": "summer-sasha",
        "emotion": "smile",
        "delivery": "speech"
      }
    },
    {
      "2": {
        "speaker": "summer-sasha",
        "emotion": "neutral",
        "delivery": "speech"
      },
      "3": {
        "speaker": "summer-heroine",
        "emotion": "smile",
        "delivery": "speech"
      },
      "4": {
        "speaker": "summer-sasha",
        "emotion": "smile",
        "delivery": "speech"
      }
    },
    {
      "1": {
        "speaker": "summer-sasha",
        "emotion": "smile",
        "delivery": "letter"
      },
      "2": {
        "speaker": "summer-heroine",
        "emotion": "smile",
        "delivery": "speech"
      },
      "3": {
        "speaker": "summer-sasha",
        "emotion": "smile",
        "delivery": "speech"
      },
      "4": {
        "speaker": "summer-heroine",
        "emotion": "determined",
        "delivery": "letter"
      }
    },
    {
      "2": {
        "speaker": "summer-sasha",
        "emotion": "tender",
        "delivery": "speech"
      },
      "4": {
        "speaker": "summer-heroine",
        "emotion": "neutral",
        "delivery": "speech"
      },
      "6": {
        "speaker": "summer-heroine",
        "emotion": "tender",
        "delivery": "speech"
      },
      "7": {
        "speaker": "summer-sasha",
        "emotion": "smile",
        "delivery": "speech"
      },
      "8": {
        "speaker": "summer-heroine",
        "emotion": "smile",
        "delivery": "speech"
      }
    },
    {
      "3": {
        "speaker": "summer-sasha",
        "emotion": "tender",
        "delivery": "speech"
      }
    },
    {
      "0": {
        "speaker": "summer-friend",
        "emotion": "smile",
        "delivery": "memory"
      },
      "1": {
        "speaker": "summer-friend",
        "emotion": "tender",
        "delivery": "letter"
      }
    },
    {
      "2": {
        "speaker": "summer-sasha",
        "emotion": "smile",
        "delivery": "speech"
      }
    },
    {
      "5": {
        "speaker": "summer-sasha",
        "emotion": "tender",
        "delivery": "speech"
      }
    },
    {
      "4": {
        "speaker": "summer-sasha",
        "emotion": "determined",
        "delivery": "speech"
      },
      "5": {
        "speaker": "summer-heroine",
        "emotion": "sad",
        "delivery": "speech"
      },
      "6": {
        "speaker": "summer-sasha",
        "emotion": "determined",
        "delivery": "speech"
      },
      "7": {
        "speaker": "summer-heroine",
        "emotion": "surprised",
        "delivery": "speech"
      },
      "9": {
        "speaker": "summer-sasha",
        "emotion": "tender",
        "delivery": "speech"
      }
    },
    {
      "2": {
        "speaker": "summer-sasha",
        "emotion": "neutral",
        "delivery": "speech"
      },
      "4": {
        "speaker": "summer-heroine",
        "emotion": "suspicious",
        "delivery": "speech"
      },
      "6": {
        "speaker": "summer-sasha",
        "emotion": "sad",
        "delivery": "speech"
      }
    },
    {
      "0": {
        "speaker": "summer-sasha",
        "emotion": "determined",
        "delivery": "speech"
      },
      "2": {
        "speaker": "summer-heroine",
        "emotion": "sad",
        "delivery": "speech"
      },
      "3": {
        "speaker": "summer-sasha",
        "emotion": "tender",
        "delivery": "speech"
      },
      "6": {
        "speaker": "summer-heroine",
        "emotion": "determined",
        "delivery": "speech"
      }
    },
    {
      "2": {
        "speaker": "summer-friend",
        "emotion": "tender",
        "delivery": "video"
      },
      "3": {
        "speaker": "summer-heroine",
        "emotion": "surprised",
        "delivery": "speech"
      },
      "4": {
        "speaker": "summer-friend",
        "emotion": "tender",
        "delivery": "video"
      },
      "7": {
        "speaker": "summer-sasha",
        "emotion": "tender",
        "delivery": "speech"
      },
      "8": {
        "speaker": "summer-heroine",
        "emotion": "determined",
        "delivery": "speech"
      },
      "9": {
        "speaker": "summer-sasha",
        "emotion": "neutral",
        "delivery": "speech"
      }
    },
    {
      "3": {
        "speaker": "summer-producer",
        "emotion": "determined",
        "delivery": "speech"
      },
      "6": {
        "speaker": "summer-kirill",
        "emotion": "determined",
        "delivery": "message"
      }
    }
  ],
  [
    {},
    {
      "1": {
        "speaker": "moon-ren",
        "emotion": "determined",
        "delivery": "radio"
      },
      "4": {
        "speaker": "moon-ren",
        "emotion": "neutral",
        "delivery": "speech"
      },
      "5": {
        "speaker": "moon-lera",
        "emotion": "surprised",
        "delivery": "speech"
      },
      "6": {
        "speaker": "moon-ren",
        "emotion": "suspicious",
        "delivery": "speech"
      }
    },
    {
      "3": {
        "speaker": "moon-voronova",
        "emotion": "determined",
        "delivery": "speech"
      },
      "6": {
        "speaker": "moon-ren",
        "emotion": "tender",
        "delivery": "speech"
      },
      "8": {
        "speaker": "moon-voronova",
        "emotion": "angry",
        "delivery": "speech"
      }
    },
    {
      "3": {
        "speaker": "moon-ren",
        "emotion": "suspicious",
        "delivery": "speech"
      },
      "5": {
        "speaker": "moon-lera",
        "emotion": "suspicious",
        "delivery": "speech"
      },
      "6": {
        "speaker": "moon-ren",
        "emotion": "determined",
        "delivery": "speech"
      }
    },
    {
      "2": {
        "speaker": "moon-ren",
        "emotion": "neutral",
        "delivery": "speech"
      },
      "3": {
        "speaker": "moon-lera",
        "emotion": "smile",
        "delivery": "speech"
      },
      "4": {
        "speaker": "moon-ren",
        "emotion": "smile",
        "delivery": "speech"
      }
    },
    {
      "1": {
        "speaker": "moon-voronova",
        "emotion": "suspicious",
        "delivery": "speech"
      },
      "3": {
        "speaker": "moon-ren",
        "emotion": "afraid",
        "delivery": "video",
        "costume": "future"
      }
    },
    {
      "0": {
        "speaker": "moon-ren",
        "emotion": "sad",
        "delivery": "speech"
      },
      "2": {
        "speaker": "moon-ren",
        "emotion": "determined",
        "delivery": "speech"
      }
    },
    {},
    {
      "2": {
        "speaker": "moon-voronova",
        "emotion": "determined",
        "delivery": "speech"
      },
      "5": {
        "speaker": "moon-ren",
        "emotion": "tender",
        "delivery": "speech"
      }
    },
    {
      "2": {
        "speaker": "moon-ren",
        "emotion": "tender",
        "delivery": "radio"
      },
      "5": {
        "speaker": "moon-ren",
        "emotion": "determined",
        "delivery": "radio"
      },
      "6": {
        "speaker": "moon-lera",
        "emotion": "smile",
        "delivery": "speech"
      },
      "7": {
        "speaker": "moon-ren",
        "emotion": "smile",
        "delivery": "radio"
      }
    },
    {
      "1": {
        "speaker": "moon-ren",
        "emotion": "afraid",
        "delivery": "radio"
      },
      "2": {
        "speaker": "moon-lera",
        "emotion": "neutral",
        "delivery": "speech"
      },
      "3": {
        "speaker": "moon-ren",
        "emotion": "smile",
        "delivery": "radio"
      },
      "5": {
        "speaker": "moon-lera",
        "emotion": "smile",
        "delivery": "speech"
      },
      "7": {
        "speaker": "moon-ren",
        "emotion": "smile",
        "delivery": "radio"
      },
      "9": {
        "speaker": "moon-lera",
        "emotion": "determined",
        "delivery": "speech"
      },
      "10": {
        "speaker": "moon-ren",
        "emotion": "determined",
        "delivery": "radio"
      }
    },
    {
      "5": {
        "speaker": "moon-lera",
        "emotion": "determined",
        "delivery": "video",
        "costume": "future"
      },
      "8": {
        "speaker": "moon-lera",
        "emotion": "afraid",
        "delivery": "video",
        "costume": "future"
      }
    },
    {
      "1": {
        "speaker": "moon-ren",
        "emotion": "afraid",
        "delivery": "radio"
      },
      "5": {
        "speaker": "moon-lera",
        "emotion": "afraid",
        "delivery": "speech"
      },
      "6": {
        "speaker": "moon-ren",
        "emotion": "surprised",
        "delivery": "radio"
      },
      "9": {
        "speaker": "moon-lera",
        "emotion": "determined",
        "delivery": "silent",
        "costume": "eva"
      }
    }
  ]
];

;
const protagonistDefaults=['Элис','Лючия','Лера'];
const protagonistIds=['city-lera','summer-heroine','moon-lera'];
state.names=state.names&&typeof state.names==='object'&&!Array.isArray(state.names)?state.names:{};
function protagonistName(id=active){return state.names[id]||protagonistDefaults[id]}
function characterName(character){return character.id===protagonistIds[active]?protagonistName():character.id==='city-father'?'Отец':character.name}
function personalizedText(text){
 const name=protagonistName();
 if(name===protagonistDefaults[active])return text;
 const aliases=[/Элис/gu,/Лючия/gu,/(?:Лера|Лерка|Леру)/gu];
 return text.replace(aliases[active],(word,index)=>{if(/[\p{L}]/u.test(text[index-1]||'')||/[\p{L}]/u.test(text[index+word.length]||''))return word;if(word==='Леру'||(active===0&&text.slice(0,index).endsWith('Встреть ')))return name.replace(/а$/u,'у').replace(/я$/u,'ю');return name});
}
const naming=document.createElement('dialog');naming.id='name-dialog';naming.setAttribute('aria-labelledby','name-title');
ReaderViews.nameForm(naming);
document.body.append(naming);let pendingStory=null;
const startReading=play;
function originalPlay(id){
 const run=state.runs[id];
 if(run){
  const next=nextUnreadEpisode(id);
  if(next!==null){
   payForReading(id,next,()=>{
    beginNextEpisode(id,next);
    startReading(id);
   });
  }else{
   startReading(id);
   if(run.step>=readingEnd())showSummerFinale();
  }
 }
 else payForReading(id,0,sequence=>startReading(id,sequence));
}
play=function(id){
 document.body.classList.toggle('moon-story', id === 2);
 if(!state.names[id]){if(state.runs[id]?.step>0||state.runs[id]?.beat>0){state.names[id]=protagonistDefaults[id];save();originalPlay(id);return}pendingStory=id;$('#hero-name').value='';$('#hero-name').setCustomValidity('');$('#name-context').textContent=['Уиткомб, Англия. Осень 1958 года. Последний поезд к морю.','Лигурийское побережье, лето 1937 года. Ты работаешь в туринском издательстве и впервые взяла месяц у моря.','Будущее. Героиня — специалист орбитальной станции «Луна-9».'][id];$('#name-hint').textContent=`Если оставить поле пустым, героиню будут звать ${protagonistDefaults[id]}.`;naming.showModal();return}originalPlay(id)};
function beginNamedStory(){if(pendingStory===null)return;const input=$('#hero-name');const value=input.value.normalize('NFC').trim().replace(/\s+/g,' ');if(value&&!/^[\p{L}\p{M}]+(?:[ '\u2019-][\p{L}\p{M}]+)*$/u.test(value)){input.setCustomValidity('Используйте буквы, пробел, дефис или апостроф.');input.reportValidity();return}const id=pendingStory;state.names[id]=value||protagonistDefaults[id];save();naming.close();originalPlay(id)}
$('#name-form').onsubmit=e=>{e.preventDefault();beginNamedStory()};$('.name-close').onclick=()=>naming.close();$('#hero-name').oninput=e=>e.target.setCustomValidity('');naming.addEventListener('close',()=>{pendingStory=null});

;
// First-season editorial expansion; future episodes stay in private/.
const summerOriginalScenes=stories[1].scenes.map(scene=>[scene[0],scene[1],scene[2]]);
const summerOpenings=[
`Лигурия, июль 1937 года. С площади доносится скрип тележки с лимонами. На третьем этаже пахнет нагретым деревом и лимонной кожурой. Чемодан оставил на ладони красную полосу; ты перекладываешь ключ из руки в руку и прислушиваешься к дому. Где-то звякает ложечка, за стеной играет радио. Говор здешних рыбаков льётся так спокойно, словно здесь никто никогда не торопился ответить на письмо с пометкой «срочно».\nВ дороге ты представляла эту минуту иначе: пустая комната, распахнутые ставни, возможность наконец поставить сумку и перестать держать лицо. Теперь на лестнице стоит твой чемодан, упрямо заваливающийся набок, а за дверью слышны шаги. Ты ещё не знаешь, что однажды будешь узнавать их среди всех звуков этого дома.`,
`Синьора Бьянки звонит из лавки внизу. Пока она объясняет, как вышла путаница с комнатами, ты рассматриваешь трещину в стене: тонкая линия уходит от выключателя к потолку, разветвляясь, как речная дельта на карте. Дом старый, но не запущенный. Здесь чинили вещи, которые в Турине давно заменили бы новыми, и оставляли на виду следы починки.\nВ этом есть неожиданное утешение. За последние месяцы ты привыкла чувствовать себя вещью, которую нужно срочно привести в порядок, прежде чем показывать людям. Здесь даже у прекрасного окна рассохлась рама. Оно всё равно открывается к морю.`,
`На стол падает прямоугольник солнца. В нём видны крошки, мелкие царапины на дереве и полукруг от давно высохшей чашки. Лука выдвигает к тебе сахарницу, но ты качаешь головой. Кофе горький; после первого глотка дорога наконец отступает, перестаёт раскачиваться где-то под рёбрами.\nВы сидите друг напротив друга с той осторожной вежливостью, которая бывает между людьми, внезапно получившими общий адрес. Нужно договориться о простом: где оставить обувь, кому достанется верхняя полка. О сложном ты пока не думаешь. Кажется, если достаточно подробно описать правила, жизнь согласится им следовать.`,
`Утром квартира меняет голос. Ночные скрипы исчезают в шуме воды, в звоне посуды, в коротком стуке ставни о стену. На балконе сохнет чья-то полосатая рубашка. Ты узнаёшь рубашку Луки и почему-то смущаешься этой маленькой домашней подробности: вчера он был человеком у двери, а сегодня у его вещей уже есть место рядом с твоими.\nНа столе лежат фотографии. Ты привыкла читать сначала подписи, но здесь их нет, и взгляд остаётся на лицах дольше обычного. Никто не объясняет тебе, что именно следует почувствовать. Люди на снимках просто существуют — и этого оказывается достаточно.`,
`К вечеру жара собирается в стенах. Днём город казался выцветшим, почти бумажным; теперь проступают охра фасадов, зелень аптечного креста, тёмные прожилки на персиках. Между прилавками тесно. Кто-то несёт букет базилика, завёрнутый во вчерашнюю газету, и его запах на секунду перекрывает даже море.\nТы идёшь медленно. В Турине за такую медлительность приходилось оправдываться хотя бы перед собой. Здесь Лука тоже никуда не торопится: останавливается, чтобы пропустить женщину с тележкой, поднимает упавший бумажный пакет. Ты замечаешь эти жесты прежде, чем успеваешь решить, что не собираешься ничего в нём замечать.`,
`В спальне прохладнее, чем на улице. Полосы света лежат поперёк покрывала; в одной из них медленно вращается пылинка. Ты высыпаешь из сумки чеки, катушку ниток, помятый железнодорожный билет. Домашняя привычка немедленно разложить всё по местам вдруг кажется чужой. Можно оставить беспорядок до завтра. Никто не придёт проверять, хорошо ли ты справляешься.\nКонверт попадается под пальцы последним. Бумага тёплая от дороги, угол загнулся. Подруга подписала только твоё имя — крупно, не стараясь сделать буквы красивыми. От этой небрежности становится больнее, чем от самого заботливого письма: так пишут людям, которым давно уже ничего не нужно доказывать.`,
`Море темнеет постепенно. Сначала исчезают отдельные лодки, потом линия дальнего берега; остаются огни и мягкое движение воздуха за перилами. Ты слышишь, как внизу официант складывает стулья. Каждый удар дерева о дерево отдаётся в узкой улице чуть громче, чем должен.\nТы задерживаешься у балконной двери. На работе ты умела заранее понять, чего от тебя ждут, и подготовить нужную интонацию. Здесь приготовлена только еда. Два прибора, две салфетки, одна бутылка воды. Лука пододвигает стул ногой, освобождая тебе место, и продолжает возиться с упрямой пробкой. Впервые за день тебя никто не рассматривает — и именно поэтому хочется остаться.`,
`Утро начинается с шума лестницы. Рабочие заносят на площадь свёрнутые полотнища, перетягивают провода, спорят о высоте креплений. Ты несёшь бумажный пакет с ещё тёплыми булочками. Масло проступило сквозь бумагу маленьким прозрачным пятном, и ты придерживаешь пакет за сухой угол.\nНакануне город принадлежал лавочникам, детям, женщинам у раскрытых окон. Теперь он словно переодевается для чужого взгляда. Ты узнаёшь это движение: перед важным гостем люди тоже поправляют воротник и убирают со стола то, что действительно читали. Лука останавливается у афиш. Ты подходишь к нему, ещё думая о завтраке.`,
`Камень у воды хранит ночную прохладу. Ты садишься на нижнюю ступень, ставишь пакет рядом и только теперь замечаешь, что слишком сильно сжимала его: одна булочка раскрошилась. Маленькая нелепая потеря неожиданно становится последней каплей. Хочется заплакать именно из-за неё, потому что для остального пока нет подходящего названия.\nЛука садится не вплотную. Между вами остаётся место для сумки, для твоих рук, для решения заговорить самой. У причала лодка трётся бортом о резиновый кранц. Этот короткий скрип повторяется через равные промежутки, и ты начинаешь ждать его, как можно ждать дыхания рядом в тёмной комнате.`,
`Бумаги занимают весь кухонный стол. Ты раскладываешь их сначала по датам, потом по смыслу, потом снова по датам. Некоторые письма приходится читать дважды: в первый раз ты видишь только обращения, которыми тебя когда-то называли, во второй — то, что действительно было обещано.\nЗа окном день идёт своим чередом. Звонит велосипедный звонок, кто-то зовёт ребёнка домой, хозяйка соседнего балкона поливает герань. Ты завидуешь этой обыкновенности почти сердито. Потом находишь нужный лист и впервые за несколько часов выпрямляешь спину. У случившегося появляется последовательность. Теперь её можно удержать на бумаге.`,
`Остывшая еда стоит между вами нетронутой. Ты рассматриваешь край тарелки: синяя веточка нарисована от руки, один листок заметно темнее остальных. Ещё вчера такие несовершенства радовали тебя. Сейчас взгляд цепляется за них, лишь бы не встречаться с его взглядом.\nТебе знакома опасность красивых объяснений. Карло умел говорить так, что чужая боль становилась досадной неточностью, которую оставалось исправить правильной формулировкой. Ты ждёшь от Луки чего-то похожего и заранее готовишься не поверить. Он молчит достаточно долго, чтобы это ожидание стало неловким. Потом отодвигает пропуск к середине стола, оставляя выбор за тобой.`,
`В шкафу пахнет лавандовым саше и чужими летними сезонами. Ты проводишь ладонью по ткани платья; складки после чемодана ещё заметны, но расправятся на теле. В зеркале за твоим плечом отражается узкая полоска моря. Оно всё время здесь, даже когда ты забываешь посмотреть в окно.\nТы медленно застёгиваешь серьги. Раньше сборы означали подготовку к тому, как тебя увидят: достаточно ли спокойно, достаточно ли успешно, не слишком ли устало. Сегодня хочется другого — выйти из комнаты и не оставить себя внутри. Эта мысль простая, почти детская. Ты повторяешь её, пока руки наконец перестают дрожать.`,
`В фойе слишком холодно после улицы. Из открытой двери во двор тянет сквозняком, и ты жалеешь, что не взяла платок. Люди вокруг узнают друг друга раньше, чем здороваются: меняются выражения лиц, выпрямляются спины, появляются приготовленные улыбки. Ты много лет наблюдала это рядом с Карло, держа его блокнот, пиджак или недоговорённую мысль.\nТеперь в твоих руках только билет. Ты разглаживаешь сгиб большим пальцем и проходишь в зал. Бархат кресла цепляется за ткань платья. В темноте перед началом ещё можно притвориться обычным зрителем, которому предстоит всего лишь чужая история. Ты позволяешь себе эту короткую передышку. Потом поднимаешь глаза на сцену.`
];
summerOpenings.forEach((text,i)=>{text=text.split('\n')[0];const paragraphs=text.split('\n');stories[1].scenes[i][1]=text+'\n'+stories[1].scenes[i][1];dialogueDirection[1][i]=Object.fromEntries(Object.entries(dialogueDirection[1][i]).map(([p,c])=>[Number(p)+paragraphs.length,c]));});

;
// A sparse eight-bar score for each story. Null beats leave room for the text.
function createReadingAudio(onStateChange) {
 const scores = [
  [[50,46,48,45],[69,null,65,64,null,62,65,null]],
  [[50,55,47,45],[66,69,null,73,71,null,69,64]],
  [[45,41,48,43],[64,null,null,67,62,null,59,null]]
 ];
 let musicChannel, effectsChannel;
 let context, bus, noise, timer, position = 0, scene, heard, story;
 // Keep music and location beds independent of dialogue advances.
 const buffers=new Map(), layers=new Map();
 function layer(slot,file,volume) {
  const old=layers.get(slot);
  if (old?.file===file) return;
  if (old) {
   layers.delete(slot);
   if(old.source) {
    old.gain.gain.setTargetAtTime(0,context.currentTime,0.09);
    old.source.stop(context.currentTime+0.45);
   }
  }
  if (!file) return;
  const entry={file};
  layers.set(slot,entry);
  if (!buffers.has(file)) buffers.set(file,fetch('assets/audio/'+file+'.wav')
   .then(response=>{if(!response.ok) throw Error(file); return response.arrayBuffer()})
   .then(bytes=>context.decodeAudioData(bytes))
   .catch(error=>{buffers.delete(file);throw error}));
  buffers.get(file).then(buffer=>{
   if(layers.get(slot)!==entry) return;
   const source=context.createBufferSource(), gain=context.createGain();
   Object.assign(entry,{source,gain});
   source.buffer=buffer; source.loop=true;
   gain.gain.value=0;
   gain.gain.setTargetAtTime(volume,context.currentTime,0.15);
   source.connect(gain).connect(slot==='music'?musicChannel:effectsChannel);
   source.onended=()=>{source.disconnect();gain.disconnect()};
   source.start();
  }).catch(()=>{if(layers.get(slot)===entry) layers.delete(slot)});
 }
 function prepare() {
  const Engine = window.AudioContext || window.webkitAudioContext;
  if (!Engine) return;
  if (!context) {
   context = new Engine();
   context.onstatechange = onStateChange;
   noise = context.createBuffer(1,context.sampleRate,context.sampleRate);
   const samples = noise.getChannelData(0);
   for (let i=0;i<samples.length;i++) samples[i]=Math.random()*2-1;
  }
  if (context.state !== 'running') context.resume().catch(()=>{});
 }
 function voice(source, output, at, duration, level, attack, channel) {
  const gain = context.createGain();
  gain.gain.setValueAtTime(0.00001,at);
  gain.gain.exponentialRampToValueAtTime(level,at+attack);
  gain.gain.exponentialRampToValueAtTime(0.00001,at+duration);
  output.connect(gain).connect(channel);
  source.onended=()=>{source.disconnect();output.disconnect();gain.disconnect()};
  source.start(at); source.stop(at+duration);
 }
 function note(pitch, at, duration, level, type='sine', channel=musicChannel) {
  const osc=context.createOscillator();
  osc.type=type;
  osc.frequency.value=440*Math.pow(2,(pitch-69)/12);
  voice(osc,osc,at,duration,level,type==='triangle'?0.025:0.12,channel);
 }
 function rustle(hz, at, duration, level, attack) {
  const source=context.createBufferSource(), filter=context.createBiquadFilter();
  source.buffer=noise; source.loop=true;
  filter.type='bandpass'; filter.frequency.value=hz; filter.Q.value=0.65;
  source.connect(filter); voice(source,filter,at,duration,level,attack,effectsChannel);
 }
 function tick() {
  const [roots,melody]=scores[scene.story], now=context.currentTime;
  const bar=Math.floor(position/4), beat=position%4;
  if (!beat) {
   const root=roots[bar%4];
   note(root,now,3.4,0.055); note(root+7,now+0.35,2.8,0.025);
   if (['summer-03','summer-06','summer-08'].includes(scene.bg))
    rustle(870,now,3.1,0.065,1.2);
   if (['summer-04','summer-07','city-01','city-02','city-07'].includes(scene.bg)) {
    rustle(240,now,3.6,0.095,0.8);
    rustle(1150,now+0.7,1.9,0.024,0.5);
   }
  }
  const pitch=melody[(position+Math.floor(bar/4)*2)%8];
  if (pitch!=null) note(pitch,now,scene.story===1?1.45:2.1,0.047,scene.story===1?'triangle':'sine');
  position=(position+1)%32;
 }
 function stop() {
  layer('music',null); layer('place',null);
  clearInterval(timer); timer=null;
  if (!bus) return;
  const old=bus; bus=null;
  old.gain.setTargetAtTime(0,context.currentTime,0.025);
  setTimeout(()=>old.disconnect(),160);
 }
 function play(next,musicLevel,effectsLevel) {
  scene=next;
  if (!context || !scene || context.state!=='running') return;
  if (!bus || story!==scene.story) {
   stop(); story=scene.story; position=0;
   bus=context.createGain(); bus.connect(context.destination);
   musicChannel=context.createGain(); musicChannel.connect(bus);
   effectsChannel=context.createGain(); effectsChannel.connect(bus);
   musicChannel.gain.value=musicLevel;
   effectsChannel.gain.value=effectsLevel;
   if(story!==1) { tick(); timer=setInterval(tick,1150); }
  }
  musicChannel.gain.setTargetAtTime(musicLevel,context.currentTime,0.012);
  effectsChannel.gain.setTargetAtTime(effectsLevel,context.currentTime,0.012);
  if(story===1) {
   layer('music','riviera',0.32);
   const market=scene.bg==='summer-04' || scene.bg==='summer-07';
   const coast=['summer-03','summer-06','summer-08'].includes(scene.bg);
   layer('place',market?'mercato':coast?'shore':null,market?1.5:1.7);
  }
  if (heard===scene.key) return;
  heard=scene.key;
  const now=context.currentTime;
  if (scene.text.includes('катятся аплодисменты')) {
   for(let i=0;i<66;i++) rustle(900+Math.random()*1700,now+i*0.034+Math.random()*0.03,0.085,(1-i/80)*0.17,0.004);
  }
  if (scene.text.includes('звонит колокол')) {
   note(76,now,2.6,0.085,'sine',effectsChannel); note(88,now,1.55,0.03,'sine',effectsChannel);
  }
 }
 return {prepare,play,stop};
}

;
/* Scene text stays in episodes.js; only explicitly directed passages get a speaker. */
const legacyReadingFrames= stories.map((story,si)=>story.scenes.map((scene,sc)=>{
 const frames=[];
 function add(text,cue){text=text.trim();if(!text)return;if(cue){text=text.replace(/[,;:]$/u,'.');if(!/[.!?…]$/u.test(text))text+='.';}
  // Narration is split at sentence boundaries into comfortable reading cards.
  if(!cue&&text.length>380){const sentences=text.match(/[^.!?…]+[.!?…]+[»”]?|[^.!?…]+$/g)||[text];let chunk='';for(const sentence of sentences){if(chunk.length+sentence.length>380&&chunk){frames.push({text:chunk.trim()});chunk=''}chunk+=sentence}if(chunk.trim())frames.push({text:chunk.trim()});}
  else frames.push({...cue,text});
 }
 scene[1].split('\n').forEach((text,p)=>{
  const cue=dialogueDirection[si][sc][p];
  if(!cue){add(text);return}
  if(text.startsWith('— ')){
   const parts=text.slice(2).split(' — ');
   add(parts[0],cue);
   if(parts.length>1)add(parts[1].charAt(0).toUpperCase()+parts[1].slice(1));
   if(parts.length>2)add(parts.slice(2).join(' — '),cue);
  }else{const open=text.indexOf('«'),close=text.lastIndexOf('»');
   if(open>=0&&close>open){add(text.slice(0,open));add(text.slice(open+1,close),cue);const tail=text.slice(close+1).replace(/^[,.]?\s*—\s*/,'');if(tail.trim()!=='.')add(tail)}else add(text,cue);
  }
 });return frames;
}));
// Preserve old frame offsets while presenting shorter cards in the new layout.
function compactFrame(frame){
 const parts=frame.text.match(/[^.!?…]+[.!?…]+[»”]?|[^.!?…]+$/g)||[frame.text];
 const chunks=[];let chunk='';
 function push(){if(chunk.trim())chunks.push({...frame,text:chunk.trim()});chunk=''}
 for(const part of parts){
  if(chunk.length+part.length>180)push();
  if(part.trim().length>210){for(const word of part.trim().split(/\s+/)){if(chunk.length+word.length+1>180)push();chunk+=(chunk?' ':'')+word;}push();}
  else chunk+=part;
 }
 push();return chunks;
}
const readingFrames=legacyReadingFrames.map(story=>story.map(frames=>frames.flatMap((frame,legacyBeat)=>compactFrame(frame).map(part=>({...part,legacyBeat})))));
// Retain a reader's position when descriptive openings are added to this edition.
const summerRun=state.runs[1];
if(typeof summerOriginalScenes!=='undefined'&&summerRun&&!summerRun.summerEdition){
 const frames=readingFrames[1]?.[summerRun.step];
 const firstOriginal=summerOriginalScenes[summerRun.step]?.[1].split('\n')[0];
 if(frames&&firstOriginal){const offset=frames.findIndex(frame=>firstOriginal.startsWith(frame.text));if(offset>=0)summerRun.beat=offset+(Number.isInteger(summerRun.beat)?summerRun.beat:0);}
 summerRun.summerEdition=2;summerRun.readerVersion=3;
}
for(const [id,run] of Object.entries(state.runs)){
 if(run.readerVersion===3)continue;
 const frames=readingFrames[id]?.[run.step];
 if(frames)run.beat=Math.max(0,frames.findIndex(frame=>frame.legacyBeat===(run.beat||0)));
 run.readerVersion=3;
}
const reader=document.querySelector('#reader');
reader.classList.add('visual-reader');
ReaderViews.readerStage(reader);
// A cue names the exact reading card, including cards introduced by a choice.
const summerProps = [
 ['portrait', 'Плёночный отпечаток Луки со смеющейся женщиной', ['контактные отпечатки', 'берёшь снимок только после']],
 ['manuscript', 'Первые страницы романа с пометкой подруги', ['Внутри машинопись первых страниц', 'На полях её почерк']],
 ['market', 'Героиня смеётся на рынке', ['К вечеру Лука приносит ещё влажный отпечаток. На снимке ты не стараешься', 'открываешь фотографию с рынка']],
 ['vendor', 'Продавщица с лишним лимоном', ['показывает снимок продавщицы']],
 ['poster', 'Афиша фильма «Комната для моря»', ['Под фотографией название нового фильма']],
 ['pass', 'Пропуск Луки на показ', ['Он кладёт на стол пропуск']],
 ['ticket', 'Билет на премьеру в первый ряд', ['Билет приносят из кассы']],
 ['contract', 'Договор уступки прав с подписью', ['На первой странице договор уступки прав', 'Ты придвигаешь папку к лампе', 'Элена прислала копию документа']],
 ['notebook', 'Страница блокнота Марты с кофейным следом', ['присылает снимок страницы из своего блокнота']]
];
const storyProp = document.createElement('img');
storyProp.className = 'story-prop';
storyProp.hidden = true;
reader.querySelector('.vn-dialogue').before(storyProp);

function showStoryProp(text) {
 const prop = summerProps.find(([, , cues]) => cues.some(cue => text.includes(cue)));
 storyProp.hidden = !prop;
 storyProp.parentElement.classList.toggle('has-prop', Boolean(prop));
 if (!prop) return;
 const [id, description] = prop;
 storyProp.alt = description;
 if (storyProp.dataset.id !== id) {
  storyProp.dataset.id = id;
  storyProp.src = 'assets/story-props/' + id + '.webp';
 }
}
const relationshipNotice=document.createElement('div');
relationshipNotice.className='relationship-notice';
relationshipNotice.setAttribute('role','status');
reader.append(relationshipNotice);
let relationshipTimer;
function clearRelationshipNotice(){
 clearTimeout(relationshipTimer);
 relationshipNotice.textContent='';
}
function showRelationshipNotice(person,delta){
 clearRelationshipNotice();
 const names={sasha:'Сашей',kirill:'Карло',marta:'Мартой'};
 relationshipNotice.dataset.change=delta>0?'gain':'loss';
 relationshipNotice.textContent='Ваши отношения с '+names[person]+(delta>0?' улучшились':' ухудшились');
 relationshipTimer=setTimeout(clearRelationshipNotice,3600);
}
reader.addEventListener('close',clearRelationshipNotice);
const readingMenu=document.createElement('dialog');readingMenu.id='reading-menu';readingMenu.setAttribute('aria-label','Меню истории');
ReaderViews.readingMenu(readingMenu);
document.body.append(readingMenu);
const preferences = state.readingPreferences ||= {sound:true, large:false};
const soundtrack = createReadingAudio(syncReadingSound);
let audioScene;
const largeSwitch = $('#reading-large');
function bindVolume(id, fallback) {
 const slider = $('#reading-' + id);
 const key = id + 'Volume';
 if (!Number.isFinite(preferences[key])) preferences[key] = fallback;
 slider.value = preferences[key];
 function update() {
  preferences[key] = slider.valueAsNumber;
  slider.setAttribute('aria-valuetext', slider.value + '%');
 }
 update();
 slider.oninput = () => {
  update();
  save();
  if (preferences.musicVolume || preferences.soundVolume) unlockReadingSound();
  else syncReadingSound();
 };
}
bindVolume('sound', preferences.sound === false ? 0 : 30);
bindVolume('music', (preferences.music ?? preferences.sound) === false ? 0 : 20);
largeSwitch.checked = preferences.large;
reader.classList.toggle('large-type', preferences.large);
function syncReadingSound(){
 if ((!preferences.musicVolume && !preferences.soundVolume) || !reader.open || document.hidden) { soundtrack.stop(); return; }
 soundtrack.play(audioScene, preferences.musicVolume / 100, preferences.soundVolume / 100);
}
function unlockReadingSound(){
 if ((!preferences.musicVolume && !preferences.soundVolume) || !reader.open) return;
 soundtrack.prepare();
 syncReadingSound();
}
document.addEventListener('click',unlockReadingSound);
document.addEventListener('keyup',unlockReadingSound);
largeSwitch.onchange = () => {
 preferences.large = largeSwitch.checked;
 reader.classList.toggle('large-type', preferences.large);
 save();
};
new MutationObserver(syncReadingSound).observe(reader,{attributes:true,attributeFilter:['open']});
document.addEventListener('visibilitychange',syncReadingSound);
window.addEventListener('pagehide',()=>soundtrack.stop());
window.addEventListener('pageshow',syncReadingSound);
function openReadingMenu(){
 if(readingMenu.open)return;
 const run=state.runs[active];
 $('#menu-story').textContent=stories[active].title;
 $('#menu-episode').textContent=`Сезон ${Math.floor((run.episode||0)/10)+1} · Серия ${(run.episode||0)%10+1} · ${currentSummerEpisode().title}`;
 readingMenu.showModal();
}
$('#vn-menu-toggle').onclick=openReadingMenu;
$('#vn-resume').onclick=()=>readingMenu.close();
$('#vn-reset').onclick=restart;
$('#vn-home').onclick=()=>{readingMenu.close();closeReader()};
readingMenu.addEventListener('close',()=>{if(reader.open)$('.vn-stage').focus({preventScroll:true})});
reader.addEventListener('cancel',event=>{event.preventDefault();openReadingMenu()});
reader.addEventListener('close',()=>{if(readingMenu.open)readingMenu.close()});
// Reserve actual text height so mobile portraits never sit behind the copy.
const dialogueObserver=new ResizeObserver(entries=>{
 const height=entries[0].borderBoxSize?.[0]?.blockSize||entries[0].target.getBoundingClientRect().height;
 reader.style.setProperty('--dialogue-height',`${Math.ceil(height)}px`);
});
dialogueObserver.observe($('.vn-dialogue'));
function atlas(el,file,cell){el.style.backgroundSize=cell==null?'cover':'300% 300%';el.style.backgroundImage=`url("${file}")`;el.style.backgroundPosition=cell==null?'center':`${cell%3*50}% ${Math.floor(cell/3)*50}%`;}
let characterRequest=0;
let portraitKey="";
function renderReadingScene(){
 const story=stories[active],run=state.runs[active],finished=run.step>=(typeof readingEnd==='function'?readingEnd():story.scenes.length);
 const sceneIndex=Math.min(run.step,(typeof readingEnd==='function'?readingEnd():story.scenes.length)-1),direction=visualAssets.scenes.find(s=>s.story===active&&s.scene===sceneIndex);
 const bg=visualAssets.backgrounds.find(b=>b.id===direction.background);
 const backdrop=$('.vn-background');atlas(backdrop,bg.file,bg.cell);backdrop.style.aspectRatio=`${bg.width}/${bg.height}`;
 // A local cover remains underneath if a location has not been cached yet.
 $('.vn-stage').style.backgroundImage=`url("${imageUrl(story)}")`;
 const frames=run.pendingChoice?summerBranchFrames(run):finished?readingFrames[active][sceneIndex]:sceneFramesForRun(run);run.beat=finished?0:Math.max(0,Math.min(Number.isInteger(run.beat)?run.beat:0,frames.length-1));
 const frame=finished?{text:'Продолжение следует.'}:frames[run.beat];
 if(active===1&&!finished)applySceneRelationship(run,frame);
 if(!finished)offerFitting(run,frame);
 audioScene=finished?null:{story:active,bg:bg.id,text:frame.text,key:[active,run.step,run.pendingChoice,run.beat].join('/')};
 if (finished) soundtrack.stop(); else syncReadingSound();
 const c=visualAssets.characters.find(c=>c.id===(frame.figure||frame.speaker)),portrait=$('#vn-character');
 const request=++characterRequest;
 $('.vn-stage').classList.toggle('has-speaker',!!c);
 $('.vn-stage').classList.toggle('heroine-on-left',c?.id===protagonistIds[active]);
 if(!c){portraitKey='';portrait.classList.remove('is-visible');portrait.hidden=true;portrait.dataset.speaker='';}
 if(c){
  const emotion=visualAssets.emotions.find(e=>e.id===frame.emotion)||visualAssets.emotions[0];
  const costume=frame.costume || direction.costumes?.[c.id];
  const file=dialogueFigure(active,c.id,costume,run,emotion.id),nextKey=c.id;
  if(portraitKey!==nextKey){
   portrait.hidden=true;
   portrait.classList.remove('is-visible');
  }
  const img=new Image();img.onload=()=>{if(request!==characterRequest)return;
   img.className='reading-figure';img.alt='';portrait.replaceChildren(img);
   portrait.style.backgroundImage='none';portrait.style.aspectRatio='auto';
   portrait.setAttribute('aria-label',`${characterName(c)}: ${emotion.label}`);portrait.dataset.speaker=c.id;portrait.dataset.emotion=emotion.id;portrait.hidden=false;portraitKey=nextKey;requestAnimationFrame(()=>requestAnimationFrame(()=>{if(request===characterRequest)portrait.classList.add('is-visible')}));};img.src=file;
 }
 $('.vn-speaker').hidden=!c||!frame.speaker;$('#vn-name').textContent=c?characterName(c):'';
 showStoryProp(active === 1 && !finished ? frame.text : '');
 $('#story-text').textContent=personalizedText(frame.text);$('#vn-live').scrollTop=0;
 const last=run.beat===frames.length-1;
 ReaderViews.choices($('#choices'), !finished && last && !run.pendingChoice
   ? story.scenes[sceneIndex][2].map((choice,i) => choiceLabel(personalizedText(choice[0]),active,sceneIndex,i)) : []);
 run.readerVersion=3;if(active===1)run.summerEdition=2;save();
 if(reader.open&&!readingMenu.open&&!reader.contains(document.activeElement))$('.vn-stage').focus({preventScroll:true});
}
function advanceReading(){
 if(!reader.open||readingMenu.open)return;
 const run=state.runs[active];
 if(run.step>=(typeof readingEnd==='function'?readingEnd():stories[active].scenes.length))return;
 if(run.pendingChoice){if(run.beat<summerBranchFrames(run).length-1){run.beat++;}else{run.pendingChoice=false;run.step++;recordFinishedEpisode();run.beat=0;}save();showScene();return;}
 if(run.beat<sceneFramesForRun(run).length-1){run.beat++;showScene();}
}
const readingStage=$('.vn-stage');
let pressOrigin=null,dragged=false;
readingStage.addEventListener('pointerdown',event=>{pressOrigin={x:event.clientX,y:event.clientY};dragged=false});
readingStage.addEventListener('pointermove',event=>{if(pressOrigin&&Math.hypot(event.clientX-pressOrigin.x,event.clientY-pressOrigin.y)>10)dragged=true});
readingStage.addEventListener('pointercancel',()=>{dragged=true;pressOrigin=null});
readingStage.addEventListener('click',event=>{
 if(event.target.closest('button,a,input,select,textarea')||dragged||window.getSelection()?.toString())return;
 if(event.button!==0)return;
 advanceReading();
});
readingStage.addEventListener('keydown',event=>{
 if(event.target.closest('button,a,input,select,textarea')||event.altKey||event.ctrlKey||event.metaKey||event.repeat)return;
 if([' ','Enter','ArrowRight'].includes(event.key)){event.preventDefault();advanceReading()}
});

function sceneFramesForRun(run){
 const base=active===1?summerSceneFrames(run):readingFrames[active][run.step];
 return typeof continuationFrames==='function'?continuationFrames(active,run,base):base;
}

;
/* Explicit consequences remain in the save: no stat threshold silently substitutes a decision. */
const summerConsequences=[
[[['Ты берёшь трубку. Неудобно настаивать, когда собеседница так расстроена, но ещё неудобнее начинать отпуск с отказа от собственных желаний.'],['Я понимаю, что город занят. Всё-таки позвоните, пожалуйста, ещё кому-нибудь.','summer-heroine'],['Бьянки перезванивает через четверть часа: свободна только комната без окна над баром. Ты благодаришь за попытку и отказываешься. Теперь остаться здесь — твоё решение.'],['Если передумаешь завтра, я помогу с чемоданом. Без обид.','summer-sasha']], [['Кофе оказывается крепким и чуть горьким. Лука подвигает сахарницу, но не ставит чашку тебе в руки: оставляет выбрать самой.'],['Давай сначала посмотрим комнаты. Кофе ещё не означает, что я согласилась.','summer-heroine'],['Договорились. Никаких обязательств мелким шрифтом.','summer-sasha']]],
[[['Ты проверяешь замок дважды. Ключ туго поворачивается, зато щелчок получается уверенным.'],['Мне важно иногда закрыть дверь и ни на что не отвечать.','summer-heroine'],['Тогда я буду оставлять записки. На них тоже можно не отвечать.','summer-sasha']], [['Утро тебе, вечер мне? Или это уже государственная граница?','summer-sasha'],['Лучше два стула. И право молчать на обоих.','summer-heroine'],['Вы переносите второй стул к перилам. Его ножка царапает плитку; впервые в этой квартире появляется звук вещи, которую вы сделали вместе.']]],
[[['О моей работе пока не надо. Но про твою мне, возможно, интересно.','summer-heroine'],['Возможно — уже неплохое начало. Только учти: я могу полчаса говорить об одном пятне света.','summer-sasha']], [['Спасибо, что не спрашиваешь. Обычно после этой фразы начинают спрашивать осторожнее.','summer-heroine'],['Я могу просто помыть чашки. Это у меня лучше получается, чем осторожность.','summer-sasha'],['Он встаёт к раковине. Ты остаёшься рядом и вытираешь тарелки: разговор закончился, а неловкости почему-то нет.']]],
[[['Плёнка заканчивается. Мне полезно помнить, что не всё можно переснять.','summer-sasha'],['А если самое важное случится на тридцать седьмом кадре?','summer-heroine'],['Тогда придётся запомнить. Я иногда забываю, что это тоже разрешено.','summer-sasha']], [['Ты раскладываешь отпечатки в другом порядке: сначала пустые стулья, потом руки старухи, потом её смех.'],['Так она не просто смешная. У неё будто был целый день до этой минуты.','summer-heroine'],['Лука долго смотрит на стол, затем записывает твой порядок на обороте конверта.'],['Оставим так. Ты увидела то, что я пропустил.','summer-sasha']]],
[[['Только сначала мне. И никуда не отдавать в газету.','summer-heroine'],['Сначала тебе. Проявлю плёнку в лавке у пристани, там за шторой есть тёмная комната.','summer-sasha'],['Ты ждёшь команды улыбнуться. Вместо неё Лука спрашивает, что продавец сказал про помидоры, и щёлкает затвором, когда ты начинаешь смеяться.'],['К вечеру Лука приносит ещё влажный отпечаток. На снимке ты не стараешься казаться удобной. Волосы растрепал ветер, глаза чуть прищурены; ты узнаёшь себя и неожиданно не хочешь ничего исправлять.'],['Мне нравится. Правда нравится. Можно мне его оставить?','summer-heroine'],['Он дарит тебе отпечаток. Впервые за долгое время слово «красивая» возникает раньше привычного списка недостатков.']], [['Сегодня не хочу. Давай лучше найдём что-нибудь, что понравится нам обоим.','summer-heroine'],['Лука сразу опускает камеру. Вы выбираете прилавок с лимонами; ты замечаешь руку продавщицы, поправляющую бумажный пакет, и просишь подождать.'],['Вот теперь.','summer-heroine'],['Он делает кадр в тот миг, когда она кладёт лишний лимон сверху. Этот маленький сговор остаётся вашим первым совместным снимком.']]],
[[['Ты раскрываешь рукопись и вычёркиваешь из первой строки одно лишнее слово. Потом вписываешь его над строкой. Такая крошечная работа — и всё же это уже не закрытая папка.'],['На отдельном листе ты записываешь дату первой версии. Пока не знаешь зачем; просто хочешь, чтобы у этих страниц снова появилось время.']], [['Ты прижимаешь страницы стаканом, чтобы их не унесло сквозняком. Сегодня не нужно превращать возвращение к себе в ещё одно задание.'],['Из коридора доносится стук. Ты накрываешь рукопись чистым листом и идёшь открывать: оставить её на виду пока можешь только для себя.']]],
[[['Я редактирую книги. Иногда люди благодарят редактора в конце. Иногда забывают, что он вообще был.','summer-heroine'],['А ты хочешь быть в конце?','summer-sasha'],['Я хочу однажды быть на обложке. С собственной книгой.','summer-heroine'],['Лука не просит прислать рукопись и не обещает знакомства в издательстве. Он только убирает со стола газету, словно твоя фраза заслуживает всего его внимания.']], [['Момент, когда человек перестаёт следить за лицом. Не потому, что я его перехитрил. Потому, что больше не ждёт подвоха.','summer-sasha'],['Ты долго молчишь, проводя пальцем по неровному краю стакана. Свою историю сегодня рассказывать не хочется — и впервые это не кажется провалом близости.']]],
[[['Ты прижимаешь блокнот к стене под афишей. Переписываешь название фильма и время показа. На фамилии Карло ломается грифель. Лука молча протягивает тебе свой карандаш.'],['Лука заслоняет тебя от потока прохожих. У вас появляется точный адрес и время, а у страха — первая вещь, которую можно сделать.']], [['Отведи меня отсюда. Только не спрашивай пока.','summer-heroine'],['У воды он покупает бутылку и откручивает тугую крышку. Ты считаешь белые лодки, пока сердце перестаёт биться где-то в горле.'],['Когда захочешь, вернёмся к афише. Она никуда не денется.','summer-sasha']]],
[[['Ты вкладываешь листы копирки в картонную папку. Даты, письма, вложения: маленькие твёрдые предметы на месте огромного бесформенного «мне не поверят».'],['Лука спрашивает, куда положить копирку, и отходит. За пишущей машинкой остаёшься ты.']], [['Побудь здесь. Я сейчас не могу ещё и рассказывать всё правильно.','summer-heroine'],['Не нужно правильно. И рассказывать не нужно.','summer-sasha'],['Он приносит хлеб и воду. Через некоторое время ты сама открываешь архив: тишина рядом с ним оказывается поддержкой, а не ожиданием отчёта.']]],
[[['Ты видел моё имя в документах раньше?','summer-heroine'],['В списке гостей — нет. Фамилию Карло в заказе видел. Я должен был сказать об этом, как только ты показала афишу.','summer-sasha'],['Ответ неприятен именно тем, что в нём нет удобного оправдания. Ты кладёшь пропуск на стол и просишь больше ничего не скрывать из желания тебя поберечь.']], [['Мне нужно побыть одной. Не решай за меня, что я должна сейчас понять.','summer-heroine'],['Он оставляет пропуск на столе и выходит на улицу. Впервые за день ты слышишь квартиру без чужих шагов. Злость ещё здесь, но теперь ей есть место.']]],
[[['Не проси меня поверить тебе только потому, что ты хорошо со мной обращаешься.','summer-heroine'],['Не буду. Я могу рассказать, что знаю о показе. А дальше ты решишь сама.','summer-sasha'],['Он вырывает из блокнота расписание съёмок и приписывает на полях имя распорядителя. Ты складываешь листок вчетверо и убираешь в сумку.']], [['Встреть меня у выхода. Не знаю, какой я оттуда выйду.','summer-heroine'],['У боковой лестницы. Даже если захочешь молчать всю дорогу.','summer-sasha'],['Вы уточняете место — фонарь возле закрытого киоска. Тебе становится легче от этой почти смешной конкретности.']]],
[[['Сегодня никаких случайных кадров. Даже если будет красивый свет.','summer-heroine'],['Я услышал.','summer-sasha'],['Он убирает камеру в сумку ещё на лестнице. Это занимает секунду; тебе важна именно эта секунда, в которой просьба превращается в действие.']], [['После показа пойдём пешком? Не хочу снова возвращаться одна в гостиничную тишину.','summer-heroine'],['Пойдём. По длинной дороге, если короткая не подойдёт.','summer-sasha'],['Ты ловишь себя на слове «домой». Пока оно означает только чужую квартиру, два стула и чашку, которую уже узнаёшь на полке.']]],
[[['Ты просишь продюсера прислать копию документа и срисовываешь в программку росчерк под твоей фамилией.'],['Это не моя подпись. Я хочу обсудить документ после показа — с вами, а не в коридоре с Карло.','summer-heroine'],['Женщина перестаёт листать папку и записывает твой адрес. В записной книжке остаётся не только угроза чужого разговора, но и назначенная встреча.']], [['Ты пишешь на обороте билета без восклицательного знака. «Теперь разговор будет на моих условиях. Здесь, при продюсере. После фильма».'],['Билетёр уходит с твоей запиской. Ты расправляешь программку на коленях. В этот раз ждать придётся ему.']]]
];
function summerBranchFrames(run){return consequencesFor(active)[run.step][run.decisions[run.step]].flatMap(([text,speaker])=>compactFrame({text,...(speaker?{speaker}: {})}));}
function chooseSummer(index){const r=state.runs[active];if(r.pendingChoice)return;const choice=stories[active].scenes[r.step][2][index];if(!choice)return;r.decisions??={};r.decisions[r.step]=index;r[choice[1]]++;r.pendingChoice=true;r.beat=0;save();showScene();}
// Later callbacks are composed per save without mutating the shared script.
function summerSceneFrames(run){const base=readingFrames[1][run.step],d=run.decisions||{};let extra=[];
 if(run.step===3)extra=[['На кухонном столе между персиками лежит тяжёлая камера. Ты передвигаешь хлебницу, стараясь не задеть ремень.'],['Она работает или это для красоты?','summer-heroine'],['Работает. Для красоты здесь, кажется, только я. И то до первого заказа.','summer-sasha'],['Ты улыбаешься. Он снимает крышку с объектива и подносит камеру к окну, но не направляет на тебя.'],['Ты фотограф?','summer-heroine'],['Да. На фестивале снимаю для агентства. А по утрам хожу по городу без задания — чтобы не забывать, зачем вообще начал.','summer-sasha'],['Он показывает потёртое место на ремне. Его зашивали разными нитками: чёрной, серой и однажды, видимо от отчаяния, красной.'],['Первую камеру купил с рук. Потом три месяца снимал один двор. Думал, надо уехать куда-нибудь далеко, чтобы началось интересное.','summer-sasha'],['А оказалось?','summer-heroine'],['Надо было познакомиться с людьми во дворе.','summer-sasha']];
 if(run.step===6&&d[4]===0)extra=[['Перед ужином ты достаёшь из бумажника фотографию с рынка. Лука замечает отпечаток, но не заглядывает через плечо.'],['Я её с собой ношу. А на паспорте карточку промокашкой закрыла, лишь бы не видеть.','summer-heroine'],['Тогда пусть побудет. Ей там хорошо.','summer-sasha']];
 if(run.step===6&&d[4]===1)extra=[['На балконе Лука показывает снимок продавщицы с лишним лимоном.'],['Выбрал твой кадр. Можно подписать: «Увидела ты, кнопку нажал я»?','summer-sasha'],['Лучше без подписи. Мы и так знаем.','summer-heroine']];
 if(run.step===8&&d[6]===0)extra=[['Вчера за столом ты сказала, что хочешь увидеть своё имя на обложке. Сейчас Лука смотрит на тебя, и тебе не приходится объяснять, что украли не просто текст.']];
 if(run.step===8&&d[6]===1)extra=[['Ты ещё не рассказывала Луке о рукописи. Сейчас слова приходится подбирать заново.'],['Я написала книгу. Никому здесь не говорила. Это её название на афише.','summer-heroine'],['Он садится рядом, оставляя между вами место для сумки. Не торопит, пока ты решаешь, с чего начать.']];
 if(run.step===11&&d[4]===0)extra=[['Перед зеркалом ты прислоняешь к раме портрет с рынка. Там нет платья, причёски и нужного выражения лица. И всё-таки та женщина нравится тебе. Сегодня ты одеваешься для неё.']];
 if(run.step===12&&d[11]===0)extra=[['У входа Лука опускает камеру, когда ты проходишь мимо. Твоё лицо не окажется среди фестивальных кадров — об этом вы уже договорились.']];
 if(run.step===12&&d[11]===1)extra=[['Перед входом капельдинер передаёт записку от Луки: «У боковой лестницы. Обратную дорогу помню». Ты прячешь записку за ленту шляпы.']];
 return [...extra.flatMap(([text,speaker])=>compactFrame({text,...(speaker?{speaker}: {})})),...base];}

readingFrames[1][3]=readingFrames[1][3].filter(f=>!f.text.startsWith('Лука оказывается фотографом.')&&!f.text.startsWith('Это выясняется само собой:'));

// Each entry names the person affected by a particular dialogue branch.
const dialogueRelationships={
 1:[null,['sasha',2]], 2:[null,['sasha',2]], 3:[null,['sasha',2]],
 6:[['sasha',2],null], 10:[null,['sasha',2]], 11:[null,['sasha',2]],
 15:[null,['kirill',-2]], 16:[['sasha',2],null],
 25:[null,['marta',2]], 29:[['marta',2],null]
};
function applySceneRelationship(run,frame){
 let effect;
 let source;
 if(frame.seenLook){
  run.seenLooks??={};
  if(run.seenLooks[run.step])return;
  run.seenLooks[run.step]=frame.seenLook;
  if(['couture','coral'].includes(frame.seenLook))effect=['sasha',1];
  source='outfit';
 }else if(run.pendingChoice && run.beat===0){
  effect=dialogueRelationships[run.step]?.[run.decisions[run.step]];
  source='dialogue';
 }
 if(!effect)return;
 const key=run.step+'-'+source;
 run.relationshipEvents??={};
 if(run.relationshipEvents[key])return;
 const [person,delta]=effect;
 run.relationshipEvents[key]={person,delta};
 run.relationships??={};
 run.relationships[person]=(run.relationships[person]||0)+delta;
 showRelationshipNotice(person,delta);
}
function rewindRelationships(run,start){
 for(const [key,{person,delta}] of Object.entries(run.relationshipEvents||{})){
  if(parseInt(key,10)<start)continue;
  run.relationships[person]-=delta;
  delete run.relationshipEvents[key];
 }
 for(const step of Object.keys(run.seenLooks||{}))if(Number(step)>=start)delete run.seenLooks[step];
}

;
/* Each scene is authored as directed beats; choices always have an immediate reply. */
const summerEpisodes=[{title:'Комната с балконом',start:0,end:8},{title:'Своим именем',start:8,end:13},{title:'После титров',start:13,end:23},{title:'Обратный адрес',start:23,end:33}];
if (!state.summerSplitEdition) {
 const run = state.runs[1];
 if (run) {
  if (run.episode) run.episode++;
  else if (run.step >= 8) {
   run.episode = 1;
   run.episodeBaseline = {trust:0, truth:0, boundary:0};
   for (let step=0; step<8; step++) {
    const stat = stories[1].scenes[step][2][run.decisions?.[step]]?.[1];
    if (stat) run.episodeBaseline[stat]++;
   }
  }
 }
 state.summerSplitEdition = true;
 save();
}
function activeEpisodes(){return episodesFor(active)}
function currentSummerEpisode(){const episodes=activeEpisodes();return episodes[Math.min(episodes.length-1,state.runs[active]?.episode||0)]}
function readingEnd(){return currentSummerEpisode().end}
const N=text=>({text}),S=text=>({text,speaker:'summer-sasha'}),H=text=>({text,speaker:'summer-heroine'}),K=text=>({text,speaker:'summer-kirill'}),P=text=>({text,speaker:'summer-producer'});
const sequelScenes=[
['Когда загорается свет',12,[
N('Свет включают не сразу. По залу ещё катятся аплодисменты, и в этой темноте тебе удаётся несколько секунд оставаться никем: не бывшей Карло, не автором без имени, не женщиной с папкой на коленях. Просто человеком, которому больно.'),
N('Потом загораются боковые лампы. На полу становятся видны смятый билет и блёстка, оторвавшаяся от чьего-то платья. Эти мелочи почему-то успокаивают: мир не превратился целиком в его фильм. В нём осталось место вещам, которым всё равно, кто сегодня стоит на сцене.'),
P('Давайте выйдем последними. Здесь сейчас будут фотографировать.'),H('Я не хочу прятаться.'),P('Я предлагаю поговорить без камер. Решать вам.'),
N('Продюсер не тянется за папкой. Ты замечаешь это только сейчас: все сорок минут она оставляла документ у тебя. На обложке отпечатался влажный след твоей ладони. Ты разглаживаешь картон, хотя от этого ничего не становится аккуратнее.')],
[['Попросить назвать её имя и остаться рядом.',summerTrait.zest,[H('Я так и не спросила, как вас зовут.'),P('Элена.'),N('Ты повторяешь имя. Разговор впервые получает адресата — живую женщину, которая тоже ещё не знает, чем он закончится.')]],['Выйти первой с папкой в руках.',summerTrait.business,[H('Я подожду вас в фойе.'),N('Ты встаёшь до того, как успеваешь придумать уважительную причину. Никто не останавливает тебя. Оказывается, для выхода иногда достаточно подняться с кресла.')]]]],
['Пустое фойе',12,[
N('В фойе пахнет остывшим кофе и цветами, которые слишком долго стояли без воды. За стеклом уборщица медленно собирает бумажные лепестки. Ты выбираешь стол у окна: отсюда видна дверь, и не придётся вздрагивать от каждого шага за спиной.'),
P('Копию я пришлю. Мне нужно сверить, откуда пришёл экземпляр и кто работал с ним дальше.'),H('Вы сейчас мне верите?'),
N('Элена снимает очки. Под ними остаются две красные вмятины, и на мгновение она выглядит не продюсером, а уставшим человеком после очень длинного рабочего дня.'),P('Я вижу, что документы нужно проверить. Не хочу обещать вам то, чего пока не знаю.'),
N('Ответ не похож на поддержку, которую ты представляла. Но в нём нет и просьбы успокоиться ради чужого вечера. Ты придвигаешь папку к лампе. Подпись похожа на твою, если не знать, как ты на самом деле соединяешь последние две буквы.')],
[['Показать различие в подписи.',summerTrait.business,[H('Вот здесь я никогда не отрываю ручку.'),N('Элена отмечает страницу закладкой. Ты просишь сохранить подлинник письма: одной картинки недостаточно, чтобы понять, как он появился.')]],['Сначала попросить прислать всё письменно.',summerTrait.business,[H('Я боюсь завтра обнаружить, что запомнила разговор иначе. Напишите, пожалуйста, что вы готовы проверить.'),P('Хорошо. И вы напишите, с чем именно не согласны.')]]]],
['Привычный голос',12,[
N('Карло появляется в отражении раньше, чем в дверях. Ты узнаёшь манеру поправлять манжету — жест, который он делал перед трудным разговором ещё тогда, когда вам обоим казалось, что трудные разговоры сближают.'),
K('Я искал тебя. Можно на минуту?'),H('Говори здесь.'),
N('Он смотрит на Элену. Она не поднимается. Впервые пауза, которой Карло обычно освобождал себе пространство, остаётся просто паузой.'),
K('Я думал, ты рада, что история наконец живёт. Ты ведь сама говорила, что не хочешь заниматься переговорами.'),
N('Ты действительно это говорила. В ноябре, после трёх бессонных ночей, когда он принёс домой вино и сказал, что всё устроит. Но между «не хочу переговоров» и «можешь подписаться за меня» лежит расстояние, которое он сейчас пытается пройти одним предложением.'),
H('Я не соглашалась исчезнуть из своей книги.')],
[['Попросить объяснить происхождение письма.',summerTrait.business,[H('От кого ты получил документ с подписью? Мне нужен ответ, который можно проверить.'),K('Его переслали из редакции. Я найду письмо.'),N('Ты записываешь эти слова. Карло замечает движение ручки и впервые перестаёт говорить заученными фразами.')]],['Остановить разговор до получения копий.',summerTrait.business,[H('Сегодня я больше не буду объяснять, почему это важно. Пришли документы.'),N('Он открывает рот, но Элена повторяет твою просьбу. Ты забираешь сумку, не дожидаясь разрешения закончить.')]]]],
['У боковой лестницы',7,[
N('Снаружи прохладнее, чем ты ожидала. Днём каменные ступени удерживали жар, теперь они медленно отдают его ночи. У фонаря кружатся две бабочки. Рядом с закрытым киоском стоит Лука; камера убрана, ремень перекинут через плечо.'),
S('Пойдём?'),
N('Он не спрашивает, как всё прошло. Ты могла бы ответить одним словом, но подходящего слова нет. «Плохо» слишком мало, «нормально» слишком привычно. Вы идёте мимо афиш, и он подстраивается под твой шаг, хотя ты несколько раз меняешь темп.'),
N('На площади официанты складывают стулья. Один ножкой цепляется за другой, раздаётся резкий металлический звук, и ты вздрагиваешь. Лука останавливается одновременно с тобой. Это не спасение и не большой жест. Просто рядом есть человек, который заметил.')],
[['Рассказать про разговор с Карло.',summerTrait.voice,[H('Он сказал, что думал, будто я рада.'),S('А ты что ответила?'),H('Что не соглашалась исчезать.'),N('Ты слышишь собственную фразу ещё раз. Теперь она звучит не как удачный ответ ему, а как обещание себе.')]],['Попросить немного тишины.',summerTrait.zest,[H('Можно до дома без вопросов?'),S('Можно.'),N('На следующем повороте он показывает рукой короткую дорогу. Ты качаешь головой и выбираешь длинную. Он молча поворачивает вместе с тобой.')]]]],
['Кухня после полуночи',2,[
N('Дома ты долго не можешь снять серёжку. Застёжка цепляется за волосы, пальцы не слушаются. В конце концов ты садишься на табурет и смеёшься — коротко, сердито, почти со слезами. Вот где заканчивается твоя собранность: не перед Карло, а перед крошечным металлическим крючком.'),
S('Помочь или принести зеркало?'),H('Зеркало.'),
N('Он приносит маленькое круглое зеркало из ванной и ставит рядом чашку воды. Ты справляешься сама. Почему-то это важно, и хорошо, что тебе не пришлось объяснять.'),
N('На дверце буфета всё ещё висит чек с вашими правилами. Слова «не спрашивать о работе» слегка расплылись от влажного пальца. Ты проводишь по бумаге ногтем, не отрывая её. Правило выполнило свою задачу: здесь тебя не заставили говорить раньше, чем ты смогла.')],
[['Дополнить правило: спрашивать можно, отвечать — необязательно.',summerTrait.voice,[H('Кажется, это будет честнее.'),S('И для меня тоже?'),H('Для обоих.'),N('Он подаёт ручку. Вы впервые меняете договорённость вместе, а не проверяете, кто первым её нарушит.')]],['Оставить правило и рассказать только о сегодняшнем.',summerTrait.voice,[H('Я пока не готова открывать всё сразу.'),S('Тогда не будем.'),N('Ты рассказываешь о Элене, о папке, о лампе в фойе. Про ноябрь не говоришь. Сегодня достаточно сегодняшнего.')]]]],
['То, что помещается в чашке',2,[
N('Лука разогревает молоко в маленьком ковше. Оно едва не убегает, пока он ищет корицу, и вам приходится одновременно спасать плиту. Ты держишь ковш, он вытирает белую дорожку, оба смеётесь уже по-настоящему — слишком устало, чтобы смех был красивым.'),
H('У тебя все важные разговоры с кулинарной аварией?'),S('Это система. Если ничего не скажу, хотя бы будет что вспомнить.'),
N('Он ставит перед тобой чашку со сколотой ручкой. Ты обхватываешь её ладонями. В детстве таким теплом измеряли безопасность: если можно держать горячее и никуда не бежать, значит, самое страшное на сегодня прошло.'),
N('Но тебе не хочется делать из этого вечера обещание, которое Лука не давал. Он может быть добрым и всё-таки уехать. Ты можешь быть благодарной и всё-таки сердиться из-за его молчания об агентстве. Одно не отменяет другого.')],
[['Сказать, что рядом с ним стало легче.',summerTrait.zest,[H('Я всё ещё злюсь. Но сейчас мне легче.'),S('Спасибо, что сказала обе части.'),N('Он улыбается не сразу. Ты замечаешь, как осторожно он принимает хорошее, когда оно не отменяет плохого.')]],['Спросить о его работе завтра.',summerTrait.business,[H('Мне нужно понимать, где ты будешь и с кем работаешь.'),S('Утром портреты гостей. Потом свободен. Покажу расписание.'),N('Он кладёт ежедневник между вами. Ты смотришь только то, что спросила, и возвращаешь его.')]]]],
['Папка с датами',5,[
N('Ночью ты не открываешь роман. Вместо этого надписываешь картонную папку с сегодняшней датой. Кладёшь туда фотографии страниц, своё короткое описание разговора и письмо Элене. У каждой вещи появляется имя; от этого беспорядок не исчезает, но перестаёт заполнять всю комнату.'),
N('Самым трудным оказывается первое предложение. «Хочу уточнить» звучит так, будто ты ошиблась. «Требую объяснений» — будто пишешь не человеку, а воображаемой публике. Ты зачёркиваешь обе фразы и начинаешь с простого: «Сегодня я увидела документ с подписью, которую не ставила».'),
N('С балкона доносится скрип стула. Лука не ложится, но и не заглядывает. Между вами две комнаты и открытая дверь. Ты впервые понимаешь, что расстояние иногда не отделяет, а даёт возможность остаться рядом.')],
[['Приложить датированные черновики.',summerTrait.business,[N('Ты выбираешь две ранние версии, сохраняешь оригиналы отдельно и кратко объясняешь, чем они отличаются. Письмо становится длиннее, зато в нём меньше необходимости доказывать всё одним голосом.')]],['Отправить короткое письмо, материалы подготовить утром.',summerTrait.business,[N('Ты пишешь, что пришлёшь материалы после отдыха. Заклеить конверт до того, как доведёшь каждую строчку до совершенства, оказывается отдельным маленьким решением.')]]]],
['Раньше будильника',3,[
N('Утром море выглядит почти обидно спокойно. Солнечная полоса лежит на полу точно там же, где вчера, когда ты ещё не знала про подпись. Тебе хочется потребовать от мира хоть какого-нибудь изменения декораций, но снизу уже пахнет хлебом, и кто-то поливает цветы.'),
N('На балконе Лука чинит ножку стула сложенной открыткой. Увидев тебя, убирает второй стакан с перил: приготовил заранее, но не стал звать. Ты садишься и слушаешь, как вода стекает из лейки этажом выше.'),
S('Хочешь сегодня ничего не решать хотя бы до завтрака?'),
N('Предложение кажется роскошным. Под дверью три записки, и каждая обещает превратить утро в продолжение вчерашнего зала. Ты складываешь их под блюдце и идёшь за хлебом.')],
[['Остаться на завтрак вместе.',summerTrait.zest,[N('Ты делишь персик неровно; большая половина достаётся Луке. Он незаметно меняет тарелки, ты замечаешь и возвращаешь свою. Это становится смешно без всякой причины — и именно поэтому хорошо.')]],['Сходить за хлебом одной.',summerTrait.zest,[N('На улице ты выбираешь путь без афиш. Продавщица заворачивает ещё тёплый хлеб, и бумага приятно греет предплечье. Ты возвращаешься не потому, что пора, а потому, что захотела.')]]]],
['Конверт от Элены',5,[
N('Письмо приходит, когда ты стряхиваешь крошки со стола. Элена прислала копию документа и пачку конвертов с почтовыми штемпелями. Ты развязываешь бечёвку без того театрального вдоха, которым обычно готовятся к плохому. Просто садишься. Лука ставит стул напротив, но ждёт, позовёшь ли.'),
N('На конвертах знакомые адреса. Один принадлежит бывшему издательству, другой — помощнику Карло. На последнем стоит штамп твоего отдела. Внутри записка на редакционном бланке с заголовком «Материалы для согласования».'),
H('Я не помню этого письма.'),
N('Сказать «я его не писала» хочется немедленно. Но ты заставляешь себя сначала посмотреть дату. Тогда вы сдавали зимний каталог; ты спала по четыре часа и отправляла десятки гранок. Память не даёт надёжного ответа, и это пугает больше, чем чужая подпись.')],
[['Сложить письма по штемпелям.',summerTrait.business,[N('Ты раскладываешь конверты по датам и записываешь вопросы отдельно. Даже пометки делаешь на отдельном листе: сначала нужно понять, что именно перед тобой.')]],['Позвать Луку и прочитать вместе.',summerTrait.zest,[H('Посиди со мной, пока я смотрю.'),N('Он читает медленнее тебя, не перескакивая через строки. Рядом с его спокойным вниманием ты тоже перестаёшь искать в каждом слове готовый приговор.')]]]],
['Отправитель',5,[
N('В самом раннем конверте лежит машинописная копия: «Для съёмки пользуйтесь приложенным экземпляром». Внизу твоё имя и должность. У буквы «о» стёрся правый край. Ты годами подкладывала под эту клавишу сложенную бумажку. Машинка твоя. Кто на ней печатал?'),
N('За окном хлопает ставня. Ты вздрагиваешь, и письмо соскальзывает на пол. На секунду кажется, что можно просто убрать письмо и вернуть утру прежнюю форму. Но письмо останется, даже если ты не будешь на него смотреть.'),
S('Кто садился за твою машинку?'),
N('Ты вспоминаешь ключ от шкафа с бланками, отпускные подмены, конверты с печатью редакции. И Марту — коллегу, которая последней забирала твой пропуск в день увольнения. В записной книжке возле её номера приписка «Марта, не забыть кофе».')],
[['Заказать разговор с Турином.',summerTrait.business,[H('Мне нужно восстановить один рабочий день. Не обвинить тебя — вспомнить вместе.'),N('Телефонистка соединяет с редакцией. Услышав дату, Марта понижает голос: «Позвони завтра вечером. Домой».')]],['Сначала спросить Марту, безопасно ли ей говорить.',summerTrait.business,[H('Есть вопрос о старой почте. Ты можешь говорить об этом свободно?'),N('В трубке слышно, как кто-то отодвинул стул. Марта ждёт, пока хлопнет дверь. «Дома смогу. Завтра вечером». Ты обводишь час в записной книжке. У истории появляется обратный адрес.')]]]],
['День до звонка',3,[
N('До разговора с Мартой остаётся целый день. Ты пытаешься использовать его правильно: перечитываешь письма, чинишь карандаш, составляешь вопросы. К полудню вопросы начинают повторяться. В каждом всё равно слышится один: как могла твоя собственная подпись оказаться на чужом решении?'),
N('Лука возвращается с работы с красной полосой на шее от ремня. Ставит сумку у двери и сначала моет руки. Эта обычная последовательность раздражает тебя на секунду: ему всё ещё доступен день, состоящий из обычных действий. Потом ты понимаешь, что завидуешь не ему, а самой возможности такого дня.'),
S('Я собирался пройти к старой пристани. Там сейчас чинят лодку. Можно без камеры.'),
N('Он произносит последнее без нажима. Ты слышишь приглашение, в котором заранее предусмотрено право отказаться, и от этого выбрать становится труднее, но честнее.')],
[['Пойти вместе на полчаса.',summerTrait.zest,[N('Вы договариваетесь вернуться к звонку. На улице ты впервые за утро поднимаешь голову: бельё над переулком похоже на флаги страны, где никто не знает твоей фамилии.')]],['Остаться и сократить список вопросов.',summerTrait.business,[N('Ты оставляешь пять вопросов вместо двадцати. Остальные оказываются разными способами попросить успокоить тебя. Лука приносит воду и уходит, не называя твой выбор неправильным.')]]]],
['Пять вопросов',5,[
N('К вечеру лист перед тобой почти чист. Даты, доступ к почте, вложение, имя получателя, последний день в редакции. Между строчками достаточно места, чтобы записать ответ, который не совпадёт с твоим ожиданием.'),
N('Ты открываешь старую переписку с Мартой. Между письмами лежит гранка, сложенная вчетверо. На полях Марта нарисовала редактора, который ловит сбежавшую запятую сачком. Вы были не близкими подругами, но знали друг о друге то, чего не знали многие друзья: как выглядит человек, когда третий раз переделывает чужую ошибку.'),
N('Последняя твоя открытка — «Спасибо, что вынесла коробку». После неё полгода тишины. Теперь ты возвращаешься с просьбой, и это кажется несправедливым. Но молчание из чувства вины тоже ничего не возвращает ни ей, ни тебе.')],
[['Начать разговор с благодарности и вопроса о ней.',summerTrait.zest,[N('Ты записываешь сбоку: «Спросить, как она». Потом зачёркиваешь: не хочешь превращать заботу в пункт допроса. Просто постараешься действительно услышать ответ.')]],['Сразу объяснить, почему звонишь.',summerTrait.voice,[N('Ты готовишь короткое начало без предисловий. Марта имеет право знать, зачем ты появилась, прежде чем решать, сколько времени тебе отдать.')]]]],
['Марта дома',5,[
N('Марта отвечает с кухни. За её спиной гремят тарелки, кто-то просит найти крышку от кастрюли. Она закрывает дверь и придвигает стул ближе к телефону. По голосу слышно, как она устала. Ты представляешь её без рабочего кардигана.'),
N('Она выслушивает до конца. Когда ты называешь дату, в трубке шелестят листки календаря. Ты помнишь эту привычку: все переносы Марта вычёркивала красным, чтобы прежняя дата оставалась видна.'),
H('Я не прошу тебя делать выводы. Только скажи, что помнишь.'),
N('«Ты тогда уже ушла, — говорит она. — Но почту ещё приносили в твою ячейку в приёмной. Мы забирали оттуда письма по текущим книгам. Я, помощница выпускающего, иногда сам выпускающий». Она произносит имена медленно, будто ставит хрупкие вещи на край стола.'),
N('Три человека — ещё не ответ. Это даже не подозреваемые. Просто впервые вместо одного страшного «я» появляется несколько проверяемых обстоятельств.')],
[['Спросить, сохранились ли рабочие записи.',summerTrait.business,[N('Марта обещает посмотреть свой архив, но просит не ждать сегодня. Ты говоришь, что подождёшь. По её вздоху ты слышишь, как она рада: ей не придётся спасать тебя за один вечер.')]],['Спросить, не навредит ли ей участие.',summerTrait.business,[N('Она признаётся, что всё ещё работает с частью той команды. Ты обещаешь ничего не пересылать от её имени без согласования. Теперь у разговора есть границы и для неё.')]]]],
['Не доказательство',5,[
N('После звонка хочется немедленно написать Элене: «Это была не я». Ты даже обмакиваешь перо. Потом смотришь на лист. Марта подтвердила доступ к ящику, но не видела, кто отправил конкретное письмо. Между этими фактами остаётся пустое место.'),
N('Лука сидит на полу у балконной двери и меняет батарейки в маленькой лампе. Ты пересказываешь разговор. Он слушает, держа в ладони две одинаковые батарейки, одну новую, другую старую, и в конце уже не помнит, какая из них какая.'),
S('Хочется, чтобы наконец нашёлся один человек, который всё объяснит?'),H('Хочется, чтобы хотя бы я сама перестала быть возможным объяснением.'),
N('Он кладёт обе батарейки на стол. Ничего не возражает. Ты благодарна ему за отсутствие фразы «как ты могла такое подумать»: ты подумала, и теперь нужно жить с тем, что страх умеет говорить твоим голосом.')],
[['Отправить Элене только подтверждённые сведения.',summerTrait.business,[N('Ты пишешь: доступ был не только у тебя; конкретного отправителя ещё предстоит установить. Формулировка медленная и неудобная. Зато завтра тебе не придётся отступать от неё.')]],['Отложить письмо и попросить Луку остаться.',summerTrait.zest,[H('Я допишу утром. Сейчас просто посиди.'),N('Он переставляет лампу так, чтобы свет не бил тебе в глаза. Вы молчите, пока кухня постепенно становится вечерней.')]]]],
['Его неснятый кадр',3,[
N('Позже ты спрашиваешь, почему Лука так осторожен с чужими фотографиями. Он долго крутит на пальце крышку объектива, потом кладёт её на стол: кажется, решает не прятать руки за привычной работой.'),
S('Однажды я снял человека в больничном коридоре. Хороший кадр. Очень плохой способ его получить.'),
N('Он рассказывает без подробностей, которые сделали бы историю эффектнее. Женщина ждала новостей о сыне. Он попросил разрешения слишком поздно — когда фотография уже понравилась редактору. Она сказала нет. Ему пришлось отказаться от публикации и признаться, что обещал снимок раньше, чем имел право.'),
H('Ты уничтожил негатив?'),S('Да. Но сначала пытался убедить себя, что важная история оправдывает всё остальное.'),
N('Ты смотришь на его руки. Тебе нравится не признание само по себе, а то, что он не просит немедленно объявить его хорошим за правильный финал. Ошибка остаётся ошибкой, даже если человек после неё научился спрашивать.')],
[['Сказать, почему для тебя важно разрешение.',summerTrait.voice,[H('Я слишком долго узнавала о решениях про себя последней.'),S('Тогда будем спрашивать раньше.'),N('В этой фразе нет обещания никогда не ошибиться. Есть способ заметить ошибку до того, как она станет чужой болью.')]],['Спросить, что он снимает теперь для себя.',summerTrait.zest,[S('Людей, которые могут сказать мне нет. И пустые стулья — они пока не возражали.'),N('Ты улыбаешься. Разговор возвращается к лёгкости не потому, что трудное исчезло, а потому, что вы его выдержали.')]]]],
['Ужин без отчёта',6,[
N('На ужин вы покупаете артишоки, хотя никто толком не умеет их готовить. Лука находит рецепт, ты переводишь надписи на банке. Кухня постепенно заполняется очистками, и маленькая задача впервые за день требует от тебя только рук.'),
N('Ты рассказываешь, как в редакции могла час спорить из-за одного глагола. Лука признаётся, что однажды двое суток выбирал между почти одинаковыми снимками пустого окна. Вам обоим смешно от собственной серьёзности, но никто не называет её глупостью.'),
H('Мне не хватало человека, которому не нужно объяснять, зачем вообще замечать такие вещи.'),
N('Фраза выходит тише, чем ты рассчитывала. Лука не отвечает сразу. Снимает кастрюлю с огня, чтобы не прятать ответ в шуме кипения.'),
S('Мне тоже.'),
N('На столе остаётся немного места между тарелками. Ты кладёшь туда салфетку, потом убираешь. Почему-то этот ненужный жест выдаёт тебя сильнее сказанного.')],
[['Оставить ладонь рядом с его рукой.',summerTrait.zest,[N('Он касается твоих пальцев, сначала едва заметно. Ты не отводишь руку. Кастрюля остывает, и впервые за вечер никто не пытается исправить упущенное время.')]],['Сохранить расстояние, но поблагодарить за вечер.',summerTrait.zest,[H('Мне хорошо. Просто я пока не хочу торопиться.'),S('Хорошо — уже достаточно.'),N('Он передаёт тебе хлеб. Ужин продолжается, не превратившись в проверку, которую ты не прошла.')]]]],
['Архив Марты',5,[
N('Через два дня почтальон приносит письмо Марты. В конверте страница, вынутая из старого редакционного журнала. На полях кофе оставил полукруг, под датой перечислены задачи: каталог, курьер, согласование обложки. Рядом с твоей фамилией — «материалы К. — передать А. Л.».'),
N('Ты подносишь лист к окну. Под зачёркнутой строкой проступают две буквы. Инициалы ничего тебе не говорят. Марта пишет, что это могла быть сценаристка, работавшая с продюсерской компанией; имя нужно проверить в старом списке контактов.'),
N('На этот раз ты не ощущаешь победы. Появление ещё одного человека означает ещё одну чужую память, в которой твоя книга могла существовать под совсем другим именем. Ты устала удивляться этому и всё равно удивляешься.'),
N('Внизу приписано: «Верни лист мне лично. На обороте домашние телефоны наборщиков». Ты убираешь его в конверт и заказываешь разговор с Турином. Чужая просьба о границах теперь звучит для тебя особенно ясно.')],
[['Спросить разрешение передать только инициалы.',summerTrait.business,[N('Марта соглашается. Ты пишешь Элене короткий вопрос с инициалами из журнала. Сохранить доверие оказывается не менее важно, чем найти следующую ниточку.')]],['Попросить Марту сначала уточнить имя самой.',summerTrait.business,[N('Она отвечает, что попробует связаться со старой коллегой. Ты благодаришь и вешаешь трубку: ожидание не становится легче, но теперь оно не похоже на бездействие.')]]]],
['То, что принадлежит тебе',3,[
N('Пока ответа нет, ты открываешь роман. Не для сравнения с фильмом. Просто читаешь первые две страницы вслух. Сначала голос звучит чужим, служебным: так ты читала авторам их правки. Потом на знакомой фразе дыхание меняется.'),
N('Лука остаётся у перил. Ты не знаешь, слушает ли он каждое слово, и не хочешь спрашивать. Достаточно, что он не уходит и не достаёт камеру. Над площадью звонит колокол, его звук накрывает конец абзаца; ты ждёшь, пока он стихнет, и дочитываешь.'),
H('Здесь я бы теперь написала иначе.'),S('Можешь.'),
N('Простое слово неожиданно развязывает тугой узел. Ты можешь защищать старую версию и всё-таки вырасти из неё. Не обязана любить каждую строчку только потому, что кто-то её присвоил. Книга принадлежит тебе ещё и в том, что ты вправе с ней спорить.')],
[['Исправить один абзац сейчас.',summerTrait.voice,[N('Ты переписываешь абзац на чистом листе и вкладываешь его перед старым. Старые даты остаются на месте, а рядом появляется сегодняшняя — не только день разбирательства, но и день работы.')]],['Попросить Луку сказать, что он услышал.',summerTrait.voice,[S('Человека, который боится вернуться домой и всё равно идёт к двери.'),N('Он не пересказывает сюжет. Ты слушаешь и впервые думаешь о будущем читателе без необходимости заранее понравиться ему.')]]]],
['Другая фамилия',5,[
N('Ответ Элены приходит после обеда. В архиве компании нашлась ранняя заявка на фильм. Короткий синопсис, несколько страниц диалогов, список предполагаемых участников. Документ старше версии с Карло на несколько месяцев.'),
N('Ты читаешь первые строки и узнаёшь свой сюжет, но не свои фразы. Кто-то уже работал с ним: менял порядок сцен, искал другое начало, оставлял вопросы на полях. В этих пометках есть настоящая работа, и от этого всё становится сложнее.'),
N('В строке сценариста — Анна Ланди. Не Карло. Не ты.'),
H('Она знала, откуда история?'),
N('Лука смотрит на листок, потом на тебя. Ты уже знаешь, что он не станет отвечать за незнакомого человека. Вопрос остаётся открытым, но теперь у него есть имя. Ты перечитываешь его несколько раз, пока оно перестаёт выглядеть случайным набором букв.')],
[['Попросить Элену познакомить вас.',summerTrait.business,[N('Ты пишешь, что хочешь услышать Анну прежде, чем делать выводы. Элена обещает передать просьбу. Впервые новая фамилия означает не только угрозу, но и возможность разговора.')]],['Подготовить вопросы и попросить день на ответ.',summerTrait.business,[N('Ты снимаешь с листа копирку, складываешь копию вдвое и убираешь в ящик. Завтра будет ещё один разговор, но сегодня ты не обязана становиться готовой к нему мгновенно.')]]]],
['Окно напротив',3,[
N('Вечером напротив зажигается одно окно. Женщина ставит на подоконник миску и зовёт кого-то из глубины комнаты. Ты не разбираешь слов. Раньше чужая домашняя жизнь в такие минуты казалась тебе доказательством собственной неправильной. Сегодня это просто окно, в котором кто-то готовит ужин.'),
N('Лука выходит на балкон с двумя чашками. Одну ставит рядом, вторую держит обеими руками. Ты рассказываешь ему про Анну, про завтрашний разговор, про абзац, который наконец смогла прочесть вслух.'),
S('Чего ты хочешь от встречи?'),
N('Ты могла бы сказать: правды, признания, справедливости. Всё это верно, но слишком велико для завтрашнего утра. Ты смотришь на чашку и выбираешь то, с чего действительно сможешь начать.'),
H('Хочу, чтобы меня выслушали до конца.'),
N('Вечером портье передаёт записку. «Элена передала вашу просьбу. Я тоже давно хотела понять, почему в окончательной версии нет моего имени. Анна». Море темнеет за перилами. История, которую ты считала спором двоих, открывает ещё одну дверь.')],
[['Ответить Анне и предложить встретиться утром.',summerTrait.business,[N('Ты предлагаешь кафе на площади, стол снаружи. Никаких чужих кабинетов, никаких разговоров на ходу. Она отвечает: «В десять». На завтра впервые есть ясный план.')]],['Попросить Луку проводить тебя до кафе.',summerTrait.zest,[H('До двери. Дальше я сама.'),S('До двери.'),N('Ты отвечаешь Анне и кладёшь карандаш рядом с чашкой. Дорогу до встречи ты разделишь с кем-то. Сам разговор будет твоим.')]]]]
];
for(const [title,location,frames,choices] of sequelScenes){const index=stories[1].scenes.length;stories[1].scenes.push([title,frames.map(f=>f.text).join('\n'),choices.map(c=>c.slice(0,2))]);readingFrames[1].push(frames.flatMap(compactFrame));summerConsequences.push(choices.map(c=>c[2].map(f=>[f.text,f.speaker])));const original=visualAssets.scenes.find(s=>s.story===1&&s.scene===location);visualAssets.scenes.push({...original,scene:index});}
const summerStatKeys=['trust','truth','boundary'];
function nextUnreadEpisode(id){
 const run=state.runs[id];
 if(!run)return null;
 const index=run.episode || 0, episodes=episodesFor(id);
 return episodes[index+1] && run.step>=episodes[index].end ? index+1 : null;
}
function beginNextEpisode(id,index){
 const run=state.runs[id];
 run.episode=index;
 run.episodeBaseline=Object.fromEntries(summerStatKeys.map(key=>[key,run[key]||0]));
 run.step=episodesFor(id)[index].start;
 run.beat=run.scroll=0;
 run.pendingChoice=false;
}
function nextSummerEpisode(){
 const index=nextUnreadEpisode(active);
 if(index===null)return;
 beginNextEpisode(active,index);
 save();
 showScene();
}
function replaySummerEpisode(){const r=state.runs[active],ep=currentSummerEpisode();rewindRelationships(r,ep.start);for(const k of summerStatKeys)r[k]=r.episodeBaseline?.[k]||0;for(const key of Object.keys(r.decisions||{}))if(Number(key)>=ep.start)delete r.decisions[key];for(const key of Object.keys(r.outfits||{}))if(Number(key)>=ep.start)delete r.outfits[key];r.step=ep.start;r.beat=0;r.pendingChoice=false;save();showScene();}
// A genuine full restart clears all episodes; replaying only the current episode preserves earlier totals.
const sequelAtmosphere=[
'Ты замечаешь, как люди вокруг возвращаются к своим маленьким обязанностям: женщина ищет в сумке перчатки, мужчина придерживает для спутницы пальто. Никто не знает, что в соседнем кресле только что закончилась одна версия твоей жизни. В этом есть жестокость, но есть и странное утешение. Тебе не нужно сейчас объяснять всему залу, что произошло. Можно сначала понять самой, на какой вопрос ты готова ответить, а какой пока не позволишь задать.',
'На стекле отражается лампа, и поверх ночной улицы возникает второй стол — пустой, прозрачный. Ты следишь за этим отражением, пока Элена ищет нужную страницу. Раньше в таких паузах ты обязательно помогла бы собеседнику: улыбнулась, сказала, что всё понимаешь, облегчила ему неловкость. Сейчас молчишь. Не из желания наказать. Просто у тебя больше нет сил заранее делать удобным разговор, в котором неудобно прежде всего тебе.',
'Ты помнишь, как легко раньше угадывала его настроение по звуку ключей в прихожей. Если бросал их на тумбу — день был плохим; если клал осторожно — плохим был разговор, который предстоял. Эта привычка никуда не исчезла. Тело всё ещё собирается помочь ему подобрать слова. Ты ставишь обе ступни на пол и чувствуешь твёрдую подошву босоножек. Сейчас ты здесь, в освещённом фойе, а не у вашей прежней двери.',
'В переулке пахнет мокрым камнем: кто-то только что вымыл порог. Между плитами блестит тонкая струйка воды. Ты обходишь её, хотя могла бы перешагнуть, и вдруг замечаешь, сколько маленьких решений ещё принадлежит тебе без всякого спора. Повернуть голову. Замедлить шаг. Не отвечать на звонок. Они не исправляют случившегося, но возвращают ощущение собственного тела, которое весь вечер казалось чужим предметом в чужом зале.',
'Платье шуршит о край табурета. Ты боялась, что после премьеры оно навсегда станет одеждой того вечера, вещью, которую прячут на дальнюю полку. Но на подоле всего лишь пыль, а на плече — свет от кухонной лампы. Может быть, завтра ты наденешь его за хлебом. Мысль кажется почти неприлично свободной. Не всё, что соприкасалось с болью, обязано потом хранить ей верность.',
'Корица остаётся на поверхности маленькими островками. Ты размешиваешь её, наблюдая, как они расходятся и снова собираются у края. Ничего важного в этом нет, и именно поэтому взгляд отдыхает. За день ты разучилась смотреть на вещи без поиска доказательства: бумага означала подпись, конверт — известие, лицо — возможную ложь. Чашка просто горячая. Её можно держать, пока она остывает, и не извлекать из этого никакого вывода.',
'В открытом окне шевелится занавеска. Она то касается угла машинки, то отступает, будто тоже не решается приблизиться. Ты убираешь ткань за раму и замечаешь на подоконнике след от старого горшка. Кто-то жил здесь до вас, переставлял цветы, оставлял круги на краске. Следы чужого присутствия не всегда означают вторжение. Иногда они напоминают, что жизнь продолжается в комнатах задолго до твоего приезда и после твоих самых важных ночей.',
'Сон был коротким и странно пустым. Ты ожидала увидеть зал, Карло, своё имя на папке, но не помнишь ничего. Только тяжесть одеяла и собственную ладонь под щекой. Теперь солнце касается запястья, и тело медленно возвращается в утро. Не нужно немедленно становиться той сильной женщиной, которую ты вчера сумела изобразить в фойе. Можно сначала быть сонной. Можно попросить ещё воды и не придумать к просьбе объяснения.',
'Крошка прилипает к подушечке пальца, и ты почему-то не можешь смахнуть её с первого раза. Важные сообщения всегда приходят среди таких нелепых подробностей. Никто не освобождает для них стол, не приглушает звуки улицы. Ты вытираешь руки полотенцем, складываешь его пополам и только потом возвращаешься к письму. Эти несколько секунд нужны не для храбрости. Они нужны, чтобы не потерять себя в скорости чужих новостей.',
'В старой подписи под письмом указан кабинет, которого больше нет: редакция переехала за месяц до твоего ухода. Ты сама собирала тогда книги в коробки и подписывала торцы плотницким карандашом. На одной написала «не потерять», а внутри оказались чайные ложки и чужой степлер. Теперь эта подробность вспоминается с болезненной ясностью. Ты столько внимания тратила на сохранность общих вещей и так мало думала о том, что останется открытым после тебя.',
'Список на столе кажется длиннее, чем вчера, хотя ты ничего не добавляла. В ожидании время умеет растягивать предметы: белая бумага режет глаза, комната — слишком тихой, чашка остывает прежде, чем ты вспоминаешь сделать глоток. Ты подходишь к окну и считаешь лодки не для успокоения, а просто чтобы посмотреть подальше. Глазам тоже нужен горизонт, когда мысли целое утро ходят по одному и тому же короткому кругу.',
'На полях осталась вмятина от слишком сильного нажима ручки. Ты проводишь по ней пальцем и переворачиваешь лист. С обратной стороны слова читаются как незнакомый рельеф. Иногда так и выглядит прошлое: смысл уже не разобрать, а давление, с которым оно было написано, осталось. Ты берёшь новый лист. Не чтобы начать жизнь заново — слишком громкая задача для вечера. Только чтобы записать вопросы так, чтобы между ними поместились чужие ответы.',
'Вы обе несколько раз говорите одновременно и замолкаете. Раньше на работе это легко исправлялось жестом: можно было поднять палец, придвинуть стул, увидеть, что человек ещё не договорил. В трубке слышно только дыхание. Ты специально ждёшь чуть дольше, прежде чем отвечать. Марта перестаёт торопиться. Её голос постепенно становится тем самым, который ты помнишь из вечеров над вёрсткой, — усталым, внимательным и немного сердитым на неточные формулировки.',
'Тебе всегда хорошо удавалось находить слабые места в чужом тексте. Здесь слабое место внутри самой тебя: хочется пропустить неудобную неопределённость и сразу оказаться на стороне ясного ответа. Ты перечитываешь записи так, как читала бы рукопись незнакомого автора. Что здесь сказано? Что только предполагается? Откуда взялся этот вывод? Привычная работа неожиданно становится способом заботы о себе — не позволять страху выдавать догадки за факты.',
'Он говорит, глядя не на тебя, а на тёмный прямоугольник окна. Ты не просишь повернуться. Есть признания, которым сначала нужен взгляд, направленный куда-нибудь ещё. В стекле отражаются ваши плечи и лампа между ними. Ты замечаешь, что он ни разу не назвал тот снимок шедевром, хотя наверняка считал его удачным. В рассказе постепенно освобождается место для женщины из коридора, и именно это делает его трудным для него и важным для тебя.',
'На плите подрагивает крышка. Ты приподнимаешь её, и пар на мгновение закрывает кухню, смягчает медные сковороды, рамку окна, Луки лицо. Когда воздух снова становится прозрачным, всё на месте. Ты вдруг понимаешь, как соскучилась по вечерам без подведения итогов. Где не нужно в конце решать, кто был прав, кто устал больше, кто должен первым извиниться. Можно просто убрать тарелки вдвоём и оставить разговор незавершённым до завтра.',
'На машинописных копиях все строки одинаковой толщины. На странице редакционного журнала видно, где у Марты кончились чернила и она снова обмакнула перо. Неровная строка, зачёркнутый час, след от чашки — всё говорит о дне, который когда-то был обычным. Марта не записывала свидетельство для будущей тебя. Она пыталась ничего не забыть до обеда. Ты долго смотришь на эту будничность. Прошлое редко сохраняется торжественно; чаще его удерживает человек, который по привычке не выбросил старую тетрадь.',
'Ты давно не слышала, как собственный текст звучит в открытом воздухе. В туринской квартире он всегда упирался в стену, в чужое движение за дверью, в необходимость говорить потише. Здесь фразы уходят над перилами и смешиваются с далёкими голосами. Некоторые кажутся слишком длинными, другие — точнее, чем ты помнила. Ты позволяешь себе заметить и то и другое. Любить свою работу не значит запрещать ей быть несовершенной.',
'На первой странице заявки стоит дата, которую ты не связываешь ни с одним важным событием. Ты открываешь календарь и понимаешь, что в тот день была у стоматолога, потом забирала посылку, потом купила Карло хлеб. Пока ты занималась своей маленькой жизнью, где-то уже обсуждали большую судьбу твоей книги. От этой несоразмерности становится холодно. Ты закрываешь календарь: он ничего не объяснит, только добавит к случившемуся ещё один ненужный укор.',
'За день ветер переменился. Теперь до балкона доносится запах кухни из соседнего дома — масло, чеснок, что-то сладкое, поджаренное по краям. Ты слышишь, как там смеются, и больше не пытаешься представить историю этих людей. У каждого окна есть глубина, которую невозможно узнать с улицы. У твоей жизни тоже есть то, чего не видно ни на афише, ни в чужом фильме. Сегодня тебе впервые не хочется доказывать это сразу всем.'
];
sequelAtmosphere.forEach((text,i)=>readingFrames[1][13+i].unshift(...compactFrame(N(text))));
// Carry explicit promises from earlier episodes into the sequel, rather than infer them from a score.
const originalSummerSceneFrames=summerSceneFrames;
summerSceneFrames=function(run){const frames=originalSummerSceneFrames(run),d=run.decisions||{};let extra=[];
if(run.step===16&&d[10]===1)extra=[N('Он стоит именно у того фонаря, о котором вы договорились вчера. Ты узнаёшь место раньше, чем его лицо, и впервые за вечер чувствуешь, что хотя бы одно обещание выполнено.')];
if(run.step===16&&d[10]===0)extra=[S('Я здесь, но могу уйти, если тебе лучше одной.'),N('Он помнит, что ты не обещала ему доверия. Ты сама делаешь шаг в его сторону.')];
if(run.step===27&&d[4]===0)extra=[H('Поэтому на рынке ты сначала спросил?'),S('Да. И поэтому снимок остался только у тебя.'),N('Ты вспоминаешь снимок в бумажнике. Теперь в нём есть ещё одна важная деталь, которой не видно в кадре: возможность отказаться.')];
if(run.step===27&&d[4]===1)extra=[H('Ты на рынке даже не стал меня уговаривать.'),S('Отказ — тоже ответ. Мне потребовалось время, чтобы перестать слышать в нём приглашение спорить.')];
if(run.step===30&&d[6]===0)extra=[N('За первым ужином ты призналась ему, что хочешь увидеть своё имя на обложке. Сегодня впервые позволяешь услышать то, что будет под этой обложкой.')];
return [...extra.flatMap(compactFrame),...frames];};

function extendSummerScene(index, before, after = []) {
 const frames = readingFrames[1][index];
 frames.unshift(...before.flatMap(compactFrame));
 frames.push(...after.flatMap(compactFrame));
}

extendSummerScene(0, [
 N('В последний вечер перед отпуском ты оставила на кухонном столе две вещи: машинопись чужого романа и билет до Генуи. Подруга пришла полить цветы, посмотрела на раскрытый чемодан и вынула из него машинопись.'),
 H('Там всего сорок страниц. Я в поезде успею.'),
 N('«А потом тебе пришлют следующие сорок», — сказала она. Ты уже открыла рот, чтобы поспорить, и вдруг поняла, что именно на это и рассчитывала. Работать в дороге ты умела. Проводить целый день одна после расставания ещё предстояло научиться. Машинопись осталась в Турине.'),
 N('В туринской конторе путешествий тебе дали альбом комнат на побережье. На карточке Бьянки поперёк балкона тянулась верёвка с прищепками. Ты представила, как утром повесишь туда мокрый купальник. Этого маленького плана хватило, чтобы оплатить неделю.'),
 N('В Генуе ты сошла с туринского поезда и пересела на местный поезд вдоль берега. Последние три остановки простояла у двери с чемоданом, потому что море было видно только с этой стороны. У станции купила литр воды и пешком дошла до дома по плану, который хозяйка начертила на обороте открытки. Ключ лежал в ящичке у входа, как она и обещала.')
]);
extendSummerScene(1, [], [
 S('Я вчера занял маленькую. В большой окно на улицу. Хочешь сначала послушать, как там с шумом?'),
 N('Он распахивает ставни. Снизу доносится звон посуды и спор двух мальчишек о велосипеде. Ты высовываешься чуть дальше. Под окном как раз та верёвка. Одной зелёной прищепки не хватает пружины.'),
 H('Я эту комнату по балкону узнала. А ты как сюда попал?'),
 S('Мне прислали три адреса на выбор. В двух нельзя было пользоваться кухней. Я после месяца с гостиничным чайником хотел хотя бы яйцо сварить.')
]);
extendSummerScene(6, [], [
 H('А они тебе правда потом написали? Молодожёны.'),
 S('Она прислала снимок. Её отец танцует в носках, туфли под стулом. Я бы выкинул — там полголовы срезано. А она говорит, отец последний раз танцевал на её выпускном.'),
 N('Лука берёт банку с огарком свечи за самый край, обжигается и достаёт полотенце. Ты придерживаешь дверь, пока он носит посуду. Потом вы ещё немного сидите без свечи. Снизу кажется, что на балконе уже никого нет.')
]);
extendSummerScene(7, [], [
 H('Карло Риччи — мой бывший. Мы пять лет жили вместе.'),
 S('Тот, что здесь на афише?'),
 H('Да. Я ему на нашей кухне читала книгу. Видишь название под его фотографией? Даже предлог тот же.'),
 N('Ты вспоминаешь, как он предлагал заменить «для» на «у», а ты спорила, что тогда получится объявление о сдаче жилья. Смешная была ссора. Сейчас ты бы дорого дала за возможность снова поспорить с ним всего лишь о предлоге.')
]);
const commissionReveal = [
 N('Из лавки зовут Луку к телефону. Он нащупывает в кармане карандаш, чтобы записать время. Голос в трубке слышно и тебе. «Лука, это от Риччи. Карло попросил портрет до показа. Возьми второй объектив».'),
 H('Погоди. Это ты будешь его снимать?'),
 S('Да. Агентство заказало съёмку для Карло. Я подписал заказ ещё дома.'),
 H('У афиши я тебе всё рассказала. Почему мне пришлось узнать про съёмку вот так?'),
 N('Он складывает бумажку с записанным временем. Ты ждёшь, пока он сам поднимет глаза.'),
 S('Я мог сказать сразу. Побоялся, что ты уйдёшь.')
];
for (const branch of summerConsequences[7]) {
 branch.push(...commissionReveal.map(frame => [frame.text, frame.speaker]));
}

extendSummerScene(8, [
 N('Утром ты находишь на кухне две чистые чашки. Вчера вы вернулись раздельно. За стеной щёлкает выключатель, и Лука останавливается на пороге, ещё сонный, со следом наволочки на щеке.'),
 H('Я хочу прочитать программу. Вчера на площади я даже не смогла подойти к киоску. Пойдём к воде? Если я потом попрошу побыть одной, ты уйдёшь?'),
 S('Да. Дай мне только обуться.')
]);
readingFrames[1][9] = [
 N('После обеда ты перебираешь письма в поисках черновика. По названию романа ничего. Тогда ты вспоминаешь, что в тот день у вас сломалась духовка. В пачке квитанций за починку лежит лист копирки. Внизу, после списка телефонов, твоя приписка: «И главы, как обещала».'),
 N('К вечеру рядом с машинкой лежит и отпечатанный на машинке проект договора. Строка для твоей подписи пуста. Лука ставит у двери пакет с едой. Ты сама зовёшь его посмотреть на дату письма.'),
 H('Вот когда он получил главы. А когда ты подписывал свой заказ, что там было про фильм?'),
 S('Время, площадка, сколько портретов отдать в тот же вечер. Контакт — Карло Риччи. Про книгу ни слова. Что вы жили вместе, я узнал от тебя на площади.'),
 H('Я ведь стояла рядом и рассказывала, как читала ему вслух. А ты уже знал, где будешь стоять с камерой.'),
 S('Знал. Мне понравилось, как мы вчера сидели на балконе. Хотел, чтобы ты ещё хоть немного смотрела на меня так же.'),
 N('Он кладёт на стол пропуск. На обороте — название агентства и мелким шрифтом «ассистент».'),
 S('С этим можно пройти на показ со мной. Я оставлю его здесь.')
].flatMap(compactFrame);
extendSummerScene(11, [], [
 N('Билет приносят из кассы, пока ты ищешь вторую серьгу. Место в первом ряду. У двери ты меняешь босоножки на те сандалии, в которых дошла сюда от станции. До кинотеатра пятнадцать минут пешком, и все пятнадцать тебе сейчас нужны.')
]);


// Keep the original save keys so previous episodes retain their character progression.
function leadingSummerTrait(run){
 const scores=summerStatKeys.map(key=>run[key]||0);
 const highest=Math.max(...scores);
 const tied=summerStatKeys.filter(key=>(run[key]||0)===highest);
 for(let step=run.step-1;tied.length>1 && step>=0;step--){
  const key=stories[1].scenes[step][2][run.decisions?.[step]]?.[1];
  if(tied.includes(key))return key;
 }
 return tied[0];
}
const characterDecisions={
 9:{
  trust:'Ты отодвигаешь бумаги и ставишь Луке тарелку. Он весь день на ногах. Разговор подождёт, пока он поест.',
  truth:'Ты возвращаешь пропуск Луке. «Я всё ещё злюсь на тебя за вчерашнее. Хочу, чтобы ты это знал, прежде чем мы куда-то пойдём вместе».',
  boundary:'Ты списываешь название кинотеатра на пропуске и сама звонишь в кассу узнать, остались ли места.'
 },
 24:{
  trust:'Пока ждёшь звонка Марты, покупаешь у булочника ещё горячую лепёшку. Ешь её на ступеньках у телефона. Список вопросов десять минут побудет в кармане.',
  truth:'В блокноте написано «возникло разногласие». Ты зачёркиваешь оба слова. Когда Марта снимет трубку, начнёшь так: «Я увидела свою книгу на экране. Меня никто не спросил».',
  boundary:'Ты записываешь на отдельном листке адрес архива. Если Марта не сможет поговорить, утром ты сама запросишь журнал писем.'
 }
};
const scenesBeforeCharacterDecisions=summerSceneFrames;
summerSceneFrames=function(run){
 const frames=scenesBeforeCharacterDecisions(run);
 const options=characterDecisions[run.step];
 return options ? [...frames,N(options[leadingSummerTrait(run)])] : frames;
};

;
// Scene directions refer to locations already painted for the same story.
const cityEpisodes = [{title:'Вторичный приезд',start:0,end:13}];
const cityConsequences = [];
const moonEpisodes = [{title:'Нулевой отсчёт',start:0,end:stories[2].scenes.length}];
const moonConsequences = [];
function episodesFor(id) { return [cityEpisodes,summerEpisodes,moonEpisodes][id]; }
function consequencesFor(id) { return [cityConsequences,summerConsequences,moonConsequences][id]; }
function addEpisode(storyId, title, scenes) {
 const story = stories[storyId];
 const episodes = episodesFor(storyId);
 const branches = consequencesFor(storyId);
 const start = story.scenes.length;
 for (const [name, location, frames, choices] of scenes) {
  const index = story.scenes.length;
  story.scenes.push([name,frames.map(f=>f.text).join('\n'),choices.map(c=>c.slice(0,2))]);
  readingFrames[storyId].push(frames.flatMap(compactFrame));
  branches[index] = choices.map(c=>c.slice(2).map(f=>[f.text,f.speaker]));
  const direction = visualAssets.scenes.find(s=>s.story===storyId && s.scene===location);
  visualAssets.scenes.push({...direction,scene:index});
 }
 episodes.push({title,start,end:story.scenes.length});
}

addEpisode(1,'Чужая версия',[
 ['В десять у окна',4,[
 N('Анну ты узнаёшь по маленькой хитрости, знакомой каждому, кто хоть раз приходил на неприятную встречу первым. На столе перед ней лежат раскрытая книга и остывший кофе. Пока ты подходишь, она дважды переворачивает одну и ту же страницу.'),
 N('«Я села спиной к площади. Теперь буду всё время озираться. Можно поменяемся?» Вы меняетесь местами, заодно чашками и сахарницами, и приходится ещё минуту наводить на столе порядок. Анна наконец смеётся. У неё отколот краешек переднего зуба. В письмах ты представляла её гораздо старше.'),
 H('Расскажите, что вам принесли в первый день. Как это выглядело?'),
 N('«Серая папка. На обложке рабочее название и телефон Карло. Я спросила, есть ли у автора пожелания. Мне ответили, что автор будет читать через него». Анна перебирает пальцами бахрому скатерти. «Я каждую неделю оставляла вопросы. Представляете, я злилась на вас за молчание».')],
 [['Спросить, какой вопрос остался без ответа.',summerTrait.voice,N('«Почему окно на кухне закрашено наполовину?» Ты рассказываешь про первый этаж бабушкиного дома. Анна кивает. «Так и знала, что это настоящее».')],
 ['Рассказать, как ждала первого читателя.',summerTrait.voice,H('Я зимой каждый вечер проверяла почту. Мы, выходит, обе ждали.'),N('Анна придвигает тебе свою чашку, снова путает и тихонько ругается. На этот раз смеётесь обе.')]]],
 ['Страница с дырочками',2,[
 N('Анна вынимает из сумки сложенный лист. Бумага в мелких дырочках от скрепок. В твоём тексте женщина сидела у окна и семь страниц пыталась написать письмо. В сценарии она точит карандаш над раковиной, пока от него не остаётся огрызок. Ты видела это в фильме. Тебе нравилась эта сцена, и ты злилась на себя за то, что она тебе понравилась.'),
 H('Карандаш ваш? В книге была ручка.'),
 N('«Моего отца. Когда не знал, как заговорить, чинил нам карандаши. Даже фломастеры пробовал». Она касается страницы большим пальцем. Теперь на этом листе ты различаешь двух женщин, сидевших за разными столами и думавших об одной кухне.'),
 N('Анна согласна показать Элене переписку, но просит об одном. «Когда будут чинить титры, не дайте им вписать вас поверх меня. Даже если это проще всего». На салфетке вы составляете короткое письмо. В строке отправителя пока стоит одно имя.')],
 [['Подписаться вдвоём.',summerTrait.voice,N('Анна диктует свою фамилию по буквам. Когда письмо уходит, вы заказываете ещё кофе. Этот успевает побыть горячим.')],
 ['Приложить обе версии страницы.',summerTrait.business,N('Ты переписываешь обе стороны листа под копирку. Анна подписывает оборот, рядом ты ставишь дату своего черновика. У Элены теперь есть вопрос, на который одним новым именем в титрах не ответишь.')]]],
 ['До конечной',4,[
 N('В воскресенье Элена отвечает, что до понедельника архив закрыт. Ты читаешь письмо три раза, будто на четвёртый в здании откроют дверь. Лука сидит на ступеньке и заклеивает пластырем пятку. Новые туфли для премьеры оказались на полразмера малы.'),
 S('В расписании есть автобус с нарисованной рыбой. Я решил, что он едет на рыбный рынок. А он едет в гору. Хочу всё-таки узнать куда.'),
 N('Ты берёшь с собой воду и впервые оставляешь папку в комнате. На конечной нет ни рынка, ни моря. Есть школьный двор с выцветшими линиями и старик, который на вопрос про рыбу показывает на вывеску автопарка. Рыба оказалась фамильным гербом перевозчика. Лука долго смотрит на билет и осторожно складывает его в карман.'),
 H('Огорчился?'),
 S('Вообще-то да. Я всю дорогу представлял себе жареных сардин.')],
 [['Найти, чем здесь обедают.',summerTrait.zest,N('В лавке остался пирог с луком. Вы едите его на школьной ограде прямо из бумаги. Лука просит самый подгоревший уголок. Ты тоже всегда выбираешь его, приходится делить.')],
 ['Предложить погулять порознь полчаса.',summerTrait.zest,N('Ты доходишь до пустого бассейна за школой. Там пахнет мокрой хвоей. На обратном пути вдруг хочется рассказать именно Луке, какого изумительного синего цвета бывает старая краска.')]]],
 ['Автобус в четыре',3,[
 N('Обратный автобус приходит в четыре. В три вы уже на остановке. Лука вытягивает ноги, ставит больную пятку тебе на край скамейки. У него на щиколотке круглый белый шрам. В детстве он хотел перепрыгнуть собственный велосипед и до сих пор считает, что в принципе это возможно.'),
 H('А про сегодняшний день ты кому-нибудь расскажешь?'),
 S('Наверное, маме. Она по воскресеньям спрашивает, ел ли я рыбу. Придётся объяснять долго.'),
 N('Ты представляешь, как вечером попадёшь в чей-то разговор за тысячу километров отсюда. В этом больше близости, чем в красивой фотографии вдвоём. Лука сидит так близко, что твоё колено касается его колена. Он поворачивается к тебе и ждёт.')],
 [['Поцеловать его.',summerTrait.zest,N('Ты цепляешься волосами за дужку его очков. Приходится распутываться, и второй поцелуй выходит гораздо лучше первого. Автобус вы замечаете только по шипению дверей.')],
 ['Остаться рядом, положив голову ему на плечо.',summerTrait.zest,N('Лука чуть сдвигается, чтобы тебе было удобно. На обратном пути ты засыпаешь с открытым ртом. Он будит тебя за одну остановку, как вы договорились.')]]],
 ['Примерка',2,[
 N('В понедельник Карло присылает пробный отпечаток нового титра. Твоё имя крупными буквами, под ним название фильма. Сначала ты вынимаешь отпечаток и ставишь его на каминную полку. Записка Карло остаётся в конверте. Три года тебе хотелось увидеть именно это. На мгновение ты даже жалеешь, что Анна успела рассказать тебе про карандаш.'),
 K('Это макет для следующего показа. Мне нужно знать до обеда. Если согласна с редакцией, отправлю в печать.'),
 H('С какой редакцией? Здесь картинка. Пришли письмо целиком.'),
 N('Во вложении короткий текст от твоего лица. В нём ты благодаришь команду за бережную работу и подтверждаешь, что все вопросы об участии авторов улажены. Ты читаешь его вслух голосом, которым обычно начитывала Карло его интервью. Ни разу не запинаешься. Ты сама научила его так писать.')],
 [['Позвонить и дать ему услышать эту фразу.',summerTrait.voice,K('Когда ты читаешь, это звучит ужасно.'),H('Когда я молчу, смысл тот же.')],
 ['Ответить письмом, пока есть время подумать.',summerTrait.voice,N('Ты убираешь из письма слово «извини». Перечитываешь. Ставишь обратно. Потом начинаешь заново с единственной фразы, которую точно хочешь произнести.')]]],
 ['До обеда',6,[
 N('Карло звонит тебе в пансион. По эху слышно, что он на лестничной площадке. Так он всегда звонил домой со съёмок. Из-за этого знакомого звука тебе впервые за неделю хочется спросить его, ел ли он.'),
 K('Я думал, когда ты увидишь имя на экране, тебе станет легче. Мне бы стало.'),
 H('Стало. На одну минуту. Я даже поставила отпечаток у себя на камине. Но когда меня спросят, кто написал сцену с карандашом, что мне отвечать?'),
 N('За его дверью зовут режиссёра. Он привычно отвечает «минуту» и впервые действительно остаётся на линии. Ты говоришь, пока не заканчиваешь мысль. Хочешь отдельно назвать книгу, отдельно — работу Анны. И прочитать свою страницу людям так, как она звучала до фильма.'),
 K('Макет тогда придержу. А насчёт чтения спроси у хозяйки книжной лавки. По вторникам там ставят стулья.')],
 [['Передать Анне макет и свой ответ.',summerTrait.business,N('Анна берёт отпечаток за белые края. «Красивые буквы». Уже у двери она оборачивается: «Я бы тоже поставила на камин».')],
 ['Первой зайти в лавку.',summerTrait.voice,N('Хозяйка даёт тебе складной стул. «Поставьте, где собираетесь читать. Оттуда и узнаете, хватит ли голоса». Ты ставишь его у окна и пробуешь сказать своё имя.')]]]
]);

addEpisode(1,'Под собственным именем',[
 ['За правым плечом',4,[
 N('Твоё лицо появляется в печатном бюллетене показа утром. Ты на ступеньках кинотеатра, рот приоткрыт, в руке папка. Подпись обещает примирение режиссёра с музой. В углу знакомый знак агентства Луки. Ты подносишь брошюру так близко, что снимок распадается на точки.'),
 H('Мне нужно знать, кто это снял. И кому отдал.'),
 S('Посмотри на весь отпечаток. Видишь край зелёной рубашки за твоим правым плечом? Это я. Но снимки для бюллетеня собирал тоже я. Из четырёхсот кадров. Я смотрел на резкость. Тебя в углу пропустил.'),
 N('Он показывает исходный кадр. Ты там маленькая, почти за рамкой. Для печати его обрезали. Лука вынимает бланк телеграммы и начинает писать так быстро, будто может догнать уже разосланное письмо.')],
 [['Остановить его и самой выбрать слова.',summerTrait.voice,H('Сначала дай мне дочитать подпись. Ты уже однажды решил за меня, сколько мне нужно знать.'),N('Он кладёт бланк на стол и ждёт.')],
 ['Попросить показать всю цепочку.',summerTrait.business,N('Лука находит записку, вложенную в пачку снимков. Там его будничное «можно брать». Слова занимают полстроки. Как мало иногда требуется времени, чтобы пообещать чужое.')]]],
 ['Подпись к фотографии',2,[
 N('Из гостиницы зовут к телефону: редактор бюллетеня получил телеграмму. Ты слышишь шум кофемашины и как он уходит от неё подальше. «С витрины сниму сейчас. Разосланное вернуть не могу. Могу отправить уточнение следующим письмом. Что написать?» Ты приготовилась к спору, и простое предложение на секунду выбивает почву из-под ног.'),
 H('Напишите, что обсуждение фильма продолжается. И что слово «муза» в подписи выбрала редакция.'),
 N('После звонка Лука садится на нижнюю ступеньку. Его злит собственное желание напомнить тебе, что кнопку затвора нажал другой человек. Он говорит это вслух, некрасиво и с запинкой. От такого признания тебе легче, хотя снимок всё ещё можно переслать. Вечером посыльный приносит свежий листок из типографии. Ты разворачиваешь его после ужина.')],
 [['Прочитать исправление вместе.',summerTrait.business,N('Ты подвигаешь лист так, чтобы ему было видно. Лука сначала спрашивает, можно ли сесть рядом. На этот раз ты отвечаешь сразу.')],
 ['Прочитать самой.',summerTrait.voice,N('Короткое письмо обходится без фотографии. Ты кладёшь его в папку и завязываешь тесёмки. Сегодня тебе достаточно именно этого исправления.')]]],
 ['Двадцать минут до смены',2,[
 N('Марта звонит из гардероба. Ты узнаёшь жестяной лязг вешалок: сама когда-то пряталась там, чтобы поговорить с врачом. До начала смены двадцать минут. Она нашла в старой тетради номер посылки, которой отправляла твои главы. А ещё помнит, кто попросил убрать сопроводительный лист.'),
 N('«Скажу Элене сама. Только не ставь в копию начальника. У меня отец после операции, я сейчас одна зарабатываю». Раньше ты бы сразу сказала, что всё будет хорошо. Теперь ты слышишь, сколько стоило ей выбрать эти двадцать минут.'),
 H('Кто сможет увидеть твоё письмо, я не знаю. Давай сначала спросим Элену, как она будет с ним работать.')],
 [['Остаться на линии, пока Марта пишет.',summerTrait.zest,N('Марта диктует вполголоса и несколько раз просит повторить начало. Ты записываешь только то, о чём она прямо попросила. За дверью гардероба начинают здороваться.')],
 ['Предложить ей самой назначить время.',summerTrait.zest,N('Марта выбирает вечер, когда отец уже поест. Ты ставишь напоминание на десять минут позже. Пусть она позвонит первой.')]]],
 ['Оборот листа',5,[
 N('Вечером Марта показывает тетрадь в камеру. На обороте списка посылок записано «забрать синий шарф». Ты вспоминаешь этот шарф, тяжёлый, колючий. Вы с Мартой по очереди носили его курить на лестницу, хотя обе уже бросили. Тебе стыдно, что за все эти дни ты спросила о десятке дат и ни разу о том, как она живёт.'),
 H('А что с шарфом?'),
 N('«У папы. Ему теперь всё время холодно». Марта меняет очки, чтобы прочесть свои мелкие буквы. Вместе с Эленой вы договариваетесь, что для начала она покажет запись только участникам встречи и отдельно спросит разрешение на цитату. Марта пересылает страницу сама.'),
 P('Здесь стоит дата до первой заявки. Завтра попрошу команду снять рекламный текст, пока сверяем документы. Вы сможете быть на встрече?')],
 [['Прийти вместе с Мартой.',summerTrait.business,N('Ты обещаешь встретить её на станции. «Тогда дождись поезда из Турина», — говорит Марта и наконец показывает тебе спящего у неё на коленях кота.')],
 ['Попросить Элену заранее прислать вопросы.',summerTrait.business,N('В списке три пункта. На последний у тебя пока нет ответа. Ты так и помечаешь на полях, впервые спокойно оставляя пустое место.')]]],
 ['Стулья в круг',12,[
 N('В переговорной стулья расставлены полукругом перед пустым экраном. Ты разворачиваешь свой к столу. Анна делает то же. Человек из проката долго объясняет, сколько стоит заменить афишу на каждой площадке. У него усталые глаза и чернила на манжете. Ему совершенно искренне хочется, чтобы всем было достаточно нового экземпляра.'),
 P('Сегодня я снимаю фразу о единственном авторе из наших материалов. По остальным площадкам пришлю список запросов. Оригиналы договоров ещё ищут.'),
 H('Когда мы снова соберёмся? У меня билет домой. Я не могу сидеть здесь, пока у всех найдётся свободное утро.'),
 N('Элена переворачивает настольный календарь. Впервые на нём появляется дата, которую видишь ты, видит Анна и видит Марта. Карло просит копию протокола. Внизу страницы ты расписываешься только за то, что была здесь.')],
 [['Проверить с Мартой каждую её цитату.',summerTrait.business,N('В одном месте «получила» исправляете на «отправила». Всего одна приставка. Марта после правки наконец снимает очки и трёт переносицу.')],
 ['Выйти с Анной и дать ей выговориться.',summerTrait.zest,N('Анна злится на слово «материалы». Говорит его ещё несколько раз с разными ударениями, пока обе не начинаете смеяться. Потом она берёт тебя под руку, и лестница кончается удивительно быстро.')]]],
 ['Ключ на верёвке',6,[
 N('Дома Лука чинит балконную щеколду. Бьянки попросила об этом в первый день, а отвёртка нашлась только сегодня. На завтра у тебя чтение. Билет домой лежит рядом с ключом, и впервые эти две вещи относятся к одному и тому же дню.'),
 S('Мне хочется быть там. Но если ты начнёшь искать меня глазами и собьёшься, лучше скажи сейчас. Где мне быть?'),
 H('Мне нравится, что ты спросил. Дай я попробую представить.'),
 N('Ты садишься спиной к окну, раскрываешь книгу наугад. Лука ждёт в дверях. Когда ты доходишь до середины страницы, становится ясно, чего ты захочешь, подняв голову.')],
 [['Попросить его сесть в первом ряду.',summerTrait.zest,H('Хочу видеть знакомое лицо, когда запнусь.'),S('Тогда я займу место пораньше.')],
 ['Встретиться после, у двери лавки.',summerTrait.zest,H('Я хочу узнать, как справлюсь сама. А потом пойдём вместе к морю.'),S('Буду снаружи. Сандалии надену старые.')]]],
 ['Проверка голоса',4,[
 N('В книжной лавке семь стульев и табурет с отпечатком банки краски. Девочка с косами пришла за тетрадями, но продавщица просит её помочь открыть верхнюю фрамугу. Девочка остаётся на подоконнике. Ты кладёшь рукопись на табурет. От окна тянет сквозняком, и верхний лист приходится придержать большим пальцем.'),
 N('Анна садится у полки с путеводителями. Рядом с ней устраивается Марта. Хозяйка спрашивает, как тебя представить. Ты вдруг понимаешь, что сама всю жизнь готовила чужие представления и ни разу не написала своё.'),
 H('Скажите только название. Дальше я сама.'),
 N('Первую фразу ты проглатываешь. Девочка у окна откладывает тетрадь. «Можно сначала? Там автобус проехал». И ты начинаешь сначала. Во второй раз у тебя хватает воздуха на всё предложение.')],
 [['Прочитать сцену у окна целиком.',summerTrait.voice,N('Ты даёшь женщине на кухне все семь страниц. Никто не смотрит на часы. На месте, где ей наконец удаётся начать письмо, Анна беззвучно шевелит губами.')],
 ['Отложить страницы и прочитать любимый абзац по памяти.',summerTrait.voice,N('Одно слово приходит другим. Ты оставляешь его. Девочка спрашивает после, можно ли списать эту строчку в тетрадь. Ты вписываешь новое слово карандашом.')]]],
 ['После чтения',3,[
 N('Когда стулья сложены, хозяйка протягивает тебе конверт. Внутри карточка небольшой редакции и записка. Женщина, сидевшая у двери, хотела бы прочитать твою следующую книгу и обсудить издание. На обороте приписано от руки, какая строчка ей понравилась. Ты узнаёшь её по первым трём словам. Вот, значит, как это выглядит, когда тебе отвечает читатель.'),
 N('Снаружи Лука покупает у мальчика на велосипеде два персика. Один помятый. Вы разламываете его пополам и съедаете первым, наклонившись над бордюром. Сок всё равно течёт по запястью. Завтра поезд, через неделю разговор с Эленой. А сейчас под ногами круглая косточка и тёплый вечер, у которого ещё осталось время.'),
 S('Что она написала? Если хочешь, прочти.'),
 H('Она спросила, над чем я работаю сейчас. И знаешь, я могу ответить.')],
 [['Написать редактору этим вечером.',summerTrait.business,N('«У меня есть первые две главы». Ты ставишь точку, вкладываешь главы в конверт и подписываешься своим именем. Потом открываешь третью главу. Впервые за это лето оставляешь почту непрочитанной.')],
 ['Сначала записать начало новой главы.',summerTrait.voice,N('На обороте железнодорожного билета умещается предложение. Ты ставишь дату. Луке приходится напомнить, что второй персик вы всё ещё несёте домой.')]]]
]);

const L=text=>({text,speaker:'city-lera'}), M=text=>({text,speaker:'city-mark'}), I=text=>({text,speaker:'city-nina'});
addEpisode(0,'Дежурный экземпляр',[
 ['После первого удара',10,[
 N('Колокол ударяет ещё раз. Ты машинально ждёшь третьего удара, а Джеймс уже ведёт большим пальцем по твоей ладони, будто считает секунды. В телефоне трещит дыхание Рут. У тебя за спиной, в стороне города, хлопает ещё одна дверь. В трубке запоздало повторяется тот же звук. Рут и правда в вашей квартире. Тем страшнее видеть наверху её поднятую руку.'),
 I('Элис, у тебя рукав мокрый?'),
 L('Что?'),
 I('Проверь. Я у нас в кухне, у меня стекло над мойкой дрожит от колокола. В нём видно мост. Ты там стоишь или уже лежишь?'),
 N('Ты трогаешь шерсть у локтя. Сухо. Рут выдыхает так шумно, что телефон царапает ухо. Джеймс отпускает твою руку, чтобы снять куртку, и тут же спохватывается. Ты сама берёшь у него куртку. Холодно стало именно сейчас.'),
 I('Когда расходились пролёты, у дежурной был журнал. Спроси, во сколько прошла смена. Я тогда буду знать, какой берег вижу.')],
 [['Спросить Рут, что видит она.',cityTrait.sixthSense,I('У меня на тебе жёлтый дождевик. Мы его выбросили, когда ты в восьмой класс пошла.'),N('Ты записываешь ответ на обороте билета. Сестра впервые рассказала, чего сама боится.')],
 ['Сказать, что сама перезвонишь с берега.',cityTrait.skepticism,L('Мне нужны обе руки. Я повешу трубку. Когда выйду на дорогу, позвоню сама.'),I('Хорошо. Я подожду.')]]],
 ['Чужая смена',9,[
 N('Будка у моста освещена настольной лампой. Пожилая дежурная чистит мандарин одной длинной спиралью. Когда ты говоришь про журнал, она спрашивает, из какой вы комиссии. Джеймс снимает шапку. «Тётя Эдит, это я». Женщина очень внимательно смотрит на его шрам. Потом достаёт ещё один мандарин.'),
 N('Ты открываешь жестяную коробку, найденную под красной лентой. На ключе выбито «Д». Эдит узнаёт ключ от ящика с дежурными листками. Кэтрин носила его сюда из управления, когда мать Эдит болела. За первой подробностью цепляется следующая. Джеймс смотрит на салфетку с мандариновыми косточками, словно только сейчас понял, что это за место.'),
 M('Мы сюда с братом после школы ходили. Она нас обоих кормила, хотя работала здесь только мама.'),
 L('Дома ты сказал, что у тебя никогда не было брата.'),
 M('Дома я смотрел на фотографию и ничего не чувствовал. А тут подумал, что надо спрятать косточки. Он глотал их, когда я отворачивался. Если я сейчас забуду, ты хоть это запомни.'),
 N('«Обоих?» — переспрашивает Эдит. И кладёт на стол три кучки долек, считая вас вместе с Джеймсом. Четвёртую машинально отделяет на чистую салфетку. Рука помнит быстрее, чем ей хотелось бы. Ты садишься рядом. Дежурная объясняет, что чистовой журнал каждый месяц сдавали в управление. У неё остались только листки, на которых считали минуты.'),
 L('Можно посмотреть один листок? Если на нём ваш домашний телефон, я закрою его рукой.')],
 [['Дать Эдит самой найти ту ночь.',cityTrait.loyalty,N('Она долго перебирает пачку. Джеймс за это время съедает все дольки, кроме четвёртой кучки. Когда Эдит подаёт нужный листок, её рука уже не дрожит.')],
 ['Назвать точную дату с перил.',cityTrait.skepticism,N('Эдит находит число сразу. «Никогда не понимала, почему оно здесь дважды». Она складывает лист пополам и совмещает одинаковые даты на просвет.')]]],
 ['Минус один',5,[
 N('На черновике две колонки. Слева дежурная отмечала людей, ушедших к маяку. Справа — вернувшихся. В строке за тот давний вечер — две девочки туда, одна обратно. Эдит всё-таки нашла её: сначала отыскала сегодняшнее число, потом такое же, написанное много лет назад. Над цифрой аккуратным отцовским почерком: «Исправить до пересменки». Ты знаешь этот почерк: отец всегда загибал хвост последней буквы вверх. Он подписывал так твои лыжи и варежки Рут.'),
 M('Я могу сказать, что это он. Я не могу сказать, кого он вычеркнул. Тогда я еле доставал до окна будки.'),
 N('Эдит не даёт забрать листок. Зато находит старую копирку и чистую бумагу. Пока ты обводишь запись, Джеймс держит лампу. У слова «обратно» есть продолжение, которого не было видно при верхнем свете. В бумаге продавлен адрес. Стейшн-роуд, квартира шесть. Эдит застёгивает кофту как перед выходом.'),
 N('«Это моя квартира, — говорит она. — Там в детской до сих пор кто-то делает уроки. А я живу одна».')],
 [['Договориться о встрече утром.',cityTrait.loyalty,L('Давайте при свете. Мы втроём придём, и ключ останется у вас.'),N('Эдит вынимает из ящика будильник и ставит стрелку на семь.')],
 ['Спросить, что за уроки.',cityTrait.sixthSense,N('«Читает по слогам. Когда ошибается, начинает сначала». Джеймс вдруг отворачивается. По дороге домой он признаётся, что учил брата читать именно так.')]]]
]);

addEpisode(0,'Комната на Стейшн-роуд',[
 ['Пока кипит чайник',4,[
 N('У Эдит линолеум в кухне протёрт двумя полукругами от ножек табурета. Она ставит табурет точно в эти следы. За тонкой стеной слышно, как кто-то шепчет: «При-стань». Потом снова. Джеймс берётся за ручку детской, но Эдит велит снять ботинки. Смешное требование действует лучше окрика. Он садится и долго распутывает мокрый шнурок.'),
 M('Когда мой брат боялся читать вслух, я ставил чайник. Пока шумела вода, его почти не было слышно. Он успевал попробовать.'),
 L('Как его звали?'),
 M('Том. Я сегодня с утра несколько раз произнёс это в машине, прежде чем смог сказать тебе.'),
 N('Ты наливаешь воду. Шёпот за стеной делается смелее. Голос читает по слогам уже вполне знакомые слова: прибытие, пристань, пересадка. Это расписание катера. В детстве его печатали на последней странице районной газеты.')],
 [['Спросить через дверь, куда идёт катер.',cityTrait.sixthSense,N('Шёпот смолкает. Потом мальчик очень разборчиво говорит: «На тот берег только взрослым». Эдит закрывает глаза. Кажется, это её собственные слова.')],
 ['Подвинуть Джеймсу стул у двери.',cityTrait.loyalty,M('Том, я подожду, пока дочитаешь.'),N('Он садится прямо в носках. Шёпот сбивается, но всё-таки доходит до конца строки.')]]],
 ['Второй завтрак',6,[
 N('Когда чайник выключается, в комнате становится тихо. Эдит сама открывает дверь. Там гладильная доска, зимние пальто и на подоконнике катушечный магнитофон. Кнопка воспроизведения поднята. Шнур аккуратно намотан на ручку. Ты трогаешь пластик. Холодный.'),
 N('В коробке под столом нашлась газета с расписанием. На полях красным карандашом отмечены слова для чтения. «Я учила его по воскресеньям, — говорит Эдит. — Его мать работала. У нас был второй завтрак сразу после первого. Такая глупая игра». Она помнит вкус каши с вареньем. Имя мальчика ей приходится спросить у Джеймса.'),
 M('Том. Можно я запишу, что вы сейчас вспомнили? Для себя.'),
 N('Эдит просит сперва налить ей чаю. Потом рассказывает подозрительно будничную вещь. В ту ночь ваш отец пришёл с двумя девочками и мокрым свёртком. Попросил полотенца. Одной из девочек понадобились сухие вещи. Эдит отдала жёлтый дождевик своего племянника.')],
 [['Позвонить Рут при Эдит.',cityTrait.loyalty,I('Ты всегда говорила, что дождевик был твой. А я помню, как чужое имя на воротнике тёрло шею.'),N('Ты кладёшь трубку между вами на стол. Обеим женщинам теперь есть о чём спросить друг друга.')],
 ['Сначала дать Джеймсу записать историю про брата.',cityTrait.loyalty,N('Эдит рассказывает про второй завтрак ещё раз и всякий раз добавляет деталь. Джеймс пишет вверху страницы «Том любит малиновое». Он наконец может написать это в настоящем времени.')]]],
 ['Карман дождевика',5,[
 N('Дождевик лежит на антресоли в пакете из обувного магазина. Эдит узнала жёлтый край, когда искала полотенца. Ты пальцами проверяешь подкладку. Внутренний карман зашит тремя длинными стежками, какими отец всегда закрывал прорехи перед стиркой. Эдит приносит распарыватель и отдаёт его тебе ручкой вперёд.'),
 N('Ты снова набираешь сестру и просишь Эдит поднести трубку ближе. Ей тоже хочется услышать, что зашито в кармане.'),
 N('В кармане круглая жестянка с засохшей переводной картинкой. Внутри несколько молочных зубов, медная пуговица и сложенный вчетверо лист из школьной тетради. Детский список сокровищ. Четыре подписи под ним. Ты узнаёшь свою по украшениям над каждой буквой. Подпись Тома — отпечаток пальца в чернилах. Писать он ещё не умел.'),
 L('Мы знали друг друга до той ночи. Все четверо. Почему я помнила только Рут?'),
 M('Переверни.'),
 N('На обороте схема пристани. Крестик стоит у низкой двери под сходнями. Рядом твоей рукой выведено: «Если опять забудем, ключ у меня». Из телефона доносится голос Рут. «Элис, какой ключ висит у тебя дома на связке с тех пор, как ты уехала?»')],
 [['Достать связку и описать Рут самый маленький ключ.',cityTrait.skepticism,N('Ты семь лет считала его ключом от почтового ящика. «Два зубца и дырка сбоку?» На ладони у тебя именно такой. Теперь вы обе знаете, куда идти утром.')],
 ['Попросить Джеймса пойти с тобой к пристани.',cityTrait.loyalty,M('Пойду. А ключ пусть будет у тебя.'),N('Он протягивает раскрытую ладонь. Ты кладёшь в неё жестянку с отпечатком брата. Впервые с момента встречи вы оба несёте что-то своё.')]]]
]);

// The request made before the reading determines where Sasha listens.
const seasonFramesBeforeReading = summerSceneFrames;
summerSceneFrames = function(run) {
 const frames = seasonFramesBeforeReading(run);
 if (run.step !== 45) return frames;
 const seat = run.decisions?.[44] === 0
  ? N('В первом ряду Лука пытается сложить длинные ноги под детским стулом. Ты улыбаешься раньше, чем успеваешь испугаться. Он всё-таки пришёл первым.')
  : N('За стеклом мелькает знакомая полосатая рубашка. Лука машет тебе двумя пальцами и отходит от витрины. Когда ты поднимаешь голову от листа, в зале только читатели.');
 return [...compactFrame(seat), ...frames];
};

addEpisode(0,'Под сходнями',[
 ['Отлив',5,[
 N('На нижней ступеньке Рут снимает перчатку зубами. Ты узнаёшь этот жест и вдруг вспоминаешь вкус собственной мокрой шерстяной варежки. Вот на какой высоте была щеколда, когда вам обеим приходилось тянуться. Сейчас она приходится тебе по колено.'),
 I('Если я опять скажу, что плохо помню, дай мне минутку. Мне легче, когда никто за меня не заканчивает.'),
 N('Маленький ключ поворачивается так легко, что ты по инерции стукаешься костяшками о дверь. Изнутри отвечают тремя ударами. Джеймс приседает рядом. Ещё три. На этот раз ты видишь, как вздрагивает доска.')],
 [['Подождать следующего удара.',cityTrait.sixthSense,N('Под сходнями проплывает щепка. Вода уже неподвижна, когда в дверь стучат снова.')],
 ['Дать Рут открыть дверь.',cityTrait.loyalty,N('Она цепляет щеколду указательным пальцем. «Я была левшой», — говорит она с удивлением. Ты помнишь, сколько раз отец перекладывал ей ложку.')]]],
 ['Четыре кружки',6,[
 N('В тесной каморке четыре эмалированные кружки висят на гвоздях. Когда дверь открывается, её край задевает первую. Ручки перестукиваются. До четвёртой звук не доходит. Она набита песком.'),
 M('Моя была с синей каймой. Том всегда хотел меняться.'),
 N('Джеймс снимает синюю кружку. Вторая сама раскачивается на гвозде. Ты подставляешь ладонь. Холодный ободок ложится в неё, как подбородок ребёнка, которому надоело держать голову.')],
 [['Вытряхнуть песок в платок.',cityTrait.skepticism,N('В песке белеют крошки мела. Под полкой сохранился обломок с таким же синим следом от эмали.')],
 ['Подержать кружку, пока Джеймс говорит.',cityTrait.loyalty,M('Мы с тобой тогда поменялись, Том. Я помню. Можешь оставить её себе.'),N('Железо перестаёт дрожать у тебя в руке.')]]],
 ['Доска учёта',5,[
 N('Рут ложится на живот. Ты уже хочешь удержать её за щиколотку, когда она просит мел. Из-под полки показывается её рука, испачканная синей пылью. На нижней стороне доски четыре коротких чёрточки. Рядом пятая, перечёркнутая поперёк.'),
 I('Мы отмечали, сколько человек зашло. Последний должен был стереть за собой. Пятая моя. Я вернулась за Томом.'),
 L('Ты его видела?'),
 I('Я слышала, как он звал меня с берега. А за дверью он в это время держал меня за руку.')],
 [['Срисовать отметки в записную книжку.',cityTrait.skepticism,N('Возле пятой черты ты замечаешь слово «здесь». У буквы пропущена перекладина. Так до сих пор пишет Рут.')],
 ['Сесть рядом, пока сестра не захочет встать.',cityTrait.loyalty,N('Вы лежите плечом к плечу. Снизу пристань пахнет огуречной кожурой. Ты забыла этот запах, а теперь узнаёшь даже лето.')]]]
]);

addEpisode(0,'Проба голоса',[
 ['Условное слово',4,[
 N('На кухне Эдит ставит перед Рут сахарницу. Сестра опускает в чай три кусочка, хотя пьёт без сахара. «Тогда я спросила у Тома, что мы прячем в сахарнице. Тот, на берегу, сказал: сахар. Тот, рядом со мной, сказал: зубы». Ложечка останавливается. «А потом я отпустила его руку. Я ведь могла ошибиться».'),
 M('Могла. Ты была маленькая. Что сделал он?'),
 I('Застегнул мне пальто. Нижнюю пуговицу в верхнюю петлю.')],
 [['Попросить показать, какой рукой.',cityTrait.loyalty,N('Рут тянется к тебе левой. Ей приходится встать сбоку. Теперь вы знаете, где он стоял, когда дверь открылась.')],
 ['Налить Рут свежего чаю.',cityTrait.skepticism,N('Она греет пальцы о новую чашку. «Мне всё это время казалось, что, если я расскажу, ты спросишь, зачем я его бросила». Ты пододвигаешь ей и свою ладонь.')]]],
 ['Чистая катушка',6,[
 N('Эдит приносит магнитофон из детской. На коробке чистой ленты карандашом выведена цена. Она вставляет вилку в розетку и просит каждого назвать себя. Лента медленно перебегает с катушки на катушку. В наушнике твой голос кажется голосом Рут после простуды.'),
 L('Если с берега позовут снова, хоть узнаем, что именно услышали.'),
 N('Эдит перематывает ленту. Вы назвали три имени. Теперь за ними слышно четвёртое. Это голос Эдит. «Здесь», — отвечает она кому-то, хотя всё время молча следила за катушкой.')],
 [['Дать Эдит наушник.',cityTrait.sixthSense,N('Услышав себя, Эдит выпрямляется. «Так в школе отвечают на перекличке. Я сорок лет не произносила это таким голосом».')],
 ['Переписать услышанное по порядку.',cityTrait.loyalty,N('Между третьим именем и словом «здесь» хватает места ровно на один вопрос. Ты оставляешь в тетради пустую строку.')]]],
 ['Очередь отвечать',4,[
 N('Эдит достаёт из буфета конверт со своими школьными карточками. На одной она в матроске сидит на тех же сходнях. Оборот подписан матерью. «В первый раз после возвращения». Джеймс переворачивает карточку обратно. У маленькой Эдит пальто застёгнуто вкось.'),
 N('«Я думала, это я сама так одевалась», — говорит она. На пристань ей хочется пойти сегодня, пока не поднялась вода. У выхода она долго выбирает между хорошими ботинками и старыми. Надевает старые.')],
 [['Отдать Эдит карточку в дорогу.',cityTrait.loyalty,N('Она прячет её под манжету. «Там я себя иногда хуже помню. Хорошо, что будет на кого посмотреть».')],
 ['Предложить Эдит идти под руку.',cityTrait.loyalty,N('Она опирается на тебя только на последней ступеньке. Дальше вы идёте так просто потому, что обеим удобно.')]]]
]);

addEpisode(0,'Последний по списку',[
 ['Когда назовут',5,[
 N('У деревянной двери Эдит вынимает карточку. Глядя на свои детские колени, она вспоминает правила. «Там зовут, пока кто-нибудь не отзовётся за тебя. Мы думали, это игра». С того берега доносится голос матери Джеймса. Он узнаёт её по тому, как она берёт воздух между двумя слогами имени Томаса.'),
 M('Мама так кричала из сада. Я чуть не сказал ей, что мы здесь.'),
 N('Джеймс спускается по ступенькам и называет брата сам. Совсем тихо. Из каморки ему отвечает скрип подошвы.')],
 [['Приоткрыть дверь на ширину ладони.',cityTrait.sixthSense,N('Сначала видна только грязь на носке башмака. Потом носок загибается вверх. В башмаке живые пальцы.')],
 ['Подождать вместе с Джеймсом.',cityTrait.loyalty,N('Он протягивает тебе локоть. Вы дышите вразнобой, и ещё долго ни одному из вас не приходится слушать полную тишину.')]]],
 ['Сбитая петля',6,[
 N('Мальчик выходит боком. Одна пуговица болтается на нитке. Джеймс садится на нижнюю ступеньку, и теперь они почти одного роста. Том ощупывает ладонью его щёку.'),
 M('Колючая? У меня утром очередь была в ванную.'),
 N('Том кивает, очень серьёзно. «У тебя раньше обе были гладкие». От этой простой обиды у Джеймса течёт из носа. Пока он ищет платок, мальчик вытирает ему лицо рукавом. С другого берега опять кричат, но теперь Том сам прикрывает дверь.')],
 [['Спросить Тома, хочет ли он закрыть её на ключ.',cityTrait.loyalty,N('Он качает головой. «Там темно». Ты оставляешь ключ в замке со стороны берега.')],
 ['Показать Тому его жестянку.',cityTrait.sixthSense,N('Он пересчитывает зубы. «Один вообще кошачий». Джеймс впервые смеётся при брате своим взрослым голосом.')]]],
 ['За столом',4,[
 N('У Эдит не хватает приборов. Ты ешь варенье из блюдца ручкой ложки, Рут придерживает Тому слишком большую чашку. Он засыпает прежде, чем остывает чай. Джеймс остаётся у дивана. Эдит идёт за доктором и берёт карточку, чтобы по дороге отнести её матери на могилу.'),
 N('Когда вы моете посуду, Рут закатывает рукава. На запястье у неё след твоих пальцев. Ты всё-таки держала её сильнее, чем думала. Сестра брызгает в тебя водой. Вы стоите и тихонько хихикаете, чтобы не разбудить мальчика. В прихожей звонит телефон.'),
 I('Я возьму. В конце концов, я уже здесь.'),
 N('Ты слышишь, как она называет адрес доктору. Потом совсем другим голосом спрашивает: «А кто у вас дал мой номер девочке в жёлтом?»')],
 [['Записать адрес, который диктуют Рут.',cityTrait.skepticism,N('Впервые за эти дни в записной книжке появляется место, куда вас позвали при свидетелях. Рут проверяет номер дома.')],
 ['Уговориться с сестрой идти вдвоём.',cityTrait.loyalty,I('После завтрака. Сперва я хочу узнать, что он скажет про наш кошачий зуб.'),N('За стеной тоненько звякает ложка. Том уже проснулся.')]]]
]);

addEpisode(1,'Обратный билет',[
 ['Окно по ходу',3,[
 N('На перроне Лука берёт твой чемодан обеими руками. Из-за этого прощаться приходится локтями. Вы оба смеётесь, а когда он ставит чемодан на полку, до свистка остаётся целая минута, и теперь непонятно, куда девать руки.'),
 S('Я вчера придумал замечательное прощание. Там поезд сразу трогался.'),
 H('Можем начать с середины.'),
 N('Он целует тебя в уголок рта. Соседка по купе деликатно закрывает глаза младенцу, который и так спит.')],
 [['Назначить встречу у книжной лавки через неделю.',summerTrait.business,N('Лука записывает число на манжете. «Домой приду с поднятой рукой, а то постирают».')],
 ['Попросить прислать письмо до встречи.',summerTrait.business,N('Ты пишешь адрес на обороте билета и отрываешь уголок. Лука ещё держит бумажку в поднятой руке, когда перрон кончается.')]]],
 ['Поля',2,[
 N('В редакции для посетителя отведена половина стула. На другой лежат пачки корректур. Ты достаёшь из чемодана свою копию двух глав. Редактор снимает очки. Та самая женщина из лавки. Она помнит наизусть строчку про окно, но спрашивает про женщину, которая его мыла.'),
 H('У неё в книге одна реплика.'),
 N('«Угу. Она говорит: подвиньтесь. А куда ей самой деваться, когда вы закрываете окно?» На полях у тебя всегда тесно от чужих поправок. Сегодня там впервые хватает места на чей-то вопрос.')],
 [['Прочитать реплику вслух.',summerTrait.voice,N('Ты слышишь в ней раздражение, которого никогда прежде не замечала. Рядом выводишь: «Уже второй раз просит».')],
 ['Попросить день на ответ.',summerTrait.business,N('Редактор сдвигает корректуры, освобождая тебе весь стул. «Я по средам здесь до шести. Приходите даже без ответа».')]]],
 ['Ведро',4,[
 N('На лестнице женщина отжимает тряпку. Ты честно дожидаешься, пока она закончит ступеньку, и только потом замечаешь, что загородила ей ведро. Вы обе делаете шаг вправо. Потом влево. Наконец она просто переставляет ведро тебе в руки. «Донесите вниз, раз уж по пути».'),
 N('Внизу ты садишься на чемодан. В тетради появляется первая строка третьей главы, которая тебе нравится и на второе чтение. «Ведро я ей дала, чтобы хоть раз спустилась с тяжестью и узнала, где болтается перила». Ты исправляешь последнее слово на «поручень». Потом возвращаешь ошибку до среды.')],
 [['Переписать абзац для редактора.',summerTrait.voice,N('На хорошем листе ты оставляешь широкое поле. Интересно, за что она зацепится теперь.')],
 ['Послать Луке открытку про ведро.',summerTrait.zest,N('Целиком фраза не помещается. Ты рисуешь ведро вместо подписи и долго улыбаешься у почтового ящика.')]]]
]);

addEpisode(1,'Бумажная полоса',[
 ['На обороте афиши',4,[
 N('Через неделю у книжной лавки Лука разворачивает длинную бумажную полосу. Элена только что передала её с посыльным из типографии. Это пробный оттиск для афиш. Твоё имя и имя Анны стоят рядом. Между ними наборщик вставил крошечный листок плюща.'),
 S('Анна сказала, что вы теперь похожи на супругов, которые торгуют оливковым маслом. Потом попросила второй оттиск маме.'),
 N('В нижнем углу Элена карандашом приписала место и час просмотра новой начальной надписи. До сеанса полчаса. Лука несёт полосу над головой, чтобы ветер не размазал краску о платье.')],
 [['Попросить Луку прочесть афишу с тротуара напротив.',summerTrait.business,N('Он без запинки читает оба имени, зато путает час сеанса. Ты обводишь слишком мелкие цифры для наборщика.')],
 ['Взять полосу за другой конец.',summerTrait.zest,N('На повороте вам приходится переговариваться, как двум грузчикам со шкафом. К дверям вы подходите удивительно слаженно.')]]],
 ['Сосчитать до пяти',2,[
 N('В пустом зале пахнет сырой мешковиной. На полотне вспыхивает новая надпись. Ты успеваешь прочесть свою фамилию и половину Анниной. Потом женщина на экране уже чинит карандаш. Рядом девочка из лавки шепчет конец по афише у себя на коленях.'),
 H('Давно ты читаешь так быстро?'),
 N('«Я заранее выучила». Она говорит это с гордостью. Киномеханик, стоящий в проходе, снимает кепку. Ему-то ни разу не пришло в голову читать титр. Он знает, что там написано.')],
 [['Предложить механику самому прочесть оба имени вслух.',summerTrait.voice,N('На середине фамилии Анны экран светлеет. Он досадливо щёлкает языком и сам зовёт Элену в будку.')],
 ['Попросить девочку прочитать вместе с тобой.',summerTrait.zest,N('Вы доходите до плюща, когда надпись исчезает. Девочка поднимает руку, как в школе. «Можно ещё раз, только чтоб мы успели?»')]]],
 ['Место склейки',2,[
 N('Элена просит заказать более длинный кусок плёнки с надписью. К вечернему сеансу он из лаборатории не придёт. У кассы уже ждут люди. Анна пальцем выводит на пыльном стекле первую букву своей фамилии. «Я целый день боялась, что окажется стыдно просить ещё две секунды».'),
 H('А оказалось?'),
 N('«Оказалось, я хочу четыре». Кассирша распахивает окошко, и буква уезжает в стену. Анна решает остаться на вечер и прочесть короткое объявление перед показом. Твоё место она оставляет за тобой.')],
 [['Выйти вместе с Анной.',summerTrait.business,N('Она запинается на твоём имени, ты на её. В темноте кто-то шикает на человека, который громко разворачивает конфету. Вас хотят дослушать.')],
 ['Записать для Анны точную формулировку.',summerTrait.voice,N('Ты остаёшься у двери. Анна произносит написанное и добавляет от себя: «А теперь, пожалуйста, посмотрите, какой у нас вышел карандаш».')]]]
]);

addEpisode(1,'Среда до шести',[
 ['Рубашка на стуле',3,[
 N('Утром Лука пришивает пуговицу к рубашке суровой ниткой, какой обычно стягивают посылки. На столе лежит приглашение ехать с осветителями на съёмки в Геную. На три недели. Он дважды обрывает нитку зубами, оба раза слишком коротко.'),
 S('Я хотел спросить, поедешь ли ты. А вчера услышал, как ты договариваешься о среде. Я бы на твоём месте хотел туда попасть.'),
 H('А я на своём месте хочу, чтобы ты всё равно спросил.')],
 [['Договориться о воскресном поезде в Геную.',summerTrait.zest,N('Лука оставляет тебе адрес мастерской. «Если меня не будет, спроси того, кто хуже всех шьёт. Сразу покажут, куда я пошёл».')],
 ['Договориться писать по средам.',summerTrait.zest,N('Вы делите пачку конвертов поровну. Лука просит первый, с криво наклеенной маркой. «Уже похож на письмо от тебя».')]]],
 ['Пустая половина',4,[
 N('В среду стул в редакции свободен целиком. Редактор раскладывает три главы веером. «Вот что я могу предложить сейчас. Третью главу берём в воскресный выпуск отдельно. На книгу денег пока не обещаю». Она называет сумму. Столько стоит комната на месяц, если самой стирать простыни.'),
 N('Ты спрашиваешь, вернётся ли к тебе глава, когда ты принесёшь книгу. Редактор перечитывает короткий договор, морщит нос и подаёт тебе своё перо. «Впишите: для одного выпуска. И мне копию, пожалуйста».')],
 [['Сверить обе копии вслух.',summerTrait.business,N('На слове «одного» вы обе замолкаете проверить окончание. На этот раз оно совпадает. Перо чуть цепляет бумагу под твоей фамилией.')],
 ['Попросить самой выбрать строчку для заголовка.',summerTrait.voice,N('Редактор соглашается и ждёт, пока ты внесёшь в обе копии условие об одном выпуске. Потом вы примеряете слово «Ведро» посередине чистой полосы. Оно там хорошо сидит.')]]],
 ['Один выпуск',4,[
 N('В воскресенье за прилавком книжной лавки торчит макушка девочки с косами. Она помогает хозяйке складывать свежие газеты. На верхней твоё имя согнуто аккурат пополам. Девочка расправляет лист локтем. «Так дороже?» Ты платишь обычную цену и просишь второй экземпляр для Анны.'),
 N('На скамейке уже сидит женщина с твоей газетой. Она прижимает пальцем край, чтобы ветер не перелистнул раньше времени. Ты узнаёшь это движение. Так же ты держала лист на своём первом чтении. Женщина дочитывает, складывает газету и заворачивает в неё три ещё тёплых булочки. Почему-то именно от этого у тебя щиплет глаза.')],
 [['Написать Луке, как пахнет первая публикация.',summerTrait.zest,H('Анисом. Держу пари, такого ты не угадал бы.'),N('Ты кладёшь письмо в конверт. Крошка со скамейки попадает под клапан и едет в Геную вместе с ним.')],
 ['Начать следующую главу прямо на скамейке.',summerTrait.voice,N('«Первую мою читательницу я узнала бы по рукам». Ниже остаётся почти чистая страница. Ты кладёшь на угол тяжёлую связку ключей и продолжаешь писать.')]]]
]);

// These scenes use narrator frames throughout, including quoted speech.
function chapterScene(title, location, paragraphs, options) {
 return [title, location, paragraphs.map(N), options.map(([label, stat, response])=>[label, stat, N(response)])];
}

addEpisode(1,'Воскресная почта',[
 chapterScene('Пять сольдо',4,['Хозяйка лавки просит пять сольдо за твой собственный конверт. «Отправитель положил внутрь железку. Почта взвесила». Железка оказывается ключом от ящика в вашем прежнем доме. Карло пишет, что там остались твои тетради. Внизу приписка мельче адреса: «Я прочёл про ведро. На этот раз купил газету сам».'],[
 ['Назначить час у консьержки.',summerTrait.business,'Ты просишь оставить ящик внизу. Ехать на этаж, где до сих пор знаешь каждую щель в паркете, пока рано.'],
 ['Спросить, какая строчка запомнилась.',summerTrait.voice,'На обороте открытки остаётся ровно одна строка. Если Карло захочет ответить, ему придётся выбрать.']]),
 chapterScene('За стеклом',2,['На вокзале в Генуе Лука узнаёт тебя сквозь матовое стекло по тому, как ты считаешь мелочь на ладони. В мастерской сохнут фотографии порта. На одной из них женщина держит сеть, и Лука трижды испортил отпечаток, пытаясь разглядеть, что у неё в кулаке. «Спроси её», — говоришь ты. Он смотрит так, будто ты открыла в стене дверь.'],[
 ['Выйти с ним искать рыбачку.',summerTrait.zest,'У причала она разворачивает кулак. Леденцы для внука. Лука покупает вам по такому же, и всю дорогу вы старательно говорите с леденцами за щекой.'],
 ['Попросить портрет на память.',summerTrait.zest,'Лука прячет аппарат и становится у стены сам. До щелчка вы оба успеваете понять, чей портрет тебе хотелось увезти.']]),
 chapterScene('Дно ящика',3,['Через два дня консьержка выдаёт тебе ящик под расписку. Под тетрадями лежит конверт с именем Анны. Клапан цел. На конверте рукой Карло записана дата за месяц до съёмок. В тот день он ещё уверял тебя, что никто другой рукописи не видел.'],[
 ['Отнести письмо Анне.',summerTrait.business,'Анна вскрывает его ножом для хлеба. «Моя первая смета. Я тогда ещё думала, что мне заплатят за пробу».'],
 ['Попросить Анну открыть его при бухгалтере.',summerTrait.business,'Она назначает встречу на утро и убирает конверт в хлебницу. «Сюда уж точно никто бумаги складывать не станет».']])
]);

addEpisode(1,'Цена пробной страницы',[
 chapterScene('Копирка',4,['Бухгалтер снимает очки. Чтобы выдать Анне деньги, ему нужна подпись заказчика. Карло, вызванный запиской, берёт перо и по привычке поворачивает лист к тебе. Ты ждёшь. Он медленно придвигает его обратно и расписывается сам. Анна пересчитывает деньги дважды. Второй раз уже просто от удовольствия.'],[
 ['Остаться поговорить с Карло.',summerTrait.zest,'«Я так привык, что ты договариваешь за меня». Он ждёт. Впервые неловкая пауза целиком достаётся ему.'],
 ['Проводить Анну в лавку.',summerTrait.zest,'Она покупает туфли, меняет их на полразмера больше и выходит прямо в новых. Коробку со старыми несёшь ты.']]),
 chapterScene('Две чашки',4,['У буфета Карло пытается вернуть чашку с трещиной. Хозяин поворачивает её боком: это тень от оконной рамы. Вы смеётесь одновременно, как прежде. Потом он говорит: «Я помню, как с тобой легко. Мне куда труднее помнить, как тебе было со мной». За окном разгружают персики. На разговор остаётся столько времени, сколько ты сама захочешь.'],[
 ['Предложить иногда пить кофе вдвоём.',summerTrait.zest,'Он записывает час на манжете. «Только кофе», — уточняешь ты. Он перечёркивает нарисованный было цветок, оставляет цифры.'],
 ['Закончить разговор за этой чашкой.',summerTrait.zest,'Карло кивает. Вы делите счёт. На улице тебе впервые не приходится подбирать слова для следующей встречи.']]),
 chapterScene('Отпечаток с полями',3,['Хозяйка пансиона вручает плотный пакет из Генуи. Лука прислал снимок пустого стула, где ты сидела в мастерской. На обороте объясняет: «Когда ты ушла, я увидел, что поставил его в единственное солнечное пятно. Хочется думать, нарочно».'],[
 ['Написать, что поцелуешь его при встрече.',summerTrait.zest,'Ты дважды начинаешь письмо с погоды. В конверт уходит третий лист, всего с одной строчкой.'],
 ['Прислать страницу о мастерской.',summerTrait.voice,'Ты описываешь запах мокрой бумаги. Внизу просишь Луку проверить, правда ли стул скрипит, когда с него встают.']])
]);

addEpisode(1,'Столик на одного',[
 chapterScene('Ранний поезд',2,['Лука приезжает утренним поездом. На щеке отпечатался шов от саквояжа. Ты проводишь по нему большим пальцем, и он замирает посреди потока людей. Носильщику приходится обойти вас с обеими тележками.'],[
 ['Поцеловать Луку.',summerTrait.zest,'«Я сейчас уроню саквояж», — успевает сказать он. Ты ставишь его на перрон. Поцелуй выходит долгим и гораздо менее аккуратным, чем его фотографии.'],
 ['Позвать его завтракать.',summerTrait.zest,'Он заказывает две булки и отдаёт тебе ту, у которой подгорел край. За эти недели он успел выучить про тебя даже такое.']]),
 chapterScene('Исправление',4,['В лавке Карло приносит Анне квитанцию. Она сама убирает её в папку. Он остаётся у двери, и ты вдруг замечаешь, сколько места между вами теперь свободно. «Если когда-нибудь захочешь снова со мной гулять, я бы начал с этого угла. В прежнюю квартиру я тебя звать не стану».'],[
 ['Назначить первое свидание после разрыва.',summerTrait.zest,'«Завтра. У этого угла». Ты сама берёшь его за руку и сама отпускаешь. Карло стоит ещё минуту, словно боится затоптать место, откуда вы начнёте.'],
 ['Попрощаться с Карло у двери.',summerTrait.zest,'Он поднимает руку на прощание. В стекле за его плечом ты видишь Анну: она примеряет квитанцию к рамочке из-под семейного портрета.']]),
 chapterScene('Крошки на гранке',4,['Редактор кладёт перед тобой воскресную полосу. Внизу оставлено пустое место для названия следующей главы. Ты пишешь «Столик на одного». «А если к ней подсядут?» — спрашивает редактор. Ты смахиваешь с гранки крошки. «Тогда ей придётся попросить второй стул».'],[
 ['Начать главу с приглашения.',summerTrait.voice,'В первой фразе женщина у окна чуть поднимает руку. Ты оставляешь за ней право выбрать, кому она машет.'],
 ['Начать с завтрака героини.',summerTrait.voice,'Ты даёшь ей кофе, целый персик и утренний выпуск. Впервые в твоей книге кому-то удаётся спокойно доесть.']])
]);

addEpisode(0,'Бюро находок',[
 chapterScene('Дом с весами',4,['Адрес, который записала Рут, приводит вас к почтовым весам. За перегородкой сидит женщина примерно твоих лет с чернильным пятном на подбородке. «Вера Белл. Можете звать Верой. А пятно давно?» По телефону именно она дала доктору номер Рут. Девочка в жёлтом пришла сюда отправить пустую посылку самой себе.'],[
 ['Показать Вере пятно в зеркальце.',cityTrait.loyalty,'Она нечаянно размазывает его ещё шире. «Ну вот. Теперь хотя бы симметрично». Тебе нравится, что она смеётся первой.'],
 ['Попросить квитанцию.',cityTrait.skepticism,'Под копиркой проступает место выдачи: старая паромная касса. Вес посылки три унции.']]),
 chapterScene('Три унции',5,['Джеймс привёл Тома к весам. Мальчик кладёт на чашу кошачий зуб, потом снимает: «Это моё». Джеймс вместо него выкладывает три медяка. Том показывает, как девочка прятала в коробку воздух: прикладывала рот к дырочке и долго говорила.'],[
 ['Попросить Джеймса пройти с тобой до кассы.',cityTrait.loyalty,'Он укладывает пальцы в твою ладонь. «Если услышу маму, напомни, что она терпеть не могла паром».'],
 ['Попросить Веру захватить весы.',cityTrait.skepticism,'Она несёт их на бедре, как ребёнка. По дороге признаётся, что в детстве взвешивала письма от отца: длинные берегла на воскресенье.']]),
 chapterScene('До востребования',6,['В кассе застрял выдвижной лоток. Рут тянет за ручку, ты толкаешь снизу. Узкая коробка выпадает на пол и произносит голосом Тома: «Отдайте ей мой плащ». Под бечёвкой — билет на детское место. На сгибе от воды осталась жёлтая краска.'],[
 ['Спросить Тома про плащ.',cityTrait.sixthSense,'«Она дрожала». Он протягивает обе руки, показывая, как застёгивал на незнакомке большие пуговицы.'],
 ['Развернуть билет.',cityTrait.skepticism,'Под сгибом проступает второе место. Кто-то пробил оба одним щелчком компостера.']])
]);

addEpisode(0,'Второе место',[
 chapterScene('Перепись',4,['Джеймс приносит школьную фотографию. Краешек отрезан ножницами. Из-за рамки вместо последней ученицы выглядывает один локоть. «У нас кончились деньги на большую рамку», — говорит он. На обороте сохранились все подписи. Девочка у локтя вывела своё имя так крупно, что хватило и соседу: Элси.'],[
 ['Посидеть с Джеймсом над снимком.',cityTrait.loyalty,'Он пробует произнести имя. Ты обнимаешь его за плечи, и в этот раз он позволяет тебе подержать и фотографию, и его самого.'],
 ['Найти Элси в книге Веры.',cityTrait.skepticism,'Вера ведёт ногтем по строке. Элси Белл. Внезапно ты узнаёшь этот одинаковый широкий росчерк у двух сестёр.']]),
 chapterScene('Примерка',4,['Вера достаёт из шкафа один жёлтый башмак. «Младшая всегда прятала второй, когда не хотела в школу». Она суёт руку в носок и вынимает бумажный шарик. На нём детским почерком выведено: «Если назову себя, придётся сойти». Вера садится прямо на пол.'],[
 ['Сесть рядом и взять Веру за руку.',cityTrait.loyalty,'Она поворачивает ладонь вверх. «Ты бы мне понравилась и в какой-нибудь обыкновенный четверг», — говорит она, глядя прямо на тебя.'],
 ['Позвать Рут читать записку вместе.',cityTrait.loyalty,'Рут приносит чай в трёх разномастных чашках. Бумажку вы расправляете общими усилиями.']]),
 chapterScene('Не тот звонок',5,['На пристани звенит колокол. Вера ударяет в него башмаком. Звук стеклянный, короткий. Из-под сходней отвечают два удара. Рут успевает поймать за рукав Тома: он уже занёс ногу над водой. «Ей нужен не я. Ей нужен берег, где можно сойти».'],[
 ['Дать Элси услышать плеск у ступеней.',cityTrait.sixthSense,'Ты опускаешь в воду доску. Из тумана доносится скрип точно такой же доски под чьей-то ногой.'],
 ['Попросить Веру позвать сестру домой.',cityTrait.loyalty,'Вера набирает воздух. «Второй башмак я всё ещё ищу». В тумане кто-то начинает хихикать.']])
]);

addEpisode(0,'Сухие башмаки',[
 chapterScene('Билет в один конец',6,['Из тумана выходит нос лодки. Элси держит билет между зубами, чтобы обеими руками вцепиться в сиденье. Джеймс снимает пальто и стелет на мокрую ступеньку. «Сухое место. Вот сюда». Элси прыгает. Сквозь пальто сразу проступает влага, зато подошвы у девочки совершенно сухие.'],[
 ['Поддержать Джеймса, когда лодка отойдёт.',cityTrait.loyalty,'Он прислоняется лбом к твоему виску. «Потом хочу опять вот так постоять. Где-нибудь, где есть музыка и приличный пол».'],
 ['Принести Вере второй стул.',cityTrait.loyalty,'Сёстры садятся колено к колену. Элси смотрит на взрослые руки Веры и осторожно примеряет к каждому пальцу свой.']]),
 chapterScene('После шести',4,['Доктор оставляет обеих девочек под присмотром Рут: одну маленькую и одну, по собственному её выражению, переросшую диспансер. За окном Джеймс изучает афишу танцев. Вера ловит твой взгляд и обводит пальцем чайный ободок. «Теперь бы проверить насчёт обыкновенного четверга».'],[
 ['Пригласить Джеймса на танцы.',cityTrait.loyalty,'Он знает только вальс. Оркестр играет фокстрот. Вы делаете три шага поперёк общего движения и целуетесь за занавеской, спасаясь от возмущённой пары.'],
 ['Позвать Веру на свидание в четверг.',cityTrait.loyalty,'«Можно уже сегодня порепетировать?» Она целует тебя коротко, в уголок губ, и чуть задевает носом щёку. Вы договариваетесь повторить без спешки.'],
 ['Остаться с Рут.',cityTrait.loyalty,'Вы доедаете варенье из одной банки. Рут называет это вашим первым семейным ужином, который никто не съел холодным.']]),
 chapterScene('Посылка вручена',4,['Утром Элси расписывается в книге выдачи. Перо царапает бумагу до самой нижней линейки. Там, где стоял вес, теперь виден детский рисунок двух башмаков. Вера запирает шкаф. Уже в дверях Рут замечает у тебя на спине почтовую наклейку. На ней твоей рукой написан адрес дома, который сгорел задолго до твоего приезда.'],[
 ['Снять наклейку и отдать Рут на хранение.',cityTrait.loyalty,'Она кладёт её между страницами молитвенника. Из книги пахнет дымом, и Рут первая это замечает.'],
 ['Переписать адрес и оставить наклейку себе.',cityTrait.skepticism,'Карандаш задевает вмятину на бумаге. Под адресом проступает час доставки: сегодня, до темноты.']])
]);

function continuationFrames(story, run, base) {
 const d=run.decisions || {};
 const echoes=[
  {
   46:[45,'Из кармана пахнет спелой грушей. Вера машет тебе с другого конца рынка.','Джеймс встречает тебя у поворота, который вы вчера так удачно пропустили.','На завтрак Рут опять дала тебе первую попавшуюся ложку. На этот раз попалась твоя.'],
   49:[48,'Стоит закрыть глаза, и ты опять чувствуешь на затылке мыльные пальцы.','Ты ставишь банку с синей крупкой рядом с корытом Рут. Цвет один в один.'],
   53:[50,'Вера дотрагивается до губ и улыбается тебе поверх голов. В ответ ты чуть заметно качаешь ладонью, как вчера качнулась скамья.','В кармане перекатываются две гальки. Вера подобрала их для тебя на выходе из купален.']
  },{
   74:[73,'Ты вернулась из Турина ночным поездом. Издатель провожал тебя до вагона, на ходу загибая уголки бумажного макета.','Вчера издатель съел три порции и оставил Марии визитку. На обороте она уже записала, сколько ему класть соли.'],
   77:[76,'На полях у тебя едет на велосипеде синьор Персик. Анна тут же пририсовывает ему усы.','Заказ Карло с просьбой о дарственной лежит отдельно. Ты всё ещё обдумываешь первые два слова.'],
   79:[78,'Утром за кофе Карло прочёл тебе письмо от матери. Ты впервые узнала, от кого ему досталась привычка давать имена вещам.','В буфете на месте чашки Карло теперь стоят чистые конверты.'],
   80:[75,'Ты ещё на подходе узнаёшь пиджак, в кармане которого так хорошо помещаются две руки.','В сумке лежит конверт с платой за снимок. На нём ты старательно вывела фамилию фотографа.']
  },{
   22:[20,'Ты пришла к Вороновой на свидание за две минуты до семи. Она уже ждёт.','К семи Воронова вызывает тебя проверить оптику. На столике ещё лежит обёртка от яблока.'],
   25:[24,'В ведомости ты обвела массу манекена. Осталось выяснить, кто дал ему фамилию Рена.','Ива просит выяснить заодно, кому теперь скормить двойную порцию ужина.'],
   28:[27,'Ты просыпаешься оттого, что Рен во сне ищет твой мизинец. До начала смены остаётся ровно восемь минут.','У люка прикреплена заявка Рена на обычный рейс. В графе обратного вылета уже стоит дата.'],
   29:[28,'На новой накладной Рен старательно выводит «птица номер два».','После маминого замечания ты отключаешь передачу видео в семейный канал.']
  }
 ][story]?.[run.step];
 if(echoes && Number.isInteger(d[echoes[0]])){
  const echo=echoes[1+d[echoes[0]]];
  if(echo)return [...compactFrame(N(echo)),...base];
 }
 let line;
 if(story===1 && run.step===62 && d[61]===0)
  line='Лука достаёт твоё короткое письмо. «Можно считать, что я ответил лично?» Он улыбается, но ждёт твоего движения.';
 if(story===1 && run.step===63 && d[60]===0)
  line='Из кармана Карло выглядывает выстиранная манжета. Чернила ушли, зато час вашей встречи он помнит.';
 if(story===1 && run.step===64){
  if(d[63]===0) line='На полях ты машинально пишешь завтрашний час встречи с Карло. Потом переносишь его в записную книжку: это время принадлежит тебе.';
  else if(d[62]===0) line='Из саквояжа Лука вынул для тебя генуэзский леденец. Ты разворачиваешь его над гранкой и опять вспоминаешь поцелуй на перроне.';
 }
 if(story===0 && run.step===36){
  if(d[35]===0) line='Джеймс вернул тебе перчатку, оброненную за танцем. Внутри билет на следующий вечер, сложенный вчетверо.';
  if(d[35]===1) line='Вера заранее отчеркнула четверг в настольном календаре. Проходя мимо, ты вписываешь в клеточку своё имя.';
 }
 if(story===0 && run.step===40 && d[39]===0) line='Ты разворачиваешь вчерашнюю повестку. Оба торговца уже в коридоре ратуши. Один пришёл с корзиной яиц: с рынка он на минуту, ждут покупатели.';
 if(story===0 && run.step===43 && d[42]===1) line='Заведующая подбирает с порога оставленные тобой полпенни. Монету она опускает в банку прежде, чем снять перчатки.';
 if(story===1 && run.step===65 && d[63]===0) line='Прежде чем идти в редакцию, ты встречаешь Карло на условленном углу. Он покупает тебе утренний выпуск, и вы ищете твою строку, стоя плечом к плечу.';
 if(story===1 && run.step===72){
  line=['Из первого ряда Лука приподнимает шляпу. Твой билет всё ещё за лентой.','Карло раскрывает кулёк с миндалём, ловит твой взгляд и немедленно перестаёт шуршать.','Мальчик с синими пальцами приподнимает край скамьи, чтобы Марии лучше было видно.'][d[71]];
 }
 if(story===2 && run.step===16 && d[15]===1) line='Бумагу первой касается рука Рена. Ты вспоминаешь, с какой осторожностью он разворачивал посылку, и ждёшь его кивка.';
 if(story===2 && run.step===21 && d[20]===0) line='В семь тебя ждёт Воронова. Ты ставишь напоминание на часы, оставленные Ивой. Впервые они покажут время, о котором вы договорились здесь.';
 return line ? [...base,...compactFrame(N(line))] : base;
}

addEpisode(0,'Бельевая верёвка',[
 chapterScene('Двор без дома',4,['Рут ведёт тебя по адресу на почтовой наклейке. Дом сгорел в сорок первом. По воскресеньям на его месте торгуют картошкой. Сегодня между двумя уцелевшими столбами натянута бельевая верёвка. На ней сохнет одна наволочка. На изнанке сиреневой ниткой вышит номер квартиры.','Ты берёшь наволочку за угол. Внутри звякают ключи. Рут прижимает пальцы ко рту. «Мама нас так с прогулки звала. Мы её вечно просили бросить ключи вниз. Она боялась угодить кому-нибудь в темя».'],[
 ['Подставить ладони и попросить бросить.',cityTrait.sixthSense,'Узелок падает тебе в руки. С высоты несуществующего второго этажа доносится: «Шею-то прикрой!» Рут торопливо застёгивает пальто.'],
 ['Осмотреть вышитый номер.',cityTrait.skepticism,'Под семёркой нащупывается прежняя шестёрка. После пожара жильцов переписали. Кто-то продолжал стирать и чинить их вещи.']]),
 chapterScene('Нижний зубец',4,['Джеймс в лавке примеряет ключи к дощечке со старыми замками. Все три входят в один. «Запасные?» Ты замечаешь, что нижние зубцы спилены по-разному. Дети сделали ключи себе сами. Один мальчик работал левой рукой: напильник сорвался поперёк бородки. Рут показывает тебе тонкий шрам на своём большом пальце.'],[
 ['Спросить, кому достался третий.',cityTrait.skepticism,'«Сидни из подвала. Ему было тридцать шесть. С ним никто не водился, потому что он заикался. Зато мы вдвоём могли сказать одно длинное слово на скорость».'],
 ['Попросить Джеймса научить тебя пилить.',cityTrait.loyalty,'Он ведёт твою руку от себя. Стружка завивается на фартуке. Ты замечаешь, что он уже отпустил напильник, а ладонь ты по-прежнему держишь открытой.']]),
 chapterScene('Окно на рынок',5,['К вечеру между столбами светится кухонное окно. За стеклом человек раскладывает на столе три ложки. Рут подходит вплотную. «Сид, тебе будет трудно это выговорить. Можно я начну?» Она произносит первый слог своей фамилии. Человек за стеклом заканчивает. Окно распахивается, и на рынок вылетает алюминиевая ложка, завёрнутая в повестку о сносе. Дата — завтрашняя.'],[
 ['Забрать повестку в ратушу.',cityTrait.skepticism,'Ты просишь у торговца карандаш и отмечаешь на обороте имена двух свидетелей. У чудес теперь есть приёмные часы.'],
 ['Попросить Сидни показать, что оставить.',cityTrait.sixthSense,'Он поворачивает ложку выпуклой стороной. В отражении видна кирпичная арка под рынком. Кто-то замуровал в ней дверь.']])
]);

addEpisode(0,'Полпенни за слово',[
 chapterScene('Смета',4,['В ратуше на плане под рынком обозначена общественная уборная. Вера кладёт рядом ложку. На ручке отчётливо выбито «Чайная для ночной смены». «Хотите сказать, что там люди?» — спрашивает чиновник. «Хочу сказать, что вы собираетесь снести уборную чайной ложкой. Пойдёмте посмотрим, что из этого выйдет». Он неожиданно смеётся и выдаёт пропуск в подвал.'],[
 ['Вписать Веру второй посетительницей.',cityTrait.loyalty,'Она расписывается рядом с тобой. «Наш первый совместный документ. Мама мечтала совсем о другом». Ты впервые слышишь, как она смеётся в полный голос.'],
 ['Вписать Рут как бывшую жилицу.',cityTrait.loyalty,'Рут долго выбирает в графе профессию. Наконец пишет «соседка». Чиновник молча посыпает слово песком.']]),
 chapterScene('За аркой',6,['В подвале тепло. За кирпичной аркой сохранилось окошко выдачи, а рядом банка с медяками. В тетради Сидни записывал слова, которые за него договаривали посетители. За каждое брал полпенни. Под конец пришло столько людей, что он открыл чайную. Последняя запись обрывается на «эваку…». С другой стороны стены тихо стучит ложечка.'],[
 ['Дождаться, пока он договорит.',cityTrait.loyalty,'«…ировались». Слово длится почти минуту. Пока оно звучит, на странице появляются адреса тех, кто успел уехать.'],
 ['Попросить прочесть адрес своей семьи.',cityTrait.skepticism,'Он выговаривает название улицы без запинки. Ты наконец понимаешь: заикался он только на словах, которыми его заставляли торопиться.']]),
 chapterScene('Звонок к чаю',4,['На лестнице Вера даёт тебе попробовать чай из термоса. Солёный. Она в темноте перепутала банки. Вы обе сидите с полными ртами, слишком вежливые, чтобы выплюнуть первыми. Наконец Вера сдаётся. Внизу хохочет Сидни. «До завтра», — кричит ему Рут. Из подвала отвечают: «Приведи мою жену». В тетради против его фамилии вдовой записана нынешняя заведующая рынком.'],[
 ['Пойти с Рут к заведующей.',cityTrait.loyalty,'Вы застаёте её за подсчётом выручки. Услышав про пересоленный чай, она сгребает монеты в карман передника. «Значит, это он. Так смеяться над чужой стряпнёй умел один человек».'],
 ['Оставить приглашение без свидетелей.',cityTrait.loyalty,'Ты просовываешь ложку под дверь конторы. Через минуту из-под двери выкатывается полпенни. Ты оставляешь монету на пороге.']])
]);

addEpisode(0,'Четвёртая ложка',[
 chapterScene('Посетительница',5,['Утром заведующая приходит в лучших перчатках и приносит яйцо вкрутую. «Каждый раз жалел, что не взял на смену поесть». За окном выдачи появляется Сидни. Она разбивает скорлупу о прилавок. Оба молча чистят по половинке одного яйца с разных сторон стекла. Когда их пальцы встречаются, стекло покрывается паром.'],[
 ['Отойти к лестнице вместе с Джеймсом.',cityTrait.loyalty,'Джеймс показывает тебе, как попасть ладонью в солнечное пятно на стене. Ты кладёшь ладонь поверх его руки. Некоторое время вам обоим хватает этого тепла.'],
 ['Подержать для Веры тяжёлую дверь.',cityTrait.loyalty,'«Теперь моя очередь». Вера принимает вес двери и склоняется к тебе так близко, что щекотно от её волос. У тебя есть время ответить улыбкой.']]),
 chapterScene('Одна стена',6,['Заведующая возвращается с другой половиной яйца в кармане. Сидни просил оставить на рынке одну стену. Ложки, имена и кружки он отдаёт живым; стену хочет белить сам. Чиновник согласен, если место будет занято к полудню. До двенадцати остаётся двадцать минут. На пустой площади Рут принимается громко торговаться за чайник, которого у неё ещё нет.'],[
 ['Поставить стол и принять первый заказ.',cityTrait.loyalty,'Ты продаёшь стакан горячей воды Джеймсу. Он просит в долг. В первой строке новой книги появляется вполне настоящий должник.'],
 ['Позвать рыночных торговок с кружками.',cityTrait.loyalty,'Они приносят четыре табурета, два пакета заварки и одного младенца. В полдень чиновнику самому негде сесть.']]),
 chapterScene('Сдача',4,['Вечером ты моешь ложки. Их четыре, хотя Сидни накрывал на троих. На четвёртой выгравировано твоё имя. Рут объясняет наконец, зачем написала адрес твоей рукой: маленькой ты водила её пальцами по бумаге, когда училась писать. Это твоя первая буква, выученная вдвоём. День заканчивается звонком из чайной. Заведующая жалуется совершенно буднично: «Он опять унёс домой полотенце».'],[
 ['Занести полотенце с Верой.',cityTrait.loyalty,'По дороге она покупает уценённые груши. Вы стоите перед её домом и едите их над канавой, потому что сок течёт до локтей. Вера оставляет у тебя в кармане самую спелую.'],
 ['Позвать Джеймса закрывать чайную.',cityTrait.loyalty,'Он заворачивает полотенце вокруг ваших сцепленных пальцев. «Вот теперь придётся идти в одну сторону». Вы нарочно пропускаете нужный поворот.'],
 ['Вернуться ужинать к Рут.',cityTrait.loyalty,'Рут кладёт для тебя четвёртую ложку. Ты убираешь её в ящик и берёшь первую попавшуюся. Здесь тебе больше не нужно заранее занимать место.']])
]);

addEpisode(1,'Колонка в семь строк',[
 chapterScene('Синие пальцы',4,['В редакции мальчик с синими от копирки пальцами вручает тебе хлебный мякиш. «Мама велела отдать за персик». Твою воскресную главу читают вслух в пекарне. Пока читали, хозяйка забыла вынуть хлеб. Покупатели ободрали горелую корку и потребовали продолжения. Теперь редактор предлагает семь строк каждый день. За восемь он удержит стоимость строки из гонорара.'],[
 ['Уточнить плату за первые семь.',summerTrait.business,'Редактор сперва называет цену за неделю. Ты уже натянула перчатку, когда он зовёт кассира и называет цену за день.'],
 ['Сходить на чтение в пекарню.',summerTrait.zest,'В пекарне тебя сажают на мешок муки. Знаменитое место читают совсем другим голосом, и только теперь ты слышишь, до чего длинно у тебя говорят голодные люди.']]),
 chapterScene('Неподвижная натура',2,['Лука снимает для булочницы витрину. На время выдержки из-за прилавка приходится убрать руки. Ты видишь, как хозяйка стоит у стены, выпрямив непослушные пальцы. «Я эту витрину сорок лет делала. Теперь она выходит на карточке лучше меня». Лука накрывает аппарат платком и спрашивает, какой хлеб она вынимает одной рукой. Через минуту позируют оба. Затвор доверяют тебе.'],[
 ['Снять их, когда она учит его держать лопату.',summerTrait.voice,'Лука отпечатывает снимок к вечеру. На рукаве у него мучная ладонь, а на лице счастье человека, которого пустили по другую сторону прилавка.'],
 ['Попросить хозяйку самой дать знак.',summerTrait.zest,'Она поворачивает к объективу обожжённую кисть. «Теперь». Лука за кадром держит лопату. Его в газете не будет, и он первым вывешивает карточку на просушку.']]),
 chapterScene('Шрифт',4,['В наборной пахнет свинцом и грушами. Наборщик хранит плоды на подоконнике, поворачивает к солнцу подрумяненным боком. Твоей седьмой строке не хватает двух букв. Карло, зашедший за афишами, мгновенно подсказывает синоним. Слово хорошее. Как легко было бы снова писать одной рукой на двоих.'],[
 ['Оставить его слово и подписать подарок на гранке.',summerTrait.voice,'Карло читает помету «два знака от К.» и убирает гранку в бумажник. «Мне хватит и двух». В голосе его впервые за день нет шутки.'],
 ['Найти собственную концовку.',summerTrait.voice,'Ты выбрасываешь из предложения себя. Хлеб выходит из печи без рассказчицы. Карло перечитывает фразу и подаёт тебе грушу, будто вручает маленькую премию.']])
]);

addEpisode(1,'Хозяйский экземпляр',[
 chapterScene('Масляное пятно',4,['В субботу в пекарне твою колонку отказываются читать. Булочница Мария держит газету двумя пальцами. Узнала мужа по строчке о том, как он считает дневные деньги: раскладывает медяки вдоль шрама на прилавке. «Это у нас вместо линейки. А люди теперь заходят поглядеть на нас, как на двух собачек». Она заворачивает в газету кусок масла и протягивает тебе.'],[
 ['Спросить, какую фразу она вычеркнула бы.',summerTrait.voice,'Мария обводит жирным ногтем слово «бедный». «Я с ним живу. Мне про него жалко писать нечего».'],
 ['Предложить право прочесть следующую колонку до печати.',summerTrait.business,'«Курьера пришлёшь? В пять у меня руки в тесте». Вы договариваетесь о четырёх, и впервые твой рабочий день начинается до рассвета.']]),
 chapterScene('Кухонная редакция',3,['Анна приходит в четыре со своей машинкой. Она печатает за троих, пока вы с Марией спорите про один глагол. Муку в клавиши пускать нельзя, поэтому пробел между словами ты отбиваешь чистым кончиком носа. В дверях застывает Лука. «Даже не думай», — говорите вы хором. Он достаёт из сумки вовсе не камеру, а три ещё тёплых яйца в салфетке.'],[
 ['Отвести Луку к окну и поблагодарить поцелуем.',summerTrait.zest,'У тебя на губе мука. Лука чихает у самого твоего уха, и Мария из глубины кухни желает ему здоровья и приличного воспитания.'],
 ['Очистить яйца и разделить завтрак на всех.',summerTrait.zest,'Анна машинально стучит скорлупой по пробелу. Вы обнаруживаете в тексте длинную белую паузу и решаете оставить её перед самой важной репликой.']]),
 chapterScene('Лишняя подпись',4,['Редактору нравится текст. В набор уходит твоя фамилия. Мария отказывается от своей: по субботам ей и так недостаёт рук. Анна хочет поставить имя машинистки. Никто в газете ещё не просил об этом. На столе лежат три экземпляра под копирку. Нижний почти неразборчив, зато только на нём отпечатался твой нос.'],[
 ['Отдать нижний экземпляр Анне с твоей подписью.',summerTrait.voice,'«Продам, когда прославишься». Анна складывает лист и прячет его между нотами. Туда она убирает вещи, с которыми не собирается расставаться.'],
 ['Сделать для Марии отдельный оттиск.',summerTrait.voice,'Наборщик оставляет под заголовком пустое место. Мария прикладывает к нему мучную ладонь. Хозяйский экземпляр висит теперь над весами.']])
]);

addEpisode(1,'Место у прохода',[
 chapterScene('Четыре билета',2,['Кинотеатр предлагает прочесть колонку перед сеансом. Привратник выдаёт четыре билета на первый ряд. Мария берёт место с краю: тесто не знает расписания. Анна — в середине, куда капает с потолка: там слышно лучше всего. Четвёртый билет сворачивается у тебя в руке трубочкой. Лука проявляет утреннюю съёмку через улицу, Карло разгружает коробки с плёнкой у входа.'],[
 ['Отнести билет Луке.',summerTrait.zest,'У него мокрые руки. Ты сама вкладываешь билет ему за ленту шляпы. В зал он входит в шляпе, хотя привратник страшно шикает.'],
 ['Оставить билет Карло.',summerTrait.zest,'Карло машинально собирается провести тебя за кулисы. Ты протягиваешь билет. «Сегодня ты зритель». Он покупает кулёк миндаля и занимает честно полученное место.'],
 ['Оставить место свободным.',summerTrait.zest,'За минуту до начала ты сажаешь туда мальчика с синими пальцами. Он принёс хлеб на всю первую скамью.']]),
 chapterScene('При свете',3,['Сцену освещает один боковой фонарь. С листа пропадают концы всех строчек. Ты уже готова попросить другого чтеца, когда в первом ряду Мария громко переворачивает страницу. У неё тоже есть экземпляр. Анна замечает, что ты тянешь время, и дважды стучит ногтем по стулу. Точно так она отбивала пробел. Ты находишь паузу и вспоминаешь фразу целиком.'],[
 ['Позвать Марию читать свою реплику.',summerTrait.voice,'Мария с места говорит всего два слова. В зале на них отвечают таким смехом, какого ни один редактор не сумеет тебе описать.'],
 ['Дочитать по памяти.',summerTrait.voice,'Последнюю фразу ты произносишь иначе. Мальчик ловит тебя после сеанса: «В газете лучше». Ты просишь объяснить почему, и он идёт с тобой до самого дома.']]),
 chapterScene('Ночная почта',4,['Ночью под дверью лежит телеграмма из Турина. Издатель просит прислать семь колонок для отдельной книжки. Ответ оплачен на десять слов. Ты всю жизнь хотела получить такую бумажку и теперь долго занимаешься ерундой: разглаживаешь угол, стираешь со стола колечко от стакана, отыскиваешь другую ручку. Десять слов обходятся даром. За следующие два ты с удовольствием платишь сама.'],[
 ['Написать, что приедешь обсуждать условия лично.',summerTrait.business,'Два последних слова — «ждите утром». Положив билет в сумку, ты вдруг понимаешь, что едешь к себе на работу.'],
 ['Предложить издателю приехать на воскресное чтение.',summerTrait.zest,'«Приходите голодным», — добавляешь ты за свои деньги. В воскресенье Мария ставит у печи ещё одну табуретку.']])
]);

addEpisode(2,'Два места в шлюзе',[
 chapterScene('Мел',10,['У второй тебя запотело стекло. Она выводит на нём пальцем цифру шесть, потом стирает хвостик. Получается буква «б». Ты знаешь эту привычку: в детстве тебя учили писать по клеточкам, а ты всё начинала цифрой. За спиной у двойника белеет поручень, который ты минуту назад обхватила левой рукой. Краска осталась на перчатке. У неё белая ладонь тоже левая.','Воронова спрашивает по связи, сколько мест требуется в шлюзе. Инструкция предписывает назвать число членов экипажа. Ты вдруг понимаешь, как мало знает инструкция о людях.'],[
 ['Ответить: «Два места».',moonTrait.humanism,'Капитан снимает с расписания твою фамилию и ставит две черты. Давление поднимается. В первый раз у тебя на глазах кто-то спасает человека одним движением карандаша.'],
 ['Передать второй наружный микрофон.',moonTrait.ingenuity,'Ты прижимаешь свой шлем к её шлему. «Я тоже хочу домой». Рен слышит её через твой микрофон и по своей инициативе выдвигает второй ложемент.']]),
 chapterScene('Три полотенца',1,['Рен приготовил три полотенца. В шлюзе вас две. Он разглядывает лишнее так, словно это улика пострашнее двойника. Наконец вытирает им собственный мокрый лоб. У другой тебя у основания шеи старый рубец. Ты помнишь операцию, которой у тебя ещё не было. Она говорит: «Перестань трогать. Я тоже его сейчас чувствую».'],[
 ['Спросить, как к ней обращаться.',moonTrait.humanism,'«Ива. Я вырастила одну в пакете из-под молока. На Земле у меня будет сад, если ещё осталась Земля, на которой меня нет». Имя звучит странно первые три секунды. Потом перед тобой просто Ива.'],
 ['Предложить ей отдельный канал связи.',moonTrait.ingenuity,'«Назови Ивой. У нас на станции все каналы по деревьям». Ты создаёшь для неё канал. Через минуту она просит позволения оставить имя себе.']]),
 chapterScene('Пакет с кофе',0,['На камбузе Ива ищет ножницы на два шкафа левее, чем надо. У неё на станции там стояла койка Рена. На вопрос, куда делся её Рен, она отвечает, что он улетел домой и прислал посылку. Ставит на стол кофейный пакет. Твой Рен видит дату упаковки и садится прямо в ногах у капитана. Это завтрашняя дата. В посылке что-то шуршит даже после того, как воздух откачан.'],[
 ['Вскрыть пакет при Иве.',moonTrait.training,'Из шва выпадает крошечный бумажный журавлик. На левом крыле Рен находит собственную неоконченную таблицу смен.'],
 ['Дать Рену самому открыть посылку.',moonTrait.humanism,'Рен долго разглаживает крылья бумажной птицы. «Я складываю их на дежурстве. Когда боюсь уснуть». Теперь вы знаете, что его сменщик в другой версии станции оставался на вахте.']])
]);

addEpisode(2,'Смена без подписи',[
 chapterScene('Журавлик',4,['В таблице смен ни одной фамилии, только маленькие кружки. Ива говорит, что так у них отмечают часы, которые никто не помнит. Воронова берёт журавлика за хвост и прикладывает к прозрачной дверце шкафа. С изнанки проступают вдавленные буквы. Кто-то писал на листе поверх таблицы. «Не стирайте меня по одному часу». Капитан узнаёт почерк раньше тебя. Свой.'],[
 ['Попросить капитана прочитать просьбу экипажу.',moonTrait.training,'Воронова открывает общий канал. На середине голос у неё садится. Дочитывает всё равно сама. Ива перестаёт смотреть на неё как на чужую.'],
 ['Отвести её в сторону.',moonTrait.humanism,'Ты держишь дверь шкафа, пока она разглядывает лист. «Я в детстве так мамину подпись переводила». Впервые у твоего капитана в разговоре появляется мама.']]),
 chapterScene('Слепое пятно',3,['Когда ты закрываешь левый глаз, Ива видит только половину циферблата. Вы обе подключены к одному наблюдательному контуру станции. Рен рисует на собственном лбу усики. «Сколько?» Ива говорит: «Четыре», ты говоришь: «Отвратительные». Он стирает их рукавом. Камера всё ещё показывает чистое лицо. Теперь можно отличить запись от человека без паролей, известных вам обеим.'],[
 ['Попросить Рена обнять тебя, пока камера отстаёт.',moonTrait.humanism,'Он придерживает тебя за пояс, чтобы вы не разлетелись. На экране у вас ещё есть несколько секунд друг до друга. Ты рада, что этих секунд никто больше не увидит.'],
 ['Попросить Рена и дальше различать вас по поступкам.',moonTrait.humanism,'«В таком случае Ива аккуратнее тебя ест». Она уже собрала все крошки в ладонь. Ты свою долю ловишь только после того, как Рен начинает хохотать.']]),
 chapterScene('Ручной журнал',4,['Воронова достаёт подлинный журнал первой экспедиции. На внутренней стороне обложки приклеен детский пластырь с утками. «Это мне дочь на прощание». Ива вздрагивает. У её капитана сына зовут Кир. Две жизни разошлись гораздо раньше аварии. Если станция исправит ошибку по самому старому несовпадению, исчезнет ребёнок, до которого вам никогда не долететь. Из динамика доносится тонкое детское: «Мам, я уже заклеил».'],[
 ['Позвать капитана к динамику.',moonTrait.humanism,'Воронова отвечает: «Хорошо держится?» Ребёнок говорит с набитым ртом. Она не расспрашивает о будущем. Ей достаточно узнать, что он поел.'],
 ['Записать обе версии журнала отдельно.',moonTrait.ingenuity,'Две записи занимают вдвое больше памяти. На свободное место претендует автоматический архив Земли. До следующей пересылки остаётся один виток.']])
]);

addEpisode(2,'Исходящие',[
 chapterScene('Почтовый вес',5,['Отправить на Землю весь архив невозможно. Рен предлагает передать разницу между двумя станциями. На экране появляются вещи, которых не существовало сразу в обеих жизнях: детский пластырь, рубец Ивы, лишнее полотенце. Посылка растёт быстрее, чем вы успеваете её упаковывать. Ты убираешь руки с клавиатуры. «А если мы всё время посылаем не туда?» Ива поднимает голову. На её станции тоже ждут известий.'],[
 ['Дать Иве первой написать адрес.',moonTrait.humanism,'Она выводит знакомый номер с одной лишней точкой. На её клавиатуре эта клавиша западала, и Ива всякий раз сердито ударяет по абсолютно исправной кнопке.'],
 ['Проверить адрес коротким запросом перед отправкой.',moonTrait.training,'Вы посылаете: «Что вам нужнее всего?» Ответ приходит без задержки: «Очки. Третья пара, плюс два». Чужой капитан первым делом хочет прочесть посылку.']]),
 chapterScene('Карман',2,['В тихом отсеке Воронова отдаёт тебе пластырь. «Я ведь даже не знаю, нравлюсь ли я ему. Мальчику». Ты возвращаешь ей уток. «Он вам пожаловался. Плохим слушателям дети редко жалуются». Капитан трёт нос большим пальцем. Потом расстёгивает нагрудный карман и предлагает маленькую нелегальную роскошь — дольку настоящего сушёного яблока. На ней отпечатался шов кармана.'],[
 ['Разделить яблоко и пригласить её на свидание после вахты.',moonTrait.humanism,'«Я на вахте ужасно серьёзная. А после вахты, боюсь, ещё хуже». Она откусывает свою половинку. «В семь. Ты вправе передумать хоть в семь ноль одну».'],
 ['Попросить вторую дольку для Ивы.',moonTrait.humanism,'Капитан выворачивает карман. Осталась крошка. Вы делите её ещё раз; к Иве ты приносишь две утки и совершенно нелепое количество яблока.']]),
 chapterScene('Входящее сообщение',6,['Вместо архива вы отправляете бумажного журавлика через грузовой лоток. Ива держит ладонь на перегородке, пока оттуда не стучат трижды. Теперь можно уходить. Она снимает с запястья твой запасной хронометр и ставит его на камбузе. «У вас кофе кончается на шесть минут раньше, чем у нас. Иногда заходи». Лоток закрывается. На общем канале впервые за сутки тишина. Потом на экране высвечивается сообщение от матери. Починила чайник. Спрашивает, где ты взяла вторую дочь на вчерашней фотографии.'],[
 ['Отправить матери оба имени.',moonTrait.humanism,'Ты долго подбираешь объяснение, стираешь. Уходят два имени и одно большое «обнимаю». Ответ приходит через виток: «Свитера какого размера?»'],
 ['Свести изображения с двух станций в один кадр.',moonTrait.ingenuity,'«Ива, снимемся вместе?» Она кивает. Ты выводишь её изображение на свободную половину экрана и ставишь таймер. Ива уже знает, куда смотреть. На снимке у вас разные улыбки. Ты прежде никогда не задумывалась, как приятно бывает не узнать саму себя.']])
]);

// One line per beat. A choice carries its own directed reply.
const castKeys={Э:'city-lera',Д:'city-mark',В:'city-vera',Р:'city-nina',Я:'summer-heroine',Л:'summer-sasha',К:'summer-kirill',М:'summer-maria',А:'summer-anna',Т:'moon-lera',И:'moon-iva',Н:'moon-ren',О:'moon-voronova'};
function directed(line){
 const text=line.slice(2);
 if(line.startsWith('- '))return N(text);
 if(!castKeys[line[0]])throw Error(line);
 const emotion=text.endsWith('?')?'suspicious':text.endsWith('!')?'smile':'neutral';
 return {speaker:castKeys[line[0]],text,emotion};
}
function act(title,location,script){
 const [lines,...choices]=script.trim().split('\n?');
 return [title,location,lines.split('\n').map(directed),choices.map(option=>{
  const [stat,label,...reply]=option.split('|');
  return [label,({1:'truth',2:'trust',3:'boundary'})[stat],...reply.map(directed)];
 })];
}

addEpisode(0,'До высыхания',[
act('Синька',6,`
- В понедельник Сидни белит стену рынка. С каждым взмахом кисти из извести проступает ещё одно окно. У крайнего сушатся на верёвочке кукольные чулки.
Р Ты их связала. Один мне приходилось надевать кукле на голову. Ты очень быстро научилась прибавлять петли.
Э А где мы жили, когда я их вязала?
Р У тёти, над рыбной лавкой. Господи, Элис. У нас ведь никогда не было тёти.
- Из нарисованного окна на булыжник падает прищепка. Рут поднимает её за пружинку.
Э Дай погляжу. На наших папа выжигал крестик, чтоб соседки не утаскивали.
Р Крестик есть. И посмотри, что я с ней делаю.
- Сестра машинально прицепила деревяшку к левому уху.
Р Она давала мне две штуки вместо серёжек. Я даже помню, как от них болели уши. Что же мне теперь с этим делать?
?2|Подставить ухо для второй серёжки.|Р Ты всегда просила правую. Сиди смирно, я ослаблю пружину.|- Из окна в твою ладонь падает вторая прищепка.
?1|Проверить, кто снимал комнаты над лавкой.|Р Хозяин до сих пор сдаёт их на лето. Я сама собирала с жильцов за газ.|- На обороте старой квитанции Рут находит отпечаток рыбьей чешуи.`),
act('Верхний жилец',5,`
- Джеймс кладёт на прилавок стопку почтовых переводов. В углу каждого жирное пятно размером с шиллинг.
Д Хозяин хранил их под маслёнкой. Деньги приходили каждый месяц до самого наводнения. Прочтёшь подпись?
Э Миссис Мэй Форд. А внизу папа расписался. За что она нам платила?
Д Переверни. Деньги шли в другую сторону. Ваш отец высылал ей по два фунта на содержание двух девочек.
Э Два фунта. Он мне на школьную поездку в Йорк сказал, что у нас нет десяти шиллингов.
Д Я тогда поехал. Дождь шёл весь день. Если тебе от этого хоть капельку легче.
Э Нет. Скажи ещё что-нибудь скверное про Йорк.
Д Меня стошнило в шляпу директора. И вот теперь ты в первый раз за утро на меня посмотрела.
?2|Спросить, съездит ли он со мной вдвоём.|Д Да. Только сядем впереди. Я хочу на обратном пути поцеловать тебя и очень рассчитываю на свой желудок.
?1|Сверить даты с поездкой.|Д В мае мы ездили. Вот майский корешок. Видишь, два фунта вернулись отправителю.`),
act('Белая полоса',6,`
- К обеду стена почти высохла. Вера стоит на ящике и водит мокрой губкой по подоконнику. Внизу терпеливо ждёт своей очереди мойщик витрин.
В Подержи меня за юбку. Ветер задирает, а у нас через дорогу вся мужская школа.
Э Там что-нибудь видно?
В Задняя комната. На полу две девочки. И женщина в переднике зашивает одной из них подол прямо на коленке.
Э Дай я влезу. Хочу увидеть её лицо.
В Погоди. Она подносит к стеклу листок. Буквы задом наперёд. Прочитай в пудренице, у меня обе руки мокрые.
- В зеркальце помещается по два слова. Ты двигаешь крышечку вдоль белой полосы.
Э «Скажите девочкам, что я их забрала вовремя». Вера, там ещё число. Это за день до воды.
В А теперь смотри вниз. У нас из-под стены течёт.
?3|Коснуться воды босой ногой.|- На мгновение ты стоишь по щиколотку в тёплой ванне. Кто-то намыливает тебе затылок. На губах остаётся вкус детского мыла.
?1|Собрать воду в банку.|В Держи к свету. Вот эти синие крупинки у нас в прачечной на дне каждого корыта. Кто-то наверху стирает.`)
]);
addEpisode(0,'Большая стирка',[
act('По средам',4,`
- Рут кипятит наволочки. На кухне так сыро, что бумажный абажур обмяк и лёг на лампочку. Ты выключаешь свет.
Р В темноте даже лучше. Закрой глаза. Что идёт после того, как она вымоет тебе голову?
Э Полотенце на печке. Я под ним прячусь. Кто первый найдёт, тому разрешат выжать простыню.
Р Мы дрались за эту простыню. А теперь у меня полная кастрюля, и хоть бы кто предложил помочь.
- Вы крутите горячий жгут в разные стороны. Из складок со звоном выпадает латунное колечко с номером.
Э Гардеробный номерок?
Р От кабинки в купальнях. В день наводнения их открыли под ночлег. Папа ходил туда с одеялами.
Э Ты говорила, что он всю ночь был с нами.
Р Я и сейчас могу тебе показать, где именно он сидел. Вот стул. А вот я помню, как он ушёл.
?2|Предложить Рут сохранить оба воспоминания.|Р Тогда запиши одно ты. А я своё спрячу до вечера, чтобы у меня не было соблазна подсмотреть.
?1|Снять с кольца налёт.|- Под зеленью проступает вторая цифра. Рут хватает тебя за запястье.|Р Сорок шесть. Там хранили детские вещи.`),
act('За занавеской',5,`
- Вера отдёргивает полосатый ситец. Купальни закрыты до мая, и служитель разрешил взять ключ всего на четверть часа.
В Я здесь первый раз в жизни поцеловалась. Стояла на этой скамье и ужасно боялась, что она опрокинется.
Э И как?
В Опрокинулась. С тех пор я предпочитаю, чтобы у меня под ногами был хороший твёрдый пол.
- Ты приседаешь. К низу скамьи чертёжными кнопками приколот конверт. Вера опускается на колени рядом.
Э «Родителям при выдаче предъявить». Тут две наши фотографии. У тебя есть спичка? Хочу посмотреть на оборот.
В Фонарик в кармане пальто. Элис, пока ты будешь читать, можно я побуду вот так, у тебя на плече?
?2|Повернуться и поцеловать Веру.|- Она осторожно пробует губами уголок твоего рта. Под коленом скрипит доска. Вы обе невольно хватаете друг друга за локти.|В Пол я всё-таки переоценила.
?3|Дать ей прислониться и послушать море.|В Отсюда слышно, как волна переворачивает гальку. В детстве я думала, что под полом кто-то перебирает пуговицы.`),
act('Получатель',5,`
- Чернила на обороте расплылись. Джеймс читает записку на просвет, прижав её к матовому стеклу двери.
Д Обеих получила Мэй Форд. Ниже её подпись. А вот эту строчку дописал мой брат. Узнаю, как он ставит точку над «и». Словно бьёт молоточком.
Э «За остальными вернусь к пяти». Сколько тогда было времени?
Д Без десяти. Он десять минут просил у отца ключи от фургона. Я слышал из сеней. Отец сказал, что мост уже закрыт.
Э Джеймс, ты ведь тогда был совсем мальчишкой.
Д Достаточно большим, чтобы знать, где запасные. Я отдал их ему через окошко в уборной.
- За дверью дважды коротко гудит автомобиль. Джеймс роняет конверт.
Д У нас сигнал заедал. Второй раз всегда выходило тише. Слышишь?
?2|Выйти с ним за руку.|- На мокром песке две колеи. Джеймс сжимает твою руку, когда между ними появляются маленькие следы босых ног.
?1|Проверить время по часам служителя.|- Часы показывают пять. Минутная стрелка идёт назад. У без десяти за дверью снова требуют ключи.`)
]);
addEpisode(0,'Десять минут пешком',[
act('Короткая дорога',6,`
- От купален до рынка вы с Джеймсом доходите за восемь минут. Ещё две он тратит на то, чтобы отдышаться возле рыбной лавки.
Д А теперь представь, что у меня на руках спящий ребёнок. И ещё трое держатся за полы пальто.
Э У Мэй было двое. Она успела дойти до лавки. Куда твой брат повёл остальных?
Д Я всю жизнь думал, что он поехал через мост. У нас потом нашли фургон на том берегу.
Э А кто нашёл?
Д Почтальон. Погоди. Он же привёз нам и счёт за буксировку. Мать хранила его с квитанциями за похороны.
- Джеймс садится на край тротуара. Мимо катится потерянная картофелина. Он ловит её обеими ладонями.
Д Мы заплатили за то, чтобы пустой фургон перевезли через мост. Как же легко оказалось придумать, что он был внутри.
?1|Уточнить, откуда забрали машину.|Д С площади. Из-под часов, где сейчас цветочная тележка. Отсюда рукой подать.
?2|Посидеть с ним на краю тротуара.|Д Мама до смерти сердилась на него за эти ключи. Я бы хотел ей хоть раз сказать, что это я.`),
act('Урок счёта',6,`
- В стене открыты все окна. Рут раздаёт рыночным торговкам мел. На каждом подоконнике появляется цена в шиллингах и пенсах.
Э Зачем ты продаёшь окна?
Р Попробуй попросить этих дам запомнить чужое лицо. А теперь попробуй завтра обсчитать любую из них на пенни.
В Рыбница уже спорит. Говорит, что в третьем окне вчера сидело на одного мальчика больше.
Э Куда он делся?
В Купил у неё копчёную пикшу в долг. Оставил кепку и пошёл за матерью. Она велела мне присмотреть за прилавком.
- Рут передаёт тебе мел. В третьем окне сидит мальчик с прилипшей ко лбу чёлкой. Он старательно выводит изнутри столбик цифр.
Р Я складывала трижды. У него получается на единицу больше. Кого мы пропустили?
?3|Встать на место мальчика у самой стены.|- Изнутри в стекле отражаешься ты. Мальчик стирает единицу и показывает тебе большой палец.
?1|Сосчитать тех, кто остался на площади.|В У нас лишняя ты. Я вижу тебя здесь, у ящика. И вон там, на руках у Мэй.`),
act('Плата за постой',4,`
- Вечером Рут отпирает дверь над лавкой. Пахнет жареной камбалой. На столе лежат два фунта и конверт с майским штемпелем.
Р Это те деньги, которые она вернула папе. Прочти, пожалуйста. У меня с этой комнаты опять стали маленькие руки.
Э «Дорогой мистер, за май ничего не причитается. Ваша старшая сама заработала нам на стол. Списки у неё выходят куда аккуратнее моих».
Р Ты составляла списки? Тебе ведь ещё таблица умножения не давалась.
Э Здесь образец. Посмотри на первую букву. Мы с тобой выводили её вдвоём.
- Внизу под графой «Кому отданы дети» ты узнаёшь отцовскую подпись. Графа слева заклеена полосой обоев.
Р Если намочить хлебным мякишем, отойдёт. Ты хочешь знать, у кого он нас забрал?
?2|Попросить Рут держать лист вместе.|- Вы снимаете полоску за два конца. В графе «Мать» стоит имя Мэй Форд. Рут долго гладит бумагу маленькими пальцами.|Р А как же тогда звали нашу маму?
?3|Прочесть нижнюю строку через бумагу.|- На стекле буквы проступают в свете уличного фонаря. «Мэй Форд, мать». Из кухни доносится знакомый с детства стук ножа о край сковороды.|Р Элис, кому из нас идти на кухню?`)
]);

addEpisode(1,'Восьмая полоса',[
act('Размер ладони',4,`
- В понедельник на кухне у Марии ты раскладываешь семь газетных вырезок. На восьмую страницу издатель предлагает поместить рекламу мыла. Образец прилагается.
М Пахнет фиалками. Дай сюда, я хоть отмою руки от орехов. Чего ты такая кислая? Ты же хотела маленькую книжку.
Я Он сложил лист вчетверо, обрезал края и дал мне подержать. В самый раз для кармана передника. Я от радости согласилась на всё.
М Включая фиалки?
Я Включая право напечатать на обёртке мою последнюю строчку. А сейчас попробовала прочесть подряд. Женщина уходит от мужа, покупает билет в один конец и советует хорошенько намылить шею.
- Мария вытирает руки и переворачивает обёртку чистой стороной вверх.
М А если дать ей на этой странице доехать? Я весь воскресный вечер думала, где она будет ночевать.
?1|Написать первый час после приезда.|Я Она сдаст чемодан в камеру хранения. Ей хочется хоть час походить по городу с пустыми руками.|М Вот теперь я с ней пойду.
?3|Вычислить, сколько стоит выкупить страницу.|- Мария приносит карандаш, которым ведёт расходы. Чтобы обойтись без мыла, придётся заранее продать сорок книжек.`),
act('Сорок карманов',2,`
- Лука развешивает на бечёвке пробные отпечатки. На каждом из передника, пиджака или сумки торчит угол твоей сложенной газеты.
Л Можно предложить издателю вот такой снимок на обложку. Узнаёшь этот карман?
Я Твой. Я его зашивала в поезде. А почему на нём женская рука?
Л Потому что я попросил Анну вынуть газету, пока я снимал. Она сказала, что за такую работу ей полагается половина пиджака.
Я Хочу собрать сорок подписчиков. Дашь мне снимок для витрины? За деньги. Могу заплатить в пятницу.
Л В пятницу я уезжаю с группой в Геную. Мне предложили месяц работы в порту. Я с утра хожу кругами и всё жду, когда ты спросишь про пятницу.
Я И чего ты от меня ждёшь теперь?
Л Что ты расстроишься. Хотя бы самую малость. Мне бы это польстило.
?2|Признаться, что уже скучаю.|Л А я ведь приготовил целую речь о том, как близко Генуя. Можно я вместо неё просто постою с тобой, пока высохнут снимки?|- Ты просовываешь ладонь в его заштопанный карман. Там уже лежит его рука.
?3|Договориться о цене и сроке.|Л Тогда в четверг принесу отпечаток на картоне. И выпишу первую в моей жизни квитанцию за собственный карман.`),
act('Первый заказ',4,`
- К ужину в подписном листе тридцать девять имён. Карло снимает колпачок с ручки и останавливается над последней строчкой.
К Если я сейчас подпишусь, ты будешь рассказывать, что твою первую книжку спас бывший жених. Я тебя знаю.
Я Буду рассказывать, что он целых семь минут выбирал, каким почерком расписаться.
К Я думаю, как тебе сказать. Эти двенадцать женщин из прачечной заказали одну книгу на всех. Они расписались, кто за кем читает.
- Ты пересчитываешь деньги. К вечеру воскресенья надо найти ещё двенадцать покупателей.
Я Карло, ты мог бы купить дюжину и сделать вид, что всё в порядке. Раньше ты бы так и сделал.
К Уже сделал. Они у меня в кармане, двенадцать выдуманных фамилий. Особенно жалко расставаться с синьором Персиком.
?1|Оставить синьора Персика для рассказа.|К Забирай. Только он вдовец и ездит на велосипеде. Почему-то мне это важно.|- Ты записываешь его приметы на полях.
?3|Вписать один настоящий заказ.|К Карло Риччи, один экземпляр. С дарственной, если позволишь.|- Он отсчитывает мелочь. До нужной суммы остаётся одиннадцать заказов.`)
]);
addEpisode(1,'По очереди',[
act('После девятой',4,`
- Анна кладёт перед тобой свёрток с бельём. Из-под тесёмки торчит подписной лист. Возле каждой фамилии теперь стоит час.
А Ты обиделась на нас за одну книжку? Я видела, как ты вчера деньги два раза пересчитывала.
Я На себя. Я решила, что знаю, как вы читаете. А почему у последней стоит половина пятого утра?
А Она идёт за молоком. Я ей из окна спускаю корзинку. У нас так уже год ходит один роман. Только на девятой главе застряли.
Я Кто-то не отдаёт?
А Там муж возвращается с войны. У Терезы тоже вернулся, умер через неделю. Она читает до девятой и каждый раз начинает сначала.
- Анна распускает тесёмку. Внутри лежит толстая книга, разбухшая от морской сырости.
А Ты умеешь чинить переплёты? Мы решили оставить ей эту главу. Остальные хотят знать, чем кончится.
?2|Переписать главу для Терезы от руки.|- Анна берёт чётные страницы. К полудню вы узнаёте друг у друга почерк и без труда подхватываете фразу на середине.
?1|Сделать для неё отдельную тетрадь с продолжением по её желанию.|А Спросим сначала. Она очень привередливая. Однажды вернула мне целый роман из-за того, что там неправильно варили рис.`),
act('Линия сгиба',4,`
- Карло застаёт тебя за складыванием листов. На коленях у тебя уже целая стайка бумажных лодочек.
К Я принёс ответ из типографии. Если не сшивать, будет дешевле. Но ты, я вижу, решила отправить тираж морем.
Я Смотри. Разрезаешь здесь, и каждый рассказ можно вынуть отдельно. Двенадцать женщин прочтут одну книжку за вечер.
К А если потеряют листок?
Я Напечатаем внизу адрес. Пришлю взамен другой.
К У тебя появится страшно много почты. Когда мы жили вместе, я боялся даже одного письма на твоё имя.
Я Почему?
К Вдруг там предложение, ради которого ты уедешь. Я всё подсовывал тебе завтрак, пока ты читала. По тому, как ты брала чашку, я знал, можно ли спокойно идти бриться.
?2|Пригласить его завтра на завтрак вдвоём.|Я Я хочу попробовать снова. Начнём с кофе. У каждого будет своя почта.|К И я приду уже бритый. Чтобы ты точно знала, что я останусь слушать.
?3|Сказать, что общей жизни больше не хочу.|К Спасибо, что сказала. Я одно время принимал каждое приглашение поработать за повод снова принести сюда свои вещи.|- Он забирает из буфета старую чашку с отколотой ручкой.`),
act('Бандероль',2,`
- В четверг Лука приносит снимок на картоне. На обороте ты чертишь, как разложить семь отдельных листков под одной обложкой.
Л А этот белый прямоугольник для чего?
Я Здесь читатель напишет, кому передать книжку. Если издатель согласится. Утром пришло письмо, он хочет получить образец к субботе.
Л Почтой можешь не успеть. Я сойду в Генуе, а наш костюмер едет дальше до Турина. Дашь ему свёрток?
Я А он знает, что ему предстоит разыскивать издателя с чемоданом костюмов в каждой руке?
Л Его жена работает через дверь от конторы. Он и так собирался зайти. Я только что от него. Просил завернуть поплотнее.
- Лука достаёт из сумки большой серый конверт. На клапане уже написан обратный адрес.
?1|Вложить письмо о двенадцати читательницах.|Я Имена оставлю при себе. Пусть попробует сам расставить часы так, чтобы все успели прочесть до рассвета.
?3|Приложить расчёт на сотню комплектов.|- Внизу ты оставляешь место для его цены. Лука проводит ногтем по сгибу, чтобы конверт вошёл в карман дорожного пальто.`)
]);
addEpisode(1,'Выходные данные',[
act('Между поездами',1,`
- В пятницу на перроне пахнет разогретой смолой. Костюмер убирает конверт за борт пальто и уходит искать вагон. Лука остаётся с пустыми руками.
Л Вот теперь у меня совершенно нет причины стоять возле тебя. Даже чемодан уже в купе.
Я У тебя ещё три минуты. Расскажи, что ты будешь снимать в порту.
Л Женщин, которые разгружают уголь. В конторе хотят общий вид с крыши. А я вчера потратил половину аванса на табурет.
Я Чтобы с него лучше видеть?
Л Чтобы было куда посадить человека после смены. Я однажды попросил портового рабочего постоять минутку. До сих пор помню, как он посмотрел на мои чистые ботинки.
- Из вагона высовывается рука с его шляпой. Лука забирает её и прижимает к животу.
Л Осталась минута. Можно я попрошу у тебя одну вещь для себя?
?2|Поцеловать его на прощание.|- Поля шляпы мнутся между вами. Когда поезд трогается, Лука успевает крикнуть из окна.|Л Я хотел попросить тебя написать мне в Геную! Теперь точно придётся приехать!
?3|Выслушать его просьбу.|Л Напиши мне, если кто-нибудь захочет купить снимок отдельно. Мне впервые интересно, сколько стоит моя работа без имени студии.|Я Договорились. Оставлю в витрине твою карточку.`),
act('Субботний звонок',4,`
- В субботу после обеда тебя зовут к телефону. Из Турина слышно каждое третье слово. Ты успеваешь разобрать «печатаем» и «без имени», прежде чем связь обрывается.
Я Анна, если я сейчас стану кричать, уведи меня от телефона. Я уже один раз отдала им целую книгу.
А Подожди. Ты записала, с какого слова он начал?
Я «Фотография». Потом треск. Потом «печатаем». Господи, а вдруг он про Луку?
А Попроси барышню соединить ещё раз. У меня есть мелочь. Ты пока напиши, что будешь спрашивать.
- На обороте счёта ты выводишь два вопроса. Телефон звонит прежде, чем ты ставишь второй вопросительный знак.
Я Да, я слушаю. Да, карандаш есть. Повторите медленно, я запишу дословно.
- Издатель диктует условие. Типография берёт заказ, если можно печатать без имени человека, оплатившего первые сто комплектов.
?1|Спросить, что этот человек получит взамен.|- Ты дважды переспрашиваешь. Ему нужны все сто экземпляров в один день. В розницу не попадёт ни один.
?3|Потребовать письменные условия до согласия.|- К вечеру посыльный приносит телеграмму. Весь тираж следует передать предъявителю квитанции. Под строкой оставлена дата воскресного чтения.`),
act('Квитанция на столе',4,`
- Через неделю, в воскресенье, Мария вытряхивает из жестянки для кофе ворох мелких монет. Карло кладёт рядом квитанцию о переводе денег в Турин.
Я Ты всё-таки купил сто книг?
К Я сходил на почту. А деньги мне выдавали под расписку. Видишь, у меня на каждый перевод отдельная бумажка.
М Мы с прачечной начали. Потом присоединились швеи и две артели с пристани. Ты бы видела, как они торговались за пересылку.
Я Зачем же понадобилось скрывать имя?
М Потому что ты спросила бы, чьё печатать. Моё? А я только держала жестянку. Теперь нам надо, чтобы ты подписала вот это.
- Мария разворачивает лист. Во главе десятка столбцов выведено «Библиотека у печи». Первая должность уже занята. Карло назначен ответственным за возврат корзинок.
К Смейся, смейся. Тебе досталось труднее. Прочти вслух, что они хотят получать каждый четверг.
?1|Взяться за еженедельный рассказ.|Я «Одну новую историю, годную для чтения вслух». А вы понимаете, что в первый же четверг я напишу про вас?|М Тогда у тебя до среды есть время узнать, как всё было на самом деле.
?3|Взять на себя редактуру и открыть приём рукописей.|Я Давайте по очереди. Кто хочет первый четверг?|- Мария вынимает из передника исписанную тетрадь. На обложке твоим старым домашним прозвищем подписана глава первая.`)
]);

addEpisode(2,'Семь ноль одна',[
act('Два заката',3,`
- В семь на камбузе гаснет верхний свет. Воронова прилепила к иллюминатору две полоски лейкопластыря. Между ними медленно опускается Земля.
О У меня дочь в первый раз увидела такой закат и спросила, кто откусил краешек. Я ей обещала снять ещё один. Подержишь камеру?
Т А зачем метки?
О Вчера край диска прошёл по нижней. Сегодня должен пройти там же. Только бортовой расчёт зачем-то даёт верхнюю.
Т Сколько между ними по времени?
О Ровно столько, на сколько у Ивы раньше кончается кофе. Я надеялась, что ты сама заметишь. А то я что-то весь день вижу по две штуки каждого предмета.
- Ты прижимаешь камеру к стеклу. Земля касается нижней метки. В видоискателе она уже скрылась.
Т А если просто высунуть камеру из наблюдательного контура? Пусть пишет на свою память.
?1|Снять следующий закат автономно.|- На записи край Земли точно ложится на нижнюю полоску. В углу кадра отражается Воронова, с тревогой заглядывающая тебе через плечо.
?3|Сверить время с независимым журналом связи.|О Вот квитанция с Земли. По их часам мы ещё шесть минут будем принимать сообщение, которое я уже успела прочесть.`),
act('Не по форме',3,`
- Воронова достаёт из сетки два мягких пакета. На одном старательно выведено «Кофе». На другом тем же почерком «Получше».
Т Какой мне?
О Получше. Я его три месяца берегла до особого случая. Сейчас выясним, был ли смысл.
Т Ты всегда так отмечаешь расхождения в расчётах?
О Вообще-то я хотела рассказать тебе, что подала заявление о переводе. На Земле открыли группу подготовки. Там рабочий день кончается в шесть.
Т И как давно ты это решила?
О Когда дочь перестала спрашивать, сколько мне осталось спать до дома. Теперь она спрашивает, сколько ей будет лет.
- Ты отстёгиваешь свой пакет. На сгибе проступает дата расфасовки. Особый случай опоздал месяца на два.
О Я бы хотела, чтобы у нас с тобой на Земле нашлось свободное воскресенье. Как ты на это смотришь?
?2|Сказать, что хочу встретиться с ней вдвоём.|Т Только на этот раз кофе выберу я.|О А я выберу платье. У меня одно, так что до воскресенья как раз управлюсь.
?3|Оставить ваши встречи на борту рабочими.|О Хорошо. Тогда в воскресенье отосплюсь. И всё равно запиши мне адрес, где покупают приличный кофе.`),
act('Лишний пассажир',4,`
- Рен встречает вас у пульта с мокрыми волосами. По затылку бежит крошечная прозрачная бусина. Он ловит её воротником.
Н У меня вопрос. Если я сейчас в душе, кто из вас только что отправил меня на Землю?
Т Покажи, где ты это увидел.
Н Пришла квитанция о посадке. Масса совпадает до грамма. Даже мой больной зуб уже осмотрели и велели явиться во вторник.
Т Откуда у тебя больной зуб?
Н Вот видишь, какая полезная квитанция. Я три дня собирался вам сказать. А теперь посмотри на список тех, кто остался здесь после моего отлёта.
- В списке две Леры. Напротив одной стоит пометка о переводе в экипаж Ивы. Время отправления наступит через шесть минут.
Т Рен, а ты сам согласился лететь?
Н Я бы сначала хотел узнать, почему обратно меня везут в грузовом отсеке.
?1|Сравнить массу с грузовой ведомостью.|Т Тут вместе с тобой взвесили сорок литров воды. Знаешь, кто у нас ровно столько весит в упаковке?|Н Учебный манекен. Пойдём знакомиться.
?2|Спросить Иву, кого она ждёт.|И Я заказала учебный манекен для тренировки. А у меня на экране написано, что везут живого человека. Я уже полчаса грею ему ужин.`)
]);
addEpisode(2,'Тот, кто прилетел',[
act('Учебный рейс',5,`
- Манекен пристёгнут к потолку грузового отсека. Рен снимает с него свою запасную куртку. Из нагрудного кармана выплывает личная карточка.
Н Виноват. У него расходится шов на плече, а за наполнитель потом гоняться по всему отсеку. Я его одел.
Т И карточку оставил. Получается, станция прочитала её через ткань и записала тебя в пассажиры?
Н Тогда откуда зуб? Я даже в меджурнал ещё не залезал.
Т Подожди. Ива, во сколько у тебя пришла первая ведомость?
И Вчера вечером. Я ещё подумала, какой аккуратный у вас Рен. Записался к врачу за сутки до того, как у него что-то заболело.
Н Вчера я как раз собирался записаться. Набрал жалобу, почитал, стало стыдно. Стер.
Т У нас сохранился черновик?
?3|С разрешения Рена проверить его терминал.|Н Открывай. Только заголовок вслух не читай.|- «Жалоба на нижнего правого предателя». Точно так же озаглавлено заключение врача.
?1|Продиктовать Иве начало и попросить закончить.|И «На нижнего правого предателя». Я думала, у вас так принято называть зубы.|Н Теперь, боюсь, так и будет.`),
act('До отправки',4,`
- Ты открываешь чистый бланк. Рен отталкивается от стенки, чтобы не видеть клавиатуру. Ива направляет камеру на свой лоток входящих.
Т Напишу слово. Дальше будем по очереди решать, отправлять его или стирать. Ива, говори сразу, как увидишь.
И Вижу «абрикос». Ты ещё печатаешь?
Т Я вообще ничего не нажала. Рен, ты видел?
Н В отражении. Ты каждый раз начинаешь с абрикоса, когда надо проверить клавиатуру. В прошлую смену у нас было восемь абрикосов.
- Ты просишь Воронову достать из непрозрачного мешка одну вещь. На её ладони оказывается напёрсток.
И Теперь у меня два бланка. В одном напёрсток, в другом катушка. Время одно и то же. Какой оставлять?
Т Оба. Покажи, что случится, когда я сотру слово.
?1|Стереть напёрсток и отправить пустой лист.|И Пришёл пустой. А старые оба остались, только теперь у каждого внизу своя цепочка цифр.
?3|Отправить слово с номером опыта.|И Получила номер один. У напёрстка появилась отметка о приёме. Катушка так и висит без неё.`),
act('Больное место',3,`
- После опыта Рен долго пытается открыть пакет с пюре не с того конца. Ты забираешь его, отрываешь угол и возвращаешь.
Т Сильно болит?
Н Когда молчу, терпимо. Беда в том, что у меня к молчанию совершенно нет способностей.
Т Я заметила. Давай заполним заявку врачу. В этот раз дождёмся ответа с номером.
Н Лера, в том варианте, где я улетел, ты осталась с Ивой. У вас всё получилось. Я минут двадцать смотрел на эту строчку и думал, как бы мне половчее собраться.
Т А спросить меня ты за эти двадцать минут не успел?
Н Боялся, что ты из вежливости попросишь остаться. У тебя это очень убедительно выходит.
- Он перестаёт мять пакет и впервые за вечер смотрит тебе прямо в глаза.
?2|Сказать, что хочу просыпаться рядом с ним.|Н Можно я сейчас чуть-чуть посижу и попривыкаю к тому, что ты это сказала?|- Он цепляется мизинцем за твой мизинец. Заявку вы печатаете двумя свободными руками.
?3|Предложить ему самому выбрать рейс.|Н Тогда лечу первым обычным. Хочу вылечить зуб, навестить отца и вернуться сюда. Именно в таком порядке.|- Он сам заполняет все три поля.`)
]);
addEpisode(2,'Подтверждение приёма',[
act('Карта с дыркой',4,`
- К утру Ива склеила из обёрток длинную ленту. На ней в две строки выписаны номера вчерашних сообщений. В середине зияет дыра.
И Тут была обёртка от сыра. Пришлось вырезать, а то я к ней локтем прилипала. Но номер я помню. Он одинаковый у наших первых двух квитанций.
Т До какого места они совпадают?
И До той минуты, когда вы положили пластину в считыватель. Потом у тебя идёт буква А, у меня Б. Дальше растёт целое дерево.
Т Смотри, у катушки тоже есть продолжение. Хотя мы её даже не доставали.
И Я достала. У меня из мешка выпала катушка. Я подумала, что вы видели, и промолчала.
- Ива поднимает руку. Вокруг указательного пальца туго намотана красная нитка.
Т Давай распутаем. Если найдём пару квитанций с одной и той же последней буквой, узнаем, что у нас случилось сообща.
?1|Найти путь бумажного журавлика.|И Есть. Первая общая строка после развилки. Вес два грамма, содержимое обозначено как «птица неизвестной породы».
?2|Начать с фотографии для мамы.|И На обеих квитанциях один адрес. И одинаковая приписка от мамы. Она просит впредь не занимать семейный канал такими огромными файлами.`),
act('Один на всех',6,`
- У грузового лотка Воронова раздаёт по огрызку карандаша. На крышке лежит чистый лист с оторванным углом.
О Предлагаю передать бумагу по кругу. Каждый обводит свою ладонь и отдаёт дальше. Получим обратно, посчитаем пальцы.
Н У меня один сломан был. Если выйдет девятнадцать с половиной, это штатная ситуация.
Т А что будем делать, если лист вернётся дважды?
О Вот тогда мне придётся сообщить на Землю, что я два месяца подписывала накладные на оборудование, которого у нас, возможно, по две штуки.
- Лист уходит. Через минуту Ива возвращает его. Четыре ладони вложены одна в другую. Рен торжественно пересчитывает большие пальцы.
Н Четыре. А теперь скажите, кто из нас умеет писать левой рукой?
Т Я. А что?
Н На обороте твоя подпись. Ты дала согласие на закрытие одной из смен.
?3|Потребовать обе квитанции о передаче.|О Запросила. У нас одна отправка и один приём. Между ними лист провёл где-то одиннадцать суток.
?1|Совместить оторванный угол с листом.|- Волокна сходятся. Только на большом листе графит успел растереться, а бумага пожелтела под зажимом.|Т Сколько же времени он там пролежал?`),
act('Одиннадцатые сутки',6,`
- Ива медленно разворачивает камеру. За её спиной на переборке одиннадцать карандашных чёрточек. На последней сломан грифель.
И Для вас я только что закрыла лоток, да? А я успела вымыть весь отсек и два раза подстричь чёлку.
Т Почему ты ничего не сказала, когда мы считали пальцы?
И Я слушала. У меня одиннадцать дней из динамика шёл только мой голос. Хотелось, чтобы вы ещё поговорили.
О Ива, кто подписал лист?
И Ты мне не поверишь. Лера пришла сюда на десятые сутки. Села на мою койку и заснула прямо в ботинках. Утром попросила карандаш.
- В глубине отсека за занавеской кто-то ворочается. Ива убавляет звук.
Т Она ещё там?
И Да. И у меня к тебе совершенно дурацкий вопрос. Когда ты маленькая не хотела вставать в школу, как мама тебя будила?
?2|Рассказать про холодную ложку за воротом.|- Ива исчезает за занавеской. Из динамика доносится твой сонный возмущённый голос.|Т Мам, дай пять минут. Я же только что их всех вернула.
?3|Попросить разрешения поговорить с гостьей самой.|И Я поставлю тебя у подушки. Только тихо, ладно?|- С экрана на тебя смотрят твои глаза. На виске красная складка от наволочки.|Т Лерка, ты всё-таки дождалась. Скажи, который раз мы её будим?`)
]);

;
// Each conversation belongs to a named scene. Appending beats preserves existing save offsets.
for(const [id,name,story] of [
 ['moon-iva','Ива',2], ['city-vera','Вера',0], ['summer-anna','Анна',1], ['summer-maria','Мария',1]
]){
 visualAssets.characters.push({id,name,story,variants:[]});
}
readingFrames[2][0][0].figure='moon-lera';
function conversation(story, sceneTitle, cast, lines) {
 const index=stories[story].scenes.findIndex(scene=>scene[0]===sceneTitle);
 if(index<0)throw new Error('Не найдена сцена «'+sceneTitle+'»');
 const frames=lines.map((text,i)=>({text,speaker:cast[i%cast.length]}));
 stories[story].scenes[index][1]+='\n'+lines.join('\n');
 readingFrames[story][index].push(...frames.flatMap(compactFrame));
}

const whitcombe=(title,partner,...lines)=>conversation(0,title,['city-lera','city-'+partner],lines);
whitcombe('Человек у выхода','mark',
 'Когда дождь лил вот так, Рут ходила по самому краю перрона. Там под навесом одна доска всегда сухая. Я до сих пор обхожу лужу, которой уже семь лет не видела.',
 'Доску сменили в апреле. А она всё ходила по старому месту. Удивлялась, что чулки мокрые.',
 'Откуда ты знаешь про чулки?',
 'Она сушила их у меня над чайником. Я однажды налил гостю чай, а он всё смотрел выше моего левого уха. Рут потом целую неделю хохотала.',
 'Я с поезда всё представляла, какой она стала. Почему-то не подумала, что у неё здесь были люди, у которых можно просто высушить чулки.',
 'Были. И ты можешь начать с того же. У меня в машине плед, только край прожжён. Садись с любой стороны, какая тебе удобнее.'
);
whitcombe('Минус один','mark',
 'Ты когда пишешь его имя, букву «Т» выводишь отдельно. Я заметила, как ты руку поднял над листом.',
 'Он печатными подписывал школьные тетради. Остальные буквы теснились, а первая была широкая, как вешалка в прихожей. Всё боялся, что перепутают с чужой.',
 'Сколько ему на том воспоминании, которое первым приходит в голову?',
 'Не знаю. Знаю, что за верхнюю полку ещё я доставал. Потом ведь никто не велит запомнить, что вот сегодня ты достал брату тетрадь в последний раз.',
 'Хочешь, оставим ему место, чтобы дописал сам?',
 'Оставим всю строчку. Он и дату любил ставить с таким видом, будто подписывает указ.'
);
whitcombe('Карман дождевика','mark',
 'У тебя когда-нибудь был ключ на верёвочке? Наш всё время звенел о пуговицу. Из кухни слышно, когда крадёшься мимо после отбоя.',
 'Мама вшила мне ключ в карман. Так хорошо зашила, что я в первый день простоял под дверью до вечера. Пришлось распороть её замечательную работу.',
 'И она рассердилась?',
 'На себя. Мы потом штопали куртку вдвоём. Снаружи получился косой домик, на него Том пришил пуговицу вместо луны.'
);
whitcombe('Карман дождевика','mark',
 'Дай мне нести ключ немного. Тяжёлые вещи успокаивают меня, когда трудно понять, за который край взяться.',
 'Бери за бородку. Так он быстрее согреется, а кольцо оставь снаружи, иначе оно отпечатается у тебя на ладони. Я однажды весь вечер ходил с таким круглым следом и слышал от каждого встречного, сколько было времени.'
);
whitcombe('Четыре кружки','mark',
 'Ты уверен, что кружка твоя? Здесь даже ногтем не процарапано имя.',
 'Вот здесь, под ободком, эмаль откололась ровно на один глоток. Если пил левой рукой, обжигал губу. Том знал и нарочно подавал ручкой влево.',
 'Можно попробовать? Воды не нужно, я хочу понять, как ты её держал.',
 'Большой палец снаружи. Да, вот так. Смешно: я двадцать лет был уверен, что у меня огромные руки. А это просто кружка для маленького мальчика.'
);
whitcombe('Условное слово','nina',
 'Помнишь, мы в темноте узнавали друг друга по тому, как скрипит кровать? Ты всегда сперва садилась, а потом уже звала.',
 'Я проверяла, спишь ли ты. Если пружина скрипнет и ты промолчишь, можно ещё немножко побыть самой храброй в доме.',
 'Можно я сейчас тоже помолчу и дам тебе подумать?',
 'Можно. Только локоть оставь на столе. Когда я упираюсь в него чашкой, мне проще говорить про то, что было тогда.'
);
whitcombe('За столом','nina',
 'Я тебе на запястье след оставила? Мне казалось, что держу едва-едва.',
 'Однажды ты точно так же вынимала меня из ванны. Я визжала, потому что вода успела остыть, а ты решила, что я тону.',
 'А мама вошла, когда мы обе уже сидели на ковре в мокрых носках. Вот бы сейчас на пять минут туда, да?',
 'Я бы лучше сюда принесла ковёр. Он был такой колючий, что сквозь носки щекотал пятки. На нём невозможно долго себя жалеть.'
);
whitcombe('Три унции','mark',
 'Ты долго выбирал эти монеты? Я слышала, как ты пересыпал мелочь, ещё когда мы входили.',
 'Том распознаёт каждую на ощупь. Полпенни я однажды спилил напильником по краю. Сказал, что это деньги из страны, в которой всегда воскресенье.',
 'И чем там занимались все семь воскресений?',
 'По его расчётам, ели пудинг. За второй порцией всё равно приходилось идти в понедельник. Он ужасно огорчился, когда сам это сообразил.'
);
whitcombe('Перепись','mark',
 'Я раньше на школьных фотографиях первым делом искала себя. А ты кого?',
 'Человека, который моргнул. Учитель обещал переснять весь класс, если кто-нибудь моргнёт. Никому не хотелось снова сидеть в шерстяном воротнике.',
 'А если кто-то вовсе не попал в кадр, разве учитель не пересчитывал вас по журналу?',
 'Он считал воротники. Двое в тот день поменялись местами, чтобы младшему досталось солнце. И вот теперь у меня в руках фотография, а я впервые хочу узнать, кто стоял за рамой.'
);
whitcombe('Билет в один конец','mark',
 'Подержи меня за рукав, пока ступенька не перестанет качаться. Я всё жду, что причал отойдёт от берега вместе с лодкой.',
 'Держу. В детстве нас учили смотреть на гвоздь у самого края. Тогда замечаешь, что ходит вода, а доска на месте.',
 'Если долго смотреть на гвоздь, пропустишь лицо у того, кто выходит.',
 'Смотри на лицо. Я возьму гвоздь на себя. Один раз в жизни у нас для такого дела хватает глаз.'
);
whitcombe('Билет в один конец','vera',
 'Если Элси не узнает твоё лицо, что ты скажешь ей первым делом? Я бы перепугалась и начала перечислять, сколько мне было тогда и сколько сейчас.',
 'Я бы попросила: подними пятку. Пока она не умела завязывать шнурки, я каждый день просила её об этом одинаковыми словами. Она даже во сне поднимала ногу, если я проходила мимо постели с её ботинками в руках.',
 'Значит, вы можете сперва узнать движение, а лица рассмотреть уже потом? Человеку удивительно редко дают такое время, когда он выходит из темноты.',
 'Пусть она сама решит, нужно ли ей моё лицо прямо сейчас. Пока я рада, что взяла с собой башмак. Он всю дорогу стукал меня в бедро, и я не успела передумать.'
);
whitcombe('Двор без дома','nina',
 'Ты помнишь, какого цвета была дверь? У меня почему-то осталась только ручка. Латунная, зимой пальцы к ней примерзали.',
 'Зелёная снизу. Выше не знаю. Я была маленькая и выше ручки смотрела только когда кто-нибудь стоял наверху и звал.',
 'А ты сейчас глядишь туда же, хотя стены уже нет.',
 'Мне хочется разок увидеть, как мама наклоняется через перила. Из двора всегда был виден только подбородок. В комнате я ни разу не попросила её так нагнуться.'
);
whitcombe('Нижний зубец','mark',
 'Можно посмотреть, как ты пилишь? У тебя стол даже не качнулся. У отца на кухне при первом же движении звякали все стаканы.',
 'Он на себя тянул. А я кладу руку на дощечку, чтобы чувствовать, когда ключ пошёл криво. Попробуй без напильника, одними пальцами.',
 'Эту бороздку можно ощутить даже через платок. Ребёнку пришлось возиться весь вечер.',
 'Скорее несколько вечеров. За один устанет запястье. Значит, было место, куда он мог вернуться и оставить свою работу до завтра.'
);
whitcombe('Окно на рынок','nina',
 'Ты сказала его имя так, будто только что встретила на лестнице. Столько лет прошло.',
 'На лестнице все торопились и оставляли ему от каждой фразы половину. Самым долгим разговором у нас было, когда я уронила горох. Мы ползали по полу и каждую горошину называли по имени.',
 'А ты помнишь хотя бы одну?',
 'Первую звали Джордж. Сидни полминуты выговаривал это имя. Я тогда впервые никуда не опаздывала.'
);
whitcombe('Окно на рынок','nina',
 'Если хочешь, я на минуту отойду. Мне легко принять твоё молчание за просьбу помочь, а ты, может быть, давно собиралась с ним поговорить одна.',
 'Нет, постой так. Ты отражаешься в стекле, и за твоим плечом видны ступени. Если я смотрю только на него, мне вдруг кажется, что рынка ещё нет и я снова маленькая. Я хочу помнить, что у меня теперь есть и этот берег.',
 'Я могу заговорить о чём-нибудь очень будничном. О том, что мы забыли купить хлеб и дома придётся грызть сухари. Это довольно убедительно возвращает в сегодняшний вечер.',
 'Хлеб купим на углу. Попросим нарезать четыре ломтя, и один пока перевяжем отдельно. Мне хочется впервые принести ему на смену что-нибудь свежее, чтобы за этим не пришлось протягивать руку сквозь стену.'
);
whitcombe('Сдача','nina',
 'Когда ты всё это вспомнила, почему не написала мне просто про ложку? Я бы приехала и без рецепта.',
 'Я три раза начинала. «Дорогая Элис, у меня в буфете лишний прибор». Похоже на приглашение приехать и рассортировать старьё. Боялась, что ты пришлёшь коробку из-под туфель.',
 'Я могла бы. А потом всё равно приехала бы и спросила, хорошо ли упаковалось.',
 'В следующий раз так и напишу. И не буду придумывать повод. У тебя теперь есть собственная ложка, можешь прийти к ужину без предупреждения.'
);
whitcombe('Смета','vera',
 'Можно посмотреть, как у вас в ратуше считают пустое помещение? На плане окно нарисовано, дверь тоже. Только стол нарисовать забыли.',
 'По воскресеньям я приносила сюда отцу газету. Стоило открыть дверь, как бумагу тянуло к печке. Приходилось сворачивать её трубкой и прятать под пальто.',
 'Если ты это помнишь, почему не сказала чиновнику прямо там? Он бы понял про печь.',
 'Я струсила. Когда приходится вслух доказывать, что была девочкой и у тебя был отец, всё это начинает казаться выдумкой. Он ведь мог спросить, какого цвета были изразцы.',
 'Какого?',
 'Понятия не имею. Я сидела спиной к печке. Пуговицы на платье нагревались так, что в трамвае по дороге домой ещё было тепло. Вот это скажу, если спросит.'
);
whitcombe('Звонок к чаю','vera',
 'Дай мне термос. Раз уж мы обе спустились с ним по такой лестнице, надо хотя бы выяснить, сколько здесь соли.',
 'Примерно на две тарелки супа. Я набирала сахар ложкой, на которой было написано «на двоих». Отец сделал надпись гвоздём, когда мама заболела.',
 'Он варил ей суп?',
 'Он делал всё, что она говорила из спальни. Однажды принёс ей на пробу одну картофелину на блюдечке, а она попросила ещё и скатерть. Мы хохотали до слёз.',
 'А ложка осталась. Дома ты пользуешься ею каждый день?',
 'Почти. Удивительно, что я ищу здесь чужие следы, а свой пятнадцать лет мою под краном.'
);
whitcombe('Дом с весами','vera',
 'А чашу весов вы протираете перед каждым письмом? Даже сейчас, когда сюда почти никто не приходит?',
 'Потому и протираю. Если стрелка с утра на нуле, я знаю, что всё, что прибавится за день, принесли люди. Как-то раз в чаше уснул воробей.',
 'И сколько он весил?',
 'Не знаю. Пока я надевала очки, он улетел. В книге до сих пор стоит пустая строка за вторник. Мне нравится, что у меня на службе случился хотя бы один неучтённый воробей.'
);
whitcombe('Примерка','vera',
 'А шнурок в башмак кто заново продел? Кресты идут от носка к щиколотке, а верхняя дырочка с одной стороны пустая.',
 'Я. По утрам мы обе опаздывали, и она стояла на одной ноге у двери, пока я затягивала. Помню её ладонь у себя на макушке. Чтобы не упасть, младшая держалась за меня.',
 'Можно я подержу башмак, а ты покажешь?',
 'Странное дело. Я всё представляла, какой она будет, когда вырастет. А пальцы так хорошо помнят маленькую ногу, что не слушаются меня с этим пустым башмаком.'
);
whitcombe('После шести','nina',
 'Если доктор опять спросит, сколько мы спали, что ты ему скажешь? Я слышала, как ты ночью ходила из комнаты в комнату.',
 'Правду. Ходила укрывать девочек, а они каждый раз оказывались уже укрыты. На третьем круге столкнулась в коридоре с Верой.',
 'И вы обе продолжили обход?',
 'Нет. Сели на пол возле двери. Она научила меня складывать бумажные пакетики для мелочи. У меня получилось три пустых пакетика и целый час обыкновенного вечера.'
);
whitcombe('Посетительница','vera',
 'Она яйцо всю дорогу несла в ладони. Ты заметила? Будто карманов на пальто не было.',
 'Заметила, потому что сама так носила отцу обед. Через корзину не почувствуешь, остыло ли. Я всё думала: если добегу, пока горячее, он останется молодым.',
 'А он что делал, когда ты успевала?',
 'Дул на яйцо, даже если давно остыло. До сегодняшнего дня я была уверена, что никому этого не расскажу. Уж очень небольшая получается история.',
 'По мне, в самый раз. Как раз на дорогу от двери до окошка.',
 'Давай медленнее. Хочу дать ей столько времени, сколько сама всё откладывала.'
);
whitcombe('После первого удара','mark',
 'Поднеси трубку поближе к окну. Я хочу послушать, сколько времени проходит между ударом здесь и тем, который доходит по проводу.',
 'Погоди. Для этого мне придётся поднять провод над столом. Он зацепился за солонку. Теперь слышишь?',
 'Слышу чайку у тебя за окном. Здесь она ещё не кричала. А колокол я слышу у себя раньше.',
 'Тогда не стану вешать трубку на рычаг. Положу на стол. У тебя будет слышно комнату, даже пока я ищу пальто.',
 'Если вдруг услышишь меня второй раз, спроси, что упало со стола. Чтобы ответить, придётся побыть здесь с нами обеими минутами.',
 'Солонка ещё стоит. Это мой завтрак упал. Так что никто, кроме нас, правильного ответа дать не сможет.'
);
whitcombe('Пока кипит чайник','mark',
 'Ты читаешь с Томом одну страницу или каждый вечер новую? Я у двери расслышала одно и то же слово несколько раз.',
 'Я пытался перевернуть. Он держал уголок так, что я чуть не оторвал. Тогда сообразил: он ждёт, когда впервые сможет прочитать её мне целиком.',
 'Я могу придержать чайник, пока он не дошёл до точки. Свисток тут слишком громкий.',
 'Лучше сними крышку. Пока вода нагреется, он успеет и до точки, и обратно. А я наконец услышу, что же случилось с этим несчастным кротом.'
);
whitcombe('Отлив','nina',
 'Мел держать тебе или мне? Я до сих пор стираю написанное рукавом, прежде чем отойти на шаг. В школе учительница за это меня сажала к стене.',
 'Дай мне белый. Синий на мокром дереве почти чёрный. Когда полезем обратно, нашу черту будет видно снизу.',
 'Давай оставим рядом место. Вдруг ещё кому-нибудь захочется показать, как он выбирался.',
 'Я и забыла, что на доске можно оставлять хорошие новости. Всю жизнь пишу одно и то же: ушла, вернусь поздно.'
);
whitcombe('Чистая катушка','nina',
 'Свой голос никогда таким не слышала. У меня правда перед каждым длинным словом получается маленький свист?',
 'Когда ты волнуешься. Я узнавала его за кухонной дверью и знала, что ты опять собираешься попросить у отца на билет в кино.',
 'А ты меня выдавала?',
 'Я роняла крышку, чтобы он не разобрал про билет. Потом ты повторяла уже без свиста. Он каждый раз соглашался, и мы обе считали себя взрослыми.'
);
whitcombe('Чистая катушка','mark',
 'Погоди, пока Эдит перемотает ленту. Хочу проверить, узнаю ли тебя по паузе перед ответом. Ты, когда тебя зовут, сначала смотришь, кто ещё мог обернуться.',
 'Так брат делал. Ему нравилось прятаться за меня, когда надо было идти мыть посуду. А теперь я всё ещё жду, что вместо меня из-за стула встанет мальчик и торжественно объявит, что готов исполнить общественный долг.',
 'Ты этому его научил? Не могу представить, чтобы ребёнок сам придумал такие слова вместо простого «иду».',
 'Это папино. В семье слова переходят друг к другу, как перчатки. Пока носишь сам, уверен, что купили именно под твою руку. Услышишь на ленте — и вдруг помнишь человека, который первым продел в них пальцы.'
);
whitcombe('Сбитая петля','mark',
 'У меня в сумке есть булавка. Но если я сейчас подам её, он решит, что все взрослые только и думают, как бы его одеть поаккуратнее.',
 'Спрячь пока. Слушай, я всё репетировал, как объясню ему, почему у меня выросла борода. Ни разу не пришло в голову, что он просто потрогает рукой.',
 'Что бы ты хотел сделать, если он ещё немного здесь посидит?',
 'Показать ему, что большой палец у меня всё ещё выворачивается. Маленьким я пугал его этим до слёз. А теперь, кажется, впервые сумею его этим успокоить.'
);
whitcombe('Неправильный час','mark',
 'Когда часы ещё шли, вы по ним успевали на последний поезд? Я в детстве всегда смотрела на них уже с подножки.',
 'Они спешили на четыре минуты. Люди из города это знали и спокойно докуривали, а приезжие бежали до самой кассы. Рут со всеми приезжими бежала за компанию.',
 'Значит, стоило посмотреть на тех, кто не спешил, и сразу было видно, кто здесь вырос?',
 'Почти. Твой отец спешил всегда. Говорил, что с четырьмя лишними минутами гораздо веселее жить, если потратить их до поезда, а не после.'
);
whitcombe('Соль на подоконнике','mark',
 'Чашку двигал? Вот тонкая полоска у самого донышка, а дальше дерево сухое. Посмотри боком, тогда видно.',
 'Не двигал. Но я знаю, откуда полоска. Рут пьёт чай в два захода. Сначала держит чашку близко к блюдцу, а потом пытается унести без него. Каждый раз проливает.',
 'Когда мы были маленькие, она тёрла такие пятна мокрым носком. Мама никак не могла понять, почему у неё одна нога всё время мёрзнет.',
 'Как думаешь, сколько о человеке можно вспомнить, пока не остынет чашка? Я утром сюда боялся войти. С тобой стою и жалко уходить.'
);
whitcombe('Архив тишины','mark',
 'Мне в школе тоже выдали снимок, где я стою в последнем ряду. Мама вклеила его в альбом и подписала меня над совершенно другой девочкой.',
 'А ты ей сказала?',
 'Не сразу. Девочка была выше меня на полголовы. Мне нравилось думать, что мама видит меня такой издали.',
 'Ну вот. Я боялся показать тебе фотографию именно потому, что знал: любой из нас сумеет придумать, почему он на ней оказался. Даже если для этого надо поменять целое детство.',
 'А если я хочу выяснить, кто снимал? Человек по ту сторону объектива тоже там был.',
 'Переверни картон. Рут всегда сперва смотрела на оборот. Если повезёт, там сохранилось имя мастерской.'
);
whitcombe('То, что помнит тело','mark',
 'Ты произносишь слово «брат» так тихо. Как будто человек спит в соседней комнате и ты боишься сказать что-нибудь при нём.',
 'У меня была кровать с выдвижным ящиком. Я до сих пор обхожу её слева, чтобы тот, кто лежит внизу, не получил утром пяткой в живот.',
 'В ящике хранили бельё?',
 'Мама говорила, что зимние вещи. Если я закрываю глаза, мне вспоминается, как внизу кто-то достаёт из щели мою потерянную пуговицу. Вещи этого делать не умеют.'
);
whitcombe('Мост','mark',
 'Знаешь, какой у меня был самый большой страх в детстве? Что я открою эту коробку при посторонних, а они примутся угадывать цену каждой вещи.',
 'У меня есть кусочек красного стекла. Я прятал его за часами. Если смотреть сквозь него, маяк зажигался красным даже днём. По мне, это стоило больше самих часов.',
 'А где стекло теперь?',
 'За часами. Стекло я помню хорошо, а вот кто первым предложил сделать из него маяк — только сейчас начинает вспоминаться. Подержи коробку ещё немного.'
);
whitcombe('Мост','mark',
 'Когда мы вернёмся, я хочу нарисовать этот мост по памяти. Ты нарисуешь со своего конца, я со своего, а потом приложим листы друг к другу и посмотрим, что у нас совпало.',
 'Я, наверное, начну с нижней балки. Сверху всегда ходили взрослые, а мы проползали снизу и писали имена на дереве головками старых гвоздей. Там до сих пор должна быть моя «Д». Я её вывел задом наперёд.',
 'Мы считали, что это лестница. Рут говорила, что, если палец пойдёт по перекладине, можно перебраться на берег без лодки. Ничего себе. Я семь лет думала, что это одна из сказок, которые она выдумывала, чтобы я уснула.',
 'А я семь лет считал, что никто никогда её не видел. Нарисуй и лестницу тоже. Выходит, в одном и том же месте на балке у нас уместилось сразу целых два детства.'
);
whitcombe('Второй завтрак','mark',
 'Когда ты складываешь в карман хлеб, ты отламываешь корочку или оставляешь? Мне важно понять, почему мальчик, у которого можно отнять всё, положил в карман именно это.',
 'Оставляю. Тот, кто делит на двоих, обычно получает мякиш. Корочку забирает тот, кто режет. Мама придумала это правило, чтобы ножа никто не хватал просто из жадности.',
 'А вы оба любили одно и то же?',
 'Да, и всё равно делили. Самое трудное было дождаться, пока Том проведёт ножом до самого низа. Он ел ужасно быстро, зато резал хлеб так, будто собирался оставить после себя два одинаковых дома.',
 'Хочешь, я подержу тарелку? Крошки всё равно попадут в складку скатерти, но, может быть, так тебе легче будет рассказать до конца.',
 'Спасибо. Он носил кусок у самого сердца. Если долго бежать, хлеб делается тёплым. Когда я вспоминаю, как мы садились на берегу, почему-то прежде всего ощущаю эту тёплую хлебную крошку на языке.'
);
whitcombe('Чужая смена','mark',
 'Эдит водит пальцем по бумаге снизу вверх. Я думала, в дежурных книгах начинают с утра. Почему она ищет вчерашнее число от нижнего края?',
 'Она сперва ставила отметку, когда возвращался последний. Потом восстанавливала вечер от той минуты, когда могла погасить свет. Ей было легче помнить людей в том порядке, в котором она их отпускала.',
 'Меня бы в такой книге долго пришлось искать. Я всю жизнь умела приезжать без предупреждения и уезжать, пока чай не остыл.',
 'Она запомнила бы и чай. Девять лет в журнале есть пометки: молоко осталось, сахар кончился. Вряд ли кто-нибудь ещё оставил такую точную историю нашего берега.'
);
whitcombe('Очередь отвечать','nina',
 'Может, подождём здесь, пока она зашнурует ботинки? Протянуть руку нетрудно, но я вдруг вспомнила, как меня злили чужие пальцы на моих шнурках.',
 'Давай подождём. Мама каждый раз стягивала мои ботинки так туго, будто опасалась, что я выбегу из них на ходу. Я развязывала их за первым углом.',
 'А я думала, что ты останавливаешься помахать ей. Она ведь смотрела из окна.',
 'Я и махала. Человеку хочется иметь право разуться по-своему и чтобы ему всё-таки помахали вслед. Ничего странного.'
);
whitcombe('Когда назовут','mark',
 'Мне хочется прикрыть ладонью твой воротник. Здесь ветер задувает прямо в шею, а ты даже не моргаешь. Ты точно слышишь, что я говорю?',
 'Слышу. Я сам ждал не голоса, а запаха. Если бы мама и правда стояла за дверью, от неё пахло бы кипячёным бельём. В детстве я по этому запаху и находил её в толпе.',
 'И сейчас пахнет?',
 'Морем. Ещё твоей мокрой перчаткой. Вот эти две вещи здесь есть совершенно точно. Я пока за них подержусь, а говорить буду так тихо, чтобы слышали только те, кому это нужно.'
);
whitcombe('Ни шагу за меня','mark',
 'Когда человек говорит «я пойду рядом», хочется верить, что он выдержит мой шаг. А если я остановлюсь на полчаса прямо тут, на пороге?',
 'Тогда у меня будет время починить подкладку. Вот здесь дырка. В прошлом месяце через неё в подол провалилась полкроны, и я весь день звенел при каждом шаге.',
 'И ты весь день не мог попросить кого-нибудь помочь?',
 'Мог. Не сообразил. Один раз попросил Рут, так она заставила меня самого держать иголку. Сказала, что ей интересно дослушать, как я дошёл до такой жизни.',
 'Это очень на неё похоже. Она даже отцу велела самому зашить пиджак, когда он пожаловался на непослушные пальцы. Знаешь, чем он в конце концов зашил?',
 'Судя по тому, что ты улыбаешься, чем-нибудь неприличным для почтенного пиджака.',
 'Зелёным шёлком. Потом на воскресные визиты садился спиной к стене. А Рут была рада: ему приходилось смотреть людям в лицо, когда с ним разговаривали.'
);
whitcombe('Запись номер девять','mark',
 'Если бы ты мог записать какой-нибудь самый обыкновенный день, не выбирая ничего важного, куда бы поставил микрофон?',
 'Под лестницу в булочной. Оттуда слышно, как люди заказывают хлеб и здороваются друг с другом. У многих есть свой голос для булочника и совсем другой, когда в дверях появляется знакомый.',
 'Ты бы узнавал их по голосам? Без фамилий, без звонка над дверью?',
 'Тебя бы узнал. Ты всегда дослушиваешь, сколько с тебя, даже когда держишь в руке ровно столько, сколько надо. А твоя сестра уже сдачу считает, пока булочник ещё тянется к хлебу.',
 'Мы в детстве покупали хлеб на двоих. Денег хватало впритык, а Рут каждый раз ухитрялась принести домой что-нибудь ещё. Мне казалось, она умеет договариваться с весами.',
 'Она спрашивала, можно ли взять крошки для уток. Булочник складывал их в уголок бумаги. Я один раз видел, как она свернула на пристань и в самом деле скормила им всё до последней.',
 'Вот этот день я бы и записала. Только положила бы микрофон не под лестницу, а в карман пальто. Пусть в записи перебирают крошки и ветер мешает разобрать слова.'
);
whitcombe('Старый маршрут','mark',
 'Давай сверим, что каждый помнит про этот поворот, до того, как увидим его. Я помню кирпичную стену и круглую дыру в ней. Мы с Рут смотрели туда по очереди.',
 'За дырой рос куст крыжовника. Я туда однажды сунул руку, и вытащить обратно с зажатой ягодой не получалось. Так бывает с обезьянами в книжках, а вышло со мной в Уиткомбе.',
 'Рут каждый раз рассказывала, что там виден дальний берег. Я не дотягивалась. Теперь думаю, сколько лет мне понадобилось, чтобы проверить одну детскую выдумку.',
 'Я тебя подсажу, если захочешь. Теперь уж ты точно сумеешь отличить море от крыжовника. И если Рут на том конце ещё стоит на своих цыпочках, у неё наконец появится достойная соперница.'
);
whitcombe('До востребования','nina',
 'Подсунь под лоток мой платок, я попробую вынуть коробку, не переворачивая. Голос шёл изнутри или от стены за ним? Мне показалось, он раздался, только когда дерево коснулось пола.',
 'У меня к доске были прижаты пальцы. Голос я почувствовала раньше, чем услышала. Попробуем ещё раз? Ты скажешь что-нибудь совсем тихо в лоток, а я послушаю у окошка, где обычно выдают билеты.',
 'Один билет до дома. Так достаточно тихо? У меня ощущение, что я всерьёз покупаю его у тебя и придётся сейчас лезть за кошельком.',
 'Я услышала «один» и «дома». Всё, что посередине, ушло в доску. Дай теперь я. Один билет до дома девочке в жёлтом. Ты слышала последнее слово?',
 'Слышала только «один» и «дома». Выходит, от того, как приставил ухо, зависит, кого ты ждёшь на берегу. Если каждую ночь кто-то слышал один и тот же обрывок, он мог ждать совсем другого человека.',
 'Подвинь коробку вправо на ширину ладони. Здесь за щелью ещё один ход. Посмотри, как отполирована доска именно в том месте, куда сейчас потянулись твои пальцы. Кто-то проделывал это задолго до нас.',
 'Слышно воду. Я думала, кассу давно отрезали от пристани, когда поднимали пол. А под этим окошком всё ещё плещется. Может быть, на том конце нас тоже слышат через щель.',
 'Тогда больше не будем упражняться на билетах. Не хочу, чтобы кто-нибудь там решил, что мы продали его место другому. Оставим лоток открытым ровно настолько, чтобы у нас оставался голос.'
);
whitcombe('Не тот звонок','vera',
 'Попробуем ещё один звонок, пока вода не закрыла нижнюю ступеньку. Только сначала скажи, что именно ты хочешь услышать. Если ждать знакомое имя, услышишь его даже в скрипе цепи.',
 'Я хочу услышать, как она сердится. Когда звала её ужинать, она отвечала одним и тем же страшно взрослым голосом: «Я совершенно занята». Каждый раз ударение в другом месте. Мама чуть не падала со стула от смеха.',
 'А я попрошу её сказать, чем она занята. На это уже не ответишь голосом из вчерашнего вечера. Придётся посмотреть вокруг прямо сейчас.',
 'Вот за такое я тебя и ждала у весов. Я сама всё время стараюсь угадать ответ, как будто мне за него поставят хорошую отметку. Ты единственная здесь допускаешь, что девочка на том конце может рассказать нам что-нибудь новое.',
 'Она целую переправу проходила без нас. Я очень надеюсь, что ей есть о чём рассказать. А пока подержи меня за локоть: у меня от этого вашего камня дрожат колени, и к звону это совсем не имеет отношения.',
 'Держу. Колени у меня тоже дрожат, так что давай опираться в разные стороны. Хоть что-то на этой пристани тогда будет стоять ровно.'
);
whitcombe('Одна стена','vera',
 'На рынке наверняка скажут, что белить старую стену бессмысленно: на неё опять навалят ящики, доски, корзины от рыбы. Как ты объяснишь, для чего её оставили?',
 'Принесу весы и поставлю вдоль стены. У маленькой чаши пружина тонкая, ей вреден ветер. Если найдётся место, где моя шкала наконец перестанет качаться, у рынка сразу появится вполне хозяйственная причина уважать эту стену.',
 'Ты уже решила, как это сделать, ещё прежде, чем мы прошли обратно через арку?',
 'Я всю жизнь пытаюсь понять, что делать с людьми, когда они возвращаются. Устроить стол, попросить найти сдачу, занять руки обыкновенным делом. Нельзя каждый день встречать человека стоя и молча, будто он сошёл с парома всего минуту назад.',
 'Тогда я приду утром с ведром воды. По крайней мере, умею выжать тряпку так, что спина останется сухой. Это у нас дома считалось вполне настоящей квалификацией.',
 'Приходи. Сидни, думаю, поначалу будет сердиться на чужую помощь. Дай ему хоть раз самому попросить подвинуть весы. Иногда это и есть самое трудное: поверить, что ты кому-то мешаешь и тебя всё равно ждут завтра.'
);
whitcombe('Доска учёта','nina',
 'Если поднять мел боком и потереть бумагу над зарубкой, останется белое место. Мы так переводили на лист медяки. Давай попробуем, пока доска у тебя под ладонью.',
 'Прижми правый угол. Я не хочу потерять расстояние между четвёртой и пятой. Если посмотреть прямо, они одинаковые, а пальцами я чувствую, что рука у меня на последней черте дрогнула.',
 'Мы можем взять оттиск, а доску оставить. Тогда и завтра сюда придёт другой человек, приложит свою ладонь и не будет обязан верить нам на слово.',
 'Хорошо. Только дай краю бумаги чуточку намокнуть. Когда высохнет, он встанет горбом там, где я держала. Может быть, через семь лет, когда я начну сомневаться, это место поможет моей руке узнать саму себя.'
);
whitcombe('Посылка вручена','vera',
 'Покажешь мне, как вы отмечаете, что посылку вручили? Мне в детстве хотелось получить такую книжку и ставить галочку после каждого гостя, который благополучно дошёл от двери до кухни.',
 'Принято ставить дату, вес и разборчивую подпись. Но Элси едва научилась выводить «Э». Если я сейчас попрошу, она будет стараться весь день и наконец расплачется оттого, что завиток загнулся не туда.',
 'Тогда можно оставить ей место на завтра. Пусть сегодня подпишется тем, что у неё получается само собой. Например, нарисует, какой башмак ей сейчас впору.',
 'Хорошо. Когда я начинала в бюро, меня учили, что день кончается в шесть, независимо от того, все ли бумаги закрыты. Мне понадобилось столько лет, чтобы понять, что день девочки с одним башмаком моему правилу подчиняться совсем не обязан.'
);
whitcombe('За аркой','vera',
 'У монеток в банке разные края. Вот эта почти круглая и гладкая, а у этой под подушечкой пальца чувствуешь рисунок. Их бросали в одну банку в разные годы. Значит, за словами приходили ещё долго после того, как смену должны были отменить.',
 'Или их принёс один человек, который очень давно собирал мелочь. Я сейчас впервые поймала себя на мысли, что мне нравится вторая версия просто потому, что там есть кто-то терпеливый. Весы за такое пристрастие меня давно бы уволили.',
 'Давай запишем обе и оставим внизу пустую строку. Может, человек, который сюда вернётся, вообще скажет, что монеты мешали бумажкам разлетаться.',
 'Согласна. Приписку про терпеливого я хочу оставить. Мне много лет казалось, что в ведомости следует вносить только то, что удалось взвесить. А эта баночка, честно говоря, будет весить одинаково при любом ответе.'
);

const liguria=(title,partner,...lines)=>conversation(1,title,['summer-heroine','summer-'+partner],lines);
liguria('Человек вне кадра','sasha',
 'Почему у тебя на ремешке три разных узла? Когда снимаешь его с плеча, они всегда оказываются у тебя под пальцами.',
 'По одному за каждый раз, когда уронил аппарат. После третьего решил, что память у меня в ладонях лучше, чем в голове.',
 'Я на рукописях загибаю уголки. Хорошие страницы потом совсем не закрываются, и посторонний человек сразу откроет книгу на самой важной.',
 'А если ему понравится страница с ровным углом? Можно ведь один раз отдать кому-нибудь и такую. Мне, например. Я умею возвращать вещи, если у них нет ремешка.'
);
liguria('Человек вне кадра','sasha',
 'Можно я попробую посмотреть в видоискатель? Как ты видишь, что человек уже устал улыбаться?',
 'Смотри на подбородок. Вежливый человек из последних сил держит уголки рта, а подбородок давно честно просится домой.',
 'У тебя сейчас подбородок довольно красноречивый.',
 'Потому что я стою против солнца и притворяюсь, будто мне всё равно. Так что у тебя уже получилось увидеть больше, чем я собирался показать.'
);
liguria('Другая сторона объектива','sasha',
 'Когда я пишу лицо, начинаю со рта. Глаза успевают поменяться, пока подберёшь слово. Как ты понимаешь, когда нажимать?',
 'Пока гляжу в аппарат, вижу человека вверх ногами. Сначала ищу линию плеча. Когда она опускается, знаю, что он наконец выдохнул.',
 'А если он всё это время хочет уйти, а ему неловко попросить?',
 'Тогда закрываю объектив и прошу помочь мне сложить треногу. Никому никогда не приходилось объяснять, почему он вдруг передумал сниматься.'
);
liguria('У боковой лестницы','sasha',
 'Удивительно, как снаружи слышно аплодисменты. Слов не разобрать, зато кажется, что в зале идёт дождь.',
 'Я по этой лестнице таскал штатив ещё до открытия. Знаю, какая ступенька шатается. Давай посидим на соседней, пока народ разберёт пальто.',
 'Если я начну рассказывать с середины, ты поймёшь? В начале слишком много людей, которым я всё уже объясняла.',
 'Начни с любого места. У нас над головой ещё целая очередь за шляпами. И никакой обязанности добраться до финала, пока она не кончится.'
);
liguria('Его неснятый кадр','sasha',
 'Ты правда помнишь фотографии, которых не сделал? У меня целая тетрадь начал, и я не вспомню ни одного, пока её не раскрою.',
 'Лучше всего помню сапожника. Он давал маленькой девочке мерить новые туфли и встал на колени прямо на улице. Я не успел поднять аппарат.',
 'А лицо девочки помнишь?',
 'Нет. Зато помню, как он ладонью отодвинул камешек, прежде чем она сделала первый шаг. На снимке я бы этого и сам не заметил.'
);
liguria('Автобус в четыре','sasha',
 'Ты в автобусах всегда садишься у прохода. Мне казалось, фотографу нужно окно.',
 'У окна я вижу, что проезжаем. У прохода вижу, кто прибегает в последнюю секунду. Сегодня один господин нёс торт на ладони, словно официант.',
 'И ты всё-таки смотрел, уцелеет ли он на повороте?',
 'Нет, я смотрел на женщину впереди. Она сняла шляпу и без единого слова подставила ему коробку. Мне бы такую выдержку, когда кто-нибудь рядом в беде.'
);
liguria('Ключ на верёвке','sasha',
 'Если после чтения я выйду и первым делом начну перечислять, где сбилась, что ты скажешь?',
 'Спрошу, заметила ли ты, где люди перестали шелестеть страницами. Ты слышишь в основном себя. Я посижу в том конце, где скрипит пол, и послушаю остальных.',
 'А если они будут шелестеть до последней строчки?',
 'Значит, принесу честный отчёт о шелесте. И куплю персики по дороге. Они от литературного успеха делаются дороже только в очень плохих романах.'
);
liguria('Окно по ходу','sasha',
 'Запомни мне одну вещь. В следующий раз, когда поеду поездом, положить карандаш в сумочку. Я опять убрала его в чемодан под самое дно.',
 'Держи мой. Оставь у себя, пока не допишешь главу. Дерево немного солёное, я его один раз уронил между лодками.',
 'По каким признакам теперь отличать хорошую страницу от дурной?',
 'Если покусала кончик до грифеля, значит, много думала. Остальное прочту, когда позовёшь. Можно и карандаш вернуть через год.'
);
liguria('Окно по ходу','sasha',
 'А ты заметил, что в расписании напечатали время прибытия, а наш час прощания никто не записал? Мы сегодня прожили целое утро, и в билете от него остался один прокол.',
 'У меня в кармане от утреннего хлеба целый ворох крошек. Если тебе мало одного прокола, могу выслать из дома подробный перечень завтрака. К письму приложу самый большой сухарь.'
);
liguria('Окно по ходу','sasha',
 'В поезде мне легче писать про вещи, которые только что видела. Стоит приехать, и я сразу подбираю им какое-нибудь занятие в книге. А сейчас ещё помню, как женщина на перроне перехватывала тяжёлую дужку с одной руки на другую.',
 'Напиши про неё, пока едешь. Потом дома откроешь и узнаешь, что первым делом заметила сегодня утром. Мне бы хотелось прочесть именно эту страницу. И даже не надо высылать сразу: на перроне я прекрасно умею ждать.'
);
liguria('На обороте афиши','sasha',
 'Ты поднимаешь край именно с этой стороны, хотя краска и с другой ещё мокрая. Боишься размазать фамилию?',
 'Боюсь размазать пробел. Две фамилии ещё различишь по первым буквам. А если пробел исчезнет, люди решат, что у газеты кончилась бумага.',
 'Оставь мне тогда тот край, где Анна. Я умею держать лист за самое пустое место. Столько лет его просила.',
 'Бери. Только на углу повернёмся одновременно, ладно? По отдельности мы сейчас отлично справляемся с тем, чтобы завернуть друг друга в афишу.'
);
liguria('Рубашка на стуле','sasha',
 'В твоём чемодане опять будет больше места для аппарата, чем для рубашек?',
 'Я один раз сложил рубашку вокруг объектива. Все три недели ходил с круглым пятном на животе. Один осветитель думал, я раньше служил мишенью в тире.',
 'Возьми полотенце. Я дам чистое. Потом вернёшь, и у нас будет повод встретиться, даже если ты не привезёшь ни одного удачного кадра.',
 'Я хотел бы прийти и с пустыми руками. Но полотенце возьму. Кажется, я впервые собираюсь в дорогу с человеком, который помнит, как я вернусь.'
);
liguria('Рубашка на стуле','sasha',
 'Если когда-нибудь я подпишу на один выпуск, ты поймёшь, почему я обрадовалась именно этим словам? Всем кажется, что мне надо добиваться сразу целой книги.',
 'У меня был первый заказ на один снимок. Три дня я ходил с пустым картонным футляром, чтобы научиться вручать его клиенту не дрожащими руками.',
 'А клиент заметил, что ты тренировался?',
 'Он попросил прислать снимок почтой. Так что моя первая репетиция пригодилась только со вторым заказчиком. Зато заказчик номер два был совершенно ослеплён моей невозмутимостью.'
);
liguria('Рубашка на стуле','sasha',
 'Если пуговица опять оторвётся в Генуе, куда её положишь? В мастерской у тебя всё теряется среди катушек.',
 'Оставлю в пустой коробочке из-под плёнки. Я всё равно каждые два дня заглядываю туда в надежде, что у меня внезапно появится лишний кадр. Приятно хоть однажды открыть и найти что-то настоящее.'
);
liguria('За стеклом','sasha',
 'Чем так пахнет в мастерской? Ещё у дверей мне показалось, что кто-то чистит апельсин, только запах горький.',
 'Подоконник натёрли цедрой от муравьёв. Они не заметили. Теперь мои лучшие портовые виды сушатся под присмотром шести очень деятельных критиков.',
 'А если они пробегут по мокрому полю?',
 'Печатаю второй раз. Иногда отдаю людям оба снимка. Одна рыбачка взяла с муравьиным следом, потому что порт на чистенькой фотографии ей показался совершенно незнакомым.'
);
liguria('За стеклом','sasha',
 'А если я всё-таки отнесу рыбачке отпечаток, как узнать, чего она сама ждёт от снимка? Я могу красиво спросить и не услышать ответа.',
 'Положи его на стол так, как она сама смотрит на пристань. Я однажды положил наоборот и пять минут объяснял заказчику, что это его собственная лодка.',
 'Он узнал?',
 'Жена повернула карточку и показала яму у причала. Он эту яму засыпал каждую весну. Лодку почти не заметил, а на яме чуть не заплакал.',
 'Пожалуй, сначала я спрошу, где ей удобнее стоять. И дам снимок прямо в руки.',
 'Хорошая мысль. Тогда и мне расскажешь, что я снимал в тот день. Фотограф узнаёт об этом последним.'
);
liguria('Две чашки','kirill',
 'Помнишь, в нашей кухне была чашка с настоящей трещиной? Вода не протекала, только ручка грелась куда сильнее обычного.',
 'Я всегда ставил её тебе. Ты брала за бока и дула, а я считал, что ты очень любишь горячий кофе.',
 'Я брала за бока, чтобы не обжечь пальцы. Мы прожили в одной кухне столько времени, и ты ни разу не спросил.',
 'Спрошу теперь. Пока хозяин не унёс чашки, как ты хочешь пить свой кофе? Я вполне способен выслушать ответ, даже если кофе уже остыл.'
);
liguria('Две чашки','kirill',
 'Я всё пытаюсь вспомнить, когда перестала писать тебе письма. Мы ведь в одной квартире умудрялись оставлять друг другу записки с утра до вечера.',
 'Самую короткую я долго держал в бумажнике. Там было одно слово: «Соль». Я ходил на базар три дня подряд и каждый раз приносил что-нибудь другое.',
 'И всё это время тебе казалось, что это любовная записка?',
 'В конце концов я догадался. Купил соли столько, что консьержка ещё прошлой зимой попросила чашку. Когда дойдёшь до неё, она, вероятно, напомнит.'
);
liguria('Две чашки','kirill',
 'Я нашла под тетрадями конверт для Анны. Когда коробку спускали вниз, мне показалось, что в ней перекатывается что-то тяжёлое. Не могла вспомнить ни одной вещи, которую хотелось бы получить обратно, а потом увидела свой старый карандаш. Почему ты его оставил?',
 'Я один раз сложил тебе в коробку исключительно важные вещи: договоры, квитанции, письма от издателей. Получилось так, словно из квартиры съезжала контора, а тебя здесь вообще никогда не было. Поэтому доложил карандаш и две пуговицы, которым не сумел найти пальто.',
 'Одну пуговицу пришивали к внутренней стороне рукава. Когда ты протягивал руку за билетом, она упиралась в запястье, и ты всякий раз удивлялся, почему у тебя там круглая вмятина. Я так и не собралась её спороть.',
 'Возьми обе. Пришей к чему-нибудь совершенно своему. А конверт оставь запечатанным, пока не решишь, кому и как его передать. Я слишком часто считал, что стоит мне назвать имя, как я уже знаю, чего этот человек захочет.'
);
liguria('Ранний поезд','sasha',
 'Ты спал на саквояже всю дорогу? Если повернуться другой щекой, у тебя получится пара очень элегантных усов.',
 'Я старался до утра не помять воротник. Выяснилось, что о лице надо было позаботиться отдельно. У тебя в письме было сказано: приезжай как есть.',
 'И я это до сих пор имею в виду. Только постой минуту. Пока все выходят из поезда, мне хочется успеть тебя разглядеть.',
 'У нас целых семь минут. Я специально спросил у кондуктора, сколько стоит состав. Он решил, что у меня свидание с паровозом.'
);
liguria('Неподвижная натура','sasha',
 'Если камера смотрит на витрину, кто запомнит, сколько сил уходит на то, чтобы разложить за стеклом сорок одинаковых булочек?',
 'Поможешь мне? Встань на моё место. Посмотри, как стекло отражает её ладони, даже когда она отошла от прилавка.',
 'Вижу только правую. Левая в тени, а она именно левой подбирает тесто.',
 'Тогда придётся спросить, где ей удобно стоять. Я уже полчаса двигаю треногу ради рук, которые их хозяйка умеет показать гораздо лучше меня.'
);
liguria('Лишняя подпись','kirill',
 'Карло, когда приходишь забрать гранку, на что смотришь прежде всего? Честно. Я хочу понять, что увидит человек, который нас не знает.',
 'На последнюю строку. В театре по ней смотришь, когда готовить следующую реплику. И только сейчас подумал, что под последней строкой тоже могут стоять люди.',
 'Анна хочет, чтобы было видно, кто сидел за машинкой. А Мария хочет спокойно открыть пекарню в субботу. И я отвечаю им обеим одним листом.',
 'Оставь каждой по карандашу. В моей труппе все беды начинались, когда я принимался объяснять другим, как им подписаться.'
);
liguria('Четыре билета','sasha',
 'Ты когда-нибудь покупал билет на сеанс, чтобы посмотреть, как люди читают до начала картины?',
 'Однажды заплатил за галёрку и весь вечер следил за киномехаником. У него на полочке стояла чашка, и в тёмных сценах он мог спокойно сделать глоток.',
 'А сегодня у тебя кто будет в поле зрения?',
 'Если пустят, я бы посмотрел на тебя в ту самую секунду, когда ты закончишь читать и сможешь наконец услышать, как дышит зал. Аппарат даже брать не буду.'
);
liguria('Четыре билета','anna',
 'Ты билет сложила вдвое. Разве потом удобно искать место, когда номер сгибается ровно посередине? Я обыкновенно несу расправленный и к самому входу едва успеваю поймать его у себя под ногами.',
 'Я делаю надрез ногтем. Видишь три ямки? Это третий стул. Могу дойти до него в темноте, даже если опоздаю после смены. Мария смеётся, что в моём кармане лежит маленький наборный цех.',
 'А для пустого стула ты бы какой знак оставила? Мне нравится мысль, что кого-то можно пригласить и позволить ему вовсе не прийти, не зачеркивая из-за этого вечер.',
 'Никакого. У меня в коробке лежит один совершенно целый билет. Мы с мамой в тот день вышли к морю и так и не добрались до кинотеатра. По нему я лучше помню наш вечер, чем по всем трём надорванным уголкам.'
);
liguria('В десять у окна','anna',
 'Ты правда взяла сюда книгу или это способ занять место у окна? Между страницами до сих пор не разрезана бумага.',
 'Книготорговец одолжил. Сказал, что по женщине с газетой сразу видно, когда она кого-то ждёт: успевает перевернуть полосу три раза за минуту.',
 'Я думала взять свою тетрадь. Побоялась, что буду всё время записывать за тобой.',
 'Запиши про чашку. Я впервые в жизни пришла на разговор о работе, где мне позволили сесть у окна. Хочу потом узнать этот день по чему-нибудь кроме бумаг.'
);
liguria('Стулья в круг','anna',
 'Когда все рассядутся, ты где хочешь быть? Рядом со мной или там, где легче встать, если станет жарко?',
 'У двери. Я всегда думала, что храбрые люди выбирают середину ряда. Потом заметила, что посередине только и думаю, скольким людям придётся наступить на ноги.',
 'Оставим тебе край. А если захочешь сказать что-то с места, я перестану читать.',
 'Договорились. И поставь воду ближе к себе. Я принесла её для тебя, а сама от волнения уже выпила полкувшина.'
);
liguria('Исправление','kirill',
 'Мне нравится, что ты назвал угол. Его легко найти самой, и в любую минуту можно повернуть в другую сторону.',
 'Когда мы только познакомились, я всё время приходил раньше. За полчаса успевал придумать, куда мы пойдём, о чём будем говорить и какой десерт ты закажешь.',
 'Я помню. Однажды три недели подряд ела ванильное мороженое и боялась признаться, что хочу лимонное.',
 'А я решил, что придумал отличное ухаживание. Если на том углу откроется лавка мороженщика, закажи первой. Мне тоже пора выяснить, какое я люблю.'
);
liguria('Исправление','anna',
 'Можно я уберу свою копию рядом с твоей? Мои бумаги целый день ездят в сумке среди книг и к вечеру получают одинаково мятые уши. Мне бы хотелось, чтобы хоть эта квитанция вернулась домой с четырьмя ровными углами.',
 'Клади сюда. Я вложила с двух сторон полоски картона из коробки для чулок. Мать покупала новые к моему первому рабочему дню. Самих чулок давно нет, а коробка служит уже шесть лет.',
 'Ты когда работаешь над чужим текстом, тоже обкладываешь его своими полосками, чтобы до конца дошли все углы? Я сегодня впервые увидела, что моя бумага у тебя даже лежит ровнее.',
 'С твоей книгой у меня этого не вышло. Она вылезала с двух сторон сразу, и пришлось устраивать новую папку. А теперь мы можем купить спичек, расплатиться по счёту и совершенно законно прогулять остаток дня. Как тебе такое первое решение двух работающих женщин?'
);
liguria('Синие пальцы','maria',
 'Сын передал мне хлеб. По дороге сюда я всё перебирала, какой у нас с вами мог быть счёт за один персик.',
 'Счёт был у него. Продал утром первый батон и считал, что разбогател. А сдачу посчитать не смог. Вы тогда дали ему персик, пока он соображал.',
 'Я думала, он подбирает слова. Он так серьёзно смотрел на собственные пальцы.',
 'Слова он подбирает быстро. Числа считает только когда пальцы чистые. Теперь я ему по утрам выдаю тряпку, и мы уже заработали на две одинаковые чашки.'
);
liguria('Масляное пятно','maria',
 'Я вдруг поняла, что печатная бумага здесь живёт другой жизнью. Я откладываю её в папку, а вы заворачиваете в неё покупку. И возле хлеба мои слова попадают совсем в другие руки.',
 'Иногда я расстилаю её на столе перед тем, как чистить рыбу. Там, где у тебя про моего мужа, я положила доску. Две покупательницы всё равно прочли через плечо.',
 'Можно мне сесть по эту сторону прилавка и послушать, как они это читали?',
 'Садись. Только сначала вымой руки. Мне некогда устраивать урок литературы, а булочки сами себя не перевернут. Заодно узнаешь, сколько слов помещается между двумя противнями.'
);
liguria('Кухонная редакция','anna',
 'Как ты понимаешь, что лента кончается? Я бы заметила, только когда на листе остались бы одни дырочки.',
 'Слушаю катушку. В начале строки она гудит ниже, чем в конце. Когда остаётся мало, кажется, будто за спиной кто-то натягивает тонкую струну.',
 'А на кухне слышно среди всего этого стука?',
 'Здесь легче. Мария колотит тесто парами, между первым и вторым ударом есть целая буква. Если печатать в такт, она тоже слышит, где у нас запятая.'
);
liguria('При свете','maria',
 'Ты правда слышишь с первого ряда, когда я переворачиваю страницу? У меня пальцы совсем сухие, я сама ни шороха не слышу.',
 'Я сорок лет слушаю, как хлеб отходит от лопаты. Твоя бумага по сравнению с этим шумит, как телега.',
 'А если я собьюсь, ты узнаешь место по памяти?',
 'Узнаю, где я тебе поверила. Остальное можешь сказать своими словами. Никто из нас утром не повторяет вчерашний хлеб до крошки, а очередь всё равно стоит.'
);
liguria('Вид, который можно поделить','sasha',
 'А из маленькой комнаты море хоть сбоку видно? Я если утром не увижу воду, могу по привычке отправиться в контору.',
 'Если встать на носки и открыть левую ставню. А ещё можно посмотреть в зеркало над умывальником. Там море занимает добрых пол-ладони.',
 'Ты уже всё проверил?',
 'Сначала я пытался понять, кто по утрам мигает мне фонарём. А это вода бросает свет в зеркало. Теперь у меня есть будильник, который можно выключить полотенцем.',
 'Обещаешь показать до первого завтрака? Я обычно к этому часу успеваю разобраться, куда девался редакторский карандаш, и совершенно не знаю, чем занимаются люди в отпуске.',
 'Чаще всего ищут, куда положили полотенце. Не думаю, что переход окажется для тебя таким уж трудным.'
);
liguria('Правила на обороте чека','sasha',
 'А у этого договора будет второй экземпляр? По работе мне полагается требовать копию, даже если на первой уже оставили след от чашки.',
 'Возьми другую половину чека. Здесь как раз перечень съеденного. Если возникнет спор, можно будет доказать, что в момент заключения договора обе стороны были сыты.',
 'Я была сыта. Ты пока написал свою половину, успел съесть только маслину.',
 'Я хотел произвести хорошее впечатление. Обычно люди не обсуждают совместную кухню, когда у них полный рот.',
 'На всякий случай запиши, что в этой кухне разрешено передумать. Например, взять ещё одну маслину после того, как сказал, что сыт.',
 'Запишу карандашом. Чтобы можно было передумать и насчёт этого пункта.'
);
liguria('Не доказательство','sasha',
 'В моей папке две одинаковые страницы. На одной сверху пятно от пера. Мне хочется объявить её подлинником только потому, что я узнаю собственную неряшливость.',
 'У меня был клиент, который из трёх отпечатков выбрал самый тёмный. Ему казалось: если плохо видно, значит, снимок старый и потому более настоящий.',
 'А ты его разубедил?',
 'Спросил, где он собирается повесить. На стене у него оказалось ровно такое освещение, при котором этот отпечаток был лучше других. Иногда хочется поправить человека раньше, чем узнаешь, что у него дома.',
 'И мне хочется поправить Марту раньше, чем я узнала, как у неё прошли эти полгода. Я даже не спросила, кто там искал крышку.',
 'Можно спросить потом. Крышки имеют обыкновение теряться снова, разговор про них отложить гораздо легче, чем разговор про вину.'
);
liguria('Марта дома','marta',
 'Я узнала по звуку, как ты переворачиваешь календарь. Шуршишь сперва совсем тихо, потом сразу на три страницы. У тебя всё ещё тот зелёный, со шнурком?',
 'Тот самый. Январь давно кончился, а я храню листок из-за записанного на обороте пирога. Ты дала рецепт и забыла сказать, сколько нужно муки.',
 'Я сама не знала. Брала мамину чашку до царапины. Когда съехала, выяснилось, что у моих чашек такой царапины не бывает.',
 'Вот. Мы можем полгода не разговаривать, а всё равно приходится тебе звонить из-за муки. Жалко, что мне для этого не хватило смелости раньше.',
 'Мне тоже. Можно, когда положим трубку, я пришлю открытку, даже если ничего нового не выяснится?',
 'Напиши на ней про муку. Я прочту отцу за ужином, и он узнает, почему в последний раз пирог пришлось есть ложками.'
);
liguria('Марта дома','marta',
 'Марта, я репетировала, что скажу, когда ты снимешь трубку. Можно я побуду немного той девчонкой, которая училась у тебя читать гранки? У неё получалось задавать вопросы без предисловия.',
 'Помнишь наш первый корректурный лист? Ты принесла его чистым и сказала, что всё проверила. Я попросила прочесть первую строку вверх ногами, и ты сразу заметила два одинаковых предлога.',
 'Потому что я перестала угадывать по смыслу. Стала смотреть на каждую букву. Ты тогда даже не взяла у меня карандаш, оставила мне удовольствие самой исправить.',
 'Я знала, что тебе важнее всего отнести лист наборщику самой. Ты пришла в контору с прекрасными перчатками и всё время их снимала, чтобы не запачкать. Когда испачкала руки, сразу начала разговаривать с людьми.',
 'Мне так хочется вспомнить тебя именно за столом с этими гранками. В последнем моём письме от тебя осталась только коробка, которую ты вынесла в коридор. Невыносимо, как мало иногда помещается в слово «спасибо».',
 'Тогда найди другое слово. Не обязательно на первой же минуте звонка. Если все вопросы запишешь в столбик и станешь зачитывать, у меня может возникнуть подозрение, что из редакции звонят по поводу просроченного счёта.'
);
liguria('Марта дома','marta',
 'Знаешь, какой у меня был самый глупый вопрос по дороге к телефону? Я хотела спросить, осталась ли у тебя та красная промокашка. Вдруг у тебя все приметы моего последнего месяца лежат на столе, а сама я их потеряла.',
 'Красную я отдала отцу под чашку. От её угла пошло пятно по скатерти, он долго думал, что это вишня. А про тот день у меня осталась совсем другая примета. Кто-то поставил на ящик пустой цветочный горшок. Пришлось каждое утро снимать, чтобы разобрать почту.',
 'Даже когда цветка в нём не было? Наша хозяйка велела выбрасывать всё, на что некому было выписать квитанцию.',
 'Там лежала луковица. Новый рассыльный каждый понедельник поворачивал горшок окном к солнцу. Сам едва доставал до подоконника и никому не разрешал помочь. Сейчас там четыре зелёных листа. Твоя ячейка у нас в конторе, можно сказать, пустила корни.',
 'Мне почему-то легче услышать именно это. Я уехала и всё боялась, что у вас случилась со мной такая же история, как с невостребованной бумагой. Вынули, перевязали, снесли в чулан.',
 'Тебя не перевяжешь. Мы в прошлую среду час искали, кому ты давала адрес переплётчика. А потом вспомнили: проще написать тебе самой. И что бы ни вышло с этими письмами, я в следующую среду непременно напишу про переплётчика.'
);
liguria('Ужин без отчёта','sasha',
 'Артишок можно всё-таки признать готовым, если он съедобен только с одного конца? На всякий случай хочу знать, кто отвечает за мой ужин.',
 'Проверим на мне. Я отделяю листок, ты считаешь, сколько времени проходит, прежде чем я попрошу воды.',
 'Не спеши. Ты сейчас держишь листок за самый несъедобный конец. Я почти уверена. Ну, по крайней мере, ты держишь его иначе, чем я.',
 'Вот для чего романисту нужен редактор. Никогда не думал, что это имеет отношение к овощам.',
 'Редактор сейчас сам понятия не имеет, с какого конца приниматься. Давай каждый попробует по-своему и через минуту сверим впечатления.',
 'Хорошо. Только если твой способ окажется удачнее, прошу учитывать, что материал для эксперимента добывал лично я.'
);
liguria('Ужин без отчёта','sasha',
 'Когда я жила у матери, в воскресенье приглашали одну дальнюю родственницу. Она всегда отвечала на вопрос, что ей положить, одной и той же фразой: «Я только посмотрю». А до конца ужина съедала больше всех. Я только теперь поняла, что ей просто нужно было сначала освоиться за столом.',
 'У нас был сосед, который приходил за солью в один и тот же час каждую субботу. Мама уже ставила для него стул и даже не пыталась дать ему целый фунт соли. Она знала, что ему нужна ровно одна щепотка, чтобы хватило до следующей недели.',
 'И вы разрешали ему думать, что верите? Я бы не выдержала и спросила, сколько же супа он варит.',
 'Однажды я спросил. Он признался, что почти ничего не варит. Жена умерла, а он не умел готовить на одного. Зато он умел чистить картошку так тонко, что мама специально оставляла её в мешке до субботы. Через год я вернулся из поездки, а он уже подавал мне пальто, как у себя дома.',
 'Хорошо, что ты всё-таки спросил. Я всегда думала, будто человеку нужно предоставить возможность молчать и этого для вежливости вполне достаточно.',
 'Пока он сам хочет молчать, достаточно. А когда ему годами приходится выдумывать повод купить соль, вежливость становится дорогим удовольствием. Я иногда задаю дурацкий вопрос и смотрю, захочет ли человек после первого ответа продолжить.'
);
liguria('Когда загорается свет','producer',
 'Вы считаете время по часам или по тому, сколько людей ещё сидят? Я думала, после показа сразу пойму, что делать, а сейчас не могу даже найти перчатку.',
 'Она у вас под папкой. В первый мой вечер я потеряла в зале туфлю. Прятала ногу за портьеру, пока обсуждали прокат сразу в трёх городах.',
 'И никто не заметил?',
 'Киномеханик заметил. Поставил её под мой стул, а сам смотрел в потолок. Я и сейчас помню именно его, хотя фамилий остальных давно не назову.',
 'Тогда вы знаете, чего я хочу. Если сейчас кто-нибудь решит всё за меня из вежливости, я буду помнить только это.',
 'Знаю. Вот вам перчатка. А папку я открою, когда вы сами положите её передо мной.'
);
liguria('Когда загорается свет','producer',
 'Можно я спрошу, какое отношение к книге имеет киномеханик? Сейчас все вышли смотреть на актёров, а он там наверху сматывает плёнку. Такой человек в состоянии вспомнить, какой текст был на первом просмотре?',
 'Он вам скажет, на каком месте у копии трещина и сколько раз вслед за этой трещиной гасла лампа. Слова на экране он видит сзади и вверх ногами. Я однажды месяц ждала, что он пожалуется на ошибку в моём имени. Он заметил только точку, которая дрожала над буквой.',
 'А вы заметили её с кресла в зале? Мне кажется, я сегодня разглядела каждую царапину и совершенно не помню, во что была одета женщина в первом ряду.',
 'У меня была маленькая сестра. В детстве я водила её на субботние показы. Когда на экране кого-то обижали, она вставала и поворачивалась. Смотрела, как ведут себя взрослые в зале. Поэтому мне всегда приходилось помнить, что у меня на лице.',
 'Что она сделала бы сегодня? Встала бы, когда я осталась сидеть?',
 'Скорее всего. А потом потребовала бы от меня объяснений по дороге домой. Я, конечно, напустила бы важности. Она через минуту спросила бы, почему у меня мокрые щёки, если всё так просто.',
 'Можно в фойе обойтись без важности? Я выдержу вопрос, на который не сумею ответить. Больше всего боюсь, что вы всё поймёте с полуслова и отпустите меня домой, пока я не успела договорить.',
 'Тогда сделаем вот что. Я задам первый вопрос. Вы решите, на него ли хотите отвечать. А папка останется у вас на коленях. Когда беседа касается такой личной вещи, руки должны быть чем-нибудь заняты.'
);
liguria('Привычный голос','kirill',
 'Когда я читала тебе последнюю главу, у нас погасла лампа. Ты достал из буфета подсвечник и попросил продолжать. До какого места ты дослушал?',
 'До того, где женщина снимала с верёвки чужую простыню. На экране этой сцены нет. Я думал, её слишком сложно будет понять без объяснения.',
 'А мне казалось, что ты зажёг свечу именно ради этой простыни. Я потом целый день не вычёркивала сцену, потому что ты хотел узнать, чем она кончится.',
 'Я и хотел. Мне так понравилось то, что ты читала, что где-то по дороге я стал рассказывать об этом как о нашем общем вечере.',
 'Вечер действительно был наш. Если бы ты рассказал, как обжёг палец о подсвечник, я бы узнала твою историю. Ты ведь понимаешь, где кончается палец и начинается страница?',
 'Сейчас понимаю лучше, чем тогда. Я привык рассказывать историю с того места, где сам в ней появился.'
);
liguria('Раньше будильника','sasha',
 'А что будет с почтой, если я оставлю её до завтрака? В конторе к восьми утра письма уже лежат разрезанные по верхнему краю, даже если все остальные ещё в постели.',
 'Будет лежать. Я проверял. Был у меня счёт, который пролежал до обеда. Он даже не стал толще.',
 'Я бы посмеялась, если бы сама вчера вечером не положила под подушку карандаш. Утром там оказался очень обстоятельный список, отпечатанный у меня поперёк щеки.',
 'Повернись к свету. Остался маленький штрих. Если никто не прочтёт, что у тебя на лице, до обеда, считай, мы оба справились со своей работой.'
);
liguria('Раньше будильника','sasha',
 'Покажи мне, как чинишь стул открыткой. Ты складываешь её изображением внутрь. Это чтобы не испортить вид или чтобы никто не прочитал, кто тебе писал?',
 'Мне нравится знать, какой кусочек света держит меня, пока я завтракаю. Сегодня это набережная в Савоне. Эту открытку прислала моя сестра, когда впервые поехала без мужа. Написала всего одну фразу: «Купила себе столько груш, сколько захотела».',
 'Почему ты тогда не выбрал какую-нибудь квитанцию? Я бы не смогла положить такое письмо под ножку, где его всё время будет тереть песок.',
 'Я носил её в бумажнике два года. Чернила стали расплываться от кожи. Сестра нашла открытку и рассердилась: говорит, посылала мне отпуск, а я запер его рядом с деньгами. С тех пор устраиваю ему короткие выходы в свет.',
 'Мне хочется написать домой так же. Сообщить маме какую-нибудь подробность, которую ей не нужно будет исправлять. Она на всё отвечает советом, а на грушу, наверное, и ей ответить будет нечего.',
 'Ты удивишься. Моя прислала рецепт варенья. Но всё-таки это был разговор про варенье, а не про то, почему сестра поехала одна. Иногда целый семейный порядок можно поменять одной грушей.'
);
liguria('Пустое фойе','producer',
 'Когда я перепечатываю страницы для других, оставляю поля в два пальца. Для собственных почему-то всегда экономлю бумагу.',
 'Я в первом фильме экономила плёнку и кончила тем, что дала актрисе три секунды на вход и ни одной на выход. Пришлось снимать пустую дверь другим утром.',
 'И вторая дверь оказалась совсем другого цвета?',
 'Цвета никто бы не увидел, а свет оказался с другой стороны. С тех пор я оставляю людям место, чтобы спокойно уйти. Даже если они потом возвращаются в ту же самую дверь.'
);
liguria('Пустое фойе','producer',
 'Когда вы просите показать даты, вам важно, которая стоит на бумаге, или когда бумага попала в руки к человеку?',
 'Обе. Я получала письма, в которых прошлогодняя дата оставалась от бланка. А однажды реквизитор принёс расписку вовремя, но четыре дня проносил её в подкладке пальто.',
 'И что позволило понять, когда он получил деньги?',
 'Он помнил, что в тот день купил дочери первые туфли. Сапожник нашёл заказ. Пока люди верят только аккуратным цифрам, половина настоящих событий живёт у сапожников.'
);
liguria('Сосчитать до пяти','anna',
 'Мы обе знали заранее, что там написано. Мне хочется попросить человека из последнего ряда прочесть вслух. Простая вещь, а страшно, что он не успеет.',
 'Я тренировалась утром по вывескам из автобуса. Пока читала слово «канцелярские», лавка уже скрывалась за углом. Моя фамилия чуть короче, но и экран меняют быстрее.',
 'Если бы это было твоё единственное слово в картине, сколько времени ты бы ему дала?',
 'Пока зритель прочтёт и успеет повернуться к человеку, который сидит рядом. Увидеть своё имя приятно, а услышать, как кто-то рядом тихонько его произносит, мне ещё не приходилось.'
);
liguria('Имя на афише','sasha',
 'Скажи, когда ты видишь такую большую афишу, куда сначала падает взгляд? На лица? На фамилию? Я читаю слова в самом низу и никак не могу поднять голову.',
 'Я замечаю складки. Афишу клеили вдвоём, сперва прижали верхние углы, а потом выгнали воздух рукавами. Здесь осталась ладонь чуть выше твоего плеча.',
 'И мне нравится, что ты её видишь. У этих двух людей ушло минут десять, чтобы повесить одну бумагу. Мне понадобилось пять лет, чтобы решиться написать её название.',
 'Хочешь, я просто постою рядом, пока ты дочитаешь до самого верха? Даже если лавочник решит, что мы загораживаем ему всю торговлю.'
);
liguria('Без красивого ответа','sasha',
 'Мне сегодня хотелось услышать от тебя предложение с точкой. Ты всё время оставляешь в конце место для моего ответа, а я начинаю думать, что сама должна решить за нас обоих.',
 'Тогда с точкой. Мне нравится сидеть с тобой на этой кухне. Мне стыдно за тот разговор у афиши. И я пойду на работу, за которую уже взял аванс.',
 'Вот с этим я могу что-то сделать. По крайней мере, мне больше не приходится угадывать, которая из этих трёх вещей правда.',
 'Все три. Мне самому было бы проще, если бы поместилась одна. Давай пока не будем требовать от этого вечера большего.'
);
liguria('Папка с датами','sasha',
 'Ты с балкона слышишь машинку или только звонок в конце строки? Я всю жизнь думала, что за закрытой дверью никто не знает, как часто я начинаю сначала.',
 'Слышно, как ты вынимаешь лист. Клавиши снизу перекрывает прибой, а лист ты всякий раз отдёргиваешь так, словно он тебя за палец укусил.',
 'Это мой способ не вынимать его в третий раз. Если уже разозлилась, дальше обычно удаётся написать спокойно.',
 'Тогда я оставлю тебе блюдце под испорченные листы. Сегодня из лавки дали хлеб в газете. Там какая-то женщина просит вернуть пропавшую кошку. Так что и отвергнутой странице найдётся работа.'
);
liguria('Отправитель','sasha',
 'На моей машинке «о» всегда чуть выше остальных. Ты на такое смотришь, когда печатаешь подписи к снимкам?',
 'В агентстве машинка одна на всех. Я узнаю, кто на ней работал, по тому, далеко ли придвинут стул. Могу определить рост, а вот что человек думал, не догадаюсь.',
 'У нас тоже однажды трое сели за один стол в течение дня. Новый мальчик подложил под ножку лист бумаги, чтобы она не качалась. Там могли оказаться любые черновики.',
 'Запиши и про мальчика, и про ножку, пока помнишь. А слово «могли» подчеркни. Оно честнее любой аккуратно поставленной точки.'
);
liguria('День до звонка','sasha',
 'Ты сказал, что лодку чинят. Что у неё сломалось? Я полдня читала одни и те же даты и хочу послушать историю, у которой можно потрогать начало руками.',
 'Корма течёт вдоль старого шва. Хозяин полагал, что нужна новая доска. Пришёл его отец, посидел внутри в рабочей одежде, встал, посмотрел, где намокли брюки, и показал точку.',
 'Сколько заняло такое расследование?',
 'Минуты три. Потом они часа два спорили, кто купит старику сухие брюки. Мне кажется, это была самая приятная часть ремонта.'
);
liguria('То, что принадлежит тебе','sasha',
 'Когда я начинаю читать вслух свой текст, у него появляется голос моей бывшей учительницы. Словно у меня вообще нет собственного.',
 'Дай мне фразу. Любую, хоть про перила. Посмотрим, одинаково ли она прозвучит у двух людей, которые оба вчера о них споткнулись.',
 'Перила за день нагрелись настолько, что на них хорошо сушить полотенце.',
 'У меня получилось про полотенце. У тебя про перила. Мы с тобой видим разные вещи, а стоим в двух шагах друг от друга. Вспомни это чувство, когда станешь снова перечитывать.'
);
liguria('То, что принадлежит тебе','sasha',
 'Если я начну сейчас одно и то же предложение тремя способами, дослушаешь до конца? Я боюсь выбрать самый гладкий вариант только потому, что он звучит как настоящая книга.',
 'Прочти сначала самый неловкий. В мастерской первое стекло всегда кладут сбоку. На нём пробуют краску, трут её пальцем, царапают ногтем. К концу дня оно интереснее того, которое старательно красили для заказчика.',
 'Первый вариант был про женщину, которая вешает на верёвку чужое бельё. Я написала, что простыня обняла её за плечи. Потом подумала, что читатель решит, будто она одинока и ей только и остаётся, что обниматься с простынёй.',
 'А что в это время делала сама женщина? У неё хоть руки были свободны, чтобы ответить на эти объятия?',
 'Руки у неё были заняты прищепками. Две она держала во рту, а третьей пыталась прицепить самый угол. Она сердилась, а я из всей этой возни оставила красивое белое пятно.',
 'Так дай ей выплюнуть прищепки. Как человек, однажды пытавшийся одновременно нести аппарат, закрыть дверь и покурить, скажу, что читателей у такой женщины наберётся полный зал.'
);
liguria('До конечной','sasha',
 'Я сейчас пытаюсь вспомнить, когда в последний раз ездила куда-нибудь без адреса. Наверное, когда мама дала мне первое поручение и я вышла на остановку раньше, чтобы подольше побыть курьером.',
 'И что ты несла?',
 'Воротничок для тёти. Я надела его на запястье, как браслет. Пришла с опозданием и с таким счастливым лицом, что тётя только попросила в другой раз принести оба манжета.',
 'Вот почему тебе на пользу иногда ехать до конечной. Ты умудрилась устроить приключение даже чужому воротничку.'
);
liguria('За правым плечом','sasha',
 'Ты говоришь «четыреста кадров», и мне представляется стена. А как это у тебя выглядело на самом деле, когда ты пропустил меня?',
 'Четыре человека за длинным столом. Я отбрасывал смазанные, сосед отмечал пригодные для маленькой полосы. Каждый был уверен, что сосед смотрит на лица.',
 'И никто не смотрел, кто там за плечом?',
 'Смотрела девочка, которая носила чай. Она сказала, что женщина с папкой похожа на ту, которая спорила с билетёром. Я услышал и всё равно передал лист дальше. Вот эту минуту мне и хочется взять обратно.'
);
liguria('Место склейки','anna',
 'Я дома отсчитала четыре секунды по будильнику. Этого удивительно мало, пока ищешь в сумке платок, и удивительно много, если в зале ждут, чтобы ты что-то сказала.',
 'Когда я однажды попробовала назвать вслух свою профессию, у меня ушла целая минута. Думала, что сперва обязана объяснить, у кого училась и чей текст правила последним. Теперь попробую начать сразу с имени.'
);
liguria('Шрифт','kirill',
 'Как думаешь, можно отдать человеку всего два знака и всё равно считать, что ты участвовал в строке? В газетной кассе даже у пробела есть свой вес.',
 'Мой первый выход на сцену состоял из одного покашливания. Потом кто-то за кулисами сказал, что я вовремя закашлялся, и разговор на сцене зазвучал совсем иначе. Я помню тот вечер лучше первой большой роли.'
);
liguria('Ночная почта','maria',
 'Я знаю, что уже поздно, но когда пришла телеграмма, мне захотелось принести её сюда, где утром замешивают тесто. В редакции мне сперва скажут, сколько экземпляров можно продать.',
 'Садись на мешок и прочти с того места, где обещают ответить. Чайник ещё горячий. За тиражами успеешь сходить утром, а я хочу услышать, как у тебя сегодня дрожит голос. Завтра он уже будет деловой.'
);
liguria('Кухня после полуночи','sasha',
 'Мама часто распутывала мои серьги двумя иголками. Одну держала неподвижно, другой разворачивала узел. Я бы легко справилась сама, если бы могла взглянуть со стороны. Вот теперь у меня в руках зеркало, а мне всё равно по привычке хочется позвать маму.',
 'На нашей улице жил часовщик, который ремонтировал замочки бесплатно. На двери висела табличка, что снимает с ушей исключительно по назначению доктора. Моя тётка каждую весну покупала какую-нибудь немыслимую пару и каждое лето к нему ходила. Кажется, обе стороны вполне устраивал такой порядок.',
 'И между ними что-нибудь случилось? Я ужасно не люблю, когда рассказ обрывают на дверях мастерской.',
 'Однажды на ярмарке часы остановились у него самого. Тётка принесла свои карманные и целый день простояла рядом, чтобы он знал, когда закрывать. Потом она сменила квартиру. А через год в окошке мастерской появилась записка её почерком. Совершенно хозяйственная записка насчёт обеда.',
 'Ты рассказываешь об этом так осторожно, будто она может войти и потребовать, чтобы ты изложил всё как следует.',
 'Она потребовала бы, чтобы я упомянул суп. Она сама делала маленькие макароны в виде букв. Часовщик утверждал, что в первое воскресенье ему в тарелку достались одни согласные, поэтому он так мало разговаривал.',
 'Теперь я понимаю, почему ты всё время предлагаешь еду. Наверное, и у тебя есть блюдо для тех случаев, когда хочется сказать какую-нибудь важную глупость и остаться за столом.',
 'Есть. Чашка тёплого молока. У меня получается только она, а для важной глупости требуется, чтобы человек, которому её скажешь, остался жив после ужина.'
);
liguria('Кухня после полуночи','sasha',
 'Если будешь чинить стул, позови меня придержать ножку. Я люблю работу, когда два человека могут разговаривать, даже не смотря друг на друга.',
 'Договорились. Можем даже нарочно взять самый кривой гвоздь. Тогда уж точно успеем дослушать до конца и разговор про суп, и историю про башмак.'
);
liguria('То, что помещается в чашке','sasha',
 'У нас дома молоко считалось лекарством. Если насыпать корицу, лекарство разрешалось дать здоровому человеку. Ты насыпал её мне из жалости или мы теперь будем считать, что я вполне здорова?',
 'Я насыпал потому, что ты вчера остановилась у булочника и два раза вдохнула, прежде чем пойти дальше. Купил пакетик. А потом выяснил, что умею приготовить с ним только это.',
 'Значит, ты запомнил, где я остановилась. Я всё боялась, что для фотографа человек существует только в ту минуту, когда соглашается сняться.',
 'Когда я первый раз принёс домой аппарат, отец весь день просидел в лучшей рубашке у окна. К вечеру он так устал, что снял воротничок и уснул лицом к стене. Ни одного кадра не вышло. А я и сейчас могу нарисовать тот воротничок и толстую красную полосу у отца на затылке.',
 'Ты ему потом объяснил, почему не снял? Я бы на месте твоего отца решила, что напрасно просидела в лучшей рубашке, и обиделась примерно до следующей весны.',
 'Я напечатал ему карточку мастерской, пока он работал. Его на ней почти не видно. Только на полке за спиной торчит воротничок: он держал его там на случай, если я снова приду снимать. Отец отослал карточку брату. На обороте написал, что дела у них идут хорошо.',
 'А своему брату ты бы что сегодня написал? Если бы у тебя была одна строчка, а про фильм и про бумаги нельзя ни слова.',
 'Написал бы, что у меня впервые за месяц есть для кого поставить второй стул. И что один стул качается, поэтому, видимо, придётся научиться его чинить.'
);
liguria('Другая фамилия','sasha',
 'Ты узнаёшь по снимку другого фотографа? Если тебе дают отпечаток без подписи, что выдаёт чужую руку? Я всё пытаюсь отделить свои слова от её и ловлю себя на том, что защищаю даже строки, которые не люблю.',
 'Я узнавал одного человека по пустоте слева. Он потерял слух на одно ухо, ставил людей с другой стороны, хотел слышать, когда они заговорят. На отпечатке всегда оставалось место шириной в плечо. Без знакомства это показалось бы странной привычкой.',
 'Значит, если я сейчас выкину каждое слово, которое кажется чужим, я могу выкинуть именно её плечо. Хотя мелкие подробности, которые она переставила, когда-то были единственными, ради которых я села писать.',
 'Оставь две закладки разных цветов. Положи одну там, где ты помнишь свой вечер за столом. А вторую там, где начинаешь догадываться о её вечере. Если они попадут на одну страницу, у вас появится первый повод сначала познакомиться, а уже потом спорить.',
 'Мне труднее всего вообразить её на кухне. Когда вижу фамилию на бумаге, кажется, что там с самого начала жила должность. Вроде наборщика, который всегда оказывается за дверью, сколько бы раз я туда ни входила.',
 'Завтра у должности окажутся руки, а у рук вполне могут быть чернильные пятна. Когда ты пришла в дом Бьянки, первое, что я про тебя узнал, было именно это. Мне понадобился целый день, чтобы заметить всё остальное.'
);
liguria('Две фамилии в одной строке','bianchi',
 'Синьора Бьянки, я положила чемодан и свободной рукой держу трубку. Давайте сверим, что каждый из нас привёз с собой. У меня открытка с видом комнаты. Под картинкой вы написали, что на балконе можно завтракать.',
 'Карточка у вас правильная. Я сама выносила туда стол для того снимка. Знаете, как тяжело заставить скатерть лежать аккуратно, когда ветер дует ровно в ту минуту, когда фотограф прячется под своё покрывало? Мы держали её снизу четырьмя прищепками.',
 'Так вот для чего там верёвка. Я решила, что вы сушите купальные костюмы, и подумала, что в этом доме можно будет выйти к завтраку с мокрыми от моря волосами.',
 'Дорогая, в моём доме можно выйти к завтраку в каком угодно виде, пока вы не пытаетесь запечь в духовке рыбу целиком, не спросив у меня, какой длины противень. Однажды я весь август отмывала хвост со стенки духовки.',
 'Хорошо. Я не собиралась есть рыбу в одиночку, а теперь, кажется, мы уже обсуждаем, как накормить двоих. Но мне всё ещё хочется иногда закрыть за собой дверь и побыть одной. Кто решит, какую дверь я могу закрыть?',
 'Вы сами решите вместе. Внутренние ключи висят в буфете на белом шнурке. Если на одной двери ключ не повернётся, слегка поднимите ручку. Я показывала плотнику, а в его руках исправно поворачивалось всё подряд. Мужчина решил, что мне просто не с кем поговорить.'
);
liguria('Рынок','sasha',
 'Видишь, как женщина у весов оборачивает персик листом? Пока стояла в очереди, я сосчитала, сколько раз она поворачивает его в ладони. Ровно три. Сначала думала, выбирает самое красивое место для покупателя.',
 'Она ищет вмятину. Подержи персик кончиками пальцев. Он как будто пружинит с одной стороны, а с другой поддаётся раньше, чем ты успеваешь нажать. Ей не нужно смотреть, поэтому успевает поговорить со всей площадью.',
 'Ты научился у неё? Мне казалось, что ты в Генуе проездом. А ты говоришь так, как будто полжизни простоял с ней за одним прилавком.',
 'У меня дядька торговал фруктами на вокзале. Я проводил у него лето. К вечеру лица забывал начисто, зато помнил, в каком вагоне человек уехал. Если купил одну грушу, то либо в последний момент, либо очень надолго и одному.',
 'А может быть, у него в чемодане уже целая корзина. И он купил одну потому, что ему понравилось, как твой дядька указывает дорогу до платформы. Ты так уверенно выдаёшь этим людям биографии.',
 'Вот за это меня дядька и ругал. Пока я строил догадки, покупатель успевал взять грушу совсем из другого ящика. Мне потом приходилось считать мелочь и придумывать, какой из них едет в Милан.',
 'Попробуем сейчас без догадок. Ты скажешь мне, что видишь, а я скажу, что слышу. Когда дойдём до края рынка, попробуем узнать одного человека по двум приметам сразу.',
 'Я вижу мальчика в огромных башмаках. Один шнурок короткий, другой тянется чуть ли не за пяткой. А теперь твоя очередь: как, по-твоему, звучит человек в таких башмаках?',
 'Очень тихо. Он несёт бутылки с молоком, и у них ни разу не стукнуло горлышко о горлышко. За всей этой площадью я бы следом за ним пошла. Хочу знать, кому он учился так носить завтрак.',
 'А я, признаться, раньше поймал бы только башмак крупным планом. Хорошо, что мы приехали разными поездами, а к этому месту дошли одновременно.'
);
liguria('Ужин на двоих','sasha',
 'Когда я работала в конторе, у нас был негласный закон. Кто первым за обедом упомянет рукопись, тот идёт через площадь за кофе для всех. Суровый закон. На прошлой неделе я ходила четыре дня подряд.',
 'А сегодня ты за весь ужин ни разу не упомянула работу. Мне начинать тревожиться за кофейню на площади или это просто молодой человек напротив так замечательно рассказывает про пригоревшие яйца?',
 'Это я успеваю дослушать. Обычно пока человек говорит, я уже подбираю ему другое начало фразы. Беда редактора: он сначала за тебя закончит, а потом ещё удивится, почему ты перестал ему что-нибудь рассказывать.',
 'У моего отца есть одна любимая история. Он в ней теряет на улице башмак, приходит в контору босой и получает прибавку. Я слышал её раз двадцать и знаю, что прибавку дали через год. А вот почему он потерял башмак, так и не узнал: все хохочут, он смущается и не договаривает.',
 'Тогда сделаем маленькое упражнение. В следующий раз дослушай, когда все отсмеются. А я оставлю хотя бы одну твою фразу как есть. Даже если ты употребишь совершенно неподходящий предлог.',
 'Попробуем. Я хотел сказать, что мне нравится завтракать на этом балконе и ужинать в этом балконе. Как считаешь, до второго раза у тебя хватит выдержки?',
 'Я сейчас смотрю на море и думаю, что «в этом балконе» мне почему-то нравится. Он с трёх сторон закрыт от ветра и правда похож на маленькую комнату. Только у комнаты обычно не пахнет водорослями и соседской рыбой.',
 'Тогда у нас будет одна фраза, которую никто не напечатает. Её совершенно невозможно произнести в другом месте, не объясняя час, для чего именно тебе понадобилось говорить так странно.'
);
liguria('Слова, которые украли','sasha',
 'Сначала я собиралась выписать из программы все совпадения. Звучало почти успокоительно: лист бумаги, линейка, два столбца. Дошла до первого и поняла, что придётся рассказывать, где я была, когда написала эту фразу. Ты представляешь, сколько места на листе займёт одна такая кухня?',
 'Нарисуй её. Я в первые годы в мастерской не умел объяснить заказчику, почему на снимке видна рука, но не видно человека. Брал газету, рисовал план комнаты и ставил на нём крестик там, где находился сам. Обычно в этом месте стоял шкаф и больше мне отступать было некуда.',
 'У нашей кухни было два окна. Одно забили осенью, когда сгнила рама, а второе выходило в такой узкий двор, что утренние новости мы узнавали от соседки по губам. Карло сидел спиной к окну. Он сказал, что мой герой никогда не стал бы открывать письмо над раковиной.',
 'А ты что ему ответила? Это первая подробность за весь разговор, которую мне хочется увидеть своими глазами. Зачем над раковиной?',
 'Потому что письмо мокрое и с него течёт на чистую скатерть. Если открыть там, кто-то другой потом будет стирать. Я знала женщину, которая так делала всю жизнь. Её ни разу не спросили, почему она читает стоя. Мне захотелось однажды дождаться её ответа.',
 'Вот что нужно сохранить, пока ты проводишь свои линии. Легко спорить о том, где стоял стол. А в твоей кухне есть человек, который полжизни стирал за всеми скатерти. Тебе, по-моему, важнее всего, чтобы его сегодня не вырезали из разговора.',
 'Ты хорошо слушаешь, когда не стараешься меня утешить. Я и сама забыла про ту женщину. Когда увидела в программе название, мне захотелось просто отнять его, как у ребёнка отнимают чужую игрушку, пока не пришла мать.',
 'Если тебе понадобится линейка, у Бьянки есть складной метр с обломанным концом. Но я бы оставил на листе место для кухни. Когда ты до неё дошла, ты впервые за утро перестала сжимать бумагу в кулаке.'
);
liguria('Платье для себя','sasha',
 'Мне казалось, что я буду думать о платье до самого кинотеатра. А сейчас больше всего думаю о подошвах. Мостовая нагрелась за день, и через тонкую кожу я чувствую, какие плиты лежали на солнце дольше остальных.',
 'Я могу угадать, не глядя вниз. У тебя шаг на тёплой плите становится длиннее. Ты на секунду задерживаешь ногу, а потом пытаешься меня догнать. Хочешь, пойду следом?',
 'Нет. Пойдём медленно оба. Я столько раз шла за Карло через похожие двери, что у меня ноги помнят чужой шаг. Надо успеть выучить свой, пока дверь ещё впереди.',
 'Ладно. Вот тебе ориентир: у первого фонаря ремонтировали ливневую решётку. Потом будет лавка с синим стеклом, а за ней до кинотеатра есть ещё целых две тёплых плиты. Мы можем потратить на каждую столько времени, сколько тебе понадобится.'
);
liguria('Страница с дырочками','anna',
 'Когда вы брали отцовский карандаш, у него уже была такая короткая длина, как в фильме? Или вам пришлось укорачивать его во время съёмок отдельно для каждого дубля?',
 'Я принесла три. Двумя мы писали на репетиции. Третий был настоящий, отцовский. В тот миг, когда актриса взяла его в руки, я вдруг поняла, что сейчас буду очень сердиться, если она по-настоящему поднесёт к нему нож.',
 'Вы могли попросить отдать его? Кто-нибудь вообще догадался, что вам предлагают отдать последний кусочек вещи, которую вам уже никто не подарит?',
 'Актриса догадалась. Она положила мой карандаш на сгиб рукава, а другим стукнула над раковиной. Я стояла в двух шагах и даже сама услышала, как хрустнуло дерево. Зритель должен был услышать то же самое.',
 'Этого я никак не могла написать в книге. Я даже не знала, что вас там было двое. Мне важно, чтобы ваше имя появлялось рядом с этой сценой. Что вы хотите, чтобы я сказала, когда меня о ней спросят?',
 'Скажите, что женщина не может сесть за письмо, пока заняты руки. Я увидела это у вас на странице. А вот то, что её можно оставить молчать целую минуту и зритель дослушает тишину, я узнала уже там, рядом с той раковиной. Это, пожалуй, и есть моя часть.'
);
liguria('До обеда','kirill',
 'Если мы сейчас оставим на афише одну фамилию, а другую обещаем добавить потом, что будет со старым оттиском? Его кто-нибудь снимет со стены в том городе, куда всё уже отправили?',
 'Обычно мы посылаем узкую полоску с поправкой. Киномеханик или хозяин зала приклеивает её поверх. Когда-нибудь в маленьком зале начнёт отходить угол, а под ним всё ещё будет лежать старая ошибка.',
 'Значит, стоит положить в конверт объяснение для человека, которому придётся стоять на стремянке. Он ведь тоже имеет право знать, для чего тратит на эту полоску свой обед.'
);
liguria('Проверка голоса','anna',
 'Пока все двигают стулья, расскажи, как ты решила, что в сцене с раковиной можно дать женщине молчать. Ты просто ждала, пока она сама заговорит, или заранее сосчитала паузу?',
 'Мы репетировали в столовой, пока там мыли пол. Поломойка попросила нас подождать, пока высохнет дорожка до двери. Актриса осталась стоять с карандашом, нам и в голову не пришло, что сцена ещё идёт. Понимаешь, никто не отсчитывал секунд.',
 'А ты продолжала смотреть, потому что она всё это время была интересна? Я на своих первых чтениях заканчивала фразу и сразу набирала воздух для следующей. Как будто, пока я молчу, кто-нибудь успеет уйти.',
 'Один человек вполне может уйти. Вот у меня поезд обратно, я посмотрю на часы в любом случае. Но даже если погляжу, история про твою женщину у окна всё равно поедет со мной на вокзал. Ты разреши нам иногда смотреть в другую сторону.',
 'Это труднее, чем сказать: дальше я сама. Если девочка на подоконнике захочет спрыгнуть, мне придётся дочитать предложение до конца и дать ей спрыгнуть.',
 'А если она откроет окно, за которым кто-нибудь услышит твой голос с улицы? Одна наша актриса пришла в театр именно так. Услышала с мостовой, как в зале репетировали, и остановилась из-за одной фразы, у которой так и не узнала начала.'
);
liguria('Подпись к фотографии','sasha',
 'Если поместят поправку, ты сумеешь найти того, кто выдавал листы у дверей? Я хочу получить такой же, как получил зритель. Слова на гранке всегда кажутся убедительнее, чем тот же текст возле объявления о продаже сапог.',
 'Сумею. Там работает вдова наборщика, она сохраняет по экземпляру мужниной газеты за каждый год. В последний раз показывала мне, как из-за недостатка места они печатали объявления поверх полей, и сапог как раз остался без каблука.',
 'Если я положу обе версии в папку, это будет похоже на два снимка одного места в разное время дня. В первом я навсегда останусь музой, а во втором кто-нибудь впервые узнает, что у девушки на лестнице была работа.',
 'Я могу принести лист сам. Но мне кажется, тебе интереснее познакомиться с этой женщиной. Она называет газету мужниной, хотя чуть не половину объявлений вычитывала у него через плечо. Вам найдётся о чём поговорить и после того, как лист окажется у тебя в папке.'
);
liguria('Окно напротив','sasha',
 'Я всё думала, какое место выбрать для этой встречи. Если я скажу «в редакции», она решит, что я привела с собой армию корректоров. А если позову на балкон, ей придётся сесть за мой стол и пить из нашей чашки. Для незнакомого человека и то и другое бывает чересчур.',
 'Есть кафе с двумя дверьми. Хозяин говорит, что вторая осталась с тех пор, когда помещение было двумя лавками. Никто не помнит, зачем одну из них закрывать, поэтому люди входят с улицы и выходят во двор или делают наоборот. Мне нравится идея разговора, из которого у обоих есть собственная дорога домой.',
 'И как мне его описать? Если я начну с подробности про две лавки, конверт уйдёт послезавтра. Я думаю про каждое предложение так долго, что оно успевает перестать меня слушаться.',
 'Скажи: на углу, у окна, в десять. Когда приходишь в десять, есть целый час до полуденной суеты и можно спокойно понять, желаешь ли остаться на второй кофе. А после одиннадцати хозяин начинает переставлять стулья и простые решения кажутся неотложными.',
 'А если она придёт раньше меня и займёт место, откуда видны обе двери? Мне бывает неприятно садиться спиной к площади, и тут я пойму её прежде, чем она откроет рот.',
 'Тогда сядь рядом, хотя бы пока не принесут чашки. С двух соседних стульев одну и ту же вещь можно видеть под немного разным углом. Мне, например, из своего окна сегодня была видна миска. А ты сказала, что там кого-то зовут к ужину. Я об этом узнал только от тебя.',
 'Мне хочется заметить, как она берёт чашку. Это ведь совершенно посторонняя подробность, и я могу позволить себе начать с неё. Человек имеет право держать ручку как угодно, пока мы ещё не решили, кто кому должен.',
 'Запомни тогда и свою чашку. Ты всегда поворачиваешь её ручкой к соседу, прежде чем отодвинуть. Если она спросит об этом, у вас сразу найдётся что-то общее, чего ни одна из вас в книгу не писала.'
);
liguria('Копирка','anna',
 'Когда Карло расписался, ты смотрела не на его руку, а на край нижнего листа. У тебя уже был случай, когда заказчик оставил себе прекрасную подпись, а тебе в руки попала пустая бумага?',
 'Первый мой заказ оплачивали трижды. На словах. В третий раз я сама принесла копирку, аккуратно положила красящей стороной вверх и получила на обороте верхнего листа великолепную зеркальную расписку. Бухгалтер тогда дал мне маленькое зеркальце и целый месяц предлагал им пользоваться.',
 'Сейчас у тебя всё получилось. Покажи, как ты отличаешь пальцами, где нужная сторона. Мне столько раз приходилось требовать второй экземпляр, а я до сих пор гляжу на свет, как школьница.',
 'Тихонько коснись уголка. Если палец стал синим, клади к бумаге. Но попробуй потом почесать нос этим же пальцем, и весь зал сразу узнает, кто сегодня добился настоящего договора.'
);

const orbital=(title,partner,...lines)=>conversation(2,title,['moon-lera','moon-'+partner],lines);
orbital('Четырнадцать минут до рассвета','ren',
 'Рен, если слышишь, стукни по трубе. Динамик шипит даже с вынутым штекером. Я уже полминуты слушаю его и думаю, что это ты пытаешься сказать слово.',
 'Сейчас. Один раз ключом, второй костяшками. Какой слышнее?',
 'Костяшками. Представляешь, сколько между нами железа, а я слышу, где у тебя на пальце кольцо.',
 'Это мамина гайка на шнурке. Велела взять что-нибудь из дому. Приеду, скажу, что её кухня прошла испытания в качестве запасного средства связи.',
 'Скажешь сам. Пока побудь на этой трубе. Когда за стеклом гаснет свет, мне трудно вспомнить, с какой стороны дверь.'
);
orbital('Голос в наушнике','ren',
 'У тебя за спиной что-то щёлкает. Ты тоже слышишь? Каждые восемь вдохов, я считала.',
 'Я застёгиваю и расстёгиваю крышку часов. Когда работаю руками, легче ждать, пока ты ответишь. Могу убрать.',
 'Оставь. Пока слышно крышку, я знаю, что канал живой. В тишине приходится каждый раз начинать разговор со своего имени.',
 'Тогда договорились. Если мне понадобятся обе руки, я заранее тебя предупрежу.'
);
orbital('Голос в наушнике','ren',
 'Прежде чем полезем к панели, расскажи, как у тебя начинается обычная смена. Вчера у меня всё было обычно, а сегодня я уже не могу восстановить по порядку.',
 'Я беру чистый стакан и ставлю вверх дном. Когда приходит сменщик, переворачиваю. Привычка с Земли, где можно было действительно оставить стакан на столе и найти его там же через десять минут.',
 'А здесь?',
 'Здесь я его привязываю. Всё равно переворачиваю. Мне нравится, что хоть одна вещь на станции честно сообщает: человек закончил работу и может немного побыть сам собой.'
);
orbital('Чужой пропуск','voronova',
 'А когда я входила сюда на самом деле, вы помните? Попробуйте без журнала.',
 'Вчера, после завтрака. Ты держала пакет с кашей зубами и очень сердито кивала мне вместо приветствия.',
 'Каша была горячая. Я губу обожгла. А в журнале этого входа вообще нет.',
 'Вот с этой минуты и начнём. Я запишу отдельно то, что видела сама. И оставлю тебе место для возражений, даже насчёт каши.'
);
orbital('Слепая зона','ren',
 'Если закрыть картинке ноги, меня бы узнал? Посмотри на плечо, когда она проходит мимо камеры.',
 'Ты всегда пригибаешься. Один раз ударилась о косяк ещё на тренажёре, я тебе тогда лёд из столовой притащил.',
 'А эта идёт прямо. Значит, у неё другие синяки. Неприятно думать, что я знаю про неё пока только это.',
 'Давай запишем ровно то, что видим. Вдруг ей потом самой захочется посмотреть.'
);
orbital('Старый контур','ren',
 'Почему на бумажной схеме угол такой мягкий? Остальной лист почти новый.',
 'В перчатках страницы не разделишь. Механики мяли нужный угол заранее, чтобы нащупать в темноте. Дай руку. Вот этот разворот.',
 'Чувствую. Странно, человек, который здесь работал, даже не знает, что только что показал мне дорогу.',
 'Если выберемся, оставь следующему такой же угол. Подписывать ничего не надо.'
);
orbital('Пассажир, которого нет','voronova',
 'Когда Земля в последний раз присылала вам список экипажа?',
 'Утром. Командир попросил исправить в фамилии букву. Месяцами ждал назначения и боялся, что его мать увидит на старте чужое имя.',
 'Вы ответили ему?',
 'Переписала весь список и отправила копию матери. Теперь вот смотрю на ту же строчку и впервые хочу, чтобы она оказалась ошибкой.'
);
orbital('То, о чём молчат','ren',
 'Тебя больше задевало, когда спрашивали про руку, или когда делали вид, будто всё забыли?',
 'Хуже всего были открытки. Все писали «скорей назад». Я уже знал, что назад не возьмут, а сказать каждому по отдельности сил не было.',
 'Что бы ты хотел тогда получить?',
 'Письмо про что-нибудь дурацкое. Про протёкший кран. Чтобы у меня нашёлся ответ длиннее слова «спасибо».'
);
orbital('Лишние девять граммов','ren',
 'Ты в своей первой посылке что взвешивал дольше всего?',
 'Записку. У меня оставался грамм, а отец исписал обе стороны. Я предлагал перепечатать мелко. Он взял и обрезал поля.',
 'Я бы взяла именно поля. Мама на них пробует ручку, пока не пойдут чернила. Сразу вижу её за столом.',
 'Теперь понимаешь, почему я ещё раз проверю вес? В ведомости такие вещи проходят как упаковка.'
);
orbital('Цена приказа','voronova',
 'Вы всегда при команде произносите фамилию того, кто должен её выполнить. Даже если мы здесь вдвоём.',
 'Однажды на учебной тревоге я сказала «закройте». Трое решили, что люком займётся сосед. С тех пор называю человека и жду, пока ответит.',
 'А если он ответит, что ему страшно?',
 'Тогда хотя бы знаю, что меня услышали. Страшно и мне. Это тоже можешь записать в журнал.'
);
orbital('Цена приказа','voronova',
 'Капитан, внизу меня когда-то учили задавать один вопрос до приказа. Если мы потом сядем писать отчёт врозь, что именно каждая из нас сможет назвать своим решением?',
 'Я смогу написать, почему оставила дежурного у шлюза. Мне не хочется, чтобы ты проверяла, хорошо ли закрылась дверь, и одновременно думала о человеке, который остался по эту сторону. За него я отвечаю сама.',
 'А я смогу написать, что видела снаружи. Даже если мои слова будут неудобны для красивой строчки в журнале. Вы ведь оставите мне мою страницу?',
 'Сама прошью её в корешок. Я летала с начальником, который правил воспоминания экипажа красным карандашом. Потом открыла нашу первую запись и три часа пыталась вспомнить, видела ли я Землю в облаках или это было его исправление.',
 'И как вспомнили?',
 'Никак. Поэтому теперь пишу чернилами и ставлю свои инициалы у каждой поправки. Моя дочь, кажется, уверена, что это я придумала облака.'
);
orbital('По ту сторону стекла','ren',
 'Расскажи, что видишь изнутри. Мне кажется, я двигаюсь, только когда шов проплывает под рукой.',
 'У меня в окне сначала была одна твоя подошва. Теперь вижу колено и нитку на страховке. Она всё ещё рыжая?',
 'Да. В детстве у меня такой была резинка на варежках. Страшно сердилась, что мама считает меня маленькой.',
 'Здесь можно сердиться сколько угодно. Я всё равно подержу другой конец.'
);
orbital('По ту сторону стекла','ren',
 'Мне кажется, что боковое стекло запотело изнутри. Но когда я поворачиваю голову, пятно остаётся у плеча. Это можно увидеть с твоего места?',
 'Вижу край твоего шлема и крошечный скол на наружном стекле. Он там был ещё в учебном ангаре. Помнишь, мы звали его Мадагаскаром? Если посмотришь левее, увидишь свой старый остров.',
 'Увидела. Я к нему так привыкла, что на Земле первое время буду искать пятно на окне в кухне.',
 'На кухне вместо скола можно оставить отпечаток пальца. Мама меня за это ругала, а потом я узнал, что она не вытирала последний до самого моего первого звонка с орбиты.'
);
orbital('Контрольная фраза','ren',
 'Можно задать вопрос, которого не было в анкете? Что ты сделал со льдом после того, как у меня прошёл синяк?',
 'Положил в стакан с компотом. Компот перелился, и я до вечера ходил с липким локтем. Ты этого знать не могла, уже ушла.',
 'Вот теперь у нас есть воспоминание, которое началось в разное время для каждого.',
 'И довольно жалко будет отдавать его в общий журнал. Пусть у нас хоть локоть останется свой.'
);
orbital('Обратная сторона сигнала','dispatcher',
 'Земля, скажите что-нибудь из комнаты, где сидите. Что сейчас прямо под вашей рукой?',
 'Карандаш. Его изгрыз сменщик. И блюдце с тремя вишнёвыми косточками. Знаю, как это звучит в аварийной сводке.',
 'Очень хорошо звучит. Вы первый за весь день человек, который может просто открыть окно.',
 'Здесь ручку закрасили ещё весной. Но, когда вернётесь, обещаю найти вам окно получше.'
);
orbital('Нулевой отсчёт','ren',
 'Если увидишь две страховки, как поймёшь, какую тянуть? Я серьёзно спрашиваю.',
 'Я слышу, как карабин царапает обшивку. Ты дышишь в этот момент через зубы. На другом тросе кто-то тоже дышит.',
 'Ты только что сказал «кто-то». Спасибо. Я боялась услышать слово «помеха».',
 'У помехи не замерзают пальцы. Спроси, чувствует ли она правую ладонь. Я пока поставлю греться ещё одну пару перчаток.'
);
orbital('Нулевой отсчёт','ren',
 'Ты ещё там? Ничего пока не объясняй. Мне хочется, чтобы этот человек хотя бы раз услышал, как спокойно кто-нибудь произносит моё имя.',
 'Лера. Мы обеих вас слышим. У меня свободны обе руки, и я никуда отсюда не уйду.'
);
orbital('Мел','voronova',
 'Смотрите на стекло, капитан. Она стирает букву рукавицей, а стекло запотевает снова. Сколько времени уходит на один такой вдох?',
 'Вижу. Я выключила автоматическое объявление, оно перебивало каждый второй выдох. Теперь слышу вас обеих.',
 'Слышите, как она бережёт воздух, когда я начинаю говорить? Если бы это было эхо, оно бы за мной не ухаживало.',
 'Вижу и другое. Ты поворачиваешь голову, как будто уступаешь ей место у окна. Хотя между вами добрая ладонь стекла.',
 'Когда дверь откроется, она может испугаться людей в форме. Позвольте мне первой снять шлем. Я хочу, чтобы она увидела знакомое лицо.',
 'Разрешаю. И скажи ей, что у нас распоряжаются собственным шлемом сами. Даже если у нас на этот счёт одинаковые лица.'
);
orbital('Три полотенца','ren',
 'Ты взял полотенца из медотсека? На краю зелёная строчка. Мне всегда казалось, что это для красоты.',
 'Чтобы в темноте нащупать чистый край. У нас на Земле бабушка так метила наволочки для деда. Он почти ослеп и злился, если ему предлагали помощь.',
 'Она тоже ищет строчку. Смотри, с другого конца. Я бы начала с этого.',
 'Хочешь, отвернусь? Я понимаю, что заглядывать через плечо невежливо. Просто когда я отвожу глаза, приходится заново вспоминать, кто где сидел.',
 'Отличай нас по полотенцам. И дай ей самой выбрать, каким укрыться. На ней до сих пор след от воротника.',
 'Положу оба на поручень. Отсюда можно достать, не прося разрешения. И свою кружку поставлю рядом, если кому захочется горячего.'
);
orbital('Пакет с кофе','iva',
 'У тебя тоже на пакете написано, что кофе надо оставить на минуту? У нас никто никогда этой минуты не выдерживает.',
 'Мой Рен выдерживал. Ставил таймер и успевал за это время написать домой одну фразу. Иногда получалось только «Доброе утро».',
 'Ты читала через плечо?',
 'На блестящей дверце всё отражалось задом наперёд. Я так научилась читать его почерк в обе стороны. Он думал, у меня замечательное зрение.',
 'У нашего та же привычка ставить чашку на самый край. Я всякий раз её отодвигаю.',
 'А я держала снизу ладонь. Давай договоримся: если он сейчас поставит чашку на край, дадим ему самому поймать.'
);
orbital('Пакет с кофе','iva',
 'Я всё думаю про сад, в котором можно посадить что-нибудь просто оттого, что вздумалось. У нас на учебной станции под картошку отвели два лотка. Каждую неделю мы отчитывались до последнего листа. А я однажды обнаружила среди ботвы маленький клевер и не внесла в ведомость.',
 'У меня была банка с трещиной. В ней возили на занятия крепёж, потом списали. Я наливала туда воду после того, как промывала яблоки. Мне очень хотелось посмотреть, вырастет ли что-нибудь без утверждённого плана полива.',
 'И выросло? Скажи только, что это не была плесень. Я однажды целый месяц ухаживала за серым пятном на стенке пробирки. Была уверена, что завела собственный огород.',
 'Выросло что-то с двумя листьями. В день, когда нас вызвали на досрочную смену, я оставила банку Рену и попросила раз в три дня поворачивать. Он присылал мне рисунки. Рисовать он не умеет, так что у меня по стенам висели четыре одинаковые вилки на длинных ручках.',
 'А если это была яблоня? Они сначала и правда похожи на вилку. Мы могли бы спросить нашего Рена, как бы он нарисовал яблоню, и сравнить.',
 'Не будем проверять всё подряд. Я хочу оставить хотя бы одно дерево таким, каким его помню. В жизни не думала, что мне придётся просить об этом себя саму.',
 'Можно взять у тебя эту историю для письма матери? Ей понравится человек, который умудрился устроить сад в списанной жестянке. Имя я спрошу отдельно.',
 'Расскажи сначала про серое пятно. Мне нравится, что у твоей матери окажутся две совершенно разные дочери даже в том, что касается самого неудачного урожая.'
);
orbital('Журавлик','iva',
 'Покажи, как ты считаешь эти кружки. Я всё время начинаю с первого ряда, а ты переворачиваешь лист.',
 'Смена шла снизу вверх. Ночью лист висел над койкой, и дежурный заполнял его лёжа. Чернила плыли к скрепке. Видишь хвостики?',
 'Теперь вижу. Значит, человек возвращался к некоторым отметкам уже после смены. Тут два оттенка.',
 'Можно я придержу бумагу? У меня пальцы дрожат с тех пор, как она назвала почерк. Если буду держать за угол, перестану слушать собственный пульс.',
 'Держи. Я раньше считала, что ты заранее знаешь всё, что я собираюсь сделать.',
 'Я тоже. А ты взяла меня за запястье, хотя я протянула тебе бумагу. Мне это понравилось гораздо больше.'
);
orbital('Журавлик','voronova',
 'Вы когда-нибудь отправляли письмо, которое сами же должны были прочесть через много лет? У нас в школе складывали такие в жестяную коробку. Я забыла, что написала, раньше, чем мы заклеили крышку.',
 'Я написала себе, что никогда не буду повышать голос на людей, которые сидят напротив. Даже при сильном шуме. Однажды отец кричал мне через стол из-за сломанной стиральной машины, а я почему-то была уверена, что сломала её сама.',
 'Как удавалось выполнять обещание на станции? Здесь в машинном отделении иной раз приходится повторить трижды, пока человек поймёт, что к нему обращаются.',
 'Я научилась стучать по поручню. Две короткие, потом ждёшь, пока на тебя посмотрят. Вы с Реном решили, что это сигнал от какой-то важной машины, и написали объяснение на стене. Я на первом же обходе прочла и так смеялась, что не стала стирать.',
 'Вот почему он совершенно уверен, что на трубе можно разговаривать руками. А вы всё это время просто пытались, чтобы мы повернулись к вам лицом?',
 'В большинстве случаев этого действительно хватает. Человек поднимает голову, и ты видишь, нужно ли произносить речь или можно молча подержать лист с другой стороны.',
 'Если там вам тоже понадобилось наше внимание, я хочу ответить так, как вы учили. Двумя короткими. А содержание сообщения уже обсудим, когда все поднимут головы.',
 'Тогда запиши рядом с легендой о важной машине ещё одну строчку. Сигнал разрешается подать любому. Никакого особенного звания для этого не нужно.'
);
orbital('Слепое пятно','ren',
 'А если обе закроем глаза, ты останешься один в комнате с двумя людьми, которые понятия не имеют, где ты стоишь.',
 'В таком случае сообщаю своё местоположение. Застрял ногой в сетке под столом. Очень рассчитывал выбраться прежде, чем кто-нибудь заметит.',
 'Не тянись за пряжкой. Она с обратной стороны. Ива, придержи сетку с твоего конца.',
 'Спасибо обеим. А теперь посмотрите на экран: там я ещё геройски сохраняю равновесие.',
 'Мы запомним тебя именно таким. Как думаешь, сколько секунд нам ещё положено на то, чтобы не смеяться?',
 'Судя по тому, что Ива уже смеётся, у неё собственные часы. И я, оказывается, умею узнавать её по смеху.'
);
orbital('Ручной журнал','voronova',
 'Дочь сама выбирала уток? У одной лапы вверх, а другая плывёт за край пластыря.',
 'Я предложила ровно отрезать. Она сказала, что тогда вторая никогда первую не догонит. Пришлось приклеить целую полоску, даже обложка не сразу закрылась.',
 'Вы никогда не рассказывали этого за общим столом. А мы спорили, почему капитан держит на журнале такую тугую резинку.',
 'Мне казалось, стоит рассказать о ней, и я буду всю смену смотреть вниз на Землю. А сейчас рассказала и впервые за час могу читать без очков.',
 'Можно я подержу журнал открытым? Когда руки свободны, легче отвечать.',
 'Подержи за корешок. Я хочу, чтобы утки остались вместе, даже если этот лист придётся передать.'
);
orbital('Почтовый вес','iva',
 'Как у вас давали понять, что письмо дошло? У нас в детстве мама отправляла пустую открытку с датой. Я складывала их в коробку из-под обуви.',
 'У меня тоже была коробка. Только мама ставила в угол рисунок чайника. Если из носика шёл пар, она уже прочитала и могла разговаривать.',
 'А если пара не было?',
 'Значит, письмо лежит рядом, а она на работе. Я теперь понимаю, чего мне не хватало здесь: известия, что обо мне подумают чуть позже.',
 'Давай оставим место в конце каждой передачи. Хоть на один нарисованный чайник.',
 'На два. Если наши матери хоть немного похожи, они захотят узнать, есть ли у другой время на разговор.'
);
orbital('Почтовый вес','ren',
 'Когда в старом доме отключали свет, мама кричала соседям из окна: мы у себя. Она не звала на помощь. Прежде чем искать свечи и чинить пробки, людям было важно убедиться, что дом всё ещё населён. Мне кажется, мы уже час пытаемся переслать свечи прежде, чем крикнули в окно.',
 'Мне в детстве поручали пройти весь этаж и узнать, у кого остались спички. Как-то раз в конце коридора открыла дверь девочка, которая не знала ни одного нашего слова. Молча пошла со мной и очень добросовестно проверяла каждую следующую дверь. Мы с ней подружились раньше, чем разобрались, как нас зовут.',
 'И вы нашли спички? Я пытаюсь представить вас на тёмной лестнице. У тебя наверняка был составлен список и подведена черта под последней квартирой.',
 'Нашли человека, у которого было газовое кольцо и кастрюля горячей воды. Спичек не нашлось. Зато к концу вечера весь этаж выпил по чашке чая. Кажется, это был мой первый неудачный отчёт об очень удачной работе.',
 'Вот бы прислать туда эту кастрюлю. Если у них на камбузе есть свой Рен, пусть разливает. Когда люди узнают, что рядом ещё кто-то дышит, они иногда сами понимают, чего им действительно не хватает.',
 'Я тогда напишу в начале посылки простое «мы у себя». Можешь подвинуться? Я одной рукой держу крышку, а другой всё никак не попаду по нужной клавише.'
);
orbital('Карман','voronova',
 'В детстве мне в дорогу резали яблоко так тонко, что через ломтик было видно блюдце. Мама говорила, что тогда его надолго хватит.',
 'А я везла целое. Запах выдавал ещё до досмотра. Дочь велела съесть его над морем, будто у нас тут есть остановки.',
 'И над каким морем вы его съели?',
 'Я собиралась проверить по карте. Потом поняла, что теряю единственные свободные пять минут. Нарисовала ей на салфетке море, какое хотела увидеть.',
 'И она поверила?',
 'Прислала рисунок в ответ. В моём море жила очень крупная селёдка с четырьмя ногами. С тех пор думаю, что картой мы всё-таки правильно пренебрегли.'
);
orbital('Входящее сообщение','ren',
 'Как объяснить маме, что за сутки у неё прибавилось столько родни? Обычно она начинает с того, хватает ли нам постельного белья.',
 'Так и начни с белья. У нас шесть наволочек на три подушки. Это число я могу подтвердить под присягой.',
 'Откуда такая точность?',
 'Ночью пытался найти свободную для Ивы. В бельевом шкафу полчаса спорил с ведомостью, пока не понял, что сам сижу на шестой.',
 'Вот про наволочку и напишу. У мамы всегда был хороший слух на правду, особенно если кто-то в этой правде сидит на чистом белье.',
 'Напиши, что я его перестирал. Я, конечно, ещё не успел, но до следующего витка совершенно точно успею.'
);

liguria('За стеклом','sasha',
 'Погоди, на обороте одного снимка цифры написаны столбиком. Это выдержка? Я привыкла, что на обороте пишут имя, дату и кому вернуть. А здесь двадцать, одиннадцать и почему-то два с половиной.',
 'Это счёт за обед. Мы с грузчиком решили, что если каждый запишет, сколько зарабатывает за одно утро, то наконец поймём, почему оба редко обедаем в трактире. У него выходило больше. Зато ему дважды не заплатили за неделю. На следующий день он принёс из дома похлёбку в жестянке, а я купил хлеб. Так и повадились.',
 'А почему ты хранишь именно этот отпечаток? Видно только кусок верёвки и рука в шерстяном рукаве. Едва разберёшь, где сделан снимок. Или важно, что на нём остался тот час, когда вы присели на ящик и наконец смогли поесть?',
 'Он первый человек, который сказал мне, сколько получает за день. Даже отец у нас никогда не называл сумму. Считалось, что это нескромно. Я брался за любую работу и стеснялся спросить про оплату, а он показал мне свои подсчёты и попросил сложить. Он медленно складывал числа с половинками. Вот на этой карточке я впервые в жизни совершенно честно записал цену моего утра.',
 'Я бы дала прочесть её Анне. Она тоже впервые записала, сколько стоит её пробная страница, и до сих пор держит этот лист в личных бумагах. Было бы неплохо однажды разложить их рядом и пригласить на обед тех, кто там считал до половинки.',
 'Приглашай. Хлеб за мной, об этом мы уже однажды договорились. А имя грузчика напиши сама: его зовут Нино. Если письмо начинается с имени, он открывает сразу, а если там должность, то ждёт воскресенья, чтобы кто-нибудь помог прочесть.'
);
liguria('Неподвижная натура','maria',
 'Мария, пока Лука переставляет стойку, покажи, какая из этих булок будет съедена первой. На витрине они выглядят совершенно одинаково, а ты четыре раза поменяла местами только две.',
 'Мальчишка из прачечной вбегает в дверь задом. Он держит мешок обеими руками и толкает засов лопаткой. Я ему всегда оставляю с краю ту, у которой корка потоньше. У него сейчас зуб шатается. А длинный плоский хлеб заберёт учительница: он ровно помещается у неё между тетрадками, и обе руки остаются свободны.',
 'Можно я когда-нибудь напишу о том, как ты переставляешь их утром? Мне и в голову не приходило, что на прилавок можно посмотреть и угадать время, когда в прачечной выдают первый мешок белья.',
 'Посиди сперва до обеда. Самое интересное бывает в те дни, когда никто за своим привычным хлебом не приходит. Тогда я не могу узнать, что случилось. К вечеру витрина превращается в список людей, о которых я собираюсь спросить на рынке. Вот и сегодня одну булку я уже отложила.'
);
liguria('Ранний поезд','sasha',
 'Когда едешь один и так рано, что ещё даже не открыли киоск с газетами, о чём думаешь на каждой остановке? Я с утра успела три раза передумать, какой дорогой идти тебя встречать.',
 'Я пытался угадать по корзинам, где кончились оливковые рощи и пошли сады. Потом напротив села старушка с корзиной катушек. Я решил, что засыпал и пропустил район, где растут длинные деревянные катушки чёрного цвета.',
 'Она, наверное, ужасно удивилась, когда ты стал смотреть на её катушки с таким фотографическим вниманием. Мне теперь неловко, что я всё утро дожидалась поезда только из-за тебя, а там была ещё целая старушка с таким неизвестным хозяйством.',
 'Она выдала мне метр крепкой нитки за то, что я снял корзину с полки. Она держит мастерскую в соседнем переулке. Если после завтрака у тебя будет время, можем пройти мимо. Не хочется, чтобы наше знакомство целиком осталось на багажной полке.'
);
liguria('Кухонная редакция','maria',
 'Когда мы дочитаем до последней строки, кто первый скажет, можно ли отдавать текст наборщику? Мне нравится, что у нас здесь целая редакция, но у редакции пока совершенно нет часов.',
 'Есть часы. Я положила заготовку под влажное полотенце, как только Анна села за машинку. Когда тесто доберётся до края миски, прочтём всё вслух. Ему всё равно, согласовали ли мы прилагательные. Если провозимся дольше, оно начнёт само проситься в печь.',
 'Можно я потрогаю его сейчас и запомню, как выглядит работа, которая делается даже тогда, когда три человека никак не могут договориться? В издательстве бумага в таких случаях спокойно лежит до будущего года.',
 'Припудри пальцы мукой. Чувствуешь ямку? Если возвращается медленно, ещё можно спорить. Если остаётся, придётся печатать. Знаешь, мне иногда кажется, что газета стала бы гораздо лучше, если бы у каждого редактора была одна такая миска.'
);

;
// The wardrobe stores one decision per occasion alongside the episode's other choices.
const fittings = {
 6: {title:'Ужин на балконе', outfits:[
  ['linen','Льняная рубашка'],
  ['rose','Чайная роза'],
  ['coral','Бугенвиллея']
 ]},
 11: {title:'Вечер премьеры', outfits:[
  ['ivory','Белое платье'],
  ['silk','Морское стекло'],
  ['couture','Полночный прибой']
 ]}
};
visualAssets.characters.push({
 id:'summer-marta',name:'Марта',story:1,variants:[{id:'home',file:'assets/full-length/marta.webp',width:640,height:1280}]
});

const figureFile = id => 'assets/full-length/'+id+'.webp';
function selectedLook(run, step) {
 return fittings[step].outfits[run.outfits?.[step] ?? 0];
}
function summerFigure(character,run) {
 if(character !== 'summer-heroine') return character.slice(7);
 if(state.summerOwnedLooks.includes(run.equippedLook))return run.equippedLook;
 if(run.step===6) return selectedLook(run,6)[0];
 if(run.step>=11 && run.step<=19 && run.outfits?.[11]!=null) return selectedLook(run,11)[0];
 return 'linen';
}

const allLooks=Object.values(fittings).flatMap(entry=>entry.outfits);
// Earlier saves record confirmed fittings, but allowed equipping any preview.
const ownedIds=new Set(['linen',...(Array.isArray(state.summerOwnedLooks)?state.summerOwnedLooks:[])]);
for(const [step,index] of Object.entries(state.runs[1]?.outfits||{})){
 const look=fittings[step]?.outfits[index];
 if(look)ownedIds.add(look[0]);
}
state.summerOwnedLooks=allLooks.map(look=>look[0]).filter(id=>ownedIds.has(id));
if(state.runs[1] && !ownedIds.has(state.runs[1].equippedLook))delete state.runs[1].equippedLook;
save();
const wardrobeButton=document.createElement('button');
wardrobeButton.id='vn-wardrobe';
wardrobeButton.type='button';
wardrobeButton.title='Гардероб';
wardrobeButton.setAttribute('aria-label','Гардероб');
wardrobeButton.setAttribute('aria-haspopup','dialog');
wardrobeButton.innerHTML='<svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 7a2 2 0 1 1 3 1.7c-.7.4-1 .8-1 1.8v.5l9 6a1 1 0 0 1-.6 1.8H3.6A1 1 0 0 1 3 17l9-6"/></svg>';
$('#vn-menu-toggle').before(wardrobeButton);
const fittingRoom = document.createElement('dialog');
fittingRoom.id='fitting-room';
fittingRoom.setAttribute('aria-labelledby','fitting-title');
document.body.append(fittingRoom);
let fittingIndex = 0;
let browsingWardrobe=false;
const personalWardrobes={
 0:{heroine:'city-lera',title:'Перед выходом',outfits:[['citycoat','Дорожное пальто'],['citytweed','Зелёный твид'],['citywine','Бордовое платье']]},
 2:{heroine:'moon-lera',title:'Перед сменой',outfits:[['moonwork','Рабочий комбинезон'],['moonblue','Синяя форма'],['moonpearl','Жемчужный лётный костюм']]}
};
function readingLook(storyId,character,costume,run){
 if(storyId===1)return summerFigure(character,run);
 if(character==='moon-lera' && costume==='eva')return 'moon-eva';
 const room=personalWardrobes[storyId];
 if(character!==room.heroine)return character;
 const outfit=room.outfits.find(([id])=>id===run.equippedLook);
 return (outfit || room.outfits[0])[0];
}
// Each expression uses the same character, costume and framing as its neutral pose.
function dialogueFigure(storyId, character, costume, run, emotion) {
 const look=readingLook(storyId,character,costume,run);
 if(storyId===1)return figureFile(look);
 const expression={
  smile:'smile',tender:'smile',angry:'tense',afraid:'tense',
  suspicious:'tense',sad:'tense',surprised:'tense'
 }[emotion];
 return figureFile(expression ? look+'-'+expression : look);
}
function ownedLooks(){
 if(active===1)return state.summerOwnedLooks;
 state.storyOwnedLooks??={};
 return state.storyOwnedLooks[active]??=[personalWardrobes[active].outfits[0][0]];
}
function fittingEntry(){
 const room=personalWardrobes[active];
 if(!browsingWardrobe)return room||fittings[state.runs[1].step];
 const looks=room?.outfits||allLooks;
 return {title:'Гардероб',outfits:looks.filter(([id])=>ownedLooks().includes(id)||balance?.owned.includes(id))};

}
wardrobeButton.onclick=()=>{
 browsingWardrobe=true;
 const run=state.runs[active];
 const equipped=active===1?summerFigure('summer-heroine',run):run.equippedLook;
 fittingIndex=Math.max(0,fittingEntry().outfits.findIndex(([id])=>id===equipped));
 displayFitting();
 fittingRoom.showModal();
};
function displayFitting(){
 const entry=fittingEntry();
 const [id,name]=entry.outfits[fittingIndex];
 ReaderViews.fitting(fittingRoom, {
  title:entry.title, name, image:`assets/fitting/${id}.webp`, browsing:browsingWardrobe,
  single:entry.outfits.length===1, price:economyRules.prices[id] || 0,
  owned:Boolean(balance?.owned.includes(id))
 }, turnLook, wearLook);
}
function turnLook(delta){const count=fittingEntry().outfits.length;fittingIndex=(fittingIndex+delta+count)%count;displayFitting()}
fittingRoom.addEventListener('keydown',event=>{
 if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();turnLook(event.key==='ArrowLeft'?-1:1)}
});
let swipeStart;
fittingRoom.addEventListener('pointerdown',event=>{
 if(!event.target.closest('.fitting-mirror') || event.target.closest('button'))return;
 swipeStart=event.clientX;
 fittingRoom.setPointerCapture(event.pointerId);
});
fittingRoom.addEventListener('pointerup',event=>{
 if(swipeStart!=null && Math.abs(event.clientX-swipeStart)>40)
  turnLook(event.clientX<swipeStart?1:-1);
 swipeStart=null;
});
fittingRoom.addEventListener('pointercancel',()=>{swipeStart=null});
function wearLook(){
 const run=state.runs[active];
 if(!fittingRoom.open)return;
 if(browsingWardrobe){
  run.equippedLook=fittingEntry().outfits[fittingIndex][0];
  save();fittingRoom.close();renderReadingScene();return;
 }
 if( run.outfits?.[run.step] != null)return;
 const index=fittingIndex,step=run.step,story=active;
 spend(fittingEntry().outfits[index][0],()=>{
 if(active!==story||state.runs[story]!==run||!fittingRoom.open||run.step!==step||run.outfits?.[step]!=null)return;
 run.outfits??={};
 run.outfits[run.step]=index;
 run.equippedLook=fittingEntry().outfits[index][0];
 if(!ownedLooks().includes(run.equippedLook))ownedLooks().push(run.equippedLook);
 save();fittingRoom.close();showScene();
 });
}
fittingRoom.addEventListener('cancel',event=>{event.preventDefault();fittingRoom.close();if(!browsingWardrobe)closeReader()});
function needsFitting(run,frame){
 if(personalWardrobes[active])return run.outfits?.[run.step]==null && (!run.equippedLook || (run.beat===0 && (run.step===6 || run.step%13===0)));
 return !run.pendingChoice && run.outfits?.[run.step]==null &&
 ((run.step===6 && run.beat===0)||(run.step===11 && frame.text.startsWith('Ты надеваешь простое светлое платье')));
}
function offerFitting(run,frame){
 if(!needsFitting(run,frame))return;
 queueMicrotask(()=>{
  if(!reader.open || state.runs[active]!==run || fittingRoom.open || !needsFitting(run,frame))return;
  browsingWardrobe=false;fittingIndex=0;displayFitting();fittingRoom.showModal();
 });
}

const scenesBeforeWardrobe=summerSceneFrames;
summerSceneFrames=function(run){
 const frames=scenesBeforeWardrobe(run);
 if(run.step===25)return frames.map(f=>f.text.startsWith('Марта отвечает с кухни.')||f.text.startsWith('«Ты тогда уже ушла')?{...f,figure:'summer-marta'}:f);
 if(run.step===11 && run.outfits?.[11]!=null){
  const dressing=['Ты надеваешь простое светлое платье.','Ты надеваешь шёлковое платье.','Ты расправляешь сапфировый подол.'];
  return frames.map(frame=>{
   if(frame.text.startsWith('Ты надеваешь простое светлое платье'))
    return {...frame,figure:'summer-heroine',text:dressing[run.outfits[11]]+frame.text.slice(frame.text.indexOf('.')+1)};
   return frame.text==='Хорошо выглядишь.' ? outfitReaction(run) : frame;
  });
 }
 if(run.step===6 && run.outfits?.[6]!=null){
  return frames.map((frame,index)=>index===0?{...frame,figure:'summer-heroine'}:frame).concat(outfitReaction(run));
 }
 if(run.step===14){
  const knowsTheBusiness=(run[summerTrait.business]||0)>=5;
  return [...frames,...(knowsTheBusiness?[H('Мне нужен прямой номер. Если копия не придёт, кому я смогу позвонить?'),P('Попросите у телефонистки гостиницу «Аврора». Я оставлю у портье своё имя.'),N('Элена ждёт, пока ты запишешь название гостиницы на обороте билета. Теперь следующий разговор можешь начать ты сама.')]:[N('Ты хочешь попросить прямой номер, но Элену уже зовут из зала. На листке остаётся общий адрес фестиваля. Придётся ждать её письма.')])];
 }
 return frames;
};

const outfitCompliments={
 linen:'Тебе идёт эта рубашка. Цвет такой тёплый.',
 ivory:'Тебе очень идёт белое.',
 rose:'Тебе идёт этот розовый. Можно я скажу это просто так, без камеры?',
 silk:'Этот цвет — как вода под нашим балконом. Я её раз десять пытался снять.',
 coral:'Цветы на поясе совсем как те, что у нас под окном. А тебе этот цвет идёт даже больше. Я засмотрелся.',
 couture:'Ты повернулась, и я наконец увидел вышивку. Как пена на волнах. Ты сегодня удивительно красивая.'
};
function outfitReaction(run){
 const look=run.seenLooks?.[run.step] || summerFigure('summer-heroine',run);
 return {...S(outfitCompliments[look]),seenLook:look};
}

;
const availablePlay=play;
play=function(id){document.body.dataset.storyTheme=['city','riviera','moon'][id];reader.classList.toggle('summer-story',id===1);readingMenu.classList.toggle('summer-menu',id===1);availablePlay(id)};
stories[1].description='Ты приехала к морю, чтобы снова услышать себя. Но на чужой премьере узнаёшь собственную историю.';
const preview = document.createElement('dialog');
preview.id = 'story-preview';
preview.autofocus = true;
preview.setAttribute('aria-labelledby', 'preview-title');
document.body.append(preview);
document.addEventListener('click', event => {
 const trigger = event.target.closest('[data-preview]');
 if (!trigger) return;
 openSeason(Number(trigger.dataset.preview));
});
function openSeason(id){
 const story = stories[id];
 preview.dataset.storyTheme=['city','riviera','moon'][story.id];
 ReaderViews.preview(preview, seasonStory(story), () => play(story.id));
}
const finale=document.createElement('dialog');finale.id='summer-finale';finale.setAttribute('aria-labelledby','finale-title');document.body.append(finale);
const cityCaseNotes = {
 'Вторичный приезд':'Рут помнит, что я отпустила Джеймса. Я помню, как впервые встретила его сегодня на вокзале.',
 'Дежурный экземпляр':'Стейшн-роуд, квартира шесть. Адрес проступил на листке, когда Джеймс поднёс лампу.',
 'Комната на Стейшн-роуд':'На обороте детского списка — схема пристани. Ключ все эти годы был у меня.',
 'Под сходнями':'На дереве пять черт. Рут вернулась за Томом и слышала его сразу с двух сторон двери.',
 'Проба голоса':'На обороте детской фотографии Эдит написано: «В первый раз после возвращения».',
 'Последний по списку':'Том спит за стеной. Кто дал девочке в жёлтом наш номер телефона?'
};
function showSummerFinale(){
 const run=state.runs[active], episode=currentSummerEpisode(), index=run.episode || 0;
 recordFinishedEpisode();
 save();
 const last=episode.end-1, city=active===0;
 const paidAction=(target,advance)=>()=>payForReading(active,target,()=>{finale.close();advance()});
 ReaderViews.finale(finale, {
  city, traits:storyTraits[active], story:stories[active].title, title:episode.title, number:index%10+1, season:Math.floor(index/10)+1,
  note:cityCaseNotes[episode.title] || '',
  decision:city ? stories[0].scenes[last][2][run.decisions?.[last]]?.[0] : undefined,
  totals:run, baseline:run.episodeBaseline || {},
  next:index < activeEpisodes().length-1 ? (index%10===9 ? ()=>{finale.close();closeReader();openSeason(active)} : paidAction(index+1,nextSummerEpisode)) : undefined,
  replay:paidAction(index,replaySummerEpisode), home:()=>{finale.close();closeReader();openHome()}
 });
 finale.classList.toggle('city-finale',city);
 finale.classList.toggle('moon-finale',active===2);
 finale.showModal();
 finale.scrollTop=0;
}
const standardAdvance=advanceReading;
advanceReading=function(){if(reader.open&&!readingMenu.open&&state.runs[active].step>=readingEnd()){if(!finale.open)showSummerFinale();return}standardAdvance()};
render();

finale.addEventListener('cancel',event=>{event.preventDefault();finale.close();closeReader()});
reader.addEventListener('close',()=>{if(finale.open)finale.close()});

window.addEventListener('DOMContentLoaded', () => {
 const app = window.Telegram?.WebApp;
 if (!app || app.platform === 'unknown') return;
 app.expand();
 if (app.isVersionAtLeast?.('6.9')) app.setHeaderColor?.('#291519');
 const phone = ['ios', 'android', 'android_x'].includes(app.platform);
 if (phone && app.isVersionAtLeast?.('8.0') && app.requestFullscreen) {
   const syncFullscreen = () => document.documentElement.classList.toggle('telegram-fullscreen', app.isFullscreen);
   app.onEvent('fullscreenChanged', syncFullscreen);
   syncFullscreen();
   if (!app.isFullscreen) app.requestFullscreen();
 }
 document.documentElement.classList.add('telegram-mini');
 const currentDialog = () => [...document.querySelectorAll('dialog[open]')].pop();
 const syncBack = () => currentDialog() ? app.BackButton.show() : app.BackButton.hide();
 app.BackButton.onClick(() => {
   if (finale.open) { finale.close(); closeReader(); }
   else if (readingMenu.open) readingMenu.close();
   else if (reader.open) openReadingMenu();
   else currentDialog()?.close();
 });
 new MutationObserver(syncBack).observe(document.body, {subtree:true, attributes:true, attributeFilter:['open']});
 syncBack();
 app.ready();
});

;
// The Worker verifies initData and selects the account server-side.
window.addEventListener('DOMContentLoaded',async()=>{
 const tg=window.Telegram?.WebApp;
 if(!tg?.initData || location.hostname.endsWith('github.io'))return;
 let version=0,last='',busy=false,ready=false;
 const headers={'X-Telegram-Init-Data':tg.initData,'Content-Type':'application/json'};
 const label=document.createElement('small');
 label.setAttribute('role','status');
 function status(text){label.textContent=text}
 const button=document.querySelector('#profile');
 button.style.display='block';
 const photoUrl = tg.initDataUnsafe.user?.photo_url;
 if (typeof photoUrl === 'string' && photoUrl.startsWith('https://')) {
  const avatar = new Image();
  avatar.alt = '';
  avatar.referrerPolicy = 'no-referrer';
  avatar.onload = () => button.replaceChildren(avatar);
  avatar.src = photoUrl;
 }
 button.onclick=()=>showReaderProfile(label);
 async function sync(){
  if(!ready||busy||JSON.stringify(state)===last)return;
  busy=true;
  try{
   const snapshot=JSON.stringify(state);
   localStorage.setItem(pendingKey,JSON.stringify({version,state:JSON.parse(snapshot)}));
   const r=await fetch('/api/profile',{method:'PUT',headers,body:JSON.stringify({version,state:JSON.parse(snapshot)})});
   if(r.status===409){ready=false;status('Прогресс изменён на другом устройстве. Открой приложение заново.');return}
   if(!r.ok)throw Error();
   version=(await r.json()).version;last=snapshot;localStorage.removeItem(pendingKey);status('Прогресс сохранён');
  }catch{status('Ожидаем подключения')}finally{busy=false}
 }
 const pendingKey=storageKey+'-pending';
 const prev=save;
 save=function(){prev();if(ready && JSON.stringify(state)!==last)localStorage.setItem(pendingKey,JSON.stringify({version,state}));void sync()};
 try{
  document.querySelector('main').inert=true;
  const r=await fetch('/api/profile',{headers,cache:'no-store'});if(!r.ok)throw Error();
  const p=await r.json();version=p.version;
  if(p.admin)button.onclick=()=>{
   showReaderProfile(label);
   const open=document.createElement('button');
   open.className='feature-action';open.textContent='Статистика приложения';
   $('#info-content').append(open);
   open.onclick=()=>showAdminStats(headers);
  };
  const pending=JSON.parse(localStorage.getItem(pendingKey)||'null');
  if(pending?.version===version)state=pending.state;
  else if(p.state)state=p.state;
  state.summerOwnedLooks??=['linen'];state.names??={};
  last=p.state?JSON.stringify(p.state):'';ready=true;render();status('');
 }catch{status('Не удалось загрузить прогресс. Открой приложение заново.')}
 finally{document.querySelector('main').inert=false}
 setInterval(sync,3000);
});

async function showAdminStats(headers){
 const box=$('#info-content');
 box.innerHTML='<div class="folio">Управление приложением</div><h2>Статистика</h2><section aria-live="polite">Загрузка…</section><button class="feature-action">Обновить</button>';
 const section=box.querySelector('section'), refresh=box.querySelector('button');
 refresh.onclick=()=>showAdminStats(headers);
 refresh.disabled=true;
 try{
  const response=await fetch('/api/admin',{headers,cache:'no-store'});
  if(!response.ok)throw Error();
  const s=await response.json();
  section.replaceChildren();
  function heading(title){const el=document.createElement('h3');el.textContent=title;section.append(el)}
  function row(title,value){
   const el=document.createElement('div'), label=document.createElement('span'), number=document.createElement('b');
   el.className='account-line';label.textContent=title;number.textContent=value.toLocaleString('ru-RU');el.append(label,number);section.append(el);
  }
  heading('Читатели');
  row('Всего аккаунтов',s.total);row('Первый визит за 7 дней',s.newWeek);
  row('Активные · визит за 7 дней',s.active);row('Без визитов от 7 до 30 дней',s.cooling);row('Уснувшие · более 30 дней',s.sleeping);
  if(s.unknownActivity)row('Дата визита неизвестна',s.unknownActivity);
  heading('Платежи в Telegram Stars');
  row('Платили хотя бы раз',s.buyers);row('Получено, ★',s.gross);row('Возвращено, ★',s.refunds);
  row('Всего после возвратов, ★',s.gross-s.refunds);row('Из них добровольная поддержка, ★',s.donations);
  row('Покупатели Premium',0);
  const note=document.createElement('p');
  note.textContent='Продажи Premium ещё не открыты. Всего учтены сохранённые профили и пользователи, запустившие бота с начала учёта. Активность определяется по запуску бота, открытию приложения и сохранению прогресса. Первый визит — первое зафиксированное посещение. Платежи учитываются с запуска статистики. Обновлено '+new Date(s.now).toLocaleString('ru-RU')+'.';
  section.append(note);
 }catch{section.textContent='Не удалось загрузить статистику. Попробуйте обновить.'}
 finally{refresh.disabled=false}
}

;
function currencyIcon(kind){
 const alt=kind==='bookmark'?'Билет':'Жемчужина';
 return '<img class="currency-icon" width="24" height="24" src="assets/ornaments/'+kind+'.svg" alt="'+alt+'">';
}
// Signed Telegram sessions use the Durable Object. Browser readers keep a separate wallet.
const shopTelegram=window.Telegram?.WebApp?.initData;
const walletKey=storageKey+'-wallet-v1';
let balance=null, walletBusy=false,serverOffset=0;
const walletButton=document.createElement('button');
walletButton.className='chip wallet-button';
walletButton.innerHTML=currencyIcon('bookmark')+' · '+currencyIcon('pearl');
walletButton.setAttribute('aria-label','Баланс и магазин');
$('#profile').before(walletButton);
async function walletRequest(item){
 if(shopTelegram){
  const r=await fetch('/api/wallet',{method:item?'POST':'GET',headers:{'X-Telegram-Init-Data':shopTelegram,'Content-Type':'application/json'},body:item?JSON.stringify({item}):undefined,cache:'no-store'});
  if(!r.ok&&r.status!==402)throw Error();
  balance=await r.json();
  serverOffset=balance.now-Date.now();
  updateBalance();
  if(balance.gift)showDailyGift();
  return r.ok;
 }
 const local=()=>{
  const now=Date.now();
  const w=JSON.parse(localStorage.getItem(walletKey)||'null')||economyRules.create(state,now);
  economyRules.refresh(w,now);
  const gift=economyRules.claimGift(w,now);
  const status=item?economyRules.buy(w,item,now,false):200;
  if(status===409)throw Error('stale');
  const ok=status===200;
  localStorage.setItem(walletKey,JSON.stringify(w));balance=w;updateBalance();
  if(gift)showDailyGift();
  return ok;
 };
 return navigator.locks? navigator.locks.request(walletKey,local):local();
}
function showDailyGift(){
 const dialog=document.createElement('dialog');
 dialog.className='daily-gift';
 dialog.autofocus=true;
 dialog.setAttribute('aria-labelledby','daily-gift-title');
 dialog.innerHTML='<h2 id="daily-gift-title">Добро пожаловать!</h2><p>Сегодня дарим тебе</p>'
  +'<div class="gift-items"><span>'+currencyIcon('pearl')+(balance.streak?economyRules.giftPearls(balance.streak)+' жемчужин':'3 жемчужины')+'</span><span>'+currencyIcon('bookmark')+'1 билет</span></div>'
  +'<form method="dialog"><button class="story-details">Спасибо</button></form>';
 document.body.append(dialog);
 dialog.addEventListener('close',()=>dialog.remove(),{once:true});
 dialog.showModal();
 dialog.focus({preventScroll:true});
}
function updateBalance(){
 const w=balance;
 const marks=w.unlimited?'∞':w.marks, pearls=w.unlimited?'∞':w.pearls;
 if($('#home-marks')){ $('#home-marks').textContent=marks; $('#home-pearls').textContent=pearls; }
 walletButton.innerHTML='<span>'+marks+currencyIcon('bookmark')+'</span><span>'+pearls+currencyIcon('pearl')+'</span>';
 walletButton.setAttribute('aria-label','Баланс и магазин. Билеты: '+marks+', жемчужины: '+pearls);
}
function priceTag(id,cost){return balance?.owned.includes(id)?'Открыто':cost}
async function spend(item,then){
 if(walletBusy)return;
 walletBusy=true;
 try{
  if(await walletRequest(item))then();
  else showWallet('Недостаточно ',item.startsWith('read-')?'bookmark':'pearl');
 }catch{showWallet('Не удалось проверить баланс. Попробуй ещё раз.')}
 finally{walletBusy=false}
}
async function openShop(){
 try{await walletRequest();showWallet('',null,true)}catch{showWallet('Не удалось загрузить лавку.',null,true)}
}
function showWallet(message='', missing, shop=false){
 const w=balance;
 const minutes=w?.next?Math.max(0,Math.ceil((w.next-Date.now()-serverOffset)/60000)):0;
 const next = minutes && !w?.unlimited ? 'Следующий через '+Math.floor(minutes/60)+' ч '+minutes%60+' мин' : 'До 3 билетов в запасе';
 info('');
 ReaderViews.wallet($('#info-content'), {shop,available:!!shopTelegram && !!Object.keys(w?.packs || {}).length,wallet:shop && !shopTelegram ? {...w,packs:economyRules.packs} : w, nextGift:economyRules.giftPearls((w?.streak||0)+1), giftToday:!!w?.giftDay && w.giftDay===new Date(Date.now()+serverOffset+3*3600000).toISOString().slice(0,10), next, message, missing, purchase:async sku=>{
   try{
    const r=await fetch('/api/stars',{method:'POST',headers:{'X-Telegram-Init-Data':shopTelegram,'Content-Type':'application/json'},body:JSON.stringify({sku})});
    if(!r.ok)throw Error();
    window.Telegram.WebApp.openInvoice((await r.json()).url,async status=>{try{await walletRequest();showWallet(status==='paid'?'Оплата прошла. Зачисление может занять несколько секунд.':status==='pending'?'Telegram обрабатывает оплату.':'')}catch{showWallet('Проверь баланс после подключения.')}});
   }catch{showWallet('Не удалось открыть счёт.',null,true)}
 }});
}
walletButton.onclick=async()=>{try{await walletRequest();showWallet()}catch{showWallet('Баланс временно недоступен.')}};
const refreshWallet=()=>{if(!document.hidden&&!walletBusy){walletBusy=true;walletRequest().catch(()=>{}).finally(()=>walletBusy=false)}};
document.addEventListener('visibilitychange',refreshWallet);
walletRequest().catch(()=>{});
setInterval(refreshWallet,60000);

function payForReading(story,episode,enter){
 const sequence=(state.runs[story]?.readSequence||0)+1;
 return spend('read-'+story+'-'+episode+'-'+sequence,()=>{
  if(state.runs[story])state.runs[story].readSequence=sequence;
  enter(sequence);
 });
}
for(const selector of ['#vn-reset','#restart']){
 $(selector)?.insertAdjacentHTML('beforeend',' · 1 '+currencyIcon('bookmark'));
}

function choiceLabel(text,story,step,index){
 const id=economyRules.sceneAt(story,step,index);
 if(!id)return text;
 const cost=economyRules.sceneCost(id);
 return text+' · '+priceTag(id,cost+' '+(cost%10===1&&cost!==11?'жемчужина':cost%10>=2&&cost%10<=4&&Math.floor(cost/10)!==1?'жемчужины':'жемчужин'));
}
function selectChoice(index){
 if(walletBusy)return;
 const story=active,run=state.runs[story],step=run.step;
 const id=economyRules.sceneAt(story,step,index);
 if(!id||balance?.owned.includes(id))return choose(index);
 spend(id,()=>{
  if(reader.open&&story===active&&state.runs[story]===run&&run.step===step)choose(index);
 });
}

;
function showLibraryPage(library) {
 $('#frontispiece').hidden = library;
 $('#library').hidden = !library;
 $('[data-home]').classList.toggle('active', !library);
 window.scrollTo({top:0,behavior:'instant'});
 const main = $('#app > main');
 if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
   main.animate([{opacity:0,translate:'0 4px'}, {opacity:1,translate:'0 0'}],
     {duration:380,easing:'cubic-bezier(.22,.61,.36,1)'});
 }
}
function openHome() {
 document.querySelectorAll('[data-view]').forEach(button => button.classList.remove('active'));
 showLibraryPage(false);
 renderFeature();
}
function featuredStory() {
 return stories.find(story => story.id === state.lastStory && state.runs[story.id]) || stories.find(story => state.runs[story.id]) || stories[0];
}
function renderFeature() {
 const story = featuredStory();
 const totals = Object.values(state.finishes || {});
 const days = Array.from({length:7}, (_, index) => {
   const date = new Date();
   date.setDate(date.getDate()-6+index);
   return {label:date.toLocaleDateString('ru',{weekday:'short'}), count:totals.filter(day=>day===localDay(date)).length};
 });
 ReaderViews.feature($('#frontispiece'), story, state.runs[story.id], nextUnreadEpisode(story.id), seasonStory(story).season>1 ? seasonStory(story).image : 'assets/backgrounds/'+['city','summer','moon'][story.id]+'-01-hd.jpg', days, state.goal || 1,
   goal => {state.goal=goal;save();renderFeature()}, () => $('[data-view="all"]').click(),
   () => walletButton.click(), () => openShop());
 if(document.querySelector('.wallet-button') && balance) updateBalance();
}
function showReaderProfile(status) {
 const user = window.Telegram?.WebApp?.initDataUnsafe?.user;
 info('');
 const box = $('#info-content');
 ReaderViews.profile(box, user, state, view => {
   $('#info').close();
   $('.search input').value = query = '';
   filter = 'Все';
   document.querySelectorAll('[data-filter]').forEach(chip => chip.classList.toggle('selected',chip.dataset.filter === filter));
   const tab = $('.nav[data-view="'+view+'"]');
   tab.click();
   tab.focus({preventScroll:true});
 });
 if (status) box.append(status);
}
$('[data-home]').onclick = openHome;
$('.logo').onclick = event => { event.preventDefault(); openHome(); };
$('#profile').onclick = () => showReaderProfile();

// Capture on the pressed tab so a stationary touch keeps its native click.
function enableTabScrubbing(bar) {
 const tabs = Array.from(bar.querySelectorAll('.nav'));
 const lens = document.createElement('div');
 lens.className = 'tab-lens';
 lens.setAttribute('aria-hidden', 'true');
 bar.append(lens);
 let motionTimer;
 function showDragMotion() {
   lens.classList.add('in-motion');
   clearTimeout(motionTimer);
   motionTimer = setTimeout(() => lens.classList.remove('in-motion'), 80);
 }
 lens.addEventListener('transitionrun', event => {
   if (event.propertyName === 'transform') lens.classList.add('settling');
 });
 for (const type of ['transitionend','transitioncancel']) {
   lens.addEventListener(type, event => {
     if (event.propertyName === 'transform') lens.classList.remove('settling');
   });
 }
 let gesture = null;
 let suppressClick = false;
 function dragPosition(x) {
   const offset = (x - gesture.x) / gesture.width;
   return Math.max(0, Math.min(tabs.length - 1, gesture.start + offset));
 }
 function reset() {
   gesture = null;
   clearTimeout(motionTimer);
   lens.classList.remove('in-motion');
   bar.classList.remove('scrubbing');
   bar.style.removeProperty('--scrub-offset');
 }
 bar.addEventListener('pointerdown', event => {
   if (!event.isPrimary || event.button !== 0) return;
   suppressClick = false;
   const tab = event.target.closest('.nav');
   if (!tab) return;
   const width = tab.getBoundingClientRect().width;
   const transform = getComputedStyle(lens).transform;
   const start = transform === 'none' ? 0 : new DOMMatrixReadOnly(transform).m41 / width;
   gesture = {id:event.pointerId, x:event.clientX, width, start, dragging:false};
   tab.setPointerCapture(event.pointerId);
 });
 bar.addEventListener('pointermove', event => {
   if (event.pointerId !== gesture?.id) return;
   if (!gesture.dragging) {
     if (Math.abs(event.clientX - gesture.x) < 3) return;
     gesture.dragging = true;
     bar.classList.add('scrubbing');
   }
   const offset = dragPosition(event.clientX) * 100 + '%';
   if (offset !== bar.style.getPropertyValue('--scrub-offset')) {
     bar.style.setProperty('--scrub-offset', offset);
     showDragMotion();
   }
 });
 bar.addEventListener('pointerup', event => {
   if (event.pointerId !== gesture?.id) return;
   const dragging = gesture.dragging || Math.abs(event.clientX - gesture.x) >= 3;
   const destination = Math.round(dragPosition(event.clientX));
   reset();
   if (dragging) {
     suppressClick = true;
     tabs[destination].click();
   }
 });
 bar.addEventListener('click', event => {
   if (suppressClick && event.isTrusted && event.detail) {
     event.preventDefault();
     event.stopImmediatePropagation();
     suppressClick = false;
   }
 }, true);
 for (const type of ['pointercancel','lostpointercapture']) {
   bar.addEventListener(type, event => {
     if (event.pointerId === gesture?.id) reset();
   });
 }
}
enableTabScrubbing($('.library-tabs'));

