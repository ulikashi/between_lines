"use strict";var ReaderViews=(()=>{var Vc=Object.create;var lr=Object.defineProperty;var Ac=Object.getOwnPropertyDescriptor;var Bc=Object.getOwnPropertyNames;var Wc=Object.getPrototypeOf,Hc=Object.prototype.hasOwnProperty;var Ve=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),$c=(e,t)=>{for(var n in t)lr(e,n,{get:t[n],enumerable:!0})},bo=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let l of Bc(t))!Hc.call(e,l)&&l!==n&&lr(e,l,{get:()=>t[l],enumerable:!(r=Ac(t,l))||r.enumerable});return e};var fn=(e,t,n)=>(n=e!=null?Vc(Wc(e)):{},bo(t||!e||!e.__esModule?lr(n,"default",{value:e,enumerable:!0}):n,e)),Qc=e=>bo(lr({},"__esModule",{value:!0}),e);var fu=Ve(P=>{"use strict";var dn=Symbol.for("react.element"),Kc=Symbol.for("react.portal"),Yc=Symbol.for("react.fragment"),Xc=Symbol.for("react.strict_mode"),Gc=Symbol.for("react.profiler"),Zc=Symbol.for("react.provider"),Jc=Symbol.for("react.context"),qc=Symbol.for("react.forward_ref"),bc=Symbol.for("react.suspense"),ef=Symbol.for("react.memo"),tf=Symbol.for("react.lazy"),eu=Symbol.iterator;function nf(e){return e===null||typeof e!="object"?null:(e=eu&&e[eu]||e["@@iterator"],typeof e=="function"?e:null)}var ru={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},lu=Object.assign,iu={};function Dt(e,t,n){this.props=e,this.context=t,this.refs=iu,this.updater=n||ru}Dt.prototype.isReactComponent={};Dt.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Dt.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function ou(){}ou.prototype=Dt.prototype;function Ml(e,t,n){this.props=e,this.context=t,this.refs=iu,this.updater=n||ru}var Ol=Ml.prototype=new ou;Ol.constructor=Ml;lu(Ol,Dt.prototype);Ol.isPureReactComponent=!0;var tu=Array.isArray,uu=Object.prototype.hasOwnProperty,Dl={current:null},su={key:!0,ref:!0,__self:!0,__source:!0};function au(e,t,n){var r,l={},i=null,o=null;if(t!=null)for(r in t.ref!==void 0&&(o=t.ref),t.key!==void 0&&(i=""+t.key),t)uu.call(t,r)&&!su.hasOwnProperty(r)&&(l[r]=t[r]);var u=arguments.length-2;if(u===1)l.children=n;else if(1<u){for(var a=Array(u),f=0;f<u;f++)a[f]=arguments[f+2];l.children=a}if(e&&e.defaultProps)for(r in u=e.defaultProps,u)l[r]===void 0&&(l[r]=u[r]);return{$$typeof:dn,type:e,key:i,ref:o,props:l,_owner:Dl.current}}function rf(e,t){return{$$typeof:dn,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function Il(e){return typeof e=="object"&&e!==null&&e.$$typeof===dn}function lf(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var nu=/\/+/g;function Rl(e,t){return typeof e=="object"&&e!==null&&e.key!=null?lf(""+e.key):t.toString(36)}function or(e,t,n,r,l){var i=typeof e;(i==="undefined"||i==="boolean")&&(e=null);var o=!1;if(e===null)o=!0;else switch(i){case"string":case"number":o=!0;break;case"object":switch(e.$$typeof){case dn:case Kc:o=!0}}if(o)return o=e,l=l(o),e=r===""?"."+Rl(o,0):r,tu(l)?(n="",e!=null&&(n=e.replace(nu,"$&/")+"/"),or(l,t,n,"",function(f){return f})):l!=null&&(Il(l)&&(l=rf(l,n+(!l.key||o&&o.key===l.key?"":(""+l.key).replace(nu,"$&/")+"/")+e)),t.push(l)),1;if(o=0,r=r===""?".":r+":",tu(e))for(var u=0;u<e.length;u++){i=e[u];var a=r+Rl(i,u);o+=or(i,t,n,a,l)}else if(a=nf(e),typeof a=="function")for(e=a.call(e),u=0;!(i=e.next()).done;)i=i.value,a=r+Rl(i,u++),o+=or(i,t,n,a,l);else if(i==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return o}function ir(e,t,n){if(e==null)return e;var r=[],l=0;return or(e,r,"","",function(i){return t.call(n,i,l++)}),r}function of(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var ne={current:null},ur={transition:null},uf={ReactCurrentDispatcher:ne,ReactCurrentBatchConfig:ur,ReactCurrentOwner:Dl};function cu(){throw Error("act(...) is not supported in production builds of React.")}P.Children={map:ir,forEach:function(e,t,n){ir(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return ir(e,function(){t++}),t},toArray:function(e){return ir(e,function(t){return t})||[]},only:function(e){if(!Il(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};P.Component=Dt;P.Fragment=Yc;P.Profiler=Gc;P.PureComponent=Ml;P.StrictMode=Xc;P.Suspense=bc;P.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=uf;P.act=cu;P.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=lu({},e.props),l=e.key,i=e.ref,o=e._owner;if(t!=null){if(t.ref!==void 0&&(i=t.ref,o=Dl.current),t.key!==void 0&&(l=""+t.key),e.type&&e.type.defaultProps)var u=e.type.defaultProps;for(a in t)uu.call(t,a)&&!su.hasOwnProperty(a)&&(r[a]=t[a]===void 0&&u!==void 0?u[a]:t[a])}var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){u=Array(a);for(var f=0;f<a;f++)u[f]=arguments[f+2];r.children=u}return{$$typeof:dn,type:e.type,key:l,ref:i,props:r,_owner:o}};P.createContext=function(e){return e={$$typeof:Jc,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:Zc,_context:e},e.Consumer=e};P.createElement=au;P.createFactory=function(e){var t=au.bind(null,e);return t.type=e,t};P.createRef=function(){return{current:null}};P.forwardRef=function(e){return{$$typeof:qc,render:e}};P.isValidElement=Il;P.lazy=function(e){return{$$typeof:tf,_payload:{_status:-1,_result:e},_init:of}};P.memo=function(e,t){return{$$typeof:ef,type:e,compare:t===void 0?null:t}};P.startTransition=function(e){var t=ur.transition;ur.transition={};try{e()}finally{ur.transition=t}};P.unstable_act=cu;P.useCallback=function(e,t){return ne.current.useCallback(e,t)};P.useContext=function(e){return ne.current.useContext(e)};P.useDebugValue=function(){};P.useDeferredValue=function(e){return ne.current.useDeferredValue(e)};P.useEffect=function(e,t){return ne.current.useEffect(e,t)};P.useId=function(){return ne.current.useId()};P.useImperativeHandle=function(e,t,n){return ne.current.useImperativeHandle(e,t,n)};P.useInsertionEffect=function(e,t){return ne.current.useInsertionEffect(e,t)};P.useLayoutEffect=function(e,t){return ne.current.useLayoutEffect(e,t)};P.useMemo=function(e,t){return ne.current.useMemo(e,t)};P.useReducer=function(e,t,n){return ne.current.useReducer(e,t,n)};P.useRef=function(e){return ne.current.useRef(e)};P.useState=function(e){return ne.current.useState(e)};P.useSyncExternalStore=function(e,t,n){return ne.current.useSyncExternalStore(e,t,n)};P.useTransition=function(){return ne.current.useTransition()};P.version="18.3.1"});var sr=Ve((Ip,du)=>{"use strict";du.exports=fu()});var Eu=Ve(R=>{"use strict";function Vl(e,t){var n=e.length;e.push(t);e:for(;0<n;){var r=n-1>>>1,l=e[r];if(0<ar(l,t))e[r]=t,e[n]=l,n=r;else break e}}function Ce(e){return e.length===0?null:e[0]}function fr(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;e:for(var r=0,l=e.length,i=l>>>1;r<i;){var o=2*(r+1)-1,u=e[o],a=o+1,f=e[a];if(0>ar(u,n))a<l&&0>ar(f,u)?(e[r]=f,e[a]=n,r=a):(e[r]=u,e[o]=n,r=o);else if(a<l&&0>ar(f,n))e[r]=f,e[a]=n,r=a;else break e}}return t}function ar(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}typeof performance=="object"&&typeof performance.now=="function"?(pu=performance,R.unstable_now=function(){return pu.now()}):(Fl=Date,mu=Fl.now(),R.unstable_now=function(){return Fl.now()-mu});var pu,Fl,mu,Oe=[],Je=[],sf=1,ge=null,J=3,dr=!1,gt=!1,mn=!1,yu=typeof setTimeout=="function"?setTimeout:null,gu=typeof clearTimeout=="function"?clearTimeout:null,vu=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function Al(e){for(var t=Ce(Je);t!==null;){if(t.callback===null)fr(Je);else if(t.startTime<=e)fr(Je),t.sortIndex=t.expirationTime,Vl(Oe,t);else break;t=Ce(Je)}}function Bl(e){if(mn=!1,Al(e),!gt)if(Ce(Oe)!==null)gt=!0,Hl(Wl);else{var t=Ce(Je);t!==null&&$l(Bl,t.startTime-e)}}function Wl(e,t){gt=!1,mn&&(mn=!1,gu(vn),vn=-1),dr=!0;var n=J;try{for(Al(t),ge=Ce(Oe);ge!==null&&(!(ge.expirationTime>t)||e&&!Su());){var r=ge.callback;if(typeof r=="function"){ge.callback=null,J=ge.priorityLevel;var l=r(ge.expirationTime<=t);t=R.unstable_now(),typeof l=="function"?ge.callback=l:ge===Ce(Oe)&&fr(Oe),Al(t)}else fr(Oe);ge=Ce(Oe)}if(ge!==null)var i=!0;else{var o=Ce(Je);o!==null&&$l(Bl,o.startTime-t),i=!1}return i}finally{ge=null,J=n,dr=!1}}var pr=!1,cr=null,vn=-1,wu=5,ku=-1;function Su(){return!(R.unstable_now()-ku<wu)}function jl(){if(cr!==null){var e=R.unstable_now();ku=e;var t=!0;try{t=cr(!0,e)}finally{t?pn():(pr=!1,cr=null)}}else pr=!1}var pn;typeof vu=="function"?pn=function(){vu(jl)}:typeof MessageChannel<"u"?(Ul=new MessageChannel,hu=Ul.port2,Ul.port1.onmessage=jl,pn=function(){hu.postMessage(null)}):pn=function(){yu(jl,0)};var Ul,hu;function Hl(e){cr=e,pr||(pr=!0,pn())}function $l(e,t){vn=yu(function(){e(R.unstable_now())},t)}R.unstable_IdlePriority=5;R.unstable_ImmediatePriority=1;R.unstable_LowPriority=4;R.unstable_NormalPriority=3;R.unstable_Profiling=null;R.unstable_UserBlockingPriority=2;R.unstable_cancelCallback=function(e){e.callback=null};R.unstable_continueExecution=function(){gt||dr||(gt=!0,Hl(Wl))};R.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):wu=0<e?Math.floor(1e3/e):5};R.unstable_getCurrentPriorityLevel=function(){return J};R.unstable_getFirstCallbackNode=function(){return Ce(Oe)};R.unstable_next=function(e){switch(J){case 1:case 2:case 3:var t=3;break;default:t=J}var n=J;J=t;try{return e()}finally{J=n}};R.unstable_pauseExecution=function(){};R.unstable_requestPaint=function(){};R.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=J;J=e;try{return t()}finally{J=n}};R.unstable_scheduleCallback=function(e,t,n){var r=R.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?r+n:r):n=r,e){case 1:var l=-1;break;case 2:l=250;break;case 5:l=1073741823;break;case 4:l=1e4;break;default:l=5e3}return l=n+l,e={id:sf++,callback:t,priorityLevel:e,startTime:n,expirationTime:l,sortIndex:-1},n>r?(e.sortIndex=n,Vl(Je,e),Ce(Oe)===null&&e===Ce(Je)&&(mn?(gu(vn),vn=-1):mn=!0,$l(Bl,n-r))):(e.sortIndex=l,Vl(Oe,e),gt||dr||(gt=!0,Hl(Wl))),e};R.unstable_shouldYield=Su;R.unstable_wrapCallback=function(e){var t=J;return function(){var n=J;J=t;try{return e.apply(this,arguments)}finally{J=n}}}});var xu=Ve((jp,Nu)=>{"use strict";Nu.exports=Eu()});var zc=Ve(he=>{"use strict";var af=sr(),me=xu();function y(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Rs=new Set,jn={};function Rt(e,t){tn(e,t),tn(e+"Capture",t)}function tn(e,t){for(jn[e]=t,e=0;e<t.length;e++)Rs.add(t[e])}var Qe=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),pi=Object.prototype.hasOwnProperty,cf=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Cu={},_u={};function ff(e){return pi.call(_u,e)?!0:pi.call(Cu,e)?!1:cf.test(e)?_u[e]=!0:(Cu[e]=!0,!1)}function df(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function pf(e,t,n,r){if(t===null||typeof t>"u"||df(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function ie(e,t,n,r,l,i,o){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=l,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=i,this.removeEmptyString=o}var Z={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){Z[e]=new ie(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];Z[t]=new ie(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){Z[e]=new ie(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){Z[e]=new ie(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){Z[e]=new ie(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){Z[e]=new ie(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){Z[e]=new ie(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){Z[e]=new ie(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){Z[e]=new ie(e,5,!1,e.toLowerCase(),null,!1,!1)});var io=/[\-:]([a-z])/g;function oo(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(io,oo);Z[t]=new ie(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(io,oo);Z[t]=new ie(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(io,oo);Z[t]=new ie(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){Z[e]=new ie(e,1,!1,e.toLowerCase(),null,!1,!1)});Z.xlinkHref=new ie("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){Z[e]=new ie(e,1,!1,e.toLowerCase(),null,!0,!0)});function uo(e,t,n,r){var l=Z.hasOwnProperty(t)?Z[t]:null;(l!==null?l.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(pf(t,n,l,r)&&(n=null),r||l===null?ff(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):l.mustUseProperty?e[l.propertyName]=n===null?l.type===3?!1:"":n:(t=l.attributeName,r=l.attributeNamespace,n===null?e.removeAttribute(t):(l=l.type,n=l===3||l===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var Ge=af.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,mr=Symbol.for("react.element"),jt=Symbol.for("react.portal"),Ut=Symbol.for("react.fragment"),so=Symbol.for("react.strict_mode"),mi=Symbol.for("react.profiler"),Ms=Symbol.for("react.provider"),Os=Symbol.for("react.context"),ao=Symbol.for("react.forward_ref"),vi=Symbol.for("react.suspense"),hi=Symbol.for("react.suspense_list"),co=Symbol.for("react.memo"),be=Symbol.for("react.lazy");Symbol.for("react.scope");Symbol.for("react.debug_trace_mode");var Ds=Symbol.for("react.offscreen");Symbol.for("react.legacy_hidden");Symbol.for("react.cache");Symbol.for("react.tracing_marker");var Pu=Symbol.iterator;function hn(e){return e===null||typeof e!="object"?null:(e=Pu&&e[Pu]||e["@@iterator"],typeof e=="function"?e:null)}var U=Object.assign,Ql;function xn(e){if(Ql===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Ql=t&&t[1]||""}return`
`+Ql+e}var Kl=!1;function Yl(e,t){if(!e||Kl)return"";Kl=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(f){var r=f}Reflect.construct(e,[],t)}else{try{t.call()}catch(f){r=f}e.call(t.prototype)}else{try{throw Error()}catch(f){r=f}e()}}catch(f){if(f&&r&&typeof f.stack=="string"){for(var l=f.stack.split(`
`),i=r.stack.split(`
`),o=l.length-1,u=i.length-1;1<=o&&0<=u&&l[o]!==i[u];)u--;for(;1<=o&&0<=u;o--,u--)if(l[o]!==i[u]){if(o!==1||u!==1)do if(o--,u--,0>u||l[o]!==i[u]){var a=`
`+l[o].replace(" at new "," at ");return e.displayName&&a.includes("<anonymous>")&&(a=a.replace("<anonymous>",e.displayName)),a}while(1<=o&&0<=u);break}}}finally{Kl=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?xn(e):""}function mf(e){switch(e.tag){case 5:return xn(e.type);case 16:return xn("Lazy");case 13:return xn("Suspense");case 19:return xn("SuspenseList");case 0:case 2:case 15:return e=Yl(e.type,!1),e;case 11:return e=Yl(e.type.render,!1),e;case 1:return e=Yl(e.type,!0),e;default:return""}}function yi(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Ut:return"Fragment";case jt:return"Portal";case mi:return"Profiler";case so:return"StrictMode";case vi:return"Suspense";case hi:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case Os:return(e.displayName||"Context")+".Consumer";case Ms:return(e._context.displayName||"Context")+".Provider";case ao:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case co:return t=e.displayName||null,t!==null?t:yi(e.type)||"Memo";case be:t=e._payload,e=e._init;try{return yi(e(t))}catch{}}return null}function vf(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return yi(t);case 8:return t===so?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function pt(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Is(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function hf(e){var t=Is(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var l=n.get,i=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return l.call(this)},set:function(o){r=""+o,i.call(this,o)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(o){r=""+o},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function vr(e){e._valueTracker||(e._valueTracker=hf(e))}function Fs(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=Is(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function Hr(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function gi(e,t){var n=t.checked;return U({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function zu(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=pt(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function js(e,t){t=t.checked,t!=null&&uo(e,"checked",t,!1)}function wi(e,t){js(e,t);var n=pt(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?ki(e,t.type,n):t.hasOwnProperty("defaultValue")&&ki(e,t.type,pt(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function Lu(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function ki(e,t,n){(t!=="number"||Hr(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var Cn=Array.isArray;function Gt(e,t,n,r){if(e=e.options,t){t={};for(var l=0;l<n.length;l++)t["$"+n[l]]=!0;for(n=0;n<e.length;n++)l=t.hasOwnProperty("$"+e[n].value),e[n].selected!==l&&(e[n].selected=l),l&&r&&(e[n].defaultSelected=!0)}else{for(n=""+pt(n),t=null,l=0;l<e.length;l++){if(e[l].value===n){e[l].selected=!0,r&&(e[l].defaultSelected=!0);return}t!==null||e[l].disabled||(t=e[l])}t!==null&&(t.selected=!0)}}function Si(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(y(91));return U({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Tu(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(y(92));if(Cn(n)){if(1<n.length)throw Error(y(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:pt(n)}}function Us(e,t){var n=pt(t.value),r=pt(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function Ru(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function Vs(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ei(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?Vs(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var hr,As=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,l){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,l)})}:e})(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(hr=hr||document.createElement("div"),hr.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=hr.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Un(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var zn={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},yf=["Webkit","ms","Moz","O"];Object.keys(zn).forEach(function(e){yf.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),zn[t]=zn[e]})});function Bs(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||zn.hasOwnProperty(e)&&zn[e]?(""+t).trim():t+"px"}function Ws(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,l=Bs(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,l):e[n]=l}}var gf=U({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Ni(e,t){if(t){if(gf[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(y(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(y(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(y(61))}if(t.style!=null&&typeof t.style!="object")throw Error(y(62))}}function xi(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ci=null;function fo(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var _i=null,Zt=null,Jt=null;function Mu(e){if(e=nr(e)){if(typeof _i!="function")throw Error(y(280));var t=e.stateNode;t&&(t=yl(t),_i(e.stateNode,e.type,t))}}function Hs(e){Zt?Jt?Jt.push(e):Jt=[e]:Zt=e}function $s(){if(Zt){var e=Zt,t=Jt;if(Jt=Zt=null,Mu(e),t)for(e=0;e<t.length;e++)Mu(t[e])}}function Qs(e,t){return e(t)}function Ks(){}var Xl=!1;function Ys(e,t,n){if(Xl)return e(t,n);Xl=!0;try{return Qs(e,t,n)}finally{Xl=!1,(Zt!==null||Jt!==null)&&(Ks(),$s())}}function Vn(e,t){var n=e.stateNode;if(n===null)return null;var r=yl(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(y(231,t,typeof n));return n}var Pi=!1;if(Qe)try{It={},Object.defineProperty(It,"passive",{get:function(){Pi=!0}}),window.addEventListener("test",It,It),window.removeEventListener("test",It,It)}catch{Pi=!1}var It;function wf(e,t,n,r,l,i,o,u,a){var f=Array.prototype.slice.call(arguments,3);try{t.apply(n,f)}catch(h){this.onError(h)}}var Ln=!1,$r=null,Qr=!1,zi=null,kf={onError:function(e){Ln=!0,$r=e}};function Sf(e,t,n,r,l,i,o,u,a){Ln=!1,$r=null,wf.apply(kf,arguments)}function Ef(e,t,n,r,l,i,o,u,a){if(Sf.apply(this,arguments),Ln){if(Ln){var f=$r;Ln=!1,$r=null}else throw Error(y(198));Qr||(Qr=!0,zi=f)}}function Mt(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function Xs(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Ou(e){if(Mt(e)!==e)throw Error(y(188))}function Nf(e){var t=e.alternate;if(!t){if(t=Mt(e),t===null)throw Error(y(188));return t!==e?null:e}for(var n=e,r=t;;){var l=n.return;if(l===null)break;var i=l.alternate;if(i===null){if(r=l.return,r!==null){n=r;continue}break}if(l.child===i.child){for(i=l.child;i;){if(i===n)return Ou(l),e;if(i===r)return Ou(l),t;i=i.sibling}throw Error(y(188))}if(n.return!==r.return)n=l,r=i;else{for(var o=!1,u=l.child;u;){if(u===n){o=!0,n=l,r=i;break}if(u===r){o=!0,r=l,n=i;break}u=u.sibling}if(!o){for(u=i.child;u;){if(u===n){o=!0,n=i,r=l;break}if(u===r){o=!0,r=i,n=l;break}u=u.sibling}if(!o)throw Error(y(189))}}if(n.alternate!==r)throw Error(y(190))}if(n.tag!==3)throw Error(y(188));return n.stateNode.current===n?e:t}function Gs(e){return e=Nf(e),e!==null?Zs(e):null}function Zs(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Zs(e);if(t!==null)return t;e=e.sibling}return null}var Js=me.unstable_scheduleCallback,Du=me.unstable_cancelCallback,xf=me.unstable_shouldYield,Cf=me.unstable_requestPaint,B=me.unstable_now,_f=me.unstable_getCurrentPriorityLevel,po=me.unstable_ImmediatePriority,qs=me.unstable_UserBlockingPriority,Kr=me.unstable_NormalPriority,Pf=me.unstable_LowPriority,bs=me.unstable_IdlePriority,pl=null,je=null;function zf(e){if(je&&typeof je.onCommitFiberRoot=="function")try{je.onCommitFiberRoot(pl,e,void 0,(e.current.flags&128)===128)}catch{}}var Te=Math.clz32?Math.clz32:Rf,Lf=Math.log,Tf=Math.LN2;function Rf(e){return e>>>=0,e===0?32:31-(Lf(e)/Tf|0)|0}var yr=64,gr=4194304;function _n(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Yr(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,l=e.suspendedLanes,i=e.pingedLanes,o=n&268435455;if(o!==0){var u=o&~l;u!==0?r=_n(u):(i&=o,i!==0&&(r=_n(i)))}else o=n&~l,o!==0?r=_n(o):i!==0&&(r=_n(i));if(r===0)return 0;if(t!==0&&t!==r&&(t&l)===0&&(l=r&-r,i=t&-t,l>=i||l===16&&(i&4194240)!==0))return t;if((r&4)!==0&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-Te(t),l=1<<n,r|=e[n],t&=~l;return r}function Mf(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Of(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,l=e.expirationTimes,i=e.pendingLanes;0<i;){var o=31-Te(i),u=1<<o,a=l[o];a===-1?((u&n)===0||(u&r)!==0)&&(l[o]=Mf(u,t)):a<=t&&(e.expiredLanes|=u),i&=~u}}function Li(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function ea(){var e=yr;return yr<<=1,(yr&4194240)===0&&(yr=64),e}function Gl(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function er(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-Te(t),e[t]=n}function Df(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var l=31-Te(n),i=1<<l;t[l]=0,r[l]=-1,e[l]=-1,n&=~i}}function mo(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Te(n),l=1<<r;l&t|e[r]&t&&(e[r]|=t),n&=~l}}var T=0;function ta(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var na,vo,ra,la,ia,Ti=!1,wr=[],it=null,ot=null,ut=null,An=new Map,Bn=new Map,tt=[],If="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Iu(e,t){switch(e){case"focusin":case"focusout":it=null;break;case"dragenter":case"dragleave":ot=null;break;case"mouseover":case"mouseout":ut=null;break;case"pointerover":case"pointerout":An.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Bn.delete(t.pointerId)}}function yn(e,t,n,r,l,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:i,targetContainers:[l]},t!==null&&(t=nr(t),t!==null&&vo(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,l!==null&&t.indexOf(l)===-1&&t.push(l),e)}function Ff(e,t,n,r,l){switch(t){case"focusin":return it=yn(it,e,t,n,r,l),!0;case"dragenter":return ot=yn(ot,e,t,n,r,l),!0;case"mouseover":return ut=yn(ut,e,t,n,r,l),!0;case"pointerover":var i=l.pointerId;return An.set(i,yn(An.get(i)||null,e,t,n,r,l)),!0;case"gotpointercapture":return i=l.pointerId,Bn.set(i,yn(Bn.get(i)||null,e,t,n,r,l)),!0}return!1}function oa(e){var t=St(e.target);if(t!==null){var n=Mt(t);if(n!==null){if(t=n.tag,t===13){if(t=Xs(n),t!==null){e.blockedOn=t,ia(e.priority,function(){ra(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Or(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Ri(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);Ci=r,n.target.dispatchEvent(r),Ci=null}else return t=nr(n),t!==null&&vo(t),e.blockedOn=n,!1;t.shift()}return!0}function Fu(e,t,n){Or(e)&&n.delete(t)}function jf(){Ti=!1,it!==null&&Or(it)&&(it=null),ot!==null&&Or(ot)&&(ot=null),ut!==null&&Or(ut)&&(ut=null),An.forEach(Fu),Bn.forEach(Fu)}function gn(e,t){e.blockedOn===t&&(e.blockedOn=null,Ti||(Ti=!0,me.unstable_scheduleCallback(me.unstable_NormalPriority,jf)))}function Wn(e){function t(l){return gn(l,e)}if(0<wr.length){gn(wr[0],e);for(var n=1;n<wr.length;n++){var r=wr[n];r.blockedOn===e&&(r.blockedOn=null)}}for(it!==null&&gn(it,e),ot!==null&&gn(ot,e),ut!==null&&gn(ut,e),An.forEach(t),Bn.forEach(t),n=0;n<tt.length;n++)r=tt[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<tt.length&&(n=tt[0],n.blockedOn===null);)oa(n),n.blockedOn===null&&tt.shift()}var qt=Ge.ReactCurrentBatchConfig,Xr=!0;function Uf(e,t,n,r){var l=T,i=qt.transition;qt.transition=null;try{T=1,ho(e,t,n,r)}finally{T=l,qt.transition=i}}function Vf(e,t,n,r){var l=T,i=qt.transition;qt.transition=null;try{T=4,ho(e,t,n,r)}finally{T=l,qt.transition=i}}function ho(e,t,n,r){if(Xr){var l=Ri(e,t,n,r);if(l===null)ni(e,t,r,Gr,n),Iu(e,r);else if(Ff(l,e,t,n,r))r.stopPropagation();else if(Iu(e,r),t&4&&-1<If.indexOf(e)){for(;l!==null;){var i=nr(l);if(i!==null&&na(i),i=Ri(e,t,n,r),i===null&&ni(e,t,r,Gr,n),i===l)break;l=i}l!==null&&r.stopPropagation()}else ni(e,t,r,null,n)}}var Gr=null;function Ri(e,t,n,r){if(Gr=null,e=fo(r),e=St(e),e!==null)if(t=Mt(e),t===null)e=null;else if(n=t.tag,n===13){if(e=Xs(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Gr=e,null}function ua(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(_f()){case po:return 1;case qs:return 4;case Kr:case Pf:return 16;case bs:return 536870912;default:return 16}default:return 16}}var rt=null,yo=null,Dr=null;function sa(){if(Dr)return Dr;var e,t=yo,n=t.length,r,l="value"in rt?rt.value:rt.textContent,i=l.length;for(e=0;e<n&&t[e]===l[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===l[i-r];r++);return Dr=l.slice(e,1<r?1-r:void 0)}function Ir(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function kr(){return!0}function ju(){return!1}function ve(e){function t(n,r,l,i,o){this._reactName=n,this._targetInst=l,this.type=r,this.nativeEvent=i,this.target=o,this.currentTarget=null;for(var u in e)e.hasOwnProperty(u)&&(n=e[u],this[u]=n?n(i):i[u]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?kr:ju,this.isPropagationStopped=ju,this}return U(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=kr)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=kr)},persist:function(){},isPersistent:kr}),t}var an={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},go=ve(an),tr=U({},an,{view:0,detail:0}),Af=ve(tr),Zl,Jl,wn,ml=U({},tr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:wo,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==wn&&(wn&&e.type==="mousemove"?(Zl=e.screenX-wn.screenX,Jl=e.screenY-wn.screenY):Jl=Zl=0,wn=e),Zl)},movementY:function(e){return"movementY"in e?e.movementY:Jl}}),Uu=ve(ml),Bf=U({},ml,{dataTransfer:0}),Wf=ve(Bf),Hf=U({},tr,{relatedTarget:0}),ql=ve(Hf),$f=U({},an,{animationName:0,elapsedTime:0,pseudoElement:0}),Qf=ve($f),Kf=U({},an,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Yf=ve(Kf),Xf=U({},an,{data:0}),Vu=ve(Xf),Gf={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Zf={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Jf={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function qf(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Jf[e])?!!t[e]:!1}function wo(){return qf}var bf=U({},tr,{key:function(e){if(e.key){var t=Gf[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Ir(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Zf[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:wo,charCode:function(e){return e.type==="keypress"?Ir(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Ir(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),ed=ve(bf),td=U({},ml,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Au=ve(td),nd=U({},tr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:wo}),rd=ve(nd),ld=U({},an,{propertyName:0,elapsedTime:0,pseudoElement:0}),id=ve(ld),od=U({},ml,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),ud=ve(od),sd=[9,13,27,32],ko=Qe&&"CompositionEvent"in window,Tn=null;Qe&&"documentMode"in document&&(Tn=document.documentMode);var ad=Qe&&"TextEvent"in window&&!Tn,aa=Qe&&(!ko||Tn&&8<Tn&&11>=Tn),Bu=" ",Wu=!1;function ca(e,t){switch(e){case"keyup":return sd.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function fa(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Vt=!1;function cd(e,t){switch(e){case"compositionend":return fa(t);case"keypress":return t.which!==32?null:(Wu=!0,Bu);case"textInput":return e=t.data,e===Bu&&Wu?null:e;default:return null}}function fd(e,t){if(Vt)return e==="compositionend"||!ko&&ca(e,t)?(e=sa(),Dr=yo=rt=null,Vt=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return aa&&t.locale!=="ko"?null:t.data;default:return null}}var dd={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Hu(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!dd[e.type]:t==="textarea"}function da(e,t,n,r){Hs(r),t=Zr(t,"onChange"),0<t.length&&(n=new go("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var Rn=null,Hn=null;function pd(e){Na(e,0)}function vl(e){var t=Wt(e);if(Fs(t))return e}function md(e,t){if(e==="change")return t}var pa=!1;Qe&&(Qe?(Er="oninput"in document,Er||(bl=document.createElement("div"),bl.setAttribute("oninput","return;"),Er=typeof bl.oninput=="function"),Sr=Er):Sr=!1,pa=Sr&&(!document.documentMode||9<document.documentMode));var Sr,Er,bl;function $u(){Rn&&(Rn.detachEvent("onpropertychange",ma),Hn=Rn=null)}function ma(e){if(e.propertyName==="value"&&vl(Hn)){var t=[];da(t,Hn,e,fo(e)),Ys(pd,t)}}function vd(e,t,n){e==="focusin"?($u(),Rn=t,Hn=n,Rn.attachEvent("onpropertychange",ma)):e==="focusout"&&$u()}function hd(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return vl(Hn)}function yd(e,t){if(e==="click")return vl(t)}function gd(e,t){if(e==="input"||e==="change")return vl(t)}function wd(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Me=typeof Object.is=="function"?Object.is:wd;function $n(e,t){if(Me(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var l=n[r];if(!pi.call(t,l)||!Me(e[l],t[l]))return!1}return!0}function Qu(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Ku(e,t){var n=Qu(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Qu(n)}}function va(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?va(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function ha(){for(var e=window,t=Hr();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Hr(e.document)}return t}function So(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function kd(e){var t=ha(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&va(n.ownerDocument.documentElement,n)){if(r!==null&&So(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var l=n.textContent.length,i=Math.min(r.start,l);r=r.end===void 0?i:Math.min(r.end,l),!e.extend&&i>r&&(l=r,r=i,i=l),l=Ku(n,i);var o=Ku(n,r);l&&o&&(e.rangeCount!==1||e.anchorNode!==l.node||e.anchorOffset!==l.offset||e.focusNode!==o.node||e.focusOffset!==o.offset)&&(t=t.createRange(),t.setStart(l.node,l.offset),e.removeAllRanges(),i>r?(e.addRange(t),e.extend(o.node,o.offset)):(t.setEnd(o.node,o.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Sd=Qe&&"documentMode"in document&&11>=document.documentMode,At=null,Mi=null,Mn=null,Oi=!1;function Yu(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Oi||At==null||At!==Hr(r)||(r=At,"selectionStart"in r&&So(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Mn&&$n(Mn,r)||(Mn=r,r=Zr(Mi,"onSelect"),0<r.length&&(t=new go("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=At)))}function Nr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Bt={animationend:Nr("Animation","AnimationEnd"),animationiteration:Nr("Animation","AnimationIteration"),animationstart:Nr("Animation","AnimationStart"),transitionend:Nr("Transition","TransitionEnd")},ei={},ya={};Qe&&(ya=document.createElement("div").style,"AnimationEvent"in window||(delete Bt.animationend.animation,delete Bt.animationiteration.animation,delete Bt.animationstart.animation),"TransitionEvent"in window||delete Bt.transitionend.transition);function hl(e){if(ei[e])return ei[e];if(!Bt[e])return e;var t=Bt[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in ya)return ei[e]=t[n];return e}var ga=hl("animationend"),wa=hl("animationiteration"),ka=hl("animationstart"),Sa=hl("transitionend"),Ea=new Map,Xu="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function vt(e,t){Ea.set(e,t),Rt(t,[e])}for(xr=0;xr<Xu.length;xr++)Cr=Xu[xr],Gu=Cr.toLowerCase(),Zu=Cr[0].toUpperCase()+Cr.slice(1),vt(Gu,"on"+Zu);var Cr,Gu,Zu,xr;vt(ga,"onAnimationEnd");vt(wa,"onAnimationIteration");vt(ka,"onAnimationStart");vt("dblclick","onDoubleClick");vt("focusin","onFocus");vt("focusout","onBlur");vt(Sa,"onTransitionEnd");tn("onMouseEnter",["mouseout","mouseover"]);tn("onMouseLeave",["mouseout","mouseover"]);tn("onPointerEnter",["pointerout","pointerover"]);tn("onPointerLeave",["pointerout","pointerover"]);Rt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Rt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Rt("onBeforeInput",["compositionend","keypress","textInput","paste"]);Rt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Rt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Rt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Pn="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Ed=new Set("cancel close invalid load scroll toggle".split(" ").concat(Pn));function Ju(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,Ef(r,t,void 0,e),e.currentTarget=null}function Na(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],l=r.event;r=r.listeners;e:{var i=void 0;if(t)for(var o=r.length-1;0<=o;o--){var u=r[o],a=u.instance,f=u.currentTarget;if(u=u.listener,a!==i&&l.isPropagationStopped())break e;Ju(l,u,f),i=a}else for(o=0;o<r.length;o++){if(u=r[o],a=u.instance,f=u.currentTarget,u=u.listener,a!==i&&l.isPropagationStopped())break e;Ju(l,u,f),i=a}}}if(Qr)throw e=zi,Qr=!1,zi=null,e}function O(e,t){var n=t[Ui];n===void 0&&(n=t[Ui]=new Set);var r=e+"__bubble";n.has(r)||(xa(t,e,2,!1),n.add(r))}function ti(e,t,n){var r=0;t&&(r|=4),xa(n,e,r,t)}var _r="_reactListening"+Math.random().toString(36).slice(2);function Qn(e){if(!e[_r]){e[_r]=!0,Rs.forEach(function(n){n!=="selectionchange"&&(Ed.has(n)||ti(n,!1,e),ti(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[_r]||(t[_r]=!0,ti("selectionchange",!1,t))}}function xa(e,t,n,r){switch(ua(t)){case 1:var l=Uf;break;case 4:l=Vf;break;default:l=ho}n=l.bind(null,t,n,e),l=void 0,!Pi||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(l=!0),r?l!==void 0?e.addEventListener(t,n,{capture:!0,passive:l}):e.addEventListener(t,n,!0):l!==void 0?e.addEventListener(t,n,{passive:l}):e.addEventListener(t,n,!1)}function ni(e,t,n,r,l){var i=r;if((t&1)===0&&(t&2)===0&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var u=r.stateNode.containerInfo;if(u===l||u.nodeType===8&&u.parentNode===l)break;if(o===4)for(o=r.return;o!==null;){var a=o.tag;if((a===3||a===4)&&(a=o.stateNode.containerInfo,a===l||a.nodeType===8&&a.parentNode===l))return;o=o.return}for(;u!==null;){if(o=St(u),o===null)return;if(a=o.tag,a===5||a===6){r=i=o;continue e}u=u.parentNode}}r=r.return}Ys(function(){var f=i,h=fo(n),m=[];e:{var v=Ea.get(e);if(v!==void 0){var w=go,S=e;switch(e){case"keypress":if(Ir(n)===0)break e;case"keydown":case"keyup":w=ed;break;case"focusin":S="focus",w=ql;break;case"focusout":S="blur",w=ql;break;case"beforeblur":case"afterblur":w=ql;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":w=Uu;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":w=Wf;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":w=rd;break;case ga:case wa:case ka:w=Qf;break;case Sa:w=id;break;case"scroll":w=Af;break;case"wheel":w=ud;break;case"copy":case"cut":case"paste":w=Yf;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":w=Au}var E=(t&4)!==0,A=!E&&e==="scroll",d=E?v!==null?v+"Capture":null:v;E=[];for(var c=f,p;c!==null;){p=c;var g=p.stateNode;if(p.tag===5&&g!==null&&(p=g,d!==null&&(g=Vn(c,d),g!=null&&E.push(Kn(c,g,p)))),A)break;c=c.return}0<E.length&&(v=new w(v,S,null,n,h),m.push({event:v,listeners:E}))}}if((t&7)===0){e:{if(v=e==="mouseover"||e==="pointerover",w=e==="mouseout"||e==="pointerout",v&&n!==Ci&&(S=n.relatedTarget||n.fromElement)&&(St(S)||S[Ke]))break e;if((w||v)&&(v=h.window===h?h:(v=h.ownerDocument)?v.defaultView||v.parentWindow:window,w?(S=n.relatedTarget||n.toElement,w=f,S=S?St(S):null,S!==null&&(A=Mt(S),S!==A||S.tag!==5&&S.tag!==6)&&(S=null)):(w=null,S=f),w!==S)){if(E=Uu,g="onMouseLeave",d="onMouseEnter",c="mouse",(e==="pointerout"||e==="pointerover")&&(E=Au,g="onPointerLeave",d="onPointerEnter",c="pointer"),A=w==null?v:Wt(w),p=S==null?v:Wt(S),v=new E(g,c+"leave",w,n,h),v.target=A,v.relatedTarget=p,g=null,St(h)===f&&(E=new E(d,c+"enter",S,n,h),E.target=p,E.relatedTarget=A,g=E),A=g,w&&S)t:{for(E=w,d=S,c=0,p=E;p;p=Ft(p))c++;for(p=0,g=d;g;g=Ft(g))p++;for(;0<c-p;)E=Ft(E),c--;for(;0<p-c;)d=Ft(d),p--;for(;c--;){if(E===d||d!==null&&E===d.alternate)break t;E=Ft(E),d=Ft(d)}E=null}else E=null;w!==null&&qu(m,v,w,E,!1),S!==null&&A!==null&&qu(m,A,S,E,!0)}}e:{if(v=f?Wt(f):window,w=v.nodeName&&v.nodeName.toLowerCase(),w==="select"||w==="input"&&v.type==="file")var N=md;else if(Hu(v))if(pa)N=gd;else{N=hd;var x=vd}else(w=v.nodeName)&&w.toLowerCase()==="input"&&(v.type==="checkbox"||v.type==="radio")&&(N=yd);if(N&&(N=N(e,f))){da(m,N,n,h);break e}x&&x(e,v,f),e==="focusout"&&(x=v._wrapperState)&&x.controlled&&v.type==="number"&&ki(v,"number",v.value)}switch(x=f?Wt(f):window,e){case"focusin":(Hu(x)||x.contentEditable==="true")&&(At=x,Mi=f,Mn=null);break;case"focusout":Mn=Mi=At=null;break;case"mousedown":Oi=!0;break;case"contextmenu":case"mouseup":case"dragend":Oi=!1,Yu(m,n,h);break;case"selectionchange":if(Sd)break;case"keydown":case"keyup":Yu(m,n,h)}var C;if(ko)e:{switch(e){case"compositionstart":var _="onCompositionStart";break e;case"compositionend":_="onCompositionEnd";break e;case"compositionupdate":_="onCompositionUpdate";break e}_=void 0}else Vt?ca(e,n)&&(_="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(_="onCompositionStart");_&&(aa&&n.locale!=="ko"&&(Vt||_!=="onCompositionStart"?_==="onCompositionEnd"&&Vt&&(C=sa()):(rt=h,yo="value"in rt?rt.value:rt.textContent,Vt=!0)),x=Zr(f,_),0<x.length&&(_=new Vu(_,e,null,n,h),m.push({event:_,listeners:x}),C?_.data=C:(C=fa(n),C!==null&&(_.data=C)))),(C=ad?cd(e,n):fd(e,n))&&(f=Zr(f,"onBeforeInput"),0<f.length&&(h=new Vu("onBeforeInput","beforeinput",null,n,h),m.push({event:h,listeners:f}),h.data=C))}Na(m,t)})}function Kn(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Zr(e,t){for(var n=t+"Capture",r=[];e!==null;){var l=e,i=l.stateNode;l.tag===5&&i!==null&&(l=i,i=Vn(e,n),i!=null&&r.unshift(Kn(e,i,l)),i=Vn(e,t),i!=null&&r.push(Kn(e,i,l))),e=e.return}return r}function Ft(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function qu(e,t,n,r,l){for(var i=t._reactName,o=[];n!==null&&n!==r;){var u=n,a=u.alternate,f=u.stateNode;if(a!==null&&a===r)break;u.tag===5&&f!==null&&(u=f,l?(a=Vn(n,i),a!=null&&o.unshift(Kn(n,a,u))):l||(a=Vn(n,i),a!=null&&o.push(Kn(n,a,u)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var Nd=/\r\n?/g,xd=/\u0000|\uFFFD/g;function bu(e){return(typeof e=="string"?e:""+e).replace(Nd,`
`).replace(xd,"")}function Pr(e,t,n){if(t=bu(t),bu(e)!==t&&n)throw Error(y(425))}function Jr(){}var Di=null,Ii=null;function Fi(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var ji=typeof setTimeout=="function"?setTimeout:void 0,Cd=typeof clearTimeout=="function"?clearTimeout:void 0,es=typeof Promise=="function"?Promise:void 0,_d=typeof queueMicrotask=="function"?queueMicrotask:typeof es<"u"?function(e){return es.resolve(null).then(e).catch(Pd)}:ji;function Pd(e){setTimeout(function(){throw e})}function ri(e,t){var n=t,r=0;do{var l=n.nextSibling;if(e.removeChild(n),l&&l.nodeType===8)if(n=l.data,n==="/$"){if(r===0){e.removeChild(l),Wn(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=l}while(n);Wn(t)}function st(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function ts(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var cn=Math.random().toString(36).slice(2),Fe="__reactFiber$"+cn,Yn="__reactProps$"+cn,Ke="__reactContainer$"+cn,Ui="__reactEvents$"+cn,zd="__reactListeners$"+cn,Ld="__reactHandles$"+cn;function St(e){var t=e[Fe];if(t)return t;for(var n=e.parentNode;n;){if(t=n[Ke]||n[Fe]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=ts(e);e!==null;){if(n=e[Fe])return n;e=ts(e)}return t}e=n,n=e.parentNode}return null}function nr(e){return e=e[Fe]||e[Ke],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Wt(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(y(33))}function yl(e){return e[Yn]||null}var Vi=[],Ht=-1;function ht(e){return{current:e}}function D(e){0>Ht||(e.current=Vi[Ht],Vi[Ht]=null,Ht--)}function M(e,t){Ht++,Vi[Ht]=e.current,e.current=t}var mt={},te=ht(mt),se=ht(!1),_t=mt;function nn(e,t){var n=e.type.contextTypes;if(!n)return mt;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var l={},i;for(i in n)l[i]=t[i];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=l),l}function ae(e){return e=e.childContextTypes,e!=null}function qr(){D(se),D(te)}function ns(e,t,n){if(te.current!==mt)throw Error(y(168));M(te,t),M(se,n)}function Ca(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var l in r)if(!(l in t))throw Error(y(108,vf(e)||"Unknown",l));return U({},n,r)}function br(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||mt,_t=te.current,M(te,e),M(se,se.current),!0}function rs(e,t,n){var r=e.stateNode;if(!r)throw Error(y(169));n?(e=Ca(e,t,_t),r.__reactInternalMemoizedMergedChildContext=e,D(se),D(te),M(te,e)):D(se),M(se,n)}var Be=null,gl=!1,li=!1;function _a(e){Be===null?Be=[e]:Be.push(e)}function Td(e){gl=!0,_a(e)}function yt(){if(!li&&Be!==null){li=!0;var e=0,t=T;try{var n=Be;for(T=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}Be=null,gl=!1}catch(l){throw Be!==null&&(Be=Be.slice(e+1)),Js(po,yt),l}finally{T=t,li=!1}}return null}var $t=[],Qt=0,el=null,tl=0,we=[],ke=0,Pt=null,We=1,He="";function wt(e,t){$t[Qt++]=tl,$t[Qt++]=el,el=e,tl=t}function Pa(e,t,n){we[ke++]=We,we[ke++]=He,we[ke++]=Pt,Pt=e;var r=We;e=He;var l=32-Te(r)-1;r&=~(1<<l),n+=1;var i=32-Te(t)+l;if(30<i){var o=l-l%5;i=(r&(1<<o)-1).toString(32),r>>=o,l-=o,We=1<<32-Te(t)+l|n<<l|r,He=i+e}else We=1<<i|n<<l|r,He=e}function Eo(e){e.return!==null&&(wt(e,1),Pa(e,1,0))}function No(e){for(;e===el;)el=$t[--Qt],$t[Qt]=null,tl=$t[--Qt],$t[Qt]=null;for(;e===Pt;)Pt=we[--ke],we[ke]=null,He=we[--ke],we[ke]=null,We=we[--ke],we[ke]=null}var pe=null,de=null,I=!1,Le=null;function za(e,t){var n=Se(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function ls(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,pe=e,de=st(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,pe=e,de=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=Pt!==null?{id:We,overflow:He}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=Se(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,pe=e,de=null,!0):!1;default:return!1}}function Ai(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Bi(e){if(I){var t=de;if(t){var n=t;if(!ls(e,t)){if(Ai(e))throw Error(y(418));t=st(n.nextSibling);var r=pe;t&&ls(e,t)?za(r,n):(e.flags=e.flags&-4097|2,I=!1,pe=e)}}else{if(Ai(e))throw Error(y(418));e.flags=e.flags&-4097|2,I=!1,pe=e}}}function is(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;pe=e}function zr(e){if(e!==pe)return!1;if(!I)return is(e),I=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!Fi(e.type,e.memoizedProps)),t&&(t=de)){if(Ai(e))throw La(),Error(y(418));for(;t;)za(e,t),t=st(t.nextSibling)}if(is(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(y(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){de=st(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}de=null}}else de=pe?st(e.stateNode.nextSibling):null;return!0}function La(){for(var e=de;e;)e=st(e.nextSibling)}function rn(){de=pe=null,I=!1}function xo(e){Le===null?Le=[e]:Le.push(e)}var Rd=Ge.ReactCurrentBatchConfig;function kn(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(y(309));var r=n.stateNode}if(!r)throw Error(y(147,e));var l=r,i=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===i?t.ref:(t=function(o){var u=l.refs;o===null?delete u[i]:u[i]=o},t._stringRef=i,t)}if(typeof e!="string")throw Error(y(284));if(!n._owner)throw Error(y(290,e))}return e}function Lr(e,t){throw e=Object.prototype.toString.call(t),Error(y(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function os(e){var t=e._init;return t(e._payload)}function Ta(e){function t(d,c){if(e){var p=d.deletions;p===null?(d.deletions=[c],d.flags|=16):p.push(c)}}function n(d,c){if(!e)return null;for(;c!==null;)t(d,c),c=c.sibling;return null}function r(d,c){for(d=new Map;c!==null;)c.key!==null?d.set(c.key,c):d.set(c.index,c),c=c.sibling;return d}function l(d,c){return d=dt(d,c),d.index=0,d.sibling=null,d}function i(d,c,p){return d.index=p,e?(p=d.alternate,p!==null?(p=p.index,p<c?(d.flags|=2,c):p):(d.flags|=2,c)):(d.flags|=1048576,c)}function o(d){return e&&d.alternate===null&&(d.flags|=2),d}function u(d,c,p,g){return c===null||c.tag!==6?(c=fi(p,d.mode,g),c.return=d,c):(c=l(c,p),c.return=d,c)}function a(d,c,p,g){var N=p.type;return N===Ut?h(d,c,p.props.children,g,p.key):c!==null&&(c.elementType===N||typeof N=="object"&&N!==null&&N.$$typeof===be&&os(N)===c.type)?(g=l(c,p.props),g.ref=kn(d,c,p),g.return=d,g):(g=Wr(p.type,p.key,p.props,null,d.mode,g),g.ref=kn(d,c,p),g.return=d,g)}function f(d,c,p,g){return c===null||c.tag!==4||c.stateNode.containerInfo!==p.containerInfo||c.stateNode.implementation!==p.implementation?(c=di(p,d.mode,g),c.return=d,c):(c=l(c,p.children||[]),c.return=d,c)}function h(d,c,p,g,N){return c===null||c.tag!==7?(c=Ct(p,d.mode,g,N),c.return=d,c):(c=l(c,p),c.return=d,c)}function m(d,c,p){if(typeof c=="string"&&c!==""||typeof c=="number")return c=fi(""+c,d.mode,p),c.return=d,c;if(typeof c=="object"&&c!==null){switch(c.$$typeof){case mr:return p=Wr(c.type,c.key,c.props,null,d.mode,p),p.ref=kn(d,null,c),p.return=d,p;case jt:return c=di(c,d.mode,p),c.return=d,c;case be:var g=c._init;return m(d,g(c._payload),p)}if(Cn(c)||hn(c))return c=Ct(c,d.mode,p,null),c.return=d,c;Lr(d,c)}return null}function v(d,c,p,g){var N=c!==null?c.key:null;if(typeof p=="string"&&p!==""||typeof p=="number")return N!==null?null:u(d,c,""+p,g);if(typeof p=="object"&&p!==null){switch(p.$$typeof){case mr:return p.key===N?a(d,c,p,g):null;case jt:return p.key===N?f(d,c,p,g):null;case be:return N=p._init,v(d,c,N(p._payload),g)}if(Cn(p)||hn(p))return N!==null?null:h(d,c,p,g,null);Lr(d,p)}return null}function w(d,c,p,g,N){if(typeof g=="string"&&g!==""||typeof g=="number")return d=d.get(p)||null,u(c,d,""+g,N);if(typeof g=="object"&&g!==null){switch(g.$$typeof){case mr:return d=d.get(g.key===null?p:g.key)||null,a(c,d,g,N);case jt:return d=d.get(g.key===null?p:g.key)||null,f(c,d,g,N);case be:var x=g._init;return w(d,c,p,x(g._payload),N)}if(Cn(g)||hn(g))return d=d.get(p)||null,h(c,d,g,N,null);Lr(c,g)}return null}function S(d,c,p,g){for(var N=null,x=null,C=c,_=c=0,Q=null;C!==null&&_<p.length;_++){C.index>_?(Q=C,C=null):Q=C.sibling;var L=v(d,C,p[_],g);if(L===null){C===null&&(C=Q);break}e&&C&&L.alternate===null&&t(d,C),c=i(L,c,_),x===null?N=L:x.sibling=L,x=L,C=Q}if(_===p.length)return n(d,C),I&&wt(d,_),N;if(C===null){for(;_<p.length;_++)C=m(d,p[_],g),C!==null&&(c=i(C,c,_),x===null?N=C:x.sibling=C,x=C);return I&&wt(d,_),N}for(C=r(d,C);_<p.length;_++)Q=w(C,d,_,p[_],g),Q!==null&&(e&&Q.alternate!==null&&C.delete(Q.key===null?_:Q.key),c=i(Q,c,_),x===null?N=Q:x.sibling=Q,x=Q);return e&&C.forEach(function(Ze){return t(d,Ze)}),I&&wt(d,_),N}function E(d,c,p,g){var N=hn(p);if(typeof N!="function")throw Error(y(150));if(p=N.call(p),p==null)throw Error(y(151));for(var x=N=null,C=c,_=c=0,Q=null,L=p.next();C!==null&&!L.done;_++,L=p.next()){C.index>_?(Q=C,C=null):Q=C.sibling;var Ze=v(d,C,L.value,g);if(Ze===null){C===null&&(C=Q);break}e&&C&&Ze.alternate===null&&t(d,C),c=i(Ze,c,_),x===null?N=Ze:x.sibling=Ze,x=Ze,C=Q}if(L.done)return n(d,C),I&&wt(d,_),N;if(C===null){for(;!L.done;_++,L=p.next())L=m(d,L.value,g),L!==null&&(c=i(L,c,_),x===null?N=L:x.sibling=L,x=L);return I&&wt(d,_),N}for(C=r(d,C);!L.done;_++,L=p.next())L=w(C,d,_,L.value,g),L!==null&&(e&&L.alternate!==null&&C.delete(L.key===null?_:L.key),c=i(L,c,_),x===null?N=L:x.sibling=L,x=L);return e&&C.forEach(function(Uc){return t(d,Uc)}),I&&wt(d,_),N}function A(d,c,p,g){if(typeof p=="object"&&p!==null&&p.type===Ut&&p.key===null&&(p=p.props.children),typeof p=="object"&&p!==null){switch(p.$$typeof){case mr:e:{for(var N=p.key,x=c;x!==null;){if(x.key===N){if(N=p.type,N===Ut){if(x.tag===7){n(d,x.sibling),c=l(x,p.props.children),c.return=d,d=c;break e}}else if(x.elementType===N||typeof N=="object"&&N!==null&&N.$$typeof===be&&os(N)===x.type){n(d,x.sibling),c=l(x,p.props),c.ref=kn(d,x,p),c.return=d,d=c;break e}n(d,x);break}else t(d,x);x=x.sibling}p.type===Ut?(c=Ct(p.props.children,d.mode,g,p.key),c.return=d,d=c):(g=Wr(p.type,p.key,p.props,null,d.mode,g),g.ref=kn(d,c,p),g.return=d,d=g)}return o(d);case jt:e:{for(x=p.key;c!==null;){if(c.key===x)if(c.tag===4&&c.stateNode.containerInfo===p.containerInfo&&c.stateNode.implementation===p.implementation){n(d,c.sibling),c=l(c,p.children||[]),c.return=d,d=c;break e}else{n(d,c);break}else t(d,c);c=c.sibling}c=di(p,d.mode,g),c.return=d,d=c}return o(d);case be:return x=p._init,A(d,c,x(p._payload),g)}if(Cn(p))return S(d,c,p,g);if(hn(p))return E(d,c,p,g);Lr(d,p)}return typeof p=="string"&&p!==""||typeof p=="number"?(p=""+p,c!==null&&c.tag===6?(n(d,c.sibling),c=l(c,p),c.return=d,d=c):(n(d,c),c=fi(p,d.mode,g),c.return=d,d=c),o(d)):n(d,c)}return A}var ln=Ta(!0),Ra=Ta(!1),nl=ht(null),rl=null,Kt=null,Co=null;function _o(){Co=Kt=rl=null}function Po(e){var t=nl.current;D(nl),e._currentValue=t}function Wi(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function bt(e,t){rl=e,Co=Kt=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(ue=!0),e.firstContext=null)}function Ne(e){var t=e._currentValue;if(Co!==e)if(e={context:e,memoizedValue:t,next:null},Kt===null){if(rl===null)throw Error(y(308));Kt=e,rl.dependencies={lanes:0,firstContext:e}}else Kt=Kt.next=e;return t}var Et=null;function zo(e){Et===null?Et=[e]:Et.push(e)}function Ma(e,t,n,r){var l=t.interleaved;return l===null?(n.next=n,zo(t)):(n.next=l.next,l.next=n),t.interleaved=n,Ye(e,r)}function Ye(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var et=!1;function Lo(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Oa(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function $e(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function at(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(z&2)!==0){var l=r.pending;return l===null?t.next=t:(t.next=l.next,l.next=t),r.pending=t,Ye(e,n)}return l=r.interleaved,l===null?(t.next=t,zo(r)):(t.next=l.next,l.next=t),r.interleaved=t,Ye(e,n)}function Fr(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,mo(e,n)}}function us(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var l=null,i=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};i===null?l=i=o:i=i.next=o,n=n.next}while(n!==null);i===null?l=i=t:i=i.next=t}else l=i=t;n={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:i,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function ll(e,t,n,r){var l=e.updateQueue;et=!1;var i=l.firstBaseUpdate,o=l.lastBaseUpdate,u=l.shared.pending;if(u!==null){l.shared.pending=null;var a=u,f=a.next;a.next=null,o===null?i=f:o.next=f,o=a;var h=e.alternate;h!==null&&(h=h.updateQueue,u=h.lastBaseUpdate,u!==o&&(u===null?h.firstBaseUpdate=f:u.next=f,h.lastBaseUpdate=a))}if(i!==null){var m=l.baseState;o=0,h=f=a=null,u=i;do{var v=u.lane,w=u.eventTime;if((r&v)===v){h!==null&&(h=h.next={eventTime:w,lane:0,tag:u.tag,payload:u.payload,callback:u.callback,next:null});e:{var S=e,E=u;switch(v=t,w=n,E.tag){case 1:if(S=E.payload,typeof S=="function"){m=S.call(w,m,v);break e}m=S;break e;case 3:S.flags=S.flags&-65537|128;case 0:if(S=E.payload,v=typeof S=="function"?S.call(w,m,v):S,v==null)break e;m=U({},m,v);break e;case 2:et=!0}}u.callback!==null&&u.lane!==0&&(e.flags|=64,v=l.effects,v===null?l.effects=[u]:v.push(u))}else w={eventTime:w,lane:v,tag:u.tag,payload:u.payload,callback:u.callback,next:null},h===null?(f=h=w,a=m):h=h.next=w,o|=v;if(u=u.next,u===null){if(u=l.shared.pending,u===null)break;v=u,u=v.next,v.next=null,l.lastBaseUpdate=v,l.shared.pending=null}}while(!0);if(h===null&&(a=m),l.baseState=a,l.firstBaseUpdate=f,l.lastBaseUpdate=h,t=l.shared.interleaved,t!==null){l=t;do o|=l.lane,l=l.next;while(l!==t)}else i===null&&(l.shared.lanes=0);Lt|=o,e.lanes=o,e.memoizedState=m}}function ss(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],l=r.callback;if(l!==null){if(r.callback=null,r=n,typeof l!="function")throw Error(y(191,l));l.call(r)}}}var rr={},Ue=ht(rr),Xn=ht(rr),Gn=ht(rr);function Nt(e){if(e===rr)throw Error(y(174));return e}function To(e,t){switch(M(Gn,t),M(Xn,e),M(Ue,rr),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:Ei(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=Ei(t,e)}D(Ue),M(Ue,t)}function on(){D(Ue),D(Xn),D(Gn)}function Da(e){Nt(Gn.current);var t=Nt(Ue.current),n=Ei(t,e.type);t!==n&&(M(Xn,e),M(Ue,n))}function Ro(e){Xn.current===e&&(D(Ue),D(Xn))}var F=ht(0);function il(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var ii=[];function Mo(){for(var e=0;e<ii.length;e++)ii[e]._workInProgressVersionPrimary=null;ii.length=0}var jr=Ge.ReactCurrentDispatcher,oi=Ge.ReactCurrentBatchConfig,zt=0,j=null,H=null,K=null,ol=!1,On=!1,Zn=0,Md=0;function q(){throw Error(y(321))}function Oo(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Me(e[n],t[n]))return!1;return!0}function Do(e,t,n,r,l,i){if(zt=i,j=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,jr.current=e===null||e.memoizedState===null?Fd:jd,e=n(r,l),On){i=0;do{if(On=!1,Zn=0,25<=i)throw Error(y(301));i+=1,K=H=null,t.updateQueue=null,jr.current=Ud,e=n(r,l)}while(On)}if(jr.current=ul,t=H!==null&&H.next!==null,zt=0,K=H=j=null,ol=!1,t)throw Error(y(300));return e}function Io(){var e=Zn!==0;return Zn=0,e}function Ie(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return K===null?j.memoizedState=K=e:K=K.next=e,K}function xe(){if(H===null){var e=j.alternate;e=e!==null?e.memoizedState:null}else e=H.next;var t=K===null?j.memoizedState:K.next;if(t!==null)K=t,H=e;else{if(e===null)throw Error(y(310));H=e,e={memoizedState:H.memoizedState,baseState:H.baseState,baseQueue:H.baseQueue,queue:H.queue,next:null},K===null?j.memoizedState=K=e:K=K.next=e}return K}function Jn(e,t){return typeof t=="function"?t(e):t}function ui(e){var t=xe(),n=t.queue;if(n===null)throw Error(y(311));n.lastRenderedReducer=e;var r=H,l=r.baseQueue,i=n.pending;if(i!==null){if(l!==null){var o=l.next;l.next=i.next,i.next=o}r.baseQueue=l=i,n.pending=null}if(l!==null){i=l.next,r=r.baseState;var u=o=null,a=null,f=i;do{var h=f.lane;if((zt&h)===h)a!==null&&(a=a.next={lane:0,action:f.action,hasEagerState:f.hasEagerState,eagerState:f.eagerState,next:null}),r=f.hasEagerState?f.eagerState:e(r,f.action);else{var m={lane:h,action:f.action,hasEagerState:f.hasEagerState,eagerState:f.eagerState,next:null};a===null?(u=a=m,o=r):a=a.next=m,j.lanes|=h,Lt|=h}f=f.next}while(f!==null&&f!==i);a===null?o=r:a.next=u,Me(r,t.memoizedState)||(ue=!0),t.memoizedState=r,t.baseState=o,t.baseQueue=a,n.lastRenderedState=r}if(e=n.interleaved,e!==null){l=e;do i=l.lane,j.lanes|=i,Lt|=i,l=l.next;while(l!==e)}else l===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function si(e){var t=xe(),n=t.queue;if(n===null)throw Error(y(311));n.lastRenderedReducer=e;var r=n.dispatch,l=n.pending,i=t.memoizedState;if(l!==null){n.pending=null;var o=l=l.next;do i=e(i,o.action),o=o.next;while(o!==l);Me(i,t.memoizedState)||(ue=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),n.lastRenderedState=i}return[i,r]}function Ia(){}function Fa(e,t){var n=j,r=xe(),l=t(),i=!Me(r.memoizedState,l);if(i&&(r.memoizedState=l,ue=!0),r=r.queue,Fo(Va.bind(null,n,r,e),[e]),r.getSnapshot!==t||i||K!==null&&K.memoizedState.tag&1){if(n.flags|=2048,qn(9,Ua.bind(null,n,r,l,t),void 0,null),Y===null)throw Error(y(349));(zt&30)!==0||ja(n,t,l)}return l}function ja(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=j.updateQueue,t===null?(t={lastEffect:null,stores:null},j.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Ua(e,t,n,r){t.value=n,t.getSnapshot=r,Aa(t)&&Ba(e)}function Va(e,t,n){return n(function(){Aa(t)&&Ba(e)})}function Aa(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Me(e,n)}catch{return!0}}function Ba(e){var t=Ye(e,1);t!==null&&Re(t,e,1,-1)}function as(e){var t=Ie();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Jn,lastRenderedState:e},t.queue=e,e=e.dispatch=Id.bind(null,j,e),[t.memoizedState,e]}function qn(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=j.updateQueue,t===null?(t={lastEffect:null,stores:null},j.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function Wa(){return xe().memoizedState}function Ur(e,t,n,r){var l=Ie();j.flags|=e,l.memoizedState=qn(1|t,n,void 0,r===void 0?null:r)}function wl(e,t,n,r){var l=xe();r=r===void 0?null:r;var i=void 0;if(H!==null){var o=H.memoizedState;if(i=o.destroy,r!==null&&Oo(r,o.deps)){l.memoizedState=qn(t,n,i,r);return}}j.flags|=e,l.memoizedState=qn(1|t,n,i,r)}function cs(e,t){return Ur(8390656,8,e,t)}function Fo(e,t){return wl(2048,8,e,t)}function Ha(e,t){return wl(4,2,e,t)}function $a(e,t){return wl(4,4,e,t)}function Qa(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Ka(e,t,n){return n=n!=null?n.concat([e]):null,wl(4,4,Qa.bind(null,t,e),n)}function jo(){}function Ya(e,t){var n=xe();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Oo(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Xa(e,t){var n=xe();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Oo(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function Ga(e,t,n){return(zt&21)===0?(e.baseState&&(e.baseState=!1,ue=!0),e.memoizedState=n):(Me(n,t)||(n=ea(),j.lanes|=n,Lt|=n,e.baseState=!0),t)}function Od(e,t){var n=T;T=n!==0&&4>n?n:4,e(!0);var r=oi.transition;oi.transition={};try{e(!1),t()}finally{T=n,oi.transition=r}}function Za(){return xe().memoizedState}function Dd(e,t,n){var r=ft(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},Ja(e))qa(t,n);else if(n=Ma(e,t,n,r),n!==null){var l=le();Re(n,e,r,l),ba(n,t,r)}}function Id(e,t,n){var r=ft(e),l={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(Ja(e))qa(t,l);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var o=t.lastRenderedState,u=i(o,n);if(l.hasEagerState=!0,l.eagerState=u,Me(u,o)){var a=t.interleaved;a===null?(l.next=l,zo(t)):(l.next=a.next,a.next=l),t.interleaved=l;return}}catch{}finally{}n=Ma(e,t,l,r),n!==null&&(l=le(),Re(n,e,r,l),ba(n,t,r))}}function Ja(e){var t=e.alternate;return e===j||t!==null&&t===j}function qa(e,t){On=ol=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function ba(e,t,n){if((n&4194240)!==0){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,mo(e,n)}}var ul={readContext:Ne,useCallback:q,useContext:q,useEffect:q,useImperativeHandle:q,useInsertionEffect:q,useLayoutEffect:q,useMemo:q,useReducer:q,useRef:q,useState:q,useDebugValue:q,useDeferredValue:q,useTransition:q,useMutableSource:q,useSyncExternalStore:q,useId:q,unstable_isNewReconciler:!1},Fd={readContext:Ne,useCallback:function(e,t){return Ie().memoizedState=[e,t===void 0?null:t],e},useContext:Ne,useEffect:cs,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,Ur(4194308,4,Qa.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Ur(4194308,4,e,t)},useInsertionEffect:function(e,t){return Ur(4,2,e,t)},useMemo:function(e,t){var n=Ie();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=Ie();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=Dd.bind(null,j,e),[r.memoizedState,e]},useRef:function(e){var t=Ie();return e={current:e},t.memoizedState=e},useState:as,useDebugValue:jo,useDeferredValue:function(e){return Ie().memoizedState=e},useTransition:function(){var e=as(!1),t=e[0];return e=Od.bind(null,e[1]),Ie().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=j,l=Ie();if(I){if(n===void 0)throw Error(y(407));n=n()}else{if(n=t(),Y===null)throw Error(y(349));(zt&30)!==0||ja(r,t,n)}l.memoizedState=n;var i={value:n,getSnapshot:t};return l.queue=i,cs(Va.bind(null,r,i,e),[e]),r.flags|=2048,qn(9,Ua.bind(null,r,i,n,t),void 0,null),n},useId:function(){var e=Ie(),t=Y.identifierPrefix;if(I){var n=He,r=We;n=(r&~(1<<32-Te(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=Zn++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=Md++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},jd={readContext:Ne,useCallback:Ya,useContext:Ne,useEffect:Fo,useImperativeHandle:Ka,useInsertionEffect:Ha,useLayoutEffect:$a,useMemo:Xa,useReducer:ui,useRef:Wa,useState:function(){return ui(Jn)},useDebugValue:jo,useDeferredValue:function(e){var t=xe();return Ga(t,H.memoizedState,e)},useTransition:function(){var e=ui(Jn)[0],t=xe().memoizedState;return[e,t]},useMutableSource:Ia,useSyncExternalStore:Fa,useId:Za,unstable_isNewReconciler:!1},Ud={readContext:Ne,useCallback:Ya,useContext:Ne,useEffect:Fo,useImperativeHandle:Ka,useInsertionEffect:Ha,useLayoutEffect:$a,useMemo:Xa,useReducer:si,useRef:Wa,useState:function(){return si(Jn)},useDebugValue:jo,useDeferredValue:function(e){var t=xe();return H===null?t.memoizedState=e:Ga(t,H.memoizedState,e)},useTransition:function(){var e=si(Jn)[0],t=xe().memoizedState;return[e,t]},useMutableSource:Ia,useSyncExternalStore:Fa,useId:Za,unstable_isNewReconciler:!1};function Pe(e,t){if(e&&e.defaultProps){t=U({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function Hi(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:U({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var kl={isMounted:function(e){return(e=e._reactInternals)?Mt(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=le(),l=ft(e),i=$e(r,l);i.payload=t,n!=null&&(i.callback=n),t=at(e,i,l),t!==null&&(Re(t,e,l,r),Fr(t,e,l))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=le(),l=ft(e),i=$e(r,l);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=at(e,i,l),t!==null&&(Re(t,e,l,r),Fr(t,e,l))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=le(),r=ft(e),l=$e(n,r);l.tag=2,t!=null&&(l.callback=t),t=at(e,l,r),t!==null&&(Re(t,e,r,n),Fr(t,e,r))}};function fs(e,t,n,r,l,i,o){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,i,o):t.prototype&&t.prototype.isPureReactComponent?!$n(n,r)||!$n(l,i):!0}function ec(e,t,n){var r=!1,l=mt,i=t.contextType;return typeof i=="object"&&i!==null?i=Ne(i):(l=ae(t)?_t:te.current,r=t.contextTypes,i=(r=r!=null)?nn(e,l):mt),t=new t(n,i),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=kl,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=l,e.__reactInternalMemoizedMaskedChildContext=i),t}function ds(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&kl.enqueueReplaceState(t,t.state,null)}function $i(e,t,n,r){var l=e.stateNode;l.props=n,l.state=e.memoizedState,l.refs={},Lo(e);var i=t.contextType;typeof i=="object"&&i!==null?l.context=Ne(i):(i=ae(t)?_t:te.current,l.context=nn(e,i)),l.state=e.memoizedState,i=t.getDerivedStateFromProps,typeof i=="function"&&(Hi(e,t,i,n),l.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof l.getSnapshotBeforeUpdate=="function"||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(t=l.state,typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount(),t!==l.state&&kl.enqueueReplaceState(l,l.state,null),ll(e,n,l,r),l.state=e.memoizedState),typeof l.componentDidMount=="function"&&(e.flags|=4194308)}function un(e,t){try{var n="",r=t;do n+=mf(r),r=r.return;while(r);var l=n}catch(i){l=`
Error generating stack: `+i.message+`
`+i.stack}return{value:e,source:t,stack:l,digest:null}}function ai(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function Qi(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var Vd=typeof WeakMap=="function"?WeakMap:Map;function tc(e,t,n){n=$e(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){al||(al=!0,to=r),Qi(e,t)},n}function nc(e,t,n){n=$e(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var l=t.value;n.payload=function(){return r(l)},n.callback=function(){Qi(e,t)}}var i=e.stateNode;return i!==null&&typeof i.componentDidCatch=="function"&&(n.callback=function(){Qi(e,t),typeof r!="function"&&(ct===null?ct=new Set([this]):ct.add(this));var o=t.stack;this.componentDidCatch(t.value,{componentStack:o!==null?o:""})}),n}function ps(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new Vd;var l=new Set;r.set(t,l)}else l=r.get(t),l===void 0&&(l=new Set,r.set(t,l));l.has(n)||(l.add(n),e=bd.bind(null,e,t,n),t.then(e,e))}function ms(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function vs(e,t,n,r,l){return(e.mode&1)===0?(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=$e(-1,1),t.tag=2,at(n,t,1))),n.lanes|=1),e):(e.flags|=65536,e.lanes=l,e)}var Ad=Ge.ReactCurrentOwner,ue=!1;function re(e,t,n,r){t.child=e===null?Ra(t,null,n,r):ln(t,e.child,n,r)}function hs(e,t,n,r,l){n=n.render;var i=t.ref;return bt(t,l),r=Do(e,t,n,r,i,l),n=Io(),e!==null&&!ue?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~l,Xe(e,t,l)):(I&&n&&Eo(t),t.flags|=1,re(e,t,r,l),t.child)}function ys(e,t,n,r,l){if(e===null){var i=n.type;return typeof i=="function"&&!Qo(i)&&i.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=i,rc(e,t,i,r,l)):(e=Wr(n.type,null,r,t,t.mode,l),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,(e.lanes&l)===0){var o=i.memoizedProps;if(n=n.compare,n=n!==null?n:$n,n(o,r)&&e.ref===t.ref)return Xe(e,t,l)}return t.flags|=1,e=dt(i,r),e.ref=t.ref,e.return=t,t.child=e}function rc(e,t,n,r,l){if(e!==null){var i=e.memoizedProps;if($n(i,r)&&e.ref===t.ref)if(ue=!1,t.pendingProps=r=i,(e.lanes&l)!==0)(e.flags&131072)!==0&&(ue=!0);else return t.lanes=e.lanes,Xe(e,t,l)}return Ki(e,t,n,r,l)}function lc(e,t,n){var r=t.pendingProps,l=r.children,i=e!==null?e.memoizedState:null;if(r.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},M(Xt,fe),fe|=n;else{if((n&1073741824)===0)return e=i!==null?i.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,M(Xt,fe),fe|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=i!==null?i.baseLanes:n,M(Xt,fe),fe|=r}else i!==null?(r=i.baseLanes|n,t.memoizedState=null):r=n,M(Xt,fe),fe|=r;return re(e,t,l,n),t.child}function ic(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function Ki(e,t,n,r,l){var i=ae(n)?_t:te.current;return i=nn(t,i),bt(t,l),n=Do(e,t,n,r,i,l),r=Io(),e!==null&&!ue?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~l,Xe(e,t,l)):(I&&r&&Eo(t),t.flags|=1,re(e,t,n,l),t.child)}function gs(e,t,n,r,l){if(ae(n)){var i=!0;br(t)}else i=!1;if(bt(t,l),t.stateNode===null)Vr(e,t),ec(t,n,r),$i(t,n,r,l),r=!0;else if(e===null){var o=t.stateNode,u=t.memoizedProps;o.props=u;var a=o.context,f=n.contextType;typeof f=="object"&&f!==null?f=Ne(f):(f=ae(n)?_t:te.current,f=nn(t,f));var h=n.getDerivedStateFromProps,m=typeof h=="function"||typeof o.getSnapshotBeforeUpdate=="function";m||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(u!==r||a!==f)&&ds(t,o,r,f),et=!1;var v=t.memoizedState;o.state=v,ll(t,r,o,l),a=t.memoizedState,u!==r||v!==a||se.current||et?(typeof h=="function"&&(Hi(t,n,h,r),a=t.memoizedState),(u=et||fs(t,n,u,r,v,a,f))?(m||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(t.flags|=4194308)):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=a),o.props=r,o.state=a,o.context=f,r=u):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{o=t.stateNode,Oa(e,t),u=t.memoizedProps,f=t.type===t.elementType?u:Pe(t.type,u),o.props=f,m=t.pendingProps,v=o.context,a=n.contextType,typeof a=="object"&&a!==null?a=Ne(a):(a=ae(n)?_t:te.current,a=nn(t,a));var w=n.getDerivedStateFromProps;(h=typeof w=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(u!==m||v!==a)&&ds(t,o,r,a),et=!1,v=t.memoizedState,o.state=v,ll(t,r,o,l);var S=t.memoizedState;u!==m||v!==S||se.current||et?(typeof w=="function"&&(Hi(t,n,w,r),S=t.memoizedState),(f=et||fs(t,n,f,r,v,S,a)||!1)?(h||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(r,S,a),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(r,S,a)),typeof o.componentDidUpdate=="function"&&(t.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof o.componentDidUpdate!="function"||u===e.memoizedProps&&v===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&v===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=S),o.props=r,o.state=S,o.context=a,r=f):(typeof o.componentDidUpdate!="function"||u===e.memoizedProps&&v===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&v===e.memoizedState||(t.flags|=1024),r=!1)}return Yi(e,t,n,r,i,l)}function Yi(e,t,n,r,l,i){ic(e,t);var o=(t.flags&128)!==0;if(!r&&!o)return l&&rs(t,n,!1),Xe(e,t,i);r=t.stateNode,Ad.current=t;var u=o&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&o?(t.child=ln(t,e.child,null,i),t.child=ln(t,null,u,i)):re(e,t,u,i),t.memoizedState=r.state,l&&rs(t,n,!0),t.child}function oc(e){var t=e.stateNode;t.pendingContext?ns(e,t.pendingContext,t.pendingContext!==t.context):t.context&&ns(e,t.context,!1),To(e,t.containerInfo)}function ws(e,t,n,r,l){return rn(),xo(l),t.flags|=256,re(e,t,n,r),t.child}var Xi={dehydrated:null,treeContext:null,retryLane:0};function Gi(e){return{baseLanes:e,cachePool:null,transitions:null}}function uc(e,t,n){var r=t.pendingProps,l=F.current,i=!1,o=(t.flags&128)!==0,u;if((u=o)||(u=e!==null&&e.memoizedState===null?!1:(l&2)!==0),u?(i=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(l|=1),M(F,l&1),e===null)return Bi(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((t.mode&1)===0?t.lanes=1:e.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(o=r.children,e=r.fallback,i?(r=t.mode,i=t.child,o={mode:"hidden",children:o},(r&1)===0&&i!==null?(i.childLanes=0,i.pendingProps=o):i=Nl(o,r,0,null),e=Ct(e,r,n,null),i.return=t,e.return=t,i.sibling=e,t.child=i,t.child.memoizedState=Gi(n),t.memoizedState=Xi,e):Uo(t,o));if(l=e.memoizedState,l!==null&&(u=l.dehydrated,u!==null))return Bd(e,t,o,r,u,l,n);if(i){i=r.fallback,o=t.mode,l=e.child,u=l.sibling;var a={mode:"hidden",children:r.children};return(o&1)===0&&t.child!==l?(r=t.child,r.childLanes=0,r.pendingProps=a,t.deletions=null):(r=dt(l,a),r.subtreeFlags=l.subtreeFlags&14680064),u!==null?i=dt(u,i):(i=Ct(i,o,n,null),i.flags|=2),i.return=t,r.return=t,r.sibling=i,t.child=r,r=i,i=t.child,o=e.child.memoizedState,o=o===null?Gi(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},i.memoizedState=o,i.childLanes=e.childLanes&~n,t.memoizedState=Xi,r}return i=e.child,e=i.sibling,r=dt(i,{mode:"visible",children:r.children}),(t.mode&1)===0&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function Uo(e,t){return t=Nl({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function Tr(e,t,n,r){return r!==null&&xo(r),ln(t,e.child,null,n),e=Uo(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Bd(e,t,n,r,l,i,o){if(n)return t.flags&256?(t.flags&=-257,r=ai(Error(y(422))),Tr(e,t,o,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(i=r.fallback,l=t.mode,r=Nl({mode:"visible",children:r.children},l,0,null),i=Ct(i,l,o,null),i.flags|=2,r.return=t,i.return=t,r.sibling=i,t.child=r,(t.mode&1)!==0&&ln(t,e.child,null,o),t.child.memoizedState=Gi(o),t.memoizedState=Xi,i);if((t.mode&1)===0)return Tr(e,t,o,null);if(l.data==="$!"){if(r=l.nextSibling&&l.nextSibling.dataset,r)var u=r.dgst;return r=u,i=Error(y(419)),r=ai(i,r,void 0),Tr(e,t,o,r)}if(u=(o&e.childLanes)!==0,ue||u){if(r=Y,r!==null){switch(o&-o){case 4:l=2;break;case 16:l=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:l=32;break;case 536870912:l=268435456;break;default:l=0}l=(l&(r.suspendedLanes|o))!==0?0:l,l!==0&&l!==i.retryLane&&(i.retryLane=l,Ye(e,l),Re(r,e,l,-1))}return $o(),r=ai(Error(y(421))),Tr(e,t,o,r)}return l.data==="$?"?(t.flags|=128,t.child=e.child,t=ep.bind(null,e),l._reactRetry=t,null):(e=i.treeContext,de=st(l.nextSibling),pe=t,I=!0,Le=null,e!==null&&(we[ke++]=We,we[ke++]=He,we[ke++]=Pt,We=e.id,He=e.overflow,Pt=t),t=Uo(t,r.children),t.flags|=4096,t)}function ks(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Wi(e.return,t,n)}function ci(e,t,n,r,l){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:l}:(i.isBackwards=t,i.rendering=null,i.renderingStartTime=0,i.last=r,i.tail=n,i.tailMode=l)}function sc(e,t,n){var r=t.pendingProps,l=r.revealOrder,i=r.tail;if(re(e,t,r.children,n),r=F.current,(r&2)!==0)r=r&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&ks(e,n,t);else if(e.tag===19)ks(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(M(F,r),(t.mode&1)===0)t.memoizedState=null;else switch(l){case"forwards":for(n=t.child,l=null;n!==null;)e=n.alternate,e!==null&&il(e)===null&&(l=n),n=n.sibling;n=l,n===null?(l=t.child,t.child=null):(l=n.sibling,n.sibling=null),ci(t,!1,l,n,i);break;case"backwards":for(n=null,l=t.child,t.child=null;l!==null;){if(e=l.alternate,e!==null&&il(e)===null){t.child=l;break}e=l.sibling,l.sibling=n,n=l,l=e}ci(t,!0,n,null,i);break;case"together":ci(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Vr(e,t){(t.mode&1)===0&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function Xe(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Lt|=t.lanes,(n&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(y(153));if(t.child!==null){for(e=t.child,n=dt(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=dt(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Wd(e,t,n){switch(t.tag){case 3:oc(t),rn();break;case 5:Da(t);break;case 1:ae(t.type)&&br(t);break;case 4:To(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,l=t.memoizedProps.value;M(nl,r._currentValue),r._currentValue=l;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(M(F,F.current&1),t.flags|=128,null):(n&t.child.childLanes)!==0?uc(e,t,n):(M(F,F.current&1),e=Xe(e,t,n),e!==null?e.sibling:null);M(F,F.current&1);break;case 19:if(r=(n&t.childLanes)!==0,(e.flags&128)!==0){if(r)return sc(e,t,n);t.flags|=128}if(l=t.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),M(F,F.current),r)break;return null;case 22:case 23:return t.lanes=0,lc(e,t,n)}return Xe(e,t,n)}var ac,Zi,cc,fc;ac=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Zi=function(){};cc=function(e,t,n,r){var l=e.memoizedProps;if(l!==r){e=t.stateNode,Nt(Ue.current);var i=null;switch(n){case"input":l=gi(e,l),r=gi(e,r),i=[];break;case"select":l=U({},l,{value:void 0}),r=U({},r,{value:void 0}),i=[];break;case"textarea":l=Si(e,l),r=Si(e,r),i=[];break;default:typeof l.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=Jr)}Ni(n,r);var o;n=null;for(f in l)if(!r.hasOwnProperty(f)&&l.hasOwnProperty(f)&&l[f]!=null)if(f==="style"){var u=l[f];for(o in u)u.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else f!=="dangerouslySetInnerHTML"&&f!=="children"&&f!=="suppressContentEditableWarning"&&f!=="suppressHydrationWarning"&&f!=="autoFocus"&&(jn.hasOwnProperty(f)?i||(i=[]):(i=i||[]).push(f,null));for(f in r){var a=r[f];if(u=l?.[f],r.hasOwnProperty(f)&&a!==u&&(a!=null||u!=null))if(f==="style")if(u){for(o in u)!u.hasOwnProperty(o)||a&&a.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in a)a.hasOwnProperty(o)&&u[o]!==a[o]&&(n||(n={}),n[o]=a[o])}else n||(i||(i=[]),i.push(f,n)),n=a;else f==="dangerouslySetInnerHTML"?(a=a?a.__html:void 0,u=u?u.__html:void 0,a!=null&&u!==a&&(i=i||[]).push(f,a)):f==="children"?typeof a!="string"&&typeof a!="number"||(i=i||[]).push(f,""+a):f!=="suppressContentEditableWarning"&&f!=="suppressHydrationWarning"&&(jn.hasOwnProperty(f)?(a!=null&&f==="onScroll"&&O("scroll",e),i||u===a||(i=[])):(i=i||[]).push(f,a))}n&&(i=i||[]).push("style",n);var f=i;(t.updateQueue=f)&&(t.flags|=4)}};fc=function(e,t,n,r){n!==r&&(t.flags|=4)};function Sn(e,t){if(!I)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function b(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var l=e.child;l!==null;)n|=l.lanes|l.childLanes,r|=l.subtreeFlags&14680064,r|=l.flags&14680064,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)n|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function Hd(e,t,n){var r=t.pendingProps;switch(No(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return b(t),null;case 1:return ae(t.type)&&qr(),b(t),null;case 3:return r=t.stateNode,on(),D(se),D(te),Mo(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(zr(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Le!==null&&(lo(Le),Le=null))),Zi(e,t),b(t),null;case 5:Ro(t);var l=Nt(Gn.current);if(n=t.type,e!==null&&t.stateNode!=null)cc(e,t,n,r,l),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(y(166));return b(t),null}if(e=Nt(Ue.current),zr(t)){r=t.stateNode,n=t.type;var i=t.memoizedProps;switch(r[Fe]=t,r[Yn]=i,e=(t.mode&1)!==0,n){case"dialog":O("cancel",r),O("close",r);break;case"iframe":case"object":case"embed":O("load",r);break;case"video":case"audio":for(l=0;l<Pn.length;l++)O(Pn[l],r);break;case"source":O("error",r);break;case"img":case"image":case"link":O("error",r),O("load",r);break;case"details":O("toggle",r);break;case"input":zu(r,i),O("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!i.multiple},O("invalid",r);break;case"textarea":Tu(r,i),O("invalid",r)}Ni(n,i),l=null;for(var o in i)if(i.hasOwnProperty(o)){var u=i[o];o==="children"?typeof u=="string"?r.textContent!==u&&(i.suppressHydrationWarning!==!0&&Pr(r.textContent,u,e),l=["children",u]):typeof u=="number"&&r.textContent!==""+u&&(i.suppressHydrationWarning!==!0&&Pr(r.textContent,u,e),l=["children",""+u]):jn.hasOwnProperty(o)&&u!=null&&o==="onScroll"&&O("scroll",r)}switch(n){case"input":vr(r),Lu(r,i,!0);break;case"textarea":vr(r),Ru(r);break;case"select":case"option":break;default:typeof i.onClick=="function"&&(r.onclick=Jr)}r=l,t.updateQueue=r,r!==null&&(t.flags|=4)}else{o=l.nodeType===9?l:l.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Vs(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=o.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=o.createElement(n,{is:r.is}):(e=o.createElement(n),n==="select"&&(o=e,r.multiple?o.multiple=!0:r.size&&(o.size=r.size))):e=o.createElementNS(e,n),e[Fe]=t,e[Yn]=r,ac(e,t,!1,!1),t.stateNode=e;e:{switch(o=xi(n,r),n){case"dialog":O("cancel",e),O("close",e),l=r;break;case"iframe":case"object":case"embed":O("load",e),l=r;break;case"video":case"audio":for(l=0;l<Pn.length;l++)O(Pn[l],e);l=r;break;case"source":O("error",e),l=r;break;case"img":case"image":case"link":O("error",e),O("load",e),l=r;break;case"details":O("toggle",e),l=r;break;case"input":zu(e,r),l=gi(e,r),O("invalid",e);break;case"option":l=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},l=U({},r,{value:void 0}),O("invalid",e);break;case"textarea":Tu(e,r),l=Si(e,r),O("invalid",e);break;default:l=r}Ni(n,l),u=l;for(i in u)if(u.hasOwnProperty(i)){var a=u[i];i==="style"?Ws(e,a):i==="dangerouslySetInnerHTML"?(a=a?a.__html:void 0,a!=null&&As(e,a)):i==="children"?typeof a=="string"?(n!=="textarea"||a!=="")&&Un(e,a):typeof a=="number"&&Un(e,""+a):i!=="suppressContentEditableWarning"&&i!=="suppressHydrationWarning"&&i!=="autoFocus"&&(jn.hasOwnProperty(i)?a!=null&&i==="onScroll"&&O("scroll",e):a!=null&&uo(e,i,a,o))}switch(n){case"input":vr(e),Lu(e,r,!1);break;case"textarea":vr(e),Ru(e);break;case"option":r.value!=null&&e.setAttribute("value",""+pt(r.value));break;case"select":e.multiple=!!r.multiple,i=r.value,i!=null?Gt(e,!!r.multiple,i,!1):r.defaultValue!=null&&Gt(e,!!r.multiple,r.defaultValue,!0);break;default:typeof l.onClick=="function"&&(e.onclick=Jr)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return b(t),null;case 6:if(e&&t.stateNode!=null)fc(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(y(166));if(n=Nt(Gn.current),Nt(Ue.current),zr(t)){if(r=t.stateNode,n=t.memoizedProps,r[Fe]=t,(i=r.nodeValue!==n)&&(e=pe,e!==null))switch(e.tag){case 3:Pr(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Pr(r.nodeValue,n,(e.mode&1)!==0)}i&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[Fe]=t,t.stateNode=r}return b(t),null;case 13:if(D(F),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(I&&de!==null&&(t.mode&1)!==0&&(t.flags&128)===0)La(),rn(),t.flags|=98560,i=!1;else if(i=zr(t),r!==null&&r.dehydrated!==null){if(e===null){if(!i)throw Error(y(318));if(i=t.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(y(317));i[Fe]=t}else rn(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;b(t),i=!1}else Le!==null&&(lo(Le),Le=null),i=!0;if(!i)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,(t.mode&1)!==0&&(e===null||(F.current&1)!==0?$===0&&($=3):$o())),t.updateQueue!==null&&(t.flags|=4),b(t),null);case 4:return on(),Zi(e,t),e===null&&Qn(t.stateNode.containerInfo),b(t),null;case 10:return Po(t.type._context),b(t),null;case 17:return ae(t.type)&&qr(),b(t),null;case 19:if(D(F),i=t.memoizedState,i===null)return b(t),null;if(r=(t.flags&128)!==0,o=i.rendering,o===null)if(r)Sn(i,!1);else{if($!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(o=il(e),o!==null){for(t.flags|=128,Sn(i,!1),r=o.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)i=n,e=r,i.flags&=14680066,o=i.alternate,o===null?(i.childLanes=0,i.lanes=e,i.child=null,i.subtreeFlags=0,i.memoizedProps=null,i.memoizedState=null,i.updateQueue=null,i.dependencies=null,i.stateNode=null):(i.childLanes=o.childLanes,i.lanes=o.lanes,i.child=o.child,i.subtreeFlags=0,i.deletions=null,i.memoizedProps=o.memoizedProps,i.memoizedState=o.memoizedState,i.updateQueue=o.updateQueue,i.type=o.type,e=o.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return M(F,F.current&1|2),t.child}e=e.sibling}i.tail!==null&&B()>sn&&(t.flags|=128,r=!0,Sn(i,!1),t.lanes=4194304)}else{if(!r)if(e=il(o),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),Sn(i,!0),i.tail===null&&i.tailMode==="hidden"&&!o.alternate&&!I)return b(t),null}else 2*B()-i.renderingStartTime>sn&&n!==1073741824&&(t.flags|=128,r=!0,Sn(i,!1),t.lanes=4194304);i.isBackwards?(o.sibling=t.child,t.child=o):(n=i.last,n!==null?n.sibling=o:t.child=o,i.last=o)}return i.tail!==null?(t=i.tail,i.rendering=t,i.tail=t.sibling,i.renderingStartTime=B(),t.sibling=null,n=F.current,M(F,r?n&1|2:n&1),t):(b(t),null);case 22:case 23:return Ho(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&(t.mode&1)!==0?(fe&1073741824)!==0&&(b(t),t.subtreeFlags&6&&(t.flags|=8192)):b(t),null;case 24:return null;case 25:return null}throw Error(y(156,t.tag))}function $d(e,t){switch(No(t),t.tag){case 1:return ae(t.type)&&qr(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return on(),D(se),D(te),Mo(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 5:return Ro(t),null;case 13:if(D(F),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(y(340));rn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return D(F),null;case 4:return on(),null;case 10:return Po(t.type._context),null;case 22:case 23:return Ho(),null;case 24:return null;default:return null}}var Rr=!1,ee=!1,Qd=typeof WeakSet=="function"?WeakSet:Set,k=null;function Yt(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){V(e,t,r)}else n.current=null}function Ji(e,t,n){try{n()}catch(r){V(e,t,r)}}var Ss=!1;function Kd(e,t){if(Di=Xr,e=ha(),So(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var l=r.anchorOffset,i=r.focusNode;r=r.focusOffset;try{n.nodeType,i.nodeType}catch{n=null;break e}var o=0,u=-1,a=-1,f=0,h=0,m=e,v=null;t:for(;;){for(var w;m!==n||l!==0&&m.nodeType!==3||(u=o+l),m!==i||r!==0&&m.nodeType!==3||(a=o+r),m.nodeType===3&&(o+=m.nodeValue.length),(w=m.firstChild)!==null;)v=m,m=w;for(;;){if(m===e)break t;if(v===n&&++f===l&&(u=o),v===i&&++h===r&&(a=o),(w=m.nextSibling)!==null)break;m=v,v=m.parentNode}m=w}n=u===-1||a===-1?null:{start:u,end:a}}else n=null}n=n||{start:0,end:0}}else n=null;for(Ii={focusedElem:e,selectionRange:n},Xr=!1,k=t;k!==null;)if(t=k,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,k=e;else for(;k!==null;){t=k;try{var S=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if(S!==null){var E=S.memoizedProps,A=S.memoizedState,d=t.stateNode,c=d.getSnapshotBeforeUpdate(t.elementType===t.type?E:Pe(t.type,E),A);d.__reactInternalSnapshotBeforeUpdate=c}break;case 3:var p=t.stateNode.containerInfo;p.nodeType===1?p.textContent="":p.nodeType===9&&p.documentElement&&p.removeChild(p.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(y(163))}}catch(g){V(t,t.return,g)}if(e=t.sibling,e!==null){e.return=t.return,k=e;break}k=t.return}return S=Ss,Ss=!1,S}function Dn(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var l=r=r.next;do{if((l.tag&e)===e){var i=l.destroy;l.destroy=void 0,i!==void 0&&Ji(t,n,i)}l=l.next}while(l!==r)}}function Sl(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function qi(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function dc(e){var t=e.alternate;t!==null&&(e.alternate=null,dc(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Fe],delete t[Yn],delete t[Ui],delete t[zd],delete t[Ld])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function pc(e){return e.tag===5||e.tag===3||e.tag===4}function Es(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||pc(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function bi(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Jr));else if(r!==4&&(e=e.child,e!==null))for(bi(e,t,n),e=e.sibling;e!==null;)bi(e,t,n),e=e.sibling}function eo(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(eo(e,t,n),e=e.sibling;e!==null;)eo(e,t,n),e=e.sibling}var X=null,ze=!1;function qe(e,t,n){for(n=n.child;n!==null;)mc(e,t,n),n=n.sibling}function mc(e,t,n){if(je&&typeof je.onCommitFiberUnmount=="function")try{je.onCommitFiberUnmount(pl,n)}catch{}switch(n.tag){case 5:ee||Yt(n,t);case 6:var r=X,l=ze;X=null,qe(e,t,n),X=r,ze=l,X!==null&&(ze?(e=X,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):X.removeChild(n.stateNode));break;case 18:X!==null&&(ze?(e=X,n=n.stateNode,e.nodeType===8?ri(e.parentNode,n):e.nodeType===1&&ri(e,n),Wn(e)):ri(X,n.stateNode));break;case 4:r=X,l=ze,X=n.stateNode.containerInfo,ze=!0,qe(e,t,n),X=r,ze=l;break;case 0:case 11:case 14:case 15:if(!ee&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){l=r=r.next;do{var i=l,o=i.destroy;i=i.tag,o!==void 0&&((i&2)!==0||(i&4)!==0)&&Ji(n,t,o),l=l.next}while(l!==r)}qe(e,t,n);break;case 1:if(!ee&&(Yt(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(u){V(n,t,u)}qe(e,t,n);break;case 21:qe(e,t,n);break;case 22:n.mode&1?(ee=(r=ee)||n.memoizedState!==null,qe(e,t,n),ee=r):qe(e,t,n);break;default:qe(e,t,n)}}function Ns(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new Qd),t.forEach(function(r){var l=tp.bind(null,e,r);n.has(r)||(n.add(r),r.then(l,l))})}}function _e(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var l=n[r];try{var i=e,o=t,u=o;e:for(;u!==null;){switch(u.tag){case 5:X=u.stateNode,ze=!1;break e;case 3:X=u.stateNode.containerInfo,ze=!0;break e;case 4:X=u.stateNode.containerInfo,ze=!0;break e}u=u.return}if(X===null)throw Error(y(160));mc(i,o,l),X=null,ze=!1;var a=l.alternate;a!==null&&(a.return=null),l.return=null}catch(f){V(l,t,f)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)vc(t,e),t=t.sibling}function vc(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(_e(t,e),De(e),r&4){try{Dn(3,e,e.return),Sl(3,e)}catch(E){V(e,e.return,E)}try{Dn(5,e,e.return)}catch(E){V(e,e.return,E)}}break;case 1:_e(t,e),De(e),r&512&&n!==null&&Yt(n,n.return);break;case 5:if(_e(t,e),De(e),r&512&&n!==null&&Yt(n,n.return),e.flags&32){var l=e.stateNode;try{Un(l,"")}catch(E){V(e,e.return,E)}}if(r&4&&(l=e.stateNode,l!=null)){var i=e.memoizedProps,o=n!==null?n.memoizedProps:i,u=e.type,a=e.updateQueue;if(e.updateQueue=null,a!==null)try{u==="input"&&i.type==="radio"&&i.name!=null&&js(l,i),xi(u,o);var f=xi(u,i);for(o=0;o<a.length;o+=2){var h=a[o],m=a[o+1];h==="style"?Ws(l,m):h==="dangerouslySetInnerHTML"?As(l,m):h==="children"?Un(l,m):uo(l,h,m,f)}switch(u){case"input":wi(l,i);break;case"textarea":Us(l,i);break;case"select":var v=l._wrapperState.wasMultiple;l._wrapperState.wasMultiple=!!i.multiple;var w=i.value;w!=null?Gt(l,!!i.multiple,w,!1):v!==!!i.multiple&&(i.defaultValue!=null?Gt(l,!!i.multiple,i.defaultValue,!0):Gt(l,!!i.multiple,i.multiple?[]:"",!1))}l[Yn]=i}catch(E){V(e,e.return,E)}}break;case 6:if(_e(t,e),De(e),r&4){if(e.stateNode===null)throw Error(y(162));l=e.stateNode,i=e.memoizedProps;try{l.nodeValue=i}catch(E){V(e,e.return,E)}}break;case 3:if(_e(t,e),De(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Wn(t.containerInfo)}catch(E){V(e,e.return,E)}break;case 4:_e(t,e),De(e);break;case 13:_e(t,e),De(e),l=e.child,l.flags&8192&&(i=l.memoizedState!==null,l.stateNode.isHidden=i,!i||l.alternate!==null&&l.alternate.memoizedState!==null||(Bo=B())),r&4&&Ns(e);break;case 22:if(h=n!==null&&n.memoizedState!==null,e.mode&1?(ee=(f=ee)||h,_e(t,e),ee=f):_e(t,e),De(e),r&8192){if(f=e.memoizedState!==null,(e.stateNode.isHidden=f)&&!h&&(e.mode&1)!==0)for(k=e,h=e.child;h!==null;){for(m=k=h;k!==null;){switch(v=k,w=v.child,v.tag){case 0:case 11:case 14:case 15:Dn(4,v,v.return);break;case 1:Yt(v,v.return);var S=v.stateNode;if(typeof S.componentWillUnmount=="function"){r=v,n=v.return;try{t=r,S.props=t.memoizedProps,S.state=t.memoizedState,S.componentWillUnmount()}catch(E){V(r,n,E)}}break;case 5:Yt(v,v.return);break;case 22:if(v.memoizedState!==null){Cs(m);continue}}w!==null?(w.return=v,k=w):Cs(m)}h=h.sibling}e:for(h=null,m=e;;){if(m.tag===5){if(h===null){h=m;try{l=m.stateNode,f?(i=l.style,typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"):(u=m.stateNode,a=m.memoizedProps.style,o=a!=null&&a.hasOwnProperty("display")?a.display:null,u.style.display=Bs("display",o))}catch(E){V(e,e.return,E)}}}else if(m.tag===6){if(h===null)try{m.stateNode.nodeValue=f?"":m.memoizedProps}catch(E){V(e,e.return,E)}}else if((m.tag!==22&&m.tag!==23||m.memoizedState===null||m===e)&&m.child!==null){m.child.return=m,m=m.child;continue}if(m===e)break e;for(;m.sibling===null;){if(m.return===null||m.return===e)break e;h===m&&(h=null),m=m.return}h===m&&(h=null),m.sibling.return=m.return,m=m.sibling}}break;case 19:_e(t,e),De(e),r&4&&Ns(e);break;case 21:break;default:_e(t,e),De(e)}}function De(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(pc(n)){var r=n;break e}n=n.return}throw Error(y(160))}switch(r.tag){case 5:var l=r.stateNode;r.flags&32&&(Un(l,""),r.flags&=-33);var i=Es(e);eo(e,i,l);break;case 3:case 4:var o=r.stateNode.containerInfo,u=Es(e);bi(e,u,o);break;default:throw Error(y(161))}}catch(a){V(e,e.return,a)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Yd(e,t,n){k=e,hc(e,t,n)}function hc(e,t,n){for(var r=(e.mode&1)!==0;k!==null;){var l=k,i=l.child;if(l.tag===22&&r){var o=l.memoizedState!==null||Rr;if(!o){var u=l.alternate,a=u!==null&&u.memoizedState!==null||ee;u=Rr;var f=ee;if(Rr=o,(ee=a)&&!f)for(k=l;k!==null;)o=k,a=o.child,o.tag===22&&o.memoizedState!==null?_s(l):a!==null?(a.return=o,k=a):_s(l);for(;i!==null;)k=i,hc(i,t,n),i=i.sibling;k=l,Rr=u,ee=f}xs(e,t,n)}else(l.subtreeFlags&8772)!==0&&i!==null?(i.return=l,k=i):xs(e,t,n)}}function xs(e){for(;k!==null;){var t=k;if((t.flags&8772)!==0){var n=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:ee||Sl(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!ee)if(n===null)r.componentDidMount();else{var l=t.elementType===t.type?n.memoizedProps:Pe(t.type,n.memoizedProps);r.componentDidUpdate(l,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var i=t.updateQueue;i!==null&&ss(t,i,r);break;case 3:var o=t.updateQueue;if(o!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}ss(t,o,n)}break;case 5:var u=t.stateNode;if(n===null&&t.flags&4){n=u;var a=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":a.autoFocus&&n.focus();break;case"img":a.src&&(n.src=a.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var f=t.alternate;if(f!==null){var h=f.memoizedState;if(h!==null){var m=h.dehydrated;m!==null&&Wn(m)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(y(163))}ee||t.flags&512&&qi(t)}catch(v){V(t,t.return,v)}}if(t===e){k=null;break}if(n=t.sibling,n!==null){n.return=t.return,k=n;break}k=t.return}}function Cs(e){for(;k!==null;){var t=k;if(t===e){k=null;break}var n=t.sibling;if(n!==null){n.return=t.return,k=n;break}k=t.return}}function _s(e){for(;k!==null;){var t=k;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{Sl(4,t)}catch(a){V(t,n,a)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var l=t.return;try{r.componentDidMount()}catch(a){V(t,l,a)}}var i=t.return;try{qi(t)}catch(a){V(t,i,a)}break;case 5:var o=t.return;try{qi(t)}catch(a){V(t,o,a)}}}catch(a){V(t,t.return,a)}if(t===e){k=null;break}var u=t.sibling;if(u!==null){u.return=t.return,k=u;break}k=t.return}}var Xd=Math.ceil,sl=Ge.ReactCurrentDispatcher,Vo=Ge.ReactCurrentOwner,Ee=Ge.ReactCurrentBatchConfig,z=0,Y=null,W=null,G=0,fe=0,Xt=ht(0),$=0,bn=null,Lt=0,El=0,Ao=0,In=null,oe=null,Bo=0,sn=1/0,Ae=null,al=!1,to=null,ct=null,Mr=!1,lt=null,cl=0,Fn=0,no=null,Ar=-1,Br=0;function le(){return(z&6)!==0?B():Ar!==-1?Ar:Ar=B()}function ft(e){return(e.mode&1)===0?1:(z&2)!==0&&G!==0?G&-G:Rd.transition!==null?(Br===0&&(Br=ea()),Br):(e=T,e!==0||(e=window.event,e=e===void 0?16:ua(e.type)),e)}function Re(e,t,n,r){if(50<Fn)throw Fn=0,no=null,Error(y(185));er(e,n,r),((z&2)===0||e!==Y)&&(e===Y&&((z&2)===0&&(El|=n),$===4&&nt(e,G)),ce(e,r),n===1&&z===0&&(t.mode&1)===0&&(sn=B()+500,gl&&yt()))}function ce(e,t){var n=e.callbackNode;Of(e,t);var r=Yr(e,e===Y?G:0);if(r===0)n!==null&&Du(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&Du(n),t===1)e.tag===0?Td(Ps.bind(null,e)):_a(Ps.bind(null,e)),_d(function(){(z&6)===0&&yt()}),n=null;else{switch(ta(r)){case 1:n=po;break;case 4:n=qs;break;case 16:n=Kr;break;case 536870912:n=bs;break;default:n=Kr}n=xc(n,yc.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function yc(e,t){if(Ar=-1,Br=0,(z&6)!==0)throw Error(y(327));var n=e.callbackNode;if(en()&&e.callbackNode!==n)return null;var r=Yr(e,e===Y?G:0);if(r===0)return null;if((r&30)!==0||(r&e.expiredLanes)!==0||t)t=fl(e,r);else{t=r;var l=z;z|=2;var i=wc();(Y!==e||G!==t)&&(Ae=null,sn=B()+500,xt(e,t));do try{Jd();break}catch(u){gc(e,u)}while(!0);_o(),sl.current=i,z=l,W!==null?t=0:(Y=null,G=0,t=$)}if(t!==0){if(t===2&&(l=Li(e),l!==0&&(r=l,t=ro(e,l))),t===1)throw n=bn,xt(e,0),nt(e,r),ce(e,B()),n;if(t===6)nt(e,r);else{if(l=e.current.alternate,(r&30)===0&&!Gd(l)&&(t=fl(e,r),t===2&&(i=Li(e),i!==0&&(r=i,t=ro(e,i))),t===1))throw n=bn,xt(e,0),nt(e,r),ce(e,B()),n;switch(e.finishedWork=l,e.finishedLanes=r,t){case 0:case 1:throw Error(y(345));case 2:kt(e,oe,Ae);break;case 3:if(nt(e,r),(r&130023424)===r&&(t=Bo+500-B(),10<t)){if(Yr(e,0)!==0)break;if(l=e.suspendedLanes,(l&r)!==r){le(),e.pingedLanes|=e.suspendedLanes&l;break}e.timeoutHandle=ji(kt.bind(null,e,oe,Ae),t);break}kt(e,oe,Ae);break;case 4:if(nt(e,r),(r&4194240)===r)break;for(t=e.eventTimes,l=-1;0<r;){var o=31-Te(r);i=1<<o,o=t[o],o>l&&(l=o),r&=~i}if(r=l,r=B()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*Xd(r/1960))-r,10<r){e.timeoutHandle=ji(kt.bind(null,e,oe,Ae),r);break}kt(e,oe,Ae);break;case 5:kt(e,oe,Ae);break;default:throw Error(y(329))}}}return ce(e,B()),e.callbackNode===n?yc.bind(null,e):null}function ro(e,t){var n=In;return e.current.memoizedState.isDehydrated&&(xt(e,t).flags|=256),e=fl(e,t),e!==2&&(t=oe,oe=n,t!==null&&lo(t)),e}function lo(e){oe===null?oe=e:oe.push.apply(oe,e)}function Gd(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var l=n[r],i=l.getSnapshot;l=l.value;try{if(!Me(i(),l))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function nt(e,t){for(t&=~Ao,t&=~El,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-Te(t),r=1<<n;e[n]=-1,t&=~r}}function Ps(e){if((z&6)!==0)throw Error(y(327));en();var t=Yr(e,0);if((t&1)===0)return ce(e,B()),null;var n=fl(e,t);if(e.tag!==0&&n===2){var r=Li(e);r!==0&&(t=r,n=ro(e,r))}if(n===1)throw n=bn,xt(e,0),nt(e,t),ce(e,B()),n;if(n===6)throw Error(y(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,kt(e,oe,Ae),ce(e,B()),null}function Wo(e,t){var n=z;z|=1;try{return e(t)}finally{z=n,z===0&&(sn=B()+500,gl&&yt())}}function Tt(e){lt!==null&&lt.tag===0&&(z&6)===0&&en();var t=z;z|=1;var n=Ee.transition,r=T;try{if(Ee.transition=null,T=1,e)return e()}finally{T=r,Ee.transition=n,z=t,(z&6)===0&&yt()}}function Ho(){fe=Xt.current,D(Xt)}function xt(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,Cd(n)),W!==null)for(n=W.return;n!==null;){var r=n;switch(No(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&qr();break;case 3:on(),D(se),D(te),Mo();break;case 5:Ro(r);break;case 4:on();break;case 13:D(F);break;case 19:D(F);break;case 10:Po(r.type._context);break;case 22:case 23:Ho()}n=n.return}if(Y=e,W=e=dt(e.current,null),G=fe=t,$=0,bn=null,Ao=El=Lt=0,oe=In=null,Et!==null){for(t=0;t<Et.length;t++)if(n=Et[t],r=n.interleaved,r!==null){n.interleaved=null;var l=r.next,i=n.pending;if(i!==null){var o=i.next;i.next=l,r.next=o}n.pending=r}Et=null}return e}function gc(e,t){do{var n=W;try{if(_o(),jr.current=ul,ol){for(var r=j.memoizedState;r!==null;){var l=r.queue;l!==null&&(l.pending=null),r=r.next}ol=!1}if(zt=0,K=H=j=null,On=!1,Zn=0,Vo.current=null,n===null||n.return===null){$=1,bn=t,W=null;break}e:{var i=e,o=n.return,u=n,a=t;if(t=G,u.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){var f=a,h=u,m=h.tag;if((h.mode&1)===0&&(m===0||m===11||m===15)){var v=h.alternate;v?(h.updateQueue=v.updateQueue,h.memoizedState=v.memoizedState,h.lanes=v.lanes):(h.updateQueue=null,h.memoizedState=null)}var w=ms(o);if(w!==null){w.flags&=-257,vs(w,o,u,i,t),w.mode&1&&ps(i,f,t),t=w,a=f;var S=t.updateQueue;if(S===null){var E=new Set;E.add(a),t.updateQueue=E}else S.add(a);break e}else{if((t&1)===0){ps(i,f,t),$o();break e}a=Error(y(426))}}else if(I&&u.mode&1){var A=ms(o);if(A!==null){(A.flags&65536)===0&&(A.flags|=256),vs(A,o,u,i,t),xo(un(a,u));break e}}i=a=un(a,u),$!==4&&($=2),In===null?In=[i]:In.push(i),i=o;do{switch(i.tag){case 3:i.flags|=65536,t&=-t,i.lanes|=t;var d=tc(i,a,t);us(i,d);break e;case 1:u=a;var c=i.type,p=i.stateNode;if((i.flags&128)===0&&(typeof c.getDerivedStateFromError=="function"||p!==null&&typeof p.componentDidCatch=="function"&&(ct===null||!ct.has(p)))){i.flags|=65536,t&=-t,i.lanes|=t;var g=nc(i,u,t);us(i,g);break e}}i=i.return}while(i!==null)}Sc(n)}catch(N){t=N,W===n&&n!==null&&(W=n=n.return);continue}break}while(!0)}function wc(){var e=sl.current;return sl.current=ul,e===null?ul:e}function $o(){($===0||$===3||$===2)&&($=4),Y===null||(Lt&268435455)===0&&(El&268435455)===0||nt(Y,G)}function fl(e,t){var n=z;z|=2;var r=wc();(Y!==e||G!==t)&&(Ae=null,xt(e,t));do try{Zd();break}catch(l){gc(e,l)}while(!0);if(_o(),z=n,sl.current=r,W!==null)throw Error(y(261));return Y=null,G=0,$}function Zd(){for(;W!==null;)kc(W)}function Jd(){for(;W!==null&&!xf();)kc(W)}function kc(e){var t=Nc(e.alternate,e,fe);e.memoizedProps=e.pendingProps,t===null?Sc(e):W=t,Vo.current=null}function Sc(e){var t=e;do{var n=t.alternate;if(e=t.return,(t.flags&32768)===0){if(n=Hd(n,t,fe),n!==null){W=n;return}}else{if(n=$d(n,t),n!==null){n.flags&=32767,W=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{$=6,W=null;return}}if(t=t.sibling,t!==null){W=t;return}W=t=e}while(t!==null);$===0&&($=5)}function kt(e,t,n){var r=T,l=Ee.transition;try{Ee.transition=null,T=1,qd(e,t,n,r)}finally{Ee.transition=l,T=r}return null}function qd(e,t,n,r){do en();while(lt!==null);if((z&6)!==0)throw Error(y(327));n=e.finishedWork;var l=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(y(177));e.callbackNode=null,e.callbackPriority=0;var i=n.lanes|n.childLanes;if(Df(e,i),e===Y&&(W=Y=null,G=0),(n.subtreeFlags&2064)===0&&(n.flags&2064)===0||Mr||(Mr=!0,xc(Kr,function(){return en(),null})),i=(n.flags&15990)!==0,(n.subtreeFlags&15990)!==0||i){i=Ee.transition,Ee.transition=null;var o=T;T=1;var u=z;z|=4,Vo.current=null,Kd(e,n),vc(n,e),kd(Ii),Xr=!!Di,Ii=Di=null,e.current=n,Yd(n,e,l),Cf(),z=u,T=o,Ee.transition=i}else e.current=n;if(Mr&&(Mr=!1,lt=e,cl=l),i=e.pendingLanes,i===0&&(ct=null),zf(n.stateNode,r),ce(e,B()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)l=t[n],r(l.value,{componentStack:l.stack,digest:l.digest});if(al)throw al=!1,e=to,to=null,e;return(cl&1)!==0&&e.tag!==0&&en(),i=e.pendingLanes,(i&1)!==0?e===no?Fn++:(Fn=0,no=e):Fn=0,yt(),null}function en(){if(lt!==null){var e=ta(cl),t=Ee.transition,n=T;try{if(Ee.transition=null,T=16>e?16:e,lt===null)var r=!1;else{if(e=lt,lt=null,cl=0,(z&6)!==0)throw Error(y(331));var l=z;for(z|=4,k=e.current;k!==null;){var i=k,o=i.child;if((k.flags&16)!==0){var u=i.deletions;if(u!==null){for(var a=0;a<u.length;a++){var f=u[a];for(k=f;k!==null;){var h=k;switch(h.tag){case 0:case 11:case 15:Dn(8,h,i)}var m=h.child;if(m!==null)m.return=h,k=m;else for(;k!==null;){h=k;var v=h.sibling,w=h.return;if(dc(h),h===f){k=null;break}if(v!==null){v.return=w,k=v;break}k=w}}}var S=i.alternate;if(S!==null){var E=S.child;if(E!==null){S.child=null;do{var A=E.sibling;E.sibling=null,E=A}while(E!==null)}}k=i}}if((i.subtreeFlags&2064)!==0&&o!==null)o.return=i,k=o;else e:for(;k!==null;){if(i=k,(i.flags&2048)!==0)switch(i.tag){case 0:case 11:case 15:Dn(9,i,i.return)}var d=i.sibling;if(d!==null){d.return=i.return,k=d;break e}k=i.return}}var c=e.current;for(k=c;k!==null;){o=k;var p=o.child;if((o.subtreeFlags&2064)!==0&&p!==null)p.return=o,k=p;else e:for(o=c;k!==null;){if(u=k,(u.flags&2048)!==0)try{switch(u.tag){case 0:case 11:case 15:Sl(9,u)}}catch(N){V(u,u.return,N)}if(u===o){k=null;break e}var g=u.sibling;if(g!==null){g.return=u.return,k=g;break e}k=u.return}}if(z=l,yt(),je&&typeof je.onPostCommitFiberRoot=="function")try{je.onPostCommitFiberRoot(pl,e)}catch{}r=!0}return r}finally{T=n,Ee.transition=t}}return!1}function zs(e,t,n){t=un(n,t),t=tc(e,t,1),e=at(e,t,1),t=le(),e!==null&&(er(e,1,t),ce(e,t))}function V(e,t,n){if(e.tag===3)zs(e,e,n);else for(;t!==null;){if(t.tag===3){zs(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(ct===null||!ct.has(r))){e=un(n,e),e=nc(t,e,1),t=at(t,e,1),e=le(),t!==null&&(er(t,1,e),ce(t,e));break}}t=t.return}}function bd(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=le(),e.pingedLanes|=e.suspendedLanes&n,Y===e&&(G&n)===n&&($===4||$===3&&(G&130023424)===G&&500>B()-Bo?xt(e,0):Ao|=n),ce(e,t)}function Ec(e,t){t===0&&((e.mode&1)===0?t=1:(t=gr,gr<<=1,(gr&130023424)===0&&(gr=4194304)));var n=le();e=Ye(e,t),e!==null&&(er(e,t,n),ce(e,n))}function ep(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Ec(e,n)}function tp(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,l=e.memoizedState;l!==null&&(n=l.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(y(314))}r!==null&&r.delete(t),Ec(e,n)}var Nc;Nc=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||se.current)ue=!0;else{if((e.lanes&n)===0&&(t.flags&128)===0)return ue=!1,Wd(e,t,n);ue=(e.flags&131072)!==0}else ue=!1,I&&(t.flags&1048576)!==0&&Pa(t,tl,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;Vr(e,t),e=t.pendingProps;var l=nn(t,te.current);bt(t,n),l=Do(null,t,r,e,l,n);var i=Io();return t.flags|=1,typeof l=="object"&&l!==null&&typeof l.render=="function"&&l.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,ae(r)?(i=!0,br(t)):i=!1,t.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,Lo(t),l.updater=kl,t.stateNode=l,l._reactInternals=t,$i(t,r,e,n),t=Yi(null,t,r,!0,i,n)):(t.tag=0,I&&i&&Eo(t),re(null,t,l,n),t=t.child),t;case 16:r=t.elementType;e:{switch(Vr(e,t),e=t.pendingProps,l=r._init,r=l(r._payload),t.type=r,l=t.tag=rp(r),e=Pe(r,e),l){case 0:t=Ki(null,t,r,e,n);break e;case 1:t=gs(null,t,r,e,n);break e;case 11:t=hs(null,t,r,e,n);break e;case 14:t=ys(null,t,r,Pe(r.type,e),n);break e}throw Error(y(306,r,""))}return t;case 0:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:Pe(r,l),Ki(e,t,r,l,n);case 1:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:Pe(r,l),gs(e,t,r,l,n);case 3:e:{if(oc(t),e===null)throw Error(y(387));r=t.pendingProps,i=t.memoizedState,l=i.element,Oa(e,t),ll(t,r,null,n);var o=t.memoizedState;if(r=o.element,i.isDehydrated)if(i={element:r,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){l=un(Error(y(423)),t),t=ws(e,t,r,n,l);break e}else if(r!==l){l=un(Error(y(424)),t),t=ws(e,t,r,n,l);break e}else for(de=st(t.stateNode.containerInfo.firstChild),pe=t,I=!0,Le=null,n=Ra(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(rn(),r===l){t=Xe(e,t,n);break e}re(e,t,r,n)}t=t.child}return t;case 5:return Da(t),e===null&&Bi(t),r=t.type,l=t.pendingProps,i=e!==null?e.memoizedProps:null,o=l.children,Fi(r,l)?o=null:i!==null&&Fi(r,i)&&(t.flags|=32),ic(e,t),re(e,t,o,n),t.child;case 6:return e===null&&Bi(t),null;case 13:return uc(e,t,n);case 4:return To(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=ln(t,null,r,n):re(e,t,r,n),t.child;case 11:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:Pe(r,l),hs(e,t,r,l,n);case 7:return re(e,t,t.pendingProps,n),t.child;case 8:return re(e,t,t.pendingProps.children,n),t.child;case 12:return re(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,l=t.pendingProps,i=t.memoizedProps,o=l.value,M(nl,r._currentValue),r._currentValue=o,i!==null)if(Me(i.value,o)){if(i.children===l.children&&!se.current){t=Xe(e,t,n);break e}}else for(i=t.child,i!==null&&(i.return=t);i!==null;){var u=i.dependencies;if(u!==null){o=i.child;for(var a=u.firstContext;a!==null;){if(a.context===r){if(i.tag===1){a=$e(-1,n&-n),a.tag=2;var f=i.updateQueue;if(f!==null){f=f.shared;var h=f.pending;h===null?a.next=a:(a.next=h.next,h.next=a),f.pending=a}}i.lanes|=n,a=i.alternate,a!==null&&(a.lanes|=n),Wi(i.return,n,t),u.lanes|=n;break}a=a.next}}else if(i.tag===10)o=i.type===t.type?null:i.child;else if(i.tag===18){if(o=i.return,o===null)throw Error(y(341));o.lanes|=n,u=o.alternate,u!==null&&(u.lanes|=n),Wi(o,n,t),o=i.sibling}else o=i.child;if(o!==null)o.return=i;else for(o=i;o!==null;){if(o===t){o=null;break}if(i=o.sibling,i!==null){i.return=o.return,o=i;break}o=o.return}i=o}re(e,t,l.children,n),t=t.child}return t;case 9:return l=t.type,r=t.pendingProps.children,bt(t,n),l=Ne(l),r=r(l),t.flags|=1,re(e,t,r,n),t.child;case 14:return r=t.type,l=Pe(r,t.pendingProps),l=Pe(r.type,l),ys(e,t,r,l,n);case 15:return rc(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:Pe(r,l),Vr(e,t),t.tag=1,ae(r)?(e=!0,br(t)):e=!1,bt(t,n),ec(t,r,l),$i(t,r,l,n),Yi(null,t,r,!0,e,n);case 19:return sc(e,t,n);case 22:return lc(e,t,n)}throw Error(y(156,t.tag))};function xc(e,t){return Js(e,t)}function np(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Se(e,t,n,r){return new np(e,t,n,r)}function Qo(e){return e=e.prototype,!(!e||!e.isReactComponent)}function rp(e){if(typeof e=="function")return Qo(e)?1:0;if(e!=null){if(e=e.$$typeof,e===ao)return 11;if(e===co)return 14}return 2}function dt(e,t){var n=e.alternate;return n===null?(n=Se(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function Wr(e,t,n,r,l,i){var o=2;if(r=e,typeof e=="function")Qo(e)&&(o=1);else if(typeof e=="string")o=5;else e:switch(e){case Ut:return Ct(n.children,l,i,t);case so:o=8,l|=8;break;case mi:return e=Se(12,n,t,l|2),e.elementType=mi,e.lanes=i,e;case vi:return e=Se(13,n,t,l),e.elementType=vi,e.lanes=i,e;case hi:return e=Se(19,n,t,l),e.elementType=hi,e.lanes=i,e;case Ds:return Nl(n,l,i,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case Ms:o=10;break e;case Os:o=9;break e;case ao:o=11;break e;case co:o=14;break e;case be:o=16,r=null;break e}throw Error(y(130,e==null?e:typeof e,""))}return t=Se(o,n,t,l),t.elementType=e,t.type=r,t.lanes=i,t}function Ct(e,t,n,r){return e=Se(7,e,r,t),e.lanes=n,e}function Nl(e,t,n,r){return e=Se(22,e,r,t),e.elementType=Ds,e.lanes=n,e.stateNode={isHidden:!1},e}function fi(e,t,n){return e=Se(6,e,null,t),e.lanes=n,e}function di(e,t,n){return t=Se(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function lp(e,t,n,r,l){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Gl(0),this.expirationTimes=Gl(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Gl(0),this.identifierPrefix=r,this.onRecoverableError=l,this.mutableSourceEagerHydrationData=null}function Ko(e,t,n,r,l,i,o,u,a){return e=new lp(e,t,n,u,a),t===1?(t=1,i===!0&&(t|=8)):t=0,i=Se(3,null,null,t),e.current=i,i.stateNode=e,i.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Lo(i),e}function ip(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:jt,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function Cc(e){if(!e)return mt;e=e._reactInternals;e:{if(Mt(e)!==e||e.tag!==1)throw Error(y(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(ae(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(y(171))}if(e.tag===1){var n=e.type;if(ae(n))return Ca(e,n,t)}return t}function _c(e,t,n,r,l,i,o,u,a){return e=Ko(n,r,!0,e,l,i,o,u,a),e.context=Cc(null),n=e.current,r=le(),l=ft(n),i=$e(r,l),i.callback=t??null,at(n,i,l),e.current.lanes=l,er(e,l,r),ce(e,r),e}function xl(e,t,n,r){var l=t.current,i=le(),o=ft(l);return n=Cc(n),t.context===null?t.context=n:t.pendingContext=n,t=$e(i,o),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=at(l,t,o),e!==null&&(Re(e,l,o,i),Fr(e,l,o)),o}function dl(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Ls(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Yo(e,t){Ls(e,t),(e=e.alternate)&&Ls(e,t)}function op(){return null}var Pc=typeof reportError=="function"?reportError:function(e){console.error(e)};function Xo(e){this._internalRoot=e}Cl.prototype.render=Xo.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(y(409));xl(e,t,null,null)};Cl.prototype.unmount=Xo.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Tt(function(){xl(null,e,null,null)}),t[Ke]=null}};function Cl(e){this._internalRoot=e}Cl.prototype.unstable_scheduleHydration=function(e){if(e){var t=la();e={blockedOn:null,target:e,priority:t};for(var n=0;n<tt.length&&t!==0&&t<tt[n].priority;n++);tt.splice(n,0,e),n===0&&oa(e)}};function Go(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function _l(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Ts(){}function up(e,t,n,r,l){if(l){if(typeof r=="function"){var i=r;r=function(){var f=dl(o);i.call(f)}}var o=_c(t,r,e,0,null,!1,!1,"",Ts);return e._reactRootContainer=o,e[Ke]=o.current,Qn(e.nodeType===8?e.parentNode:e),Tt(),o}for(;l=e.lastChild;)e.removeChild(l);if(typeof r=="function"){var u=r;r=function(){var f=dl(a);u.call(f)}}var a=Ko(e,0,!1,null,null,!1,!1,"",Ts);return e._reactRootContainer=a,e[Ke]=a.current,Qn(e.nodeType===8?e.parentNode:e),Tt(function(){xl(t,a,n,r)}),a}function Pl(e,t,n,r,l){var i=n._reactRootContainer;if(i){var o=i;if(typeof l=="function"){var u=l;l=function(){var a=dl(o);u.call(a)}}xl(t,o,e,l)}else o=up(n,t,e,l,r);return dl(o)}na=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=_n(t.pendingLanes);n!==0&&(mo(t,n|1),ce(t,B()),(z&6)===0&&(sn=B()+500,yt()))}break;case 13:Tt(function(){var r=Ye(e,1);if(r!==null){var l=le();Re(r,e,1,l)}}),Yo(e,1)}};vo=function(e){if(e.tag===13){var t=Ye(e,134217728);if(t!==null){var n=le();Re(t,e,134217728,n)}Yo(e,134217728)}};ra=function(e){if(e.tag===13){var t=ft(e),n=Ye(e,t);if(n!==null){var r=le();Re(n,e,t,r)}Yo(e,t)}};la=function(){return T};ia=function(e,t){var n=T;try{return T=e,t()}finally{T=n}};_i=function(e,t,n){switch(t){case"input":if(wi(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var l=yl(r);if(!l)throw Error(y(90));Fs(r),wi(r,l)}}}break;case"textarea":Us(e,n);break;case"select":t=n.value,t!=null&&Gt(e,!!n.multiple,t,!1)}};Qs=Wo;Ks=Tt;var sp={usingClientEntryPoint:!1,Events:[nr,Wt,yl,Hs,$s,Wo]},En={findFiberByHostInstance:St,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},ap={bundleType:En.bundleType,version:En.version,rendererPackageName:En.rendererPackageName,rendererConfig:En.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Ge.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Gs(e),e===null?null:e.stateNode},findFiberByHostInstance:En.findFiberByHostInstance||op,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Nn=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Nn.isDisabled&&Nn.supportsFiber))try{pl=Nn.inject(ap),je=Nn}catch{}var Nn;he.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=sp;he.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Go(t))throw Error(y(200));return ip(e,t,null,n)};he.createRoot=function(e,t){if(!Go(e))throw Error(y(299));var n=!1,r="",l=Pc;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(l=t.onRecoverableError)),t=Ko(e,1,!1,null,null,n,!1,r,l),e[Ke]=t.current,Qn(e.nodeType===8?e.parentNode:e),new Xo(t)};he.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(y(188)):(e=Object.keys(e).join(","),Error(y(268,e)));return e=Gs(t),e=e===null?null:e.stateNode,e};he.flushSync=function(e){return Tt(e)};he.hydrate=function(e,t,n){if(!_l(t))throw Error(y(200));return Pl(null,e,t,!0,n)};he.hydrateRoot=function(e,t,n){if(!Go(e))throw Error(y(405));var r=n!=null&&n.hydratedSources||null,l=!1,i="",o=Pc;if(n!=null&&(n.unstable_strictMode===!0&&(l=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),t=_c(t,null,e,1,n??null,l,!1,i,o),e[Ke]=t.current,Qn(e),r)for(e=0;e<r.length;e++)n=r[e],l=n._getVersion,l=l(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,l]:t.mutableSourceEagerHydrationData.push(n,l);return new Cl(t)};he.render=function(e,t,n){if(!_l(t))throw Error(y(200));return Pl(null,e,t,!1,n)};he.unmountComponentAtNode=function(e){if(!_l(e))throw Error(y(40));return e._reactRootContainer?(Tt(function(){Pl(null,null,e,!1,function(){e._reactRootContainer=null,e[Ke]=null})}),!0):!1};he.unstable_batchedUpdates=Wo;he.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!_l(n))throw Error(y(200));if(e==null||e._reactInternals===void 0)throw Error(y(38));return Pl(e,t,n,!1,r)};he.version="18.3.1-next-f1338f8080-20240426"});var Zo=Ve((Vp,Tc)=>{"use strict";function Lc(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Lc)}catch(e){console.error(e)}}Lc(),Tc.exports=zc()});var Mc=Ve(Jo=>{"use strict";var Rc=Zo();Jo.createRoot=Rc.createRoot,Jo.hydrateRoot=Rc.hydrateRoot;var Ap});var Dc=Ve(zl=>{"use strict";var cp=sr(),fp=Symbol.for("react.element"),dp=Symbol.for("react.fragment"),pp=Object.prototype.hasOwnProperty,mp=cp.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,vp={key:!0,ref:!0,__self:!0,__source:!0};function Oc(e,t,n){var r,l={},i=null,o=null;n!==void 0&&(i=""+n),t.key!==void 0&&(i=""+t.key),t.ref!==void 0&&(o=t.ref);for(r in t)pp.call(t,r)&&!vp.hasOwnProperty(r)&&(l[r]=t[r]);if(e&&e.defaultProps)for(r in t=e.defaultProps,t)l[r]===void 0&&(l[r]=t[r]);return{$$typeof:fp,type:e,key:i,ref:o,props:l,_owner:mp.current}}zl.Fragment=dp;zl.jsx=Oc;zl.jsxs=Oc});var qo=Ve((Hp,Ic)=>{"use strict";Ic.exports=Dc()});var Mp={};$c(Mp,{applicationShell:()=>hp,choices:()=>Sp,clear:()=>Pp,feature:()=>yp,finale:()=>Rp,fitting:()=>Ep,library:()=>wp,nameForm:()=>Tp,preview:()=>kp,profile:()=>xp,readerStage:()=>zp,readingMenu:()=>Lp,wallet:()=>_p});var Ll=fn(sr()),Fc=fn(Mc()),jc=fn(Zo()),s=fn(qo()),Tl=new WeakMap;function ye(e,t){let n=Tl.get(e);n||(n=(0,Fc.createRoot)(e),Tl.set(e,n));let r=n;(0,jc.flushSync)(()=>r.render(t))}function hp(e){ye(e,(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("header",{children:[(0,s.jsxs)("a",{className:"logo",href:"#","aria-label":"\u041D\u0430 \u0433\u043B\u0430\u0432\u043D\u0443\u044E",children:[(0,s.jsx)("span",{className:"mark",children:"M"}),"\u043C\u0435\u0436\u0434\u0443",(0,s.jsx)("br",{}),"\u0441\u0442\u0440\u043E\u043A",(0,s.jsx)("span",{className:"logo-dot",children:"\xAE"})]}),(0,s.jsx)("button",{id:"profile",className:"profile","aria-label":"\u041C\u043E\u0439 \u0447\u0438\u0442\u0430\u0442\u0435\u043B\u044C\u0441\u043A\u0438\u0439 \u043F\u0440\u043E\u0444\u0438\u043B\u044C"})]}),(0,s.jsxs)("main",{children:[(0,s.jsx)("section",{id:"frontispiece","aria-labelledby":"feature-title"}),(0,s.jsxs)("section",{className:"library",id:"library",hidden:!0,children:[(0,s.jsx)("div",{className:"section-heading",children:(0,s.jsxs)("h2",{id:"section-title",children:["\u041A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044F \u0438\u0441\u0442\u043E\u0440\u0438\u0439",(0,s.jsx)("span",{children:"03"})]})}),(0,s.jsxs)("div",{className:"filter-row",children:[(0,s.jsxs)("div",{className:"filters",children:[(0,s.jsx)("button",{className:"chip selected","data-filter":"\u0412\u0441\u0435",children:"\u0412\u0441\u0435 \u0438\u0441\u0442\u043E\u0440\u0438\u0438"}),(0,s.jsx)("button",{className:"chip","data-filter":"\u0420\u043E\u043C\u0430\u043D\u0442\u0438\u043A\u0430",children:"\u0420\u043E\u043C\u0430\u043D\u0442\u0438\u043A\u0430"}),(0,s.jsx)("button",{className:"chip","data-filter":"\u041C\u0438\u0441\u0442\u0438\u043A\u0430",children:"\u041C\u0438\u0441\u0442\u0438\u043A\u0430"}),(0,s.jsx)("button",{className:"chip","data-filter":"\u0414\u0440\u0430\u043C\u0430",children:"\u0414\u0440\u0430\u043C\u0430"}),(0,s.jsx)("button",{className:"chip","data-filter":"\u041F\u0440\u0438\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u044F",children:"\u041F\u0440\u0438\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u044F"})]}),(0,s.jsxs)("label",{className:"search",children:["\u2315 ",(0,s.jsx)("input",{placeholder:"\u041D\u0430\u0439\u0442\u0438 \u0438\u0441\u0442\u043E\u0440\u0438\u044E","aria-label":"\u041D\u0430\u0439\u0442\u0438 \u0438\u0441\u0442\u043E\u0440\u0438\u044E"})]})]}),(0,s.jsx)("div",{id:"cards",className:"cards"})]})]}),(0,s.jsxs)("footer",{children:[(0,s.jsx)("span",{children:"\u043C\u0435\u0436\u0434\u0443 \u0441\u0442\u0440\u043E\u043A \xA9 2026"}),(0,s.jsx)("button",{id:"about",children:"\u041E \u043F\u0440\u043E\u0435\u043A\u0442\u0435 "})]}),(0,s.jsxs)("nav",{className:"library-tabs","aria-label":"\u0420\u0430\u0437\u0434\u0435\u043B\u044B \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0438",children:[(0,s.jsxs)("button",{className:"nav active","data-home":"",children:[(0,s.jsx)("svg",{"aria-hidden":"true",viewBox:"0 0 24 24",children:(0,s.jsx)("path",{d:"M3 11 12 3l9 8 M5 10v11h5v-7h4v7h5V10"})}),"\u0413\u043B\u0430\u0432\u043D\u0430\u044F"]}),(0,s.jsxs)("button",{className:"nav","data-view":"all",children:[(0,s.jsx)("svg",{"aria-hidden":"true",viewBox:"0 0 24 24",children:(0,s.jsx)("path",{d:"M12 6Q7 2 2 4v15q5-2 10 2 5-4 10-2V4q-5-2-10 2v15"})}),"\u0418\u0441\u0442\u043E\u0440\u0438\u0438"]}),(0,s.jsxs)("button",{className:"nav","data-view":"mine",children:[(0,s.jsx)("svg",{"aria-hidden":"true",viewBox:"0 0 24 24",children:(0,s.jsx)("path",{d:"M20 4H7a3 3 0 0 0 0 6h13 M18 4v6 M20 13H6a3 3 0 0 0 0 6h14 M18 13v6"})}),"\u041C\u043E\u0438 ",(0,s.jsx)("span",{id:"mycount",children:"0"})]}),(0,s.jsxs)("button",{className:"nav","data-view":"saved",children:[(0,s.jsx)("svg",{"aria-hidden":"true",viewBox:"0 0 24 24",children:(0,s.jsx)("path",{d:"M12 21S2 15 2 8a5 5 0 0 1 10-1A5 5 0 0 1 22 8c0 7-10 13-10 13Z"})}),"\u0418\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435"]})]}),(0,s.jsxs)("dialog",{id:"reader",children:[(0,s.jsxs)("div",{className:"reader-top",children:[(0,s.jsx)("button",{id:"exit","aria-label":"\u0417\u0430\u043A\u0440\u044B\u0442\u044C \u0438\u0441\u0442\u043E\u0440\u0438\u044E",children:" \u0412 \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0443"}),(0,s.jsx)("span",{id:"reader-title"}),(0,s.jsx)("button",{id:"restart",children:"\u041D\u0430\u0447\u0430\u0442\u044C \u0437\u0430\u043D\u043E\u0432\u043E "})]}),(0,s.jsx)("div",{className:"progress",children:(0,s.jsx)("div",{id:"bar"})}),(0,s.jsxs)("div",{className:"reader-layout",children:[(0,s.jsxs)("div",{className:"reader-art",children:[(0,s.jsx)("img",{id:"scene-image",alt:"\u0410\u0442\u043C\u043E\u0441\u0444\u0435\u0440\u0430 \u0438\u0441\u0442\u043E\u0440\u0438\u0438"}),(0,s.jsxs)("div",{children:[(0,s.jsx)("span",{id:"chapter-label"}),(0,s.jsx)("h2",{id:"scene-title"})]})]}),(0,s.jsxs)("article",{children:[(0,s.jsx)("div",{id:"stats"}),(0,s.jsx)("div",{id:"story-text"}),(0,s.jsx)("div",{id:"choices"}),(0,s.jsx)("p",{className:"autosave",children:"\u25E6 \u041F\u0440\u043E\u0433\u0440\u0435\u0441\u0441 \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u0435\u0442\u0441\u044F \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438 \u0432 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435"})]})]})]}),(0,s.jsxs)("dialog",{id:"info",children:[(0,s.jsx)("button",{className:"close","aria-label":"\u0417\u0430\u043A\u0440\u044B\u0442\u044C",children:"\xD7"}),(0,s.jsx)("div",{id:"info-content"})]})]}))}function yp(e,t,n,r,l,i){ye(e,(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("article",{className:"feature",children:[(0,s.jsx)("img",{className:"feature-art",src:r,alt:""}),(0,s.jsxs)("div",{className:"feature-copy",children:[(0,s.jsx)("p",{className:"folio",children:n?"\u0422\u0432\u043E\u044F \u0437\u0430\u043A\u043B\u0430\u0434\u043A\u0430 \xB7 \u0421\u0435\u0440\u0438\u044F "+((n.episode??0)+1):"\u0418\u0441\u0442\u043E\u0440\u0438\u044F \u0434\u043B\u044F \u043F\u0435\u0440\u0432\u043E\u0433\u043E \u0437\u043D\u0430\u043A\u043E\u043C\u0441\u0442\u0432\u0430"}),(0,s.jsx)("p",{className:"feature-place",children:t.place}),(0,s.jsx)("h1",{id:"feature-title",children:t.title}),(0,s.jsx)("p",{children:t.description}),(0,s.jsxs)("button",{className:"feature-action","data-play":n?t.id:void 0,"data-preview":n?void 0:t.id,children:[n?"\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C \u0447\u0442\u0435\u043D\u0438\u0435":"\u0417\u0430\u0433\u043B\u044F\u043D\u0443\u0442\u044C \u0432 \u0438\u0441\u0442\u043E\u0440\u0438\u044E"," \u2192"]})]})]}),(0,s.jsxs)("button",{className:"home-shop",onClick:i,children:[(0,s.jsx)("span",{className:"shop-star","aria-hidden":"true",children:"\u2726"}),(0,s.jsxs)("span",{children:[(0,s.jsx)("strong",{children:"\u041B\u0430\u0432\u043A\u0430 \u0447\u0438\u0442\u0430\u0442\u0435\u043B\u044F"}),(0,s.jsx)("small",{children:"\u0411\u0438\u043B\u0435\u0442\u044B \u0438 \u0436\u0435\u043C\u0447\u0443\u0436\u0438\u043D\u044B \u0437\u0430 Telegram Stars"})]}),(0,s.jsx)("span",{"aria-hidden":"true",children:"\u2192"})]}),(0,s.jsxs)("section",{className:"mood-picker","aria-labelledby":"mood-title",children:[(0,s.jsx)("h2",{id:"mood-title",children:"\u041A\u0443\u0434\u0430 \u043F\u0435\u0440\u0435\u043D\u0435\u0441\u0451\u043C\u0441\u044F \u0441\u0435\u0433\u043E\u0434\u043D\u044F?"}),(0,s.jsx)("div",{children:["\u0412 \u0442\u0443\u043C\u0430\u043D\u043D\u044B\u0439 \u0423\u0438\u0442\u043A\u043E\u043C\u0431","\u041D\u0430 \u043F\u043E\u0431\u0435\u0440\u0435\u0436\u044C\u0435 \u041B\u0438\u0433\u0443\u0440\u0438\u0438","\u041D\u0430 \u043B\u0443\u043D\u043D\u0443\u044E \u0441\u0442\u0430\u043D\u0446\u0438\u044E"].map((o,u)=>(0,s.jsxs)("button",{"data-preview":u,children:[o," ",(0,s.jsx)("span",{"aria-hidden":"true",children:"\u2197"})]},o))})]}),(0,s.jsxs)("div",{className:"collection-link",children:[(0,s.jsxs)("div",{children:[(0,s.jsx)("h2",{children:"\u041A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044F \u0438\u0441\u0442\u043E\u0440\u0438\u0439"}),(0,s.jsx)("p",{children:"\u0412\u0441\u0435 \u0438\u0441\u0442\u043E\u0440\u0438\u0438, \u0436\u0430\u043D\u0440\u044B \u0438 \u043F\u043E\u0438\u0441\u043A."})]}),(0,s.jsx)("button",{"aria-label":"\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044E \u0438\u0441\u0442\u043E\u0440\u0438\u0439",onClick:l,children:"\u2192"})]})]}))}function gp({story:e,saved:t,image:n}){return(0,s.jsxs)("article",{className:"card",children:[(0,s.jsxs)("div",{className:"cover",children:[(0,s.jsx)("img",{src:n,alt:"",loading:"lazy"}),(0,s.jsx)("button",{className:"card-open","data-preview":e.id,"aria-label":"\u041E\u0431 \u0438\u0441\u0442\u043E\u0440\u0438\u0438 \xAB"+e.title+"\xBB"}),(0,s.jsx)("button",{className:"bookmark","data-save":e.id,"aria-label":"\u0418\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435: "+e.title,"aria-pressed":t,children:(0,s.jsx)("svg",{"aria-hidden":"true",width:"21",height:"21",viewBox:"0 0 24 24",children:(0,s.jsx)("path",{d:"M12 20S3 14.3 3 8.6C3 3.8 9.3 2.8 12 7c2.7-4.2 9-3.2 9 1.6C21 14.3 12 20 12 20Z"})})})]}),(0,s.jsx)("h3",{children:(0,s.jsx)("button",{className:"preview-name","data-preview":e.id,children:e.title})}),(0,s.jsxs)("div",{className:"story-summary",children:[(0,s.jsx)("p",{children:e.description}),(0,s.jsxs)("button",{className:"story-details","data-preview":e.id,children:["\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0438\u0441\u0442\u043E\u0440\u0438\u044E ",(0,s.jsx)("span",{"aria-hidden":"true",children:"\u2192"})]})]})]})}function wp(e,t,n,r,l,i,o,u){let a=n.filter(f=>(l==="all"||(l==="saved"?r.saved.includes(f.id):r.runs[f.id]))&&(i==="\u0412\u0441\u0435"||f.tags.includes(i))&&f.title.toLowerCase().includes(o));ye(e,a.length?a.map(f=>(0,s.jsx)(gp,{story:f,saved:r.saved.includes(f.id),image:u(f)},f.id)):(0,s.jsxs)("p",{className:"empty",children:["\u0417\u0434\u0435\u0441\u044C \u043F\u043E\u043A\u0430 \u0442\u0438\u0445\u043E.",(0,s.jsx)("br",{}),"\u0412\u044B\u0431\u0435\u0440\u0438 \u0438\u0441\u0442\u043E\u0440\u0438\u044E \u0432 \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0435 \u0438\u043B\u0438 \u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0434\u0440\u0443\u0433\u043E\u0439 \u043F\u043E\u0438\u0441\u043A."]})),ye(t,(0,s.jsxs)(s.Fragment,{children:[l==="mine"?"\u041C\u043E\u0438 \u0438\u0441\u0442\u043E\u0440\u0438\u0438":l==="saved"?"\u0418\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435":"\u041A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044F \u0438\u0441\u0442\u043E\u0440\u0438\u0439",(0,s.jsx)("span",{children:String(a.length).padStart(2,"0")})]}))}function kp(e,t,n,r,l,i){ye(e,(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)("button",{className:"preview-close","aria-label":"\u0417\u0430\u043A\u0440\u044B\u0442\u044C",onClick:()=>e.close(),children:"\xD7"}),(0,s.jsxs)("div",{className:"preview-heading",children:[(0,s.jsx)("img",{src:n,width:"1024",height:"1536",alt:""}),(0,s.jsxs)("div",{children:[(0,s.jsx)("p",{className:"preview-genre",children:t.tags.join(" \xB7 ")}),(0,s.jsx)("h2",{id:"preview-title",children:t.title}),(0,s.jsxs)("p",{className:"preview-status",children:["\u0421\u0435\u0440\u0438\u0439 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E \xB7 ",r]}),(0,s.jsx)("p",{className:"preview-description",children:t.description}),(0,s.jsx)("button",{className:"primary preview-start",onClick:()=>{e.close(),i()},children:l?"\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C \u0447\u0442\u0435\u043D\u0438\u0435":(0,s.jsxs)(s.Fragment,{children:["\u041D\u0430\u0447\u0430\u0442\u044C \u0447\u0438\u0442\u0430\u0442\u044C \xB7 1 ",(0,s.jsx)("img",{className:"currency-icon",src:"assets/ornaments/bookmark.svg",width:"24",height:"24",alt:"\u0411\u0438\u043B\u0435\u0442"})]})})]})]})]})),e.showModal()}function Sp(e,t){ye(e,t.map((n,r)=>(0,s.jsx)("button",{"data-choice":r,children:n},r)))}function Ot({kind:e}){return(0,s.jsx)("img",{className:"currency-icon",width:"24",height:"24",src:"assets/ornaments/"+e+".svg",alt:e==="bookmark"?"\u0411\u0438\u043B\u0435\u0442":"\u0416\u0435\u043C\u0447\u0443\u0436\u0438\u043D\u0430"})}function Ep(e,t,n,r){ye(e,(0,s.jsxs)("section",{children:[(0,s.jsx)("button",{type:"button",id:"close-wardrobe","aria-label":"\u0417\u0430\u043A\u0440\u044B\u0442\u044C \u0433\u0430\u0440\u0434\u0435\u0440\u043E\u0431",hidden:!t.browsing,onClick:()=>e.close(),children:"\xD7"}),(0,s.jsx)("h2",{id:"fitting-title",children:t.title}),(0,s.jsxs)("div",{className:"fitting-mirror",children:[(0,s.jsx)("button",{type:"button","data-turn":"-1","aria-label":"\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0439 \u043D\u0430\u0440\u044F\u0434",disabled:t.single,onClick:()=>n(-1),children:"\u2039"}),(0,s.jsx)("img",{id:"fitting-figure",draggable:!1,src:t.image,alt:t.name+" \u0432 \u043F\u043E\u043B\u043D\u044B\u0439 \u0440\u043E\u0441\u0442"}),(0,s.jsx)("button",{type:"button","data-turn":"1","aria-label":"\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u043D\u0430\u0440\u044F\u0434",disabled:t.single,onClick:()=>n(1),children:"\u203A"})]}),(0,s.jsxs)("div",{className:"fitting-details","aria-live":"polite",children:[(0,s.jsx)("h3",{id:"look-name",children:t.name}),(0,s.jsx)("p",{id:"look-terms",children:t.browsing||!t.price?"\u0411\u0435\u0441\u043F\u043B\u0430\u0442\u043D\u043E":t.owned?"\u041E\u0442\u043A\u0440\u044B\u0442\u043E":(0,s.jsxs)(s.Fragment,{children:[t.price,(0,s.jsx)(Ot,{kind:"pearl"})]})})]}),(0,s.jsx)("button",{id:"wear-look",onClick:r,children:"\u041D\u0430\u0434\u0435\u0442\u044C"})]}))}function Np({name:e,url:t}){let[n,r]=(0,Ll.useState)(!1);return(0,s.jsxs)("span",{className:"portrait",children:[!n&&Array.from(e)[0],t?.startsWith("https://")&&(0,s.jsx)("img",{alt:"",hidden:!n,referrerPolicy:"no-referrer",src:t,onLoad:()=>r(!0),onError:()=>r(!1)})]})}function xp(e,t,n,r,l){let i=t?.first_name||"\u041C\u043E\u0439 \u043F\u0440\u043E\u0444\u0438\u043B\u044C",o=n.runs[r.id];ye(e,(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)("div",{className:"folio",children:"\u0427\u0438\u0442\u0430\u0442\u0435\u043B\u044C\u0441\u043A\u0438\u0439 \u043F\u0440\u043E\u0444\u0438\u043B\u044C"}),(0,s.jsxs)("div",{className:"identity",children:[(0,s.jsx)(Np,{name:i,url:t?.photo_url}),(0,s.jsx)("h2",{children:i})]}),(0,s.jsxs)("div",{className:"account-grid",children:[(0,s.jsxs)("div",{children:[(0,s.jsx)("strong",{children:Object.keys(n.runs).length}),"\u041D\u0430\u0447\u0430\u0442\u043E \u0438\u0441\u0442\u043E\u0440\u0438\u0439"]}),(0,s.jsxs)("div",{children:[(0,s.jsx)("strong",{children:n.saved.length}),"\u0412 \u0438\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u043C"]})]}),(0,s.jsxs)("div",{className:"account-line",children:[(0,s.jsx)("b",{children:"\u041F\u043E\u0434\u043F\u0438\u0441\u043A\u0430 Premium"}),(0,s.jsx)("span",{children:"\u041D\u0435 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0430"})]}),(0,s.jsxs)("div",{className:"account-line",children:[(0,s.jsx)("b",{children:o?"\u0422\u0432\u043E\u044F \u0437\u0430\u043A\u043B\u0430\u0434\u043A\u0430":"\u041F\u0435\u0440\u0432\u0430\u044F \u0438\u0441\u0442\u043E\u0440\u0438\u044F"}),(0,s.jsxs)("button",{className:"profile-story",onClick:l,children:[r.title,o&&" \xB7 \u0421\u0435\u0440\u0438\u044F "+((o.episode??0)+1)," \u2192"]})]})]}))}function Cp({giftToday:e,wallet:t,next:n,message:r,missing:l,purchase:i}){let[o,u]=(0,Ll.useState)(!1),[a,f]=(0,Ll.useState)(!1),h=Object.entries(t?.packs??{});return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)("div",{className:"folio",children:"\u041A\u043E\u0448\u0435\u043B\u0451\u043A \u0447\u0438\u0442\u0430\u0442\u0435\u043B\u044F"}),(0,s.jsx)("h2",{children:"\u0411\u0430\u043B\u0430\u043D\u0441"}),(0,s.jsxs)("div",{className:"account-grid wallet-grid",children:[(0,s.jsxs)("div",{children:[(0,s.jsx)(Ot,{kind:"bookmark"}),(0,s.jsx)("strong",{children:t?.unlimited?"\u221E":t?.marks??"\u2014"}),(0,s.jsx)("b",{children:"\u0411\u0438\u043B\u0435\u0442\u044B"}),(0,s.jsx)("small",{children:"\u0414\u043B\u044F \u043D\u043E\u0432\u044B\u0445 \u0441\u0435\u0440\u0438\u0439"})]}),(0,s.jsxs)("div",{children:[(0,s.jsx)(Ot,{kind:"pearl"}),(0,s.jsx)("strong",{children:t?.unlimited?"\u221E":t?.pearls??"\u2014"}),(0,s.jsx)("b",{children:"\u0416\u0435\u043C\u0447\u0443\u0436\u0438\u043D\u044B"}),(0,s.jsx)("small",{children:"\u0414\u043B\u044F \u043E\u0441\u043E\u0431\u044B\u0445 \u0432\u044B\u0431\u043E\u0440\u043E\u0432"})]})]}),r&&(0,s.jsxs)("p",{role:"status",children:[r,l&&(0,s.jsx)(Ot,{kind:l})]}),(0,s.jsxs)("div",{className:"account-line",children:[(0,s.jsx)("b",{children:"\u0411\u0438\u043B\u0435\u0442 \u043A\u0430\u0436\u0434\u044B\u0435 4 \u0447\u0430\u0441\u0430"}),(0,s.jsx)("span",{children:n})]}),(0,s.jsxs)("div",{className:"account-line",children:[(0,s.jsx)("b",{children:"\u041F\u043E\u0434\u0430\u0440\u043E\u043A \u0437\u0430 \u0432\u0445\u043E\u0434"}),(0,s.jsxs)("span",{children:[e?"\u0421\u0435\u0433\u043E\u0434\u043D\u044F \u043D\u0430\u0447\u0438\u0441\u043B\u0435\u043D\u043E":"\u041A\u0430\u0436\u0434\u044B\u0439 \u0434\u0435\u043D\u044C"," \xB7 3 \u0436\u0435\u043C\u0447\u0443\u0436\u0438\u043D\u044B \u0438 1 \u0431\u0438\u043B\u0435\u0442"]})]}),t&&!h.length&&(0,s.jsxs)("p",{children:["\u041F\u043E\u043A\u0443\u043F\u043A\u0438 \u0437\u0430 \u0437\u0432\u0451\u0437\u0434\u044B \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B \u0432 Telegram. ",(0,s.jsx)("a",{href:"https://t.me/BetweenLinesApp",children:"\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0431\u043E\u0442\u0430 \u2197"})]}),h.length>0&&(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)("h3",{children:"\u041F\u043E\u043F\u043E\u043B\u043D\u0438\u0442\u044C \u0431\u0430\u043B\u0430\u043D\u0441"}),(0,s.jsxs)("label",{className:"purchase-terms",children:[(0,s.jsx)("input",{type:"checkbox",checked:o,onChange:m=>u(m.target.checked)})," \u041F\u0440\u0438\u043D\u0438\u043C\u0430\u044E \u0443\u0441\u043B\u043E\u0432\u0438\u044F \u043F\u043E\u043A\u0443\u043F\u043A\u0438: \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u043E\u0435 \u043A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E \u0437\u0430\u0447\u0438\u0441\u043B\u044F\u0435\u0442\u0441\u044F \u043D\u0430 \u044D\u0442\u043E\u0442 \u0430\u043A\u043A\u0430\u0443\u043D\u0442 \u043F\u043E\u0441\u043B\u0435 \u043E\u043F\u043B\u0430\u0442\u044B. \u041F\u043E\u043C\u043E\u0449\u044C \u0438 \u0432\u043E\u0437\u0432\u0440\u0430\u0442\u044B \u2014 /paysupport \u0432 \u0431\u043E\u0442\u0435."]})]}),h.map(([m,v])=>(0,s.jsxs)("button",{className:"pack",disabled:!o||a,onClick:async()=>{f(!0);try{await i(m)}finally{f(!1)}},children:[v.marks||v.pearls,(0,s.jsx)(Ot,{kind:v.marks?"bookmark":"pearl"}),(0,s.jsxs)("b",{children:[v.stars," \u2605"]})]},m))]})}function _p(e,t){ye(e,(0,s.jsx)(Cp,{...t}))}function Pp(e){Tl.get(e)?.unmount(),Tl.delete(e)}function zp(e){ye(e,(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)("button",{id:"vn-menu-toggle","aria-label":"\u041C\u0435\u043D\u044E \u0438\u0441\u0442\u043E\u0440\u0438\u0438","aria-haspopup":"dialog",children:(0,s.jsx)("svg",{viewBox:"0 0 24 24",width:"22",height:"22","aria-hidden":"true",children:(0,s.jsx)("path",{d:"M5 8h14M5 16h14",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"})})}),(0,s.jsxs)("div",{className:"vn-stage",tabIndex:0,"aria-label":"\u0418\u0441\u0442\u043E\u0440\u0438\u044F. \u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u0434\u043B\u044F \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u0439 \u0440\u0435\u043F\u043B\u0438\u043A\u0438",children:[(0,s.jsx)("div",{className:"vn-background","aria-hidden":"true"}),(0,s.jsx)("div",{className:"vn-vignette","aria-hidden":"true"}),(0,s.jsx)("div",{id:"vn-character",role:"img",hidden:!0}),(0,s.jsxs)("section",{className:"vn-dialogue","aria-label":"\u0422\u0435\u043A\u0441\u0442 \u0438\u0441\u0442\u043E\u0440\u0438\u0438",children:[(0,s.jsx)("div",{className:"vn-speaker",hidden:!0,children:(0,s.jsx)("span",{id:"vn-name"})}),(0,s.jsxs)("div",{className:"vn-dialogue-content",children:[(0,s.jsx)("div",{id:"vn-live","aria-live":"polite","aria-atomic":"true",children:(0,s.jsx)("p",{id:"story-text"})}),(0,s.jsx)("div",{id:"choices"})]})]})]})]}))}function Lp(e){ye(e,(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("header",{className:"reading-cover",children:[(0,s.jsx)("span",{id:"menu-story"}),(0,s.jsx)("h2",{id:"menu-episode"})]}),(0,s.jsxs)("div",{className:"reading-controls",children:[(0,s.jsx)("h3",{children:"\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0447\u0442\u0435\u043D\u0438\u044F"}),(0,s.jsxs)("label",{className:"reading-option",children:[(0,s.jsx)("span",{children:"\u0417\u0432\u0443\u043A\u0438 \u0438\u0441\u0442\u043E\u0440\u0438\u0438"}),(0,s.jsx)("input",{type:"range",id:"reading-sound",min:"0",max:"100","aria-label":"\u0417\u0432\u0443\u043A\u0438 \u0438\u0441\u0442\u043E\u0440\u0438\u0438"})]}),(0,s.jsxs)("label",{className:"reading-option",children:[(0,s.jsx)("span",{children:"\u041C\u0443\u0437\u044B\u043A\u0430"}),(0,s.jsx)("input",{type:"range",id:"reading-music",min:"0",max:"100","aria-label":"\u041C\u0443\u0437\u044B\u043A\u0430"})]}),(0,s.jsxs)("label",{className:"reading-option",children:["\u041A\u0440\u0443\u043F\u043D\u044B\u0439 \u0448\u0440\u0438\u0444\u0442 ",(0,s.jsx)("input",{type:"checkbox",id:"reading-large",role:"switch"})]}),(0,s.jsx)("button",{id:"vn-resume",autoFocus:!0,children:"\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C \u0447\u0442\u0435\u043D\u0438\u0435"}),(0,s.jsxs)("div",{className:"reading-links",children:[(0,s.jsx)("button",{id:"vn-home",children:"\u041D\u0430 \u0433\u043B\u0430\u0432\u043D\u044B\u0439 \u044D\u043A\u0440\u0430\u043D"}),(0,s.jsx)("button",{id:"vn-reset",children:"\u041D\u0430\u0447\u0430\u0442\u044C \u0437\u0430\u043D\u043E\u0432\u043E"})]})]})]}))}function Tp(e){ye(e,(0,s.jsx)(s.Fragment,{children:(0,s.jsxs)("form",{id:"name-form",children:[(0,s.jsx)("button",{type:"button",className:"name-close","aria-label":"\u0417\u0430\u043A\u0440\u044B\u0442\u044C",children:"\xD7"}),(0,s.jsx)("p",{className:"eyebrow",children:"\u0412\u0410\u0428\u0410 \u0418\u0421\u0422\u041E\u0420\u0418\u042F"}),(0,s.jsx)("h2",{id:"name-title",children:"\u041A\u0430\u043A \u0432\u0430\u0441 \u0437\u043E\u0432\u0443\u0442?"}),(0,s.jsx)("p",{id:"name-context"}),(0,s.jsx)("label",{htmlFor:"hero-name",children:"\u0418\u043C\u044F \u0433\u0435\u0440\u043E\u0438\u043D\u0438"}),(0,s.jsx)("input",{id:"hero-name",name:"hero-name",maxLength:32,autoComplete:"given-name",placeholder:"\u0412\u0430\u0448\u0435 \u0438\u043C\u044F"}),(0,s.jsx)("p",{className:"name-hint",id:"name-hint"}),(0,s.jsx)("button",{className:"name-start",type:"submit",children:"\u041D\u0430\u0447\u0430\u0442\u044C \u0438\u0441\u0442\u043E\u0440\u0438\u044E"})]})}))}function Rp(e,t){let{city:n,title:r,number:l,note:i,decision:o,totals:u,baseline:a}=t,f=(0,s.jsxs)(s.Fragment,{children:[t.next&&(0,s.jsxs)("button",{id:"episode-next",onClick:t.next,children:["\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0430\u044F \u0441\u0435\u0440\u0438\u044F \xB7 1 ",(0,s.jsx)(Ot,{kind:"bookmark"})]}),(0,s.jsxs)("button",{id:"episode-replay",onClick:t.replay,children:["\u041F\u0440\u043E\u0439\u0442\u0438 \u0441\u0435\u0440\u0438\u044E \u0437\u0430\u043D\u043E\u0432\u043E \xB7 1 ",(0,s.jsx)(Ot,{kind:"bookmark"})]}),(0,s.jsx)("button",{id:"episode-home",onClick:t.home,children:"\u041D\u0430 \u0433\u043B\u0430\u0432\u043D\u044B\u0439 \u044D\u043A\u0440\u0430\u043D"})]}),h=t.traits.map(m=>{let v=u[m.key]??0;return{...m,total:v,gain:v-(a[m.key]??0)}});ye(e,(0,s.jsx)("div",{className:"finale-postcard",children:(0,s.jsxs)("section",{className:"finale-letter",children:[(0,s.jsxs)("p",{className:"finale-kicker",children:["\u0421\u0435\u0440\u0438\u044F ",l," \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u0430"]}),(0,s.jsx)("h2",{id:"finale-title",children:r}),(0,s.jsx)("div",{className:"finale-stats","aria-label":"\u0425\u0430\u0440\u0430\u043A\u0442\u0435\u0440 \u0433\u0435\u0440\u043E\u0438\u043D\u0438",children:h.map(m=>(0,s.jsxs)("div",{className:"finale-stat",children:[(0,s.jsx)("img",{className:"stat-icon",src:"assets/traits/"+m.icon+".svg",alt:""}),(0,s.jsxs)("span",{className:"stat-label",children:[m.label,(0,s.jsx)("small",{children:m.detail})]}),(0,s.jsx)("span",{className:"stat-value","aria-label":"\u0412\u0441\u0435\u0433\u043E "+m.total,children:m.total}),(0,s.jsxs)("span",{className:"stat-gain","aria-label":"\u0417\u0430 \u0441\u0435\u0440\u0438\u044E \u043F\u043B\u044E\u0441 "+m.gain,children:["(+",m.gain,")"]})]},m.key))}),n&&i&&(0,s.jsxs)("details",{className:"finale-case",children:[(0,s.jsx)("summary",{children:"\u0417\u0430\u043F\u0438\u0441\u044C \u0438\u0437 \u0423\u0438\u0442\u043A\u043E\u043C\u0431\u0430"}),(0,s.jsx)("p",{children:i}),o&&(0,s.jsxs)("p",{children:["\u0422\u0432\u043E\u0439 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0439 \u0432\u044B\u0431\u043E\u0440 \xB7 ",o]})]}),(0,s.jsx)("div",{className:"finale-actions",children:f}),(0,s.jsx)("div",{className:"finale-flourish","aria-hidden":"true"})]})}))}return Qc(Mp);})();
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
const economyRules = (() => {
 const interval=4*3600000, cap=3;
 const prices={linen:0,rose:15,coral:35,ivory:0,silk:15,couture:35};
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
 function claimGift(w,now){
  const today=day(now);
  if(w.day>=today)return false;
  w.day=today;
  w.pearls+=3;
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
  if(!episode&&!Object.hasOwn(prices,id))return 400;
  if(w.owned.includes(id))return 200;
  if(!unlimited){
   if(episode){
    if(w.marks<=0)return 402;
    w.marks--;
    if(w.marks<cap&&!w.next)w.next=now+interval;
   }else{
    if(w.pearls<prices[id])return 402;
    w.pearls-=prices[id];
   }
  }
  w.owned.push(id);
  return 200;
 }
 return {create,refresh,claimGift,buy,prices,cap,interval};
})();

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
function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
  } catch {
  }
  $("#mycount").textContent = String(Object.keys(state.runs).length);
}
function render() {
  renderFeature();
  ReaderViews.library($("#cards"), $("#section-title"), stories, state, view, filter, query, imageUrl);
  save();
}
const readerDialog = $("#reader");
function newRun(readSequence) {
  return { readSequence, step: 0, trust: 0, truth: 0, boundary: 0 };
}
function play(id, readSequence = 0) {
  var _a;
  active = id;
  (_a = state.runs)[id] ?? (_a[id] = newRun(readSequence));
  save();
  showScene();
  if (!readerDialog.open) readerDialog.showModal();
  document.body.style.overflow = "hidden";
  requestAnimationFrame(() => {
    readerDialog.scrollTop = state.runs[id].scroll ?? 0;
  });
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
  if (data.choice !== void 0) choose(Number(data.choice));
  if (data.replay !== void 0) restart();
  if (data.library !== void 0) closeReader();
});
document.querySelectorAll("[data-view]").forEach((button) => button.onclick = () => {
  showLibraryPage(true);
  view = button.dataset.view;
  document.querySelectorAll(".nav").forEach((nav) => nav.classList.toggle("active", nav === button));
  render();
  $("#library").scrollIntoView({ behavior: "smooth" });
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
render();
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
    {key:cityTrait.skepticism, label:'Скептицизм', icon:'city-evidence', detail:'Сверяешь даты, проверяешь показания.'},
    {key:cityTrait.sixthSense, label:'Чутьё на незримое', icon:'city-beacon', detail:'Откликаешься на знаки по ту сторону тумана.'},
    {key:cityTrait.loyalty, label:'Преданность', icon:'city-locket', detail:'Остаёшься рядом с теми, кого город отнимает.'}
  ],
  [
    {key:summerTrait.voice, label:'Авторский голос', icon:'riviera-nib', detail:'Находишь свои слова и решаешь, как прозвучит твоя история.'},
    {key:summerTrait.zest, label:'Жизнелюбие', icon:'riviera-citrus', detail:'Находишь время для поцелуя, прогулки или завтрака вдвоём.'},
    {key:summerTrait.business, label:'Деловая хватка', icon:'riviera-contract', detail:'Защищаешь права на книгу и договариваешься об условиях.'}
  ],
  [
    {key:moonTrait.training, label:'Лётная выучка', icon:'orbital-gyro', detail:'Держишь порядок действий даже при аварии.'},
    {key:moonTrait.ingenuity, label:'Изобретательность', icon:'orbital-circuit', detail:'Находишь новое применение технике станции.'},
    {key:moonTrait.humanism, label:'Гуманизм', icon:'orbital-visor', detail:'Признаёшь за каждым на борту право на имя и голос.'}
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
render();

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
 if(state.runs[id])startReading(id);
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
 $('#menu-episode').textContent=`Серия ${(run.episode||0)+1} · ${currentSummerEpisode().title}`;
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
 if(active===1&&!finished)offerFitting(run,frame);
 audioScene=finished?null:{story:active,bg:bg.id,text:frame.text,key:[active,run.step,run.pendingChoice,run.beat].join('/')};
 if (finished) soundtrack.stop(); else syncReadingSound();
 const c=visualAssets.characters.find(c=>c.id===(frame.figure||frame.speaker)),portrait=$('#vn-character');
 const request=++characterRequest;
 $('.vn-stage').classList.toggle('has-speaker',!!c);
 $('.vn-stage').classList.toggle('heroine-on-left',c?.id==='summer-heroine');
 if(!c){portraitKey='';portrait.classList.remove('is-visible');portrait.hidden=true;portrait.dataset.speaker='';}
 if(c){const costume=frame.costume||direction.costumes?.[c.id];const v=c.variants.find(v=>v.id===costume)||c.variants[0];const emotion=visualAssets.emotions.find(e=>e.id===frame.emotion)||visualAssets.emotions[0];
  const full=active===1;
  const file=full?figureFile(summerFigure(c.id,run)):v.file;
  const nextKey=full?file:c.id+':'+v.file+':'+emotion.cell;
  const changed=portraitKey!==nextKey;if(changed)portrait.classList.remove('is-visible');
  const img=new Image();img.onload=()=>{if(request!==characterRequest)return;if(full){
    img.className='reading-figure';img.alt='';portrait.replaceChildren(img);
    portrait.style.backgroundImage='none';portrait.style.aspectRatio='auto';
   }else{
    portrait.replaceChildren();atlas(portrait,file,emotion.cell);portrait.style.aspectRatio=`${v.width}/${v.height}`;
   }portrait.setAttribute('aria-label',`${characterName(c)}: ${emotion.label}`);portrait.dataset.speaker=c.id;portrait.dataset.emotion=emotion.id;portrait.hidden=false;portraitKey=nextKey;requestAnimationFrame(()=>requestAnimationFrame(()=>{if(request===characterRequest)portrait.classList.add('is-visible')}));};img.src=file;
 }
 $('.vn-speaker').hidden=!c||!frame.speaker;$('#vn-name').textContent=c?characterName(c):'';
 showStoryProp(active === 1 && !finished ? frame.text : '');
 $('#story-text').textContent=personalizedText(frame.text);$('#vn-live').scrollTop=0;
 const last=run.beat===frames.length-1;
 ReaderViews.choices($('#choices'), !finished && last && !run.pendingChoice
   ? story.scenes[sceneIndex][2].map(choice => personalizedText(choice[0])) : []);
 run.readerVersion=3;if(active===1)run.summerEdition=2;save();
 if(reader.open&&!readingMenu.open&&!reader.contains(document.activeElement))$('.vn-stage').focus({preventScroll:true});
}
function advanceReading(){
 if(!reader.open||readingMenu.open)return;
 const run=state.runs[active];
 if(run.step>=(typeof readingEnd==='function'?readingEnd():stories[active].scenes.length))return;
 if(run.pendingChoice){if(run.beat<summerBranchFrames(run).length-1){run.beat++;}else{run.pendingChoice=false;run.step++;run.beat=0;}save();showScene();return;}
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
function nextSummerEpisode(){const r=state.runs[active];if(r.step<currentSummerEpisode().end||(r.episode||0)>=activeEpisodes().length-1)return;r.episode=(r.episode||0)+1;r.episodeBaseline=Object.fromEntries(summerStatKeys.map(k=>[k,r[k]||0]));r.step=currentSummerEpisode().start;r.beat=0;r.pendingChoice=false;save();showScene();}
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
function fittingEntry(){
 return browsingWardrobe ? {title:'Гардероб',outfits:allLooks.filter(look=>state.summerOwnedLooks.includes(look[0]))} : fittings[state.runs[1].step];
}
wardrobeButton.onclick=()=>{
 browsingWardrobe=true;
 fittingIndex=fittingEntry().outfits.findIndex(look=>look[0]===summerFigure('summer-heroine',state.runs[1]));
 displayFitting();
 fittingRoom.showModal();
};
function displayFitting(){
 const entry=fittingEntry();
 const [id,name]=entry.outfits[fittingIndex];
 ReaderViews.fitting(fittingRoom, {
  title:entry.title, name, image:figureFile(id), browsing:browsingWardrobe,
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
 const run=state.runs[1];
 if(!fittingRoom.open)return;
 if(browsingWardrobe){
  run.equippedLook=fittingEntry().outfits[fittingIndex][0];
  save();fittingRoom.close();renderReadingScene();return;
 }
 if( run.outfits?.[run.step] != null)return;
 const index=fittingIndex,step=run.step;
 spend(fittingEntry().outfits[index][0],()=>{
 if(!fittingRoom.open||run.step!==step||run.outfits?.[step]!=null)return;
 run.outfits??={};
 run.outfits[run.step]=index;
 run.equippedLook=selectedLook(run,run.step)[0];
 if(!state.summerOwnedLooks.includes(run.equippedLook))state.summerOwnedLooks.push(run.equippedLook);
 save();fittingRoom.close();showScene();
 });
}
fittingRoom.addEventListener('cancel',event=>{event.preventDefault();fittingRoom.close();if(!browsingWardrobe)closeReader()});
function needsFitting(run,frame){
 return !run.pendingChoice && run.outfits?.[run.step]==null &&
 ((run.step===6 && run.beat===0)||(run.step===11 && frame.text.startsWith('Ты надеваешь простое светлое платье')));
}
function offerFitting(run,frame){
 if(!needsFitting(run,frame))return;
 queueMicrotask(()=>{
  if(!reader.open || active!==1 || state.runs[1]!==run || fittingRoom.open || !needsFitting(run,frame))return;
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
play=function(id){reader.classList.toggle('summer-story',id===1);readingMenu.classList.toggle('summer-menu',id===1);availablePlay(id)};
stories[1].description='Ты приехала к морю, чтобы снова услышать себя. Но на чужой премьере узнаёшь собственную историю.';
const preview = document.createElement('dialog');
preview.id = 'story-preview';
preview.setAttribute('aria-labelledby', 'preview-title');
document.body.append(preview);
document.addEventListener('click', event => {
 const trigger = event.target.closest('[data-preview]');
 if (!trigger) return;
 const story = stories[Number(trigger.dataset.preview)];
 ReaderViews.preview(preview, story, imageUrl(story), episodesFor(story.id).length,
   Boolean(state.runs[story.id]), () => play(story.id));
});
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
 const last=episode.end-1, city=active===0;
 const paidAction=(target,advance)=>()=>payForReading(active,target,()=>{finale.close();advance()});
 ReaderViews.finale(finale, {
  city, traits:storyTraits[active], story:stories[active].title, title:episode.title, number:index+1,
  note:cityCaseNotes[episode.title] || '',
  decision:city ? stories[0].scenes[last][2][run.decisions?.[last]]?.[0] : undefined,
  totals:run, baseline:run.episodeBaseline || {},
  next:index < activeEpisodes().length-1 ? paidAction(index+1,nextSummerEpisode) : undefined,
  replay:paidAction(index,replaySummerEpisode), home:()=>{finale.close();closeReader()}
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
   open.className='feature-action';open.textContent='Статистика приложения →';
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
 dialog.setAttribute('aria-labelledby','daily-gift-title');
 dialog.innerHTML='<h2 id="daily-gift-title">Добро пожаловать!</h2><p>Мы скучали. Вот маленький подарок для твоей следующей главы.</p>'
  +'<div class="gift-items"><span>'+currencyIcon('pearl')+'3 жемчужины</span><span>'+currencyIcon('bookmark')+'1 билет</span></div>'
  +'<p>Уже на твоём балансе</p><form method="dialog"><button class="story-details" autofocus>Спасибо</button></form>';
 document.body.append(dialog);
 dialog.addEventListener('close',()=>dialog.remove(),{once:true});
 dialog.showModal();
}
function updateBalance(){
 const w=balance;
 const marks=w.unlimited?'∞':w.marks, pearls=w.unlimited?'∞':w.pearls;
 walletButton.innerHTML='<span>'+marks+currencyIcon('bookmark')+'</span><span>'+pearls+currencyIcon('pearl')+'</span>';
 walletButton.setAttribute('aria-label','Баланс и магазин. Билеты: '+marks+', жемчужины: '+pearls);
}
function priceTag(id,cost){return balance?.owned.includes(id)?'Открыто':cost}
async function spend(item,then){
 if(walletBusy)return;
 walletBusy=true;
 try{
  if(await walletRequest(item))then();
  else showWallet('Недостаточно ',item.includes('-')?'bookmark':'pearl');
 }catch{showWallet('Не удалось проверить баланс. Попробуй ещё раз.')}
 finally{walletBusy=false}
}
function showWallet(message='', missing){
 const w=balance;
 const minutes=w?.next?Math.max(0,Math.ceil((w.next-Date.now()-serverOffset)/60000)):0;
 const next = minutes && !w?.unlimited ? 'Следующий через '+Math.floor(minutes/60)+' ч '+minutes%60+' мин' : 'До 3 билетов в запасе';
 info('');
 ReaderViews.wallet($('#info-content'), {wallet:w, giftToday:!!w?.giftDay && w.giftDay===new Date(Date.now()+serverOffset+3*3600000).toISOString().slice(0,10), next, message, missing, purchase:async sku=>{
   try{
    const r=await fetch('/api/stars',{method:'POST',headers:{'X-Telegram-Init-Data':shopTelegram,'Content-Type':'application/json'},body:JSON.stringify({sku})});
    if(!r.ok)throw Error();
    window.Telegram.WebApp.openInvoice((await r.json()).url,async status=>{try{await walletRequest();showWallet(status==='paid'?'Оплата прошла. Зачисление может занять несколько секунд.':status==='pending'?'Telegram обрабатывает оплату.':'')}catch{showWallet('Проверь баланс после подключения.')}});
   }catch{showWallet('Не удалось открыть счёт.')}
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

;
function showLibraryPage(library) {
 $('#frontispiece').hidden = library;
 $('#library').hidden = !library;
 $('[data-home]').classList.toggle('active', !library);
 window.scrollTo(0, 0);
}
function openHome() {
 document.querySelectorAll('[data-view]').forEach(button => button.classList.remove('active'));
 showLibraryPage(false);
 renderFeature();
}
function featuredStory() {
 return stories.find(story => state.runs[story.id]) || stories[0];
}
function renderFeature() {
 const story = featuredStory();
 ReaderViews.feature($('#frontispiece'), story, state.runs[story.id], imageUrl(story), () => $('[data-view="all"]').click(), () => walletButton.click());
}
function showReaderProfile(status) {
 const user = window.Telegram?.WebApp?.initDataUnsafe?.user;
 const story = featuredStory();
 const run = state.runs[story.id];
 info('');
 const box = $('#info-content');
 ReaderViews.profile(box, user, state, story, () => {
   $('#info').close();
   if (run) play(story.id);
   else { openHome(); $('.feature-action').click(); }
 });
 box.append(status || 'Прогресс сохраняется в этом браузере.');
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

