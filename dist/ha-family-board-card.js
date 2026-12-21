function e(e,t,a,i){var n,s=arguments.length,r=s<3?t:null===i?i=Object.getOwnPropertyDescriptor(t,a):i;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(e,t,a,i);else for(var o=e.length-1;o>=0;o--)(n=e[o])&&(r=(s<3?n(r):s>3?n(t,a,r):n(t,a))||r);return s>3&&r&&Object.defineProperty(t,a,r),r}"function"==typeof SuppressedError&&SuppressedError;const t=globalThis,a=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,i=Symbol(),n=new WeakMap;let s=class{constructor(e,t,a){if(this._$cssResult$=!0,a!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const t=this.t;if(a&&void 0===e){const a=void 0!==t&&1===t.length;a&&(e=n.get(t)),void 0===e&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),a&&n.set(t,e))}return e}toString(){return this.cssText}};const r=(e,...t)=>{const a=1===e.length?e[0]:t.reduce((t,a,i)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if("number"==typeof e)return e;throw Error("Value passed to 'css' function must be a 'css' function result: "+e+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(a)+e[i+1],e[0]);return new s(a,e,i)},o=a?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t="";for(const a of e.cssRules)t+=a.cssText;return(e=>new s("string"==typeof e?e:e+"",void 0,i))(t)})(e):e,{is:l,defineProperty:d,getOwnPropertyDescriptor:c,getOwnPropertyNames:h,getOwnPropertySymbols:p,getPrototypeOf:_}=Object,u=globalThis,m=u.trustedTypes,f=m?m.emptyScript:"",g=u.reactiveElementPolyfillSupport,b=(e,t)=>e,v={toAttribute(e,t){switch(t){case Boolean:e=e?f:null;break;case Object:case Array:e=null==e?e:JSON.stringify(e)}return e},fromAttribute(e,t){let a=e;switch(t){case Boolean:a=null!==e;break;case Number:a=null===e?null:Number(e);break;case Object:case Array:try{a=JSON.parse(e)}catch(e){a=null}}return a}},y=(e,t)=>!l(e,t),w={attribute:!0,type:String,converter:v,reflect:!1,useDefault:!1,hasChanged:y};Symbol.metadata??=Symbol("metadata"),u.litPropertyMetadata??=new WeakMap;let x=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=w){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){const a=Symbol(),i=this.getPropertyDescriptor(e,a,t);void 0!==i&&d(this.prototype,e,i)}}static getPropertyDescriptor(e,t,a){const{get:i,set:n}=c(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:i,set(t){const s=i?.call(this);n?.call(this,t),this.requestUpdate(e,s,a)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??w}static _$Ei(){if(this.hasOwnProperty(b("elementProperties")))return;const e=_(this);e.finalize(),void 0!==e.l&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(b("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(b("properties"))){const e=this.properties,t=[...h(e),...p(e)];for(const a of t)this.createProperty(a,e[a])}const e=this[Symbol.metadata];if(null!==e){const t=litPropertyMetadata.get(e);if(void 0!==t)for(const[e,a]of t)this.elementProperties.set(e,a)}this._$Eh=new Map;for(const[e,t]of this.elementProperties){const a=this._$Eu(e,t);void 0!==a&&this._$Eh.set(a,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const t=[];if(Array.isArray(e)){const a=new Set(e.flat(1/0).reverse());for(const e of a)t.unshift(o(e))}else void 0!==e&&t.push(o(e));return t}static _$Eu(e,t){const a=t.attribute;return!1===a?void 0:"string"==typeof a?a:"string"==typeof e?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),void 0!==this.renderRoot&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,t=this.constructor.elementProperties;for(const a of t.keys())this.hasOwnProperty(a)&&(e.set(a,this[a]),delete this[a]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((e,i)=>{if(a)e.adoptedStyleSheets=i.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(const a of i){const i=document.createElement("style"),n=t.litNonce;void 0!==n&&i.setAttribute("nonce",n),i.textContent=a.cssText,e.appendChild(i)}})(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,a){this._$AK(e,a)}_$ET(e,t){const a=this.constructor.elementProperties.get(e),i=this.constructor._$Eu(e,a);if(void 0!==i&&!0===a.reflect){const n=(void 0!==a.converter?.toAttribute?a.converter:v).toAttribute(t,a.type);this._$Em=e,null==n?this.removeAttribute(i):this.setAttribute(i,n),this._$Em=null}}_$AK(e,t){const a=this.constructor,i=a._$Eh.get(e);if(void 0!==i&&this._$Em!==i){const e=a.getPropertyOptions(i),n="function"==typeof e.converter?{fromAttribute:e.converter}:void 0!==e.converter?.fromAttribute?e.converter:v;this._$Em=i;const s=n.fromAttribute(t,e.type);this[i]=s??this._$Ej?.get(i)??s,this._$Em=null}}requestUpdate(e,t,a,i=!1,n){if(void 0!==e){const s=this.constructor;if(!1===i&&(n=this[e]),a??=s.getPropertyOptions(e),!((a.hasChanged??y)(n,t)||a.useDefault&&a.reflect&&n===this._$Ej?.get(e)&&!this.hasAttribute(s._$Eu(e,a))))return;this.C(e,t,a)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:a,reflect:i,wrapped:n},s){a&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,s??t??this[e]),!0!==n||void 0!==s)||(this._$AL.has(e)||(this.hasUpdated||a||(t=void 0),this._$AL.set(e,t)),!0===i&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}const e=this.scheduleUpdate();return null!=e&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}const e=this.constructor.elementProperties;if(e.size>0)for(const[t,a]of e){const{wrapped:e}=a,i=this[t];!0!==e||this._$AL.has(t)||void 0===i||this.C(t,void 0,a,i)}}let e=!1;const t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};x.elementStyles=[],x.shadowRootOptions={mode:"open"},x[b("elementProperties")]=new Map,x[b("finalized")]=new Map,g?.({ReactiveElement:x}),(u.reactiveElementVersions??=[]).push("2.1.2");const k=globalThis,$=e=>e,A=k.trustedTypes,T=A?A.createPolicy("lit-html",{createHTML:e=>e}):void 0,M="$lit$",D=`lit$${Math.random().toFixed(9).slice(2)}$`,z="?"+D,S=`<${z}>`,C=document,E=()=>C.createComment(""),P=e=>null===e||"object"!=typeof e&&"function"!=typeof e,j=Array.isArray,N="[ \t\n\f\r]",L=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,B=/-->/g,O=/>/g,I=RegExp(`>|${N}(?:([^\\s"'>=/]+)(${N}*=${N}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),q=/'/g,F=/"/g,R=/^(?:script|style|textarea|title)$/i,H=(e=>(t,...a)=>({_$litType$:e,strings:t,values:a}))(1),W=Symbol.for("lit-noChange"),K=Symbol.for("lit-nothing"),U=new WeakMap,V=C.createTreeWalker(C,129);function G(e,t){if(!j(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==T?T.createHTML(t):t}const Y=(e,t)=>{const a=e.length-1,i=[];let n,s=2===t?"<svg>":3===t?"<math>":"",r=L;for(let t=0;t<a;t++){const a=e[t];let o,l,d=-1,c=0;for(;c<a.length&&(r.lastIndex=c,l=r.exec(a),null!==l);)c=r.lastIndex,r===L?"!--"===l[1]?r=B:void 0!==l[1]?r=O:void 0!==l[2]?(R.test(l[2])&&(n=RegExp("</"+l[2],"g")),r=I):void 0!==l[3]&&(r=I):r===I?">"===l[0]?(r=n??L,d=-1):void 0===l[1]?d=-2:(d=r.lastIndex-l[2].length,o=l[1],r=void 0===l[3]?I:'"'===l[3]?F:q):r===F||r===q?r=I:r===B||r===O?r=L:(r=I,n=void 0);const h=r===I&&e[t+1].startsWith("/>")?" ":"";s+=r===L?a+S:d>=0?(i.push(o),a.slice(0,d)+M+a.slice(d)+D+h):a+D+(-2===d?t:h)}return[G(e,s+(e[a]||"<?>")+(2===t?"</svg>":3===t?"</math>":"")),i]};class J{constructor({strings:e,_$litType$:t},a){let i;this.parts=[];let n=0,s=0;const r=e.length-1,o=this.parts,[l,d]=Y(e,t);if(this.el=J.createElement(l,a),V.currentNode=this.el.content,2===t||3===t){const e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;null!==(i=V.nextNode())&&o.length<r;){if(1===i.nodeType){if(i.hasAttributes())for(const e of i.getAttributeNames())if(e.endsWith(M)){const t=d[s++],a=i.getAttribute(e).split(D),r=/([.?@])?(.*)/.exec(t);o.push({type:1,index:n,name:r[2],strings:a,ctor:"."===r[1]?te:"?"===r[1]?ae:"@"===r[1]?ie:ee}),i.removeAttribute(e)}else e.startsWith(D)&&(o.push({type:6,index:n}),i.removeAttribute(e));if(R.test(i.tagName)){const e=i.textContent.split(D),t=e.length-1;if(t>0){i.textContent=A?A.emptyScript:"";for(let a=0;a<t;a++)i.append(e[a],E()),V.nextNode(),o.push({type:2,index:++n});i.append(e[t],E())}}}else if(8===i.nodeType)if(i.data===z)o.push({type:2,index:n});else{let e=-1;for(;-1!==(e=i.data.indexOf(D,e+1));)o.push({type:7,index:n}),e+=D.length-1}n++}}static createElement(e,t){const a=C.createElement("template");return a.innerHTML=e,a}}function Z(e,t,a=e,i){if(t===W)return t;let n=void 0!==i?a._$Co?.[i]:a._$Cl;const s=P(t)?void 0:t._$litDirective$;return n?.constructor!==s&&(n?._$AO?.(!1),void 0===s?n=void 0:(n=new s(e),n._$AT(e,a,i)),void 0!==i?(a._$Co??=[])[i]=n:a._$Cl=n),void 0!==n&&(t=Z(e,n._$AS(e,t.values),n,i)),t}class Q{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:t},parts:a}=this._$AD,i=(e?.creationScope??C).importNode(t,!0);V.currentNode=i;let n=V.nextNode(),s=0,r=0,o=a[0];for(;void 0!==o;){if(s===o.index){let t;2===o.type?t=new X(n,n.nextSibling,this,e):1===o.type?t=new o.ctor(n,o.name,o.strings,this,e):6===o.type&&(t=new ne(n,this,e)),this._$AV.push(t),o=a[++r]}s!==o?.index&&(n=V.nextNode(),s++)}return V.currentNode=C,i}p(e){let t=0;for(const a of this._$AV)void 0!==a&&(void 0!==a.strings?(a._$AI(e,a,t),t+=a.strings.length-2):a._$AI(e[t])),t++}}class X{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,a,i){this.type=2,this._$AH=K,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=a,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const t=this._$AM;return void 0!==t&&11===e?.nodeType&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=Z(this,e,t),P(e)?e===K||null==e||""===e?(this._$AH!==K&&this._$AR(),this._$AH=K):e!==this._$AH&&e!==W&&this._(e):void 0!==e._$litType$?this.$(e):void 0!==e.nodeType?this.T(e):(e=>j(e)||"function"==typeof e?.[Symbol.iterator])(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==K&&P(this._$AH)?this._$AA.nextSibling.data=e:this.T(C.createTextNode(e)),this._$AH=e}$(e){const{values:t,_$litType$:a}=e,i="number"==typeof a?this._$AC(e):(void 0===a.el&&(a.el=J.createElement(G(a.h,a.h[0]),this.options)),a);if(this._$AH?._$AD===i)this._$AH.p(t);else{const e=new Q(i,this),a=e.u(this.options);e.p(t),this.T(a),this._$AH=e}}_$AC(e){let t=U.get(e.strings);return void 0===t&&U.set(e.strings,t=new J(e)),t}k(e){j(this._$AH)||(this._$AH=[],this._$AR());const t=this._$AH;let a,i=0;for(const n of e)i===t.length?t.push(a=new X(this.O(E()),this.O(E()),this,this.options)):a=t[i],a._$AI(n),i++;i<t.length&&(this._$AR(a&&a._$AB.nextSibling,i),t.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){const t=$(e).nextSibling;$(e).remove(),e=t}}setConnected(e){void 0===this._$AM&&(this._$Cv=e,this._$AP?.(e))}}class ee{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,a,i,n){this.type=1,this._$AH=K,this._$AN=void 0,this.element=e,this.name=t,this._$AM=i,this.options=n,a.length>2||""!==a[0]||""!==a[1]?(this._$AH=Array(a.length-1).fill(new String),this.strings=a):this._$AH=K}_$AI(e,t=this,a,i){const n=this.strings;let s=!1;if(void 0===n)e=Z(this,e,t,0),s=!P(e)||e!==this._$AH&&e!==W,s&&(this._$AH=e);else{const i=e;let r,o;for(e=n[0],r=0;r<n.length-1;r++)o=Z(this,i[a+r],t,r),o===W&&(o=this._$AH[r]),s||=!P(o)||o!==this._$AH[r],o===K?e=K:e!==K&&(e+=(o??"")+n[r+1]),this._$AH[r]=o}s&&!i&&this.j(e)}j(e){e===K?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class te extends ee{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===K?void 0:e}}class ae extends ee{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==K)}}class ie extends ee{constructor(e,t,a,i,n){super(e,t,a,i,n),this.type=5}_$AI(e,t=this){if((e=Z(this,e,t,0)??K)===W)return;const a=this._$AH,i=e===K&&a!==K||e.capture!==a.capture||e.once!==a.once||e.passive!==a.passive,n=e!==K&&(a===K||i);i&&this.element.removeEventListener(this.name,this,a),n&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}}class ne{constructor(e,t,a){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=a}get _$AU(){return this._$AM._$AU}_$AI(e){Z(this,e)}}const se=k.litHtmlPolyfillSupport;se?.(J,X),(k.litHtmlVersions??=[]).push("3.3.3");const re=globalThis;class oe extends x{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){const t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=((e,t,a)=>{const i=a?.renderBefore??t;let n=i._$litPart$;if(void 0===n){const e=a?.renderBefore??null;i._$litPart$=n=new X(t.insertBefore(E(),e),e,void 0,a??{})}return n._$AI(e),n})(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return W}}oe._$litElement$=!0,oe.finalized=!0,re.litElementHydrateSupport?.({LitElement:oe});const le=re.litElementPolyfillSupport;le?.({LitElement:oe}),(re.litElementVersions??=[]).push("4.2.2");const de=["#8B7CF6","#34D399","#FBBF24","#FB7185","#22D3EE","#C084FC","#A3E635","#FB923C","#F472B6","#60A5FA"],ce={attribute:!0,type:String,converter:v,reflect:!1,hasChanged:y},he=(e=ce,t,a)=>{const{kind:i,metadata:n}=a;let s=globalThis.litPropertyMetadata.get(n);if(void 0===s&&globalThis.litPropertyMetadata.set(n,s=new Map),"setter"===i&&((e=Object.create(e)).wrapped=!0),s.set(a.name,e),"accessor"===i){const{name:i}=a;return{set(a){const n=t.get.call(this);t.set.call(this,a),this.requestUpdate(i,n,e,!0,a)},init(t){return void 0!==t&&this.C(i,void 0,e,t),t}}}if("setter"===i){const{name:i}=a;return function(a){const n=this[i];t.call(this,a),this.requestUpdate(i,n,e,!0,a)}}throw Error("Unsupported decorator location: "+i)};function pe(e){return(t,a)=>"object"==typeof a?he(e,t,a):((e,t,a)=>{const i=t.hasOwnProperty(a);return t.constructor.createProperty(a,e),i?Object.getOwnPropertyDescriptor(t,a):void 0})(e,t,a)}function _e(e){return pe({...e,state:!0,attribute:!1})}function ue(e,t){const a=new Date(e);return a.setDate(a.getDate()+t),a}function me(e){return 60*e.getHours()+e.getMinutes()}function fe(e,t){const a=new Date(e);a.setHours(0,0,0,0);const i=new Date(t);return i.setHours(0,0,0,0),Math.round((i.getTime()-a.getTime())/864e5)}function ge(e){if(!e||"string"!=typeof e.start)return e;const t=t=>!0===e.all_day||/^\d{4}-\d{2}-\d{2}$/.test(t)?{date:t}:{dateTime:t};return{...e,start:t(e.start),end:t("string"==typeof e.end?e.end:e.start)}}function be(e,t,a,i){const n=!e?.start?.dateTime;let s,r;if(n){if(!e?.start?.date)return null;s=new Date(`${e.start.date}T00:00:00`),r=e.end?.date?new Date(`${e.end.date}T00:00:00`):ue(s,1)}else s=new Date(e.start.dateTime),r=new Date(e.end?.dateTime??e.start.dateTime);return isNaN(s.getTime())||isNaN(r.getTime())?null:(r.getTime()<=s.getTime()&&(r=n?ue(s,1):new Date(s.getTime()+6e4)),{personIdx:t,calendar:a,uid:e.uid,recurrence_id:e.recurrence_id,rrule:e.rrule,summary:e.summary||"Termin",source:"string"==typeof e.summary?e.summary:void 0,description:e.description,location:e.location,allDay:n,start:s,end:r,color:i,tentative:!1})}function ve(e,t,a){const i=[],n=new Date(e.start);n.setHours(0,0,0,0);const s=new Date(e.end.getTime()-1),r=Math.max(1,fe(n,s)+1);for(let s=0;s<a;s++){const a=ue(t,s),o=ue(a,1),l=Math.max(e.start.getTime(),a.getTime()),d=Math.min(e.end.getTime(),o.getTime());if(d<=l)continue;const c=e.allDay||l<=a.getTime()?0:me(new Date(l)),h=e.allDay||d>=o.getTime()?1440:me(new Date(d)),p=r>1?fe(n,a)+1:void 0;i.push({part:p,parts:r>1?r:void 0,ref:e,personIdx:e.personIdx,day:s,startMin:c,endMin:Math.min(h,1440),title:e.summary,location:e.location,allDay:e.allDay,color:e.color,continuesBefore:e.start.getTime()<a.getTime(),continuesAfter:e.end.getTime()>o.getTime()})}return i}function ye(e){const t=[...e].sort((e,t)=>e.startMin-t.startMin||e.endMin-t.endMin),a=[];let i=[],n=-1,s=0;const r=[],o=()=>{if(i.length){const e=Math.max(...i.map(e=>e.col))+1;i.forEach(t=>{t.cols=e,t.cluster=s;let a=e;for(const e of i)e!==t&&e.col>t.col&&e.startMin<t.endMin&&e.endMin>t.startMin&&(a=Math.min(a,e.col));t.span=Math.max(1,a-t.col)}),s++}i=[]};for(const e of t){i.length&&e.startMin>=n&&(o(),r.length=0);let t=r.findIndex(t=>t<=e.startMin);-1===t?(t=r.length,r.push(e.endMin)):r[t]=e.endMin;const l={...e,col:t,cols:1,span:1,cluster:s};i.push(l),a.push(l),n=1===i.length?e.endMin:Math.max(n,e.endMin)}return o(),a}const we=/^(zu ?hause|daheim|home|at home)$/i;const xe=["abholen","abholung","bringen","hinbringen","fahrdienst","fahrt","pick up","pick-up","pickup","drop off","drop-off","ride"],ke=e=>e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");function $e(e,t){const a=t.map(e=>e.trim()).filter(Boolean);if(!e||0===a.length)return!1;return new RegExp(`(^|[^\\p{L}\\p{N}])(${a.map(ke).join("|")})($|[^\\p{L}\\p{N}])`,"iu").test(e)}function Ae(e,t){const a=`${e.summary} ${e.description??""}`,i=t.find(e=>e.name&&$e(a,[e.name]));return i?i.idx:t.some(t=>t.idx===e.personIdx)?e.personIdx:void 0}const Te=/geburtstag|birthday|b-?day|🎂/iu,Me=/\s*\(\s*\*?\s*((?:18|19|20)\d{2})\s*\)|\s*\*\s*((?:18|19|20)\d{2})\b/u;function De(e,t){const a=ze(t.trim());if(!a)return null;const i=e.trimStart();if(!ze(i).startsWith(a))return null;const n=i.slice(a.length);return/^[\p{L}\p{N}_]/u.test(n)?null:n.replace(/^[\s\-–—:|/,.]+/u,"")}function ze(e){let t="";for(const a of e){const e=a.normalize("NFD").replace(/\p{M}+/gu,"").toLowerCase();t+=e.length===a.length?e:a}return t}const Se="(?:[\\p{L}\\p{N}_]+(?:['’.\\-][\\p{L}\\p{N}_]+)*|\\p{Extended_Pictographic}\\uFE0F?)",Ce="[+/&]|\\s+[+/&]\\s+",Ee=`${Ce}|\\s*,\\s*|\\s+(?:und|and|u\\.|en|et|y)\\s+`,Pe=`${Se}(?:(?:${Ee})${Se})*`,je=new RegExp(`^\\s*(${Se}(?:(?:${Ee})${Se})+)(?:\\s*[:|–—-]\\s*|$)`,"iu"),Ne=new RegExp(`^\\s*(${Se}(?:(?:${Ce})${Se})+)(?:\\s*[:|–—-]\\s*|\\s+|$)`,"iu"),Le=new RegExp(`^\\s*[([]\\s*(${Pe})\\s*[)\\]]\\s*(?:[:|–—-]\\s*)?`,"iu"),Be=new RegExp(`\\s*[([]\\s*(${Pe})\\s*[)\\]]\\s*$`,"iu"),Oe=e=>e.split(new RegExp(Ee,"iu")).map(e=>ze(e.trim())).filter(Boolean);function Ie(e,t){const a=ze(t.trim().replace(/[\s:|/,.–—-]+$/u,"")),i=function(e){let t=Le.exec(e);return t?{flags:Oe(t[1]),rest:e.slice(t[0].length).trim()}:(t=Be.exec(e),t&&t.index>0?{flags:Oe(t[1]),rest:e.slice(0,t.index).trim()}:(t=je.exec(e)??Ne.exec(e),t?{flags:Oe(t[1]),rest:e.slice(t[0].length).trim()}:null))}(e);if(i&&a&&i.flags.includes(a))return i.rest;const n=De(e,t);if(null!==n||!a)return n;const s=e.trimStart(),r=ze(s.slice(0,a.length)),o=s.slice(a.length);return r===a&&/^\s*(?:[:|/]|\s[–—-]\s)/u.test(o)?De(e,a):null}function qe(e){return(Array.isArray(e)?e:"string"==typeof e?e.split(/[;,]/):[]).map(e=>String(e).trim()).filter(Boolean)}function Fe(e,t){const a=qe(t).sort((e,t)=>t.length-e.length);for(const t of a){const a=Ie(e,t);if(null!==a)return a}return null}function Re(e,t){const a=[];return t.forEach((t,i)=>{const n=Fe(e,t.claim_prefix);null!==n&&a.push({idx:i,rest:n})}),a}function He(e,t){const a=ze(e).split(/\s+/).filter(Boolean);if(!a.length)return!0;const i=ze(t.filter(Boolean).join(" \n "));return a.every(e=>i.includes(e))}const We=[[/^(sonntag|sonntags|so|sunday|sundays|sun)$/,0],[/^(montag|montags|mo|monday|mondays|mon)$/,1],[/^(dienstag|dienstags|di|tuesday|tuesdays|tue|tues)$/,2],[/^(mittwoch|mittwochs|mi|wednesday|wednesdays|wed)$/,3],[/^(donnerstag|donnerstags|do|thursday|thursdays|thu|thurs)$/,4],[/^(freitag|freitags|fr|friday|fridays|fri)$/,5],[/^(samstag|samstags|sa|sonnabend|saturday|saturdays|sat)$/,6]],Ke=new Set(["so","mo","di","mi","do","fr","sa","sun","mon","tue","wed","thu","fri","sat"]),Ue=new Set(["um","am","an","ab","at","on","the","der","den","die","das","von","from","for"]);function Ve(e){for(const[t,a]of We)if(t.test(e))return a}function Ge(e){if(!e)return[];const t=e.split(/\r?\n/).map(e=>e.trim()),a=[];let i=!1;for(const e of t){if(/^(zutaten|ingredients|einkauf|shopping)\s*:?\s*$/i.test(e)){i=!0;continue}const t=e.match(/^(?:[-*•–·]|\d+[.)])\s+(.+)$/);t?a.push(t[1].trim()):e?i&&a.push(e):i=!1}return a.filter(Boolean)}const Ye=e=>{const t="string"==typeof e?e.trim().match(/^(\d{1,2})[:.](\d{2})$/):null;if(!t)return;const a=Number(t[1]),i=Number(t[2]);return a<24&&i<60?60*a+i:void 0};function Je(e){let t=e;if("string"==typeof t){const e=t,a=e.indexOf("["),i=e.lastIndexOf("]"),n=e.indexOf("{"),s=e.lastIndexOf("}"),r=e=>{try{return JSON.parse(e)}catch(e){return}};t=(a>=0&&i>a?r(e.slice(a,i+1)):void 0)??(n>=0&&s>n?r(e.slice(n,s+1)):void 0)}if(t&&!Array.isArray(t)&&"object"==typeof t){const e=t.events;if("string"==typeof e)return Je(e);t=e}if(!Array.isArray(t))return[];const a=[];for(const e of t){if(!e||"object"!=typeof e)continue;const t=e,i=String(t.title??t.summary??"").trim(),n="string"==typeof t.date?t.date.trim().match(/^(\d{4})-(\d{2})-(\d{2})/):null;if(!i||!n)continue;const s=new Date(Number(n[1]),Number(n[2])-1,Number(n[3]));if(s.getMonth()!==Number(n[2])-1)continue;const r=Ye(t.start??t.time);let o=void 0===r?void 0:Ye(t.end);void 0!==o&&void 0!==r&&o<=r&&(o=void 0);const l="string"==typeof t.person&&t.person.trim()?t.person.trim():void 0;a.push({title:i.slice(0,200),date:s,startMin:r,endMin:o,person:l})}return a.sort((e,t)=>e.date.getTime()-t.date.getTime()||(e.startMin??-1)-(t.startMin??-1))}const Ze={search:"Search",search_ph:"Search events …",search_close:"Close search",search_hits:"{n} found",search_none:"Nothing found in this period",board_title:"Family board",day:"Day",week:"Week",month:"Month",agenda:"Agenda",timeline:"Timeline",now:"Now",family:"Family",all_day:"all-day",this_week:"This week",prev_week:"Previous week",next_week:"Next week",prev_month:"Previous month",next_month:"Next month",today:"Today",tomorrow:"Tomorrow",yesterday:"Yesterday",open_map:"Map",status_home:"home",status_away:"away",add_event:"Add event",new_event:"New event",event:"Event",edit_event:"Edit event",close:"Close",field_title:"Title",field_all_day:"All-day",field_repeat:"Repeat",field_repeat_until:"Until (optional)",repeat_none:"Never",repeat_daily:"Every day",repeat_weekly:"Every week",repeat_biweekly:"Every 2 weeks",task_check:"Check off",task_add:"Task",meal_loading:"Fetching the recipe …",imp_photo:"Or a photo of the letter",qr_event:"On my phone",qr_map:"Way there",qr_event_hint:"Point the phone camera at it and add the event to your own calendar.",qr_map_hint:"Point the phone camera at it to get directions.",dnd:"Do not disturb",dnd_note:"{name} has do not disturb on – the message arrives quietly.",ping_urgent:"rings even on do not disturb",tasks:"Tasks",tasks_open:"{n} open",tasks_overdue:"Overdue",tasks_today:"Today",tasks_later:"Coming up",tasks_nodate:"No date",tasks_all_done:"All done 🎉",tasks_none:"No task lists yet: give a person their todo lists under People → Task lists.",imp_title:"Dates from a letter",imp_paste:"Paste the letter or e-mail text here",imp_hint:"Home Assistant's AI finds the dates. You check them before anything is saved.",imp_find:"Find dates",imp_busy:"Reading …",imp_none:"No dates found.",imp_save:"Save {n} events",imp_saved:"{n} events saved",imp_who:"Who",imp_failed:"The AI could not read it",meal_ingredients:"Ingredients",meal_to_list:"Put {n} on {list}",meal_all_there:"Everything is on the list already",meal_added:"{n} added to {list}",quick_add:"New event",quick_ph:"e.g. Ben football Saturday 11am",quick_hint:"Type who, what, when – Enter opens it to check",list_add:"Add item",task_done:"Done: {task}",undo:"Undo",overdue_count:"{n} overdue",repeat_monthly:"Every month",repeat_yearly:"Every year",err_until_before:"The series cannot end before it starts.",field_start:"Start",field_end:"End",field_location:"Location",field_note:"Note",field_calendar:"Calendar",recurring:"Recurring event",recur_this:"This event only",recur_future:"This and following",read_only:"This calendar is read-only.",delete:"Delete",cancel:"Cancel",save:"Save",err_invalid:"Please enter valid times.",err_end_before:"End is before start.",err_end_equal:"End must be after start.",save_failed:"Saving failed.",also_for:"Also for",save_failed_for:"Saved, but not for:",delete_failed:"Deleting failed.",default_title:"Event",load_error:"Calendar could not be loaded.",err_no_persons:"Please configure at least one person under 'persons'.",no_events:"No events.",more_events:"more events",focus_next:"next",focus_free:"free",until:"until",alert_conflict:"two events at once",alert_gap:"gap between events",alert_empty:"nobody home",alert_late:"still at home",private:"Private",turns_age:"turns {n}",saver_close:"Photos – tap to show the board",alert_no_driver:"no driver",alert_driver_busy:"is busy",ride_by:"Driver:",task_due:"task due",task_overdue:"task overdue",since:"since",eta_home:"home in {n} min",ping_to:"Message to {name}",ping_sent:"Sent to {name}",ping_failed:"Could not send the message.",ping_answer:"Answer",ping_asks:"(asks for an answer)",ping_q1:"Back in 10 min",ping_q2:"Running late",ping_t1:"🍽️ Dinner's ready",ping_t2:"📞 Please call",ping_t3:"🛒 Please pick up groceries",ping_t4:"? 🕐 When are you home?",message_hide:"Hide message",pinboard:"Pin board",pin_add:"Note",filter_all:"All",filter_people:"Show people",pins_n:"{n} notes",pin_done:"Done"},Qe={en:Ze,de:{search:"Suchen",search_ph:"Termine durchsuchen …",search_close:"Suche schließen",search_hits:"{n} Treffer",search_none:"Nichts gefunden in diesem Zeitraum",board_title:"Familienplan",day:"Tag",week:"Woche",month:"Monat",agenda:"Agenda",timeline:"Zeitstrahl",now:"Jetzt",family:"Familie",all_day:"ganztägig",this_week:"Diese Woche",prev_week:"Vorherige Woche",next_week:"Nächste Woche",prev_month:"Vorheriger Monat",next_month:"Nächster Monat",today:"Heute",tomorrow:"Morgen",yesterday:"Gestern",open_map:"Karte",status_home:"zuhause",status_away:"unterwegs",add_event:"Termin hinzufügen",new_event:"Neuer Termin",event:"Termin",edit_event:"Termin bearbeiten",close:"Schließen",field_title:"Titel",field_all_day:"Ganztägig",field_repeat:"Wiederholen",field_repeat_until:"Bis (optional)",repeat_none:"Nie",repeat_daily:"Jeden Tag",repeat_weekly:"Jede Woche",repeat_biweekly:"Alle 2 Wochen",task_check:"Abhaken",task_add:"Aufgabe",meal_loading:"Rezept wird geholt …",imp_photo:"Oder ein Foto vom Brief",qr_event:"Aufs Handy",qr_map:"Weg dorthin",qr_event_hint:"Mit der Handykamera scannen und den Termin in den eigenen Kalender übernehmen.",qr_map_hint:"Mit der Handykamera scannen und den Weg anzeigen lassen.",dnd:"Nicht stören",dnd_note:"{name} hat „Nicht stören“ an – die Nachricht kommt still an.",ping_urgent:"klingelt auch bei „Nicht stören“",tasks:"Aufgaben",tasks_open:"{n} offen",tasks_overdue:"Überfällig",tasks_today:"Heute",tasks_later:"Demnächst",tasks_nodate:"Ohne Datum",tasks_all_done:"Alles erledigt 🎉",tasks_none:"Noch keine Aufgabenlisten: unter Personen → Aufgabenlisten einer Person ihre Todo-Listen geben.",imp_title:"Termine aus einem Brief",imp_paste:"Text vom Elternbrief oder der Mail hier einfügen",imp_hint:"Die KI in Home Assistant findet die Termine. Du prüfst sie, bevor etwas gespeichert wird.",imp_find:"Termine finden",imp_busy:"Wird gelesen …",imp_none:"Keine Termine gefunden.",imp_save:"{n} Termine übernehmen",imp_saved:"{n} Termine gespeichert",imp_who:"Wer",imp_failed:"Die KI konnte den Text nicht lesen",meal_ingredients:"Zutaten",meal_to_list:"{n} auf {list} setzen",meal_all_there:"Alles steht schon auf der Liste",meal_added:"{n} auf {list} gesetzt",quick_add:"Neuer Termin",quick_ph:"z. B. Ben Fußball Samstag 11 Uhr",quick_hint:"Wer, was, wann – Enter öffnet ihn zum Prüfen",list_add:"Eintrag hinzufügen",task_done:"Erledigt: {task}",undo:"Rückgängig",overdue_count:"{n} überfällig",repeat_monthly:"Jeden Monat",repeat_yearly:"Jedes Jahr",err_until_before:"Die Serie kann nicht vor ihrem Beginn enden.",field_start:"Start",field_end:"Ende",field_location:"Ort",field_note:"Notiz",field_calendar:"Kalender",recurring:"Wiederkehrender Termin",recur_this:"Nur dieser Termin",recur_future:"Dieser und folgende",read_only:"Dieser Kalender ist schreibgeschützt.",delete:"Löschen",cancel:"Abbrechen",save:"Speichern",err_invalid:"Bitte gültige Zeiten angeben.",err_end_before:"Ende liegt vor dem Start.",err_end_equal:"Ende muss nach dem Start liegen.",save_failed:"Speichern fehlgeschlagen.",also_for:"Auch für",save_failed_for:"Gespeichert, aber nicht für:",delete_failed:"Löschen fehlgeschlagen.",default_title:"Termin",load_error:"Kalender konnte nicht geladen werden.",err_no_persons:"Bitte mindestens eine Person unter 'persons' konfigurieren.",no_events:"Keine Termine.",more_events:"weitere Termine",focus_next:"als Nächstes",focus_free:"frei",until:"bis",alert_conflict:"zwei Termine gleichzeitig",alert_gap:"Lücke zwischen Terminen",alert_empty:"niemand zuhause",alert_late:"noch zuhause",private:"Privat",turns_age:"wird {n}",saver_close:"Fotos – antippen zeigt das Board",alert_no_driver:"kein Fahrer",alert_driver_busy:"ist belegt",ride_by:"Fahrer:",task_due:"Aufgabe fällig",task_overdue:"Aufgabe überfällig",since:"seit",eta_home:"in {n} Min. zuhause",ping_to:"Nachricht an {name}",ping_sent:"Gesendet an {name}",ping_failed:"Nachricht konnte nicht gesendet werden.",ping_answer:"Antworten",ping_asks:"(bittet um Antwort)",ping_q1:"Bin in 10 Min. da",ping_q2:"Wird später",ping_t1:"🍽️ Essen ist fertig",ping_t2:"📞 Ruf bitte an",ping_t3:"🛒 Bitte einkaufen",ping_t4:"? 🕐 Wann kommst du?",message_hide:"Nachricht ausblenden",pinboard:"Pinnwand",pin_add:"Notiz",filter_all:"Alle",filter_people:"Personen zeigen",pins_n:"{n} Notizen",pin_done:"Erledigt"},nl:{search:"Zoeken",search_ph:"Afspraken doorzoeken …",search_close:"Zoeken sluiten",search_hits:"{n} gevonden",search_none:"Niets gevonden in deze periode",board_title:"Gezinsbord",day:"Dag",week:"Week",month:"Maand",agenda:"Agenda",timeline:"Tijdlijn",now:"Nu",family:"Gezin",all_day:"hele dag",this_week:"Deze week",prev_week:"Vorige week",next_week:"Volgende week",prev_month:"Vorige maand",next_month:"Volgende maand",today:"Vandaag",tomorrow:"Morgen",yesterday:"Gisteren",open_map:"Kaart",status_home:"thuis",status_away:"afwezig",add_event:"Afspraak toevoegen",new_event:"Nieuwe afspraak",event:"Afspraak",edit_event:"Afspraak bewerken",close:"Sluiten",field_title:"Titel",field_all_day:"Hele dag",field_repeat:"Herhalen",field_repeat_until:"Tot (optioneel)",repeat_none:"Nooit",repeat_daily:"Elke dag",repeat_weekly:"Elke week",repeat_biweekly:"Om de 2 weken",task_check:"Afvinken",task_add:"Taak",meal_loading:"Recept wordt opgehaald …",imp_photo:"Of een foto van de brief",qr_event:"Op mijn telefoon",qr_map:"Route",qr_event_hint:"Scan met de camera en zet de afspraak in je eigen agenda.",qr_map_hint:"Scan met de camera voor de route.",dnd:"Niet storen",dnd_note:"{name} heeft niet storen aan – het bericht komt stil binnen.",ping_urgent:"klinkt ook bij niet storen",tasks:"Taken",tasks_open:"{n} open",tasks_overdue:"Te laat",tasks_today:"Vandaag",tasks_later:"Binnenkort",tasks_nodate:"Zonder datum",tasks_all_done:"Alles klaar 🎉",tasks_none:"Nog geen takenlijsten: geef een persoon onder Personen → Takenlijsten zijn lijsten.",imp_title:"Afspraken uit een brief",imp_paste:"Plak hier de tekst van de brief of e-mail",imp_hint:"De AI in Home Assistant vindt de data. Jij controleert ze voordat iets wordt opgeslagen.",imp_find:"Data zoeken",imp_busy:"Bezig met lezen …",imp_none:"Geen data gevonden.",imp_save:"{n} afspraken opslaan",imp_saved:"{n} afspraken opgeslagen",imp_who:"Wie",imp_failed:"De AI kon het niet lezen",meal_ingredients:"Ingrediënten",meal_to_list:"{n} op {list} zetten",meal_all_there:"Alles staat al op de lijst",meal_added:"{n} op {list} gezet",quick_add:"Nieuwe afspraak",quick_ph:"bijv. Ben football Saturday 11am",quick_hint:"Wie, wat, wanneer (Duits of Engels) – Enter opent hem",list_add:"Item toevoegen",task_done:"Klaar: {task}",undo:"Ongedaan maken",overdue_count:"{n} te laat",repeat_monthly:"Elke maand",repeat_yearly:"Elk jaar",err_until_before:"De reeks kan niet eindigen voordat deze begint.",field_start:"Start",field_end:"Einde",field_location:"Locatie",field_note:"Notitie",field_calendar:"Agenda",recurring:"Terugkerende afspraak",recur_this:"Alleen deze afspraak",recur_future:"Deze en volgende",read_only:"Deze agenda is alleen-lezen.",delete:"Verwijderen",cancel:"Annuleren",save:"Opslaan",err_invalid:"Voer geldige tijden in.",err_end_before:"Eindtijd ligt vóór de starttijd.",err_end_equal:"Eindtijd moet na de starttijd liggen.",save_failed:"Opslaan mislukt.",also_for:"Ook voor",save_failed_for:"Opgeslagen, maar niet voor:",delete_failed:"Verwijderen mislukt.",default_title:"Afspraak",load_error:"Agenda kon niet worden geladen.",err_no_persons:"Configureer minimaal één persoon onder 'persons'.",no_events:"Geen afspraken.",more_events:"meer afspraken",focus_next:"straks",focus_free:"vrij",until:"tot",alert_conflict:"twee afspraken tegelijk",alert_gap:"gat tussen afspraken",alert_empty:"niemand thuis",alert_late:"nog thuis",private:"Privé",turns_age:"wordt {n}",saver_close:"Foto's – tik om het bord te tonen",alert_no_driver:"geen bestuurder",alert_driver_busy:"is bezet",ride_by:"Rijdt:",task_due:"taak vandaag",task_overdue:"taak te laat",since:"sinds",eta_home:"over {n} min thuis",ping_to:"Bericht aan {name}",ping_sent:"Verzonden aan {name}",ping_failed:"Bericht kon niet worden verzonden.",ping_answer:"Antwoorden",ping_asks:"(vraagt om antwoord)",ping_q1:"Over 10 min thuis",ping_q2:"Wordt later",ping_t1:"🍽️ Het eten is klaar",ping_t2:"📞 Bel even",ping_t3:"🛒 Wil je boodschappen doen?",ping_t4:"? 🕐 Hoe laat ben je thuis?",message_hide:"Bericht verbergen",pinboard:"Prikbord",pin_add:"Notitie",filter_all:"Iedereen",filter_people:"Personen tonen",pins_n:"{n} notities",pin_done:"Klaar"},fr:{search:"Rechercher",search_ph:"Rechercher des événements …",search_close:"Fermer la recherche",search_hits:"{n} trouvé(s)",search_none:"Rien trouvé sur cette période",board_title:"Tableau familial",day:"Jour",week:"Semaine",month:"Mois",agenda:"Agenda",timeline:"Chronologie",now:"Maintenant",family:"Famille",all_day:"toute la journée",this_week:"Cette semaine",prev_week:"Semaine précédente",next_week:"Semaine suivante",prev_month:"Mois précédent",next_month:"Mois suivant",today:"Aujourd'hui",tomorrow:"Demain",yesterday:"Hier",open_map:"Carte",status_home:"à la maison",status_away:"absent",add_event:"Ajouter un événement",new_event:"Nouvel événement",event:"Événement",edit_event:"Modifier l'événement",close:"Fermer",field_title:"Titre",field_all_day:"Toute la journée",field_repeat:"Répéter",field_repeat_until:"Jusqu'au (optionnel)",repeat_none:"Jamais",repeat_daily:"Chaque jour",repeat_weekly:"Chaque semaine",repeat_biweekly:"Toutes les 2 semaines",task_check:"Cocher",task_add:"Tâche",meal_loading:"Chargement de la recette …",imp_photo:"Ou une photo de la lettre",qr_event:"Sur mon téléphone",qr_map:"Itinéraire",qr_event_hint:"Scannez avec l’appareil photo et ajoutez l’événement à votre calendrier.",qr_map_hint:"Scannez avec l’appareil photo pour l’itinéraire.",dnd:"Ne pas déranger",dnd_note:"{name} est en mode ne pas déranger – le message arrive en silence.",ping_urgent:"sonne même en ne pas déranger",tasks:"Tâches",tasks_open:"{n} ouvertes",tasks_overdue:"En retard",tasks_today:"Aujourd’hui",tasks_later:"À venir",tasks_nodate:"Sans date",tasks_all_done:"Tout est fait 🎉",tasks_none:"Pas encore de listes : donnez ses listes todo à une personne sous Personnes → Listes de tâches.",imp_title:"Dates d’une lettre",imp_paste:"Collez ici le texte de la lettre ou de l’e-mail",imp_hint:"L’IA de Home Assistant trouve les dates. Vous les vérifiez avant tout enregistrement.",imp_find:"Trouver les dates",imp_busy:"Lecture …",imp_none:"Aucune date trouvée.",imp_save:"Enregistrer {n} événements",imp_saved:"{n} événements enregistrés",imp_who:"Qui",imp_failed:"L’IA n’a pas pu le lire",meal_ingredients:"Ingrédients",meal_to_list:"Ajouter {n} à {list}",meal_all_there:"Tout est déjà sur la liste",meal_added:"{n} ajouté(s) à {list}",quick_add:"Nouvel événement",quick_ph:"ex. Ben football Saturday 11am",quick_hint:"Qui, quoi, quand (allemand ou anglais) – Entrée l’ouvre",list_add:"Ajouter un élément",task_done:"Fait : {task}",undo:"Annuler",overdue_count:"{n} en retard",repeat_monthly:"Chaque mois",repeat_yearly:"Chaque année",err_until_before:"La série ne peut pas se terminer avant d'avoir commencé.",field_start:"Début",field_end:"Fin",field_location:"Lieu",field_note:"Note",field_calendar:"Calendrier",recurring:"Événement récurrent",recur_this:"Cet événement uniquement",recur_future:"Celui-ci et les suivants",read_only:"Ce calendrier est en lecture seule.",delete:"Supprimer",cancel:"Annuler",save:"Enregistrer",err_invalid:"Veuillez saisir des heures valides.",err_end_before:"La fin précède le début.",err_end_equal:"La fin doit être après le début.",save_failed:"Échec de l'enregistrement.",also_for:"Aussi pour",save_failed_for:"Enregistré, mais pas pour :",delete_failed:"Échec de la suppression.",default_title:"Événement",load_error:"Impossible de charger le calendrier.",err_no_persons:"Veuillez configurer au moins une personne sous 'persons'.",no_events:"Aucun événement.",more_events:"autres événements",focus_next:"à suivre",focus_free:"libre",until:"jusqu'à",alert_conflict:"deux événements en même temps",alert_gap:"creux entre deux événements",alert_empty:"personne à la maison",alert_late:"encore à la maison",private:"Privé",turns_age:"aura {n} ans",saver_close:"Photos – toucher pour afficher le tableau",alert_no_driver:"aucun conducteur",alert_driver_busy:"est occupé(e)",ride_by:"Conducteur :",task_due:"tâche du jour",task_overdue:"tâche en retard",since:"depuis",eta_home:"à la maison dans {n} min",ping_to:"Message à {name}",ping_sent:"Envoyé à {name}",ping_failed:"Le message n'a pas pu être envoyé.",ping_answer:"Répondre",ping_asks:"(attend une réponse)",ping_q1:"Là dans 10 min",ping_q2:"Je serai en retard",ping_t1:"🍽️ À table !",ping_t2:"📞 Appelle-moi",ping_t3:"🛒 Fais les courses, s'il te plaît",ping_t4:"? 🕐 Tu rentres quand ?",message_hide:"Masquer le message",pinboard:"Tableau d'affichage",pin_add:"Note",filter_all:"Tous",filter_people:"Afficher les personnes",pins_n:"{n} notes",pin_done:"Fait"},es:{search:"Buscar",search_ph:"Buscar eventos …",search_close:"Cerrar búsqueda",search_hits:"{n} encontrados",search_none:"Nada encontrado en este periodo",board_title:"Panel familiar",day:"Día",week:"Semana",month:"Mes",agenda:"Agenda",timeline:"Línea de tiempo",now:"Ahora",family:"Familia",all_day:"todo el día",this_week:"Esta semana",prev_week:"Semana anterior",next_week:"Semana siguiente",prev_month:"Mes anterior",next_month:"Mes siguiente",today:"Hoy",tomorrow:"Mañana",yesterday:"Ayer",open_map:"Mapa",status_home:"en casa",status_away:"fuera",add_event:"Añadir evento",new_event:"Nuevo evento",event:"Evento",edit_event:"Editar evento",close:"Cerrar",field_title:"Título",field_all_day:"Todo el día",field_repeat:"Repetir",field_repeat_until:"Hasta (opcional)",repeat_none:"Nunca",repeat_daily:"Cada día",repeat_weekly:"Cada semana",repeat_biweekly:"Cada 2 semanas",task_check:"Marcar como hecha",task_add:"Tarea",meal_loading:"Cargando la receta …",imp_photo:"O una foto de la carta",qr_event:"En mi teléfono",qr_map:"Cómo llegar",qr_event_hint:"Escanéalo con la cámara y añade el evento a tu calendario.",qr_map_hint:"Escanéalo con la cámara para ver la ruta.",dnd:"No molestar",dnd_note:"{name} tiene no molestar activado: el mensaje llega en silencio.",ping_urgent:"suena incluso con no molestar",tasks:"Tareas",tasks_open:"{n} pendientes",tasks_overdue:"Atrasadas",tasks_today:"Hoy",tasks_later:"Próximamente",tasks_nodate:"Sin fecha",tasks_all_done:"Todo hecho 🎉",tasks_none:"Aún no hay listas: asigna a una persona sus listas en Personas → Listas de tareas.",imp_title:"Fechas de una carta",imp_paste:"Pega aquí el texto de la carta o del correo",imp_hint:"La IA de Home Assistant encuentra las fechas. Las revisas antes de guardar nada.",imp_find:"Buscar fechas",imp_busy:"Leyendo …",imp_none:"No se encontraron fechas.",imp_save:"Guardar {n} eventos",imp_saved:"{n} eventos guardados",imp_who:"Quién",imp_failed:"La IA no pudo leerlo",meal_ingredients:"Ingredientes",meal_to_list:"Añadir {n} a {list}",meal_all_there:"Todo está ya en la lista",meal_added:"{n} añadido(s) a {list}",quick_add:"Nuevo evento",quick_ph:"p. ej. Ben football Saturday 11am",quick_hint:"Quién, qué, cuándo (alemán o inglés) – Intro lo abre",list_add:"Añadir elemento",task_done:"Hecho: {task}",undo:"Deshacer",overdue_count:"{n} atrasadas",repeat_monthly:"Cada mes",repeat_yearly:"Cada año",err_until_before:"La serie no puede terminar antes de empezar.",field_start:"Inicio",field_end:"Fin",field_location:"Ubicación",field_note:"Nota",field_calendar:"Calendario",recurring:"Evento recurrente",recur_this:"Solo este evento",recur_future:"Este y los siguientes",read_only:"Este calendario es de solo lectura.",delete:"Eliminar",cancel:"Cancelar",save:"Guardar",err_invalid:"Introduce horas válidas.",err_end_before:"El fin es anterior al inicio.",err_end_equal:"El fin debe ser posterior al inicio.",save_failed:"Error al guardar.",also_for:"También para",save_failed_for:"Guardado, pero no para:",delete_failed:"Error al eliminar.",default_title:"Evento",load_error:"No se pudo cargar el calendario.",err_no_persons:"Configura al menos una persona en 'persons'.",no_events:"Sin eventos.",more_events:"eventos más",focus_next:"próximo",focus_free:"libre",until:"hasta",alert_conflict:"dos eventos a la vez",alert_gap:"hueco entre eventos",alert_empty:"nadie en casa",alert_late:"aún en casa",private:"Privado",turns_age:"cumple {n}",saver_close:"Fotos – toca para mostrar el panel",alert_no_driver:"sin conductor",alert_driver_busy:"está ocupado/a",ride_by:"Conductor:",task_due:"tarea para hoy",task_overdue:"tarea atrasada",since:"desde",eta_home:"en casa en {n} min",ping_to:"Mensaje para {name}",ping_sent:"Enviado a {name}",ping_failed:"No se pudo enviar el mensaje.",ping_answer:"Responder",ping_asks:"(pide respuesta)",ping_q1:"Llego en 10 min",ping_q2:"Llegaré tarde",ping_t1:"🍽️ La comida está lista",ping_t2:"📞 Llámame, por favor",ping_t3:"🛒 Haz la compra, por favor",ping_t4:"? 🕐 ¿Cuándo llegas?",message_hide:"Ocultar mensaje",pinboard:"Tablón",pin_add:"Nota",filter_all:"Todos",filter_people:"Mostrar personas",pins_n:"{n} notas",pin_done:"Hecho"}};function Xe(e){return(e?.locale?.language||navigator?.language||"en").toLowerCase().split("-")[0]}function et(e,t){const a=Xe(e);return Qe[a]?.[t]??Ze[t]??t}function tt(e){return e?.locale?.language||navigator?.language||"en"}function at(e){const t=e?.locale?.time_format;if("12"===t)return!0;if("24"===t)return!1;const a=new Intl.DateTimeFormat(tt(e),{hour:"numeric"}).format(new Date(2020,0,1,13));return/\s?[AaPp]\.?[Mm]\.?/.test(a)||/1\s?PM/i.test(a)}function it(e,t){return new Intl.DateTimeFormat(tt(e),{hour:at(e)?"numeric":"2-digit",minute:"2-digit",hour12:at(e)}).format(t)}function nt(e,t){const a=new Date(2020,0,1,0,0,0,0);return a.setMinutes(t),it(e,a)}function st(e,t,a=1){const i=new Intl.DateTimeFormat(tt(e),{weekday:t}),n=Array.from({length:7},(e,t)=>{const a=i.format(new Date(2024,0,7+t));return a.charAt(0).toUpperCase()+a.slice(1)});return Array.from({length:7},(e,t)=>n[(a+t)%7])}function rt(e,t){const a=t.getTime()-Date.now();if(a<=0)return"";const i=new Intl.RelativeTimeFormat(tt(e),{numeric:"always",style:"short"}),n=Math.round(a/6e4);if(n<60)return i.format(Math.max(1,n),"minute");const s=Math.round(n/60);return s<24?i.format(s,"hour"):i.format(Math.round(s/24),"day")}const ot="FAMILY_BOARD";function lt(e){let t=String(e??"").trim();if(!t)return;let a=!1,i=!1;for(;;){if(t.startsWith("?"))a=!0;else{if(!t.startsWith("!"))break;i=!0}t=t.slice(1).trim()}const n=/^(\p{Extended_Pictographic}(?:️|‍\p{Extended_Pictographic})*)\s*(.*)$/u.exec(t),s=i?{urgent:i}:{};return n&&n[2]?{icon:n[1],text:n[2],ask:a,...s}:t?{icon:i?"🆘":"📣",text:t,ask:a,...s}:void 0}function dt(e,t,a,i){return{title:t,message:a,data:{tag:`family-board-ride-${e}`,group:"family-board",chronometer:!0,when:Math.round(i.getTime()/1e3),notification_icon:"mdi:car",sticky:!0}}}function ct(e){return{message:"clear_notification",data:{tag:`family-board-ride-${e}`}}}function ht(e,t,a){const i=e.map(e=>({state:String(e.s??e.state??""),at:void 0!==e.lu?new Date(1e3*e.lu):new Date(e.last_updated??NaN)})).filter(e=>!isNaN(e.at.getTime())).sort((e,t)=>e.at.getTime()-t.at.getTime()),n=[];return i.forEach((e,s)=>{const r=e.at<t?t:e.at,o=s+1<i.length?i[s+1].at:a;if(o<=r||!e.state||"unknown"===e.state||"unavailable"===e.state)return;const l=n[n.length-1];l&&l.state===e.state&&l.to.getTime()===r.getTime()?l.to=o:n.push({state:e.state,from:r,to:o})}),n}const pt=function(e,t){let a=e;const i=gt[t];let n=null,s=0,r=null;const o=[],l={},d=function(e,t){s=4*a+17,n=function(e){const t=new Array(e);for(let a=0;a<e;a+=1){t[a]=new Array(e);for(let i=0;i<e;i+=1)t[a][i]=null}return t}(s),c(0,0),c(s-7,0),c(0,s-7),p(),h(),u(e,t),a>=7&&_(e),null==r&&(r=f(a,i,o)),m(r,t)},c=function(e,t){for(let a=-1;a<=7;a+=1)if(!(e+a<=-1||s<=e+a))for(let i=-1;i<=7;i+=1)t+i<=-1||s<=t+i||(n[e+a][t+i]=0<=a&&a<=6&&(0==i||6==i)||0<=i&&i<=6&&(0==a||6==a)||2<=a&&a<=4&&2<=i&&i<=4)},h=function(){for(let e=8;e<s-8;e+=1)null==n[e][6]&&(n[e][6]=e%2==0);for(let e=8;e<s-8;e+=1)null==n[6][e]&&(n[6][e]=e%2==0)},p=function(){const e=Tt.getPatternPosition(a);for(let t=0;t<e.length;t+=1)for(let a=0;a<e.length;a+=1){const i=e[t],s=e[a];if(null==n[i][s])for(let e=-2;e<=2;e+=1)for(let t=-2;t<=2;t+=1)n[i+e][s+t]=-2==e||2==e||-2==t||2==t||0==e&&0==t}},_=function(e){const t=Tt.getBCHTypeNumber(a);for(let a=0;a<18;a+=1){const i=!e&&1==(t>>a&1);n[Math.floor(a/3)][a%3+s-8-3]=i}for(let a=0;a<18;a+=1){const i=!e&&1==(t>>a&1);n[a%3+s-8-3][Math.floor(a/3)]=i}},u=function(e,t){const a=i<<3|t,r=Tt.getBCHTypeInfo(a);for(let t=0;t<15;t+=1){const a=!e&&1==(r>>t&1);t<6?n[t][8]=a:t<8?n[t+1][8]=a:n[s-15+t][8]=a}for(let t=0;t<15;t+=1){const a=!e&&1==(r>>t&1);t<8?n[8][s-t-1]=a:t<9?n[8][15-t-1+1]=a:n[8][15-t-1]=a}n[s-8][8]=!e},m=function(e,t){let a=-1,i=s-1,r=7,o=0;const l=Tt.getMaskFunction(t);for(let t=s-1;t>0;t-=2)for(6==t&&(t-=1);;){for(let a=0;a<2;a+=1)if(null==n[i][t-a]){let s=!1;o<e.length&&(s=1==(e[o]>>>r&1));l(i,t-a)&&(s=!s),n[i][t-a]=s,r-=1,-1==r&&(o+=1,r=7)}if(i+=a,i<0||s<=i){i-=a,a=-a;break}}},f=function(e,t,a){const i=zt.getRSBlocks(e,t),n=St();for(let t=0;t<a.length;t+=1){const i=a[t];n.put(i.getMode(),4),n.put(i.getLength(),Tt.getLengthInBits(i.getMode(),e)),i.write(n)}let s=0;for(let e=0;e<i.length;e+=1)s+=i[e].dataCount;if(n.getLengthInBits()>8*s)throw"code length overflow. ("+n.getLengthInBits()+">"+8*s+")";for(n.getLengthInBits()+4<=8*s&&n.put(0,4);n.getLengthInBits()%8!=0;)n.putBit(!1);for(;!(n.getLengthInBits()>=8*s||(n.put(236,8),n.getLengthInBits()>=8*s));)n.put(17,8);return function(e,t){let a=0,i=0,n=0;const s=new Array(t.length),r=new Array(t.length);for(let o=0;o<t.length;o+=1){const l=t[o].dataCount,d=t[o].totalCount-l;i=Math.max(i,l),n=Math.max(n,d),s[o]=new Array(l);for(let t=0;t<s[o].length;t+=1)s[o][t]=255&e.getBuffer()[t+a];a+=l;const c=Tt.getErrorCorrectPolynomial(d),h=Dt(s[o],c.getLength()-1).mod(c);r[o]=new Array(c.getLength()-1);for(let e=0;e<r[o].length;e+=1){const t=e+h.getLength()-r[o].length;r[o][e]=t>=0?h.getAt(t):0}}let o=0;for(let e=0;e<t.length;e+=1)o+=t[e].totalCount;const l=new Array(o);let d=0;for(let e=0;e<i;e+=1)for(let a=0;a<t.length;a+=1)e<s[a].length&&(l[d]=s[a][e],d+=1);for(let e=0;e<n;e+=1)for(let a=0;a<t.length;a+=1)e<r[a].length&&(l[d]=r[a][e],d+=1);return l}(n,i)};l.addData=function(e,t){let a=null;switch(t=t||"Byte"){case"Numeric":a=Ct(e);break;case"Alphanumeric":a=Et(e);break;case"Byte":a=Pt(e);break;case"Kanji":a=jt(e);break;default:throw"mode:"+t}o.push(a),r=null},l.isDark=function(e,t){if(e<0||s<=e||t<0||s<=t)throw e+","+t;return n[e][t]},l.getModuleCount=function(){return s},l.make=function(){if(a<1){let e=1;for(;e<40;e++){const t=zt.getRSBlocks(e,i),a=St();for(let t=0;t<o.length;t++){const i=o[t];a.put(i.getMode(),4),a.put(i.getLength(),Tt.getLengthInBits(i.getMode(),e)),i.write(a)}let n=0;for(let e=0;e<t.length;e++)n+=t[e].dataCount;if(a.getLengthInBits()<=8*n)break}a=e}d(!1,function(){let e=0,t=0;for(let a=0;a<8;a+=1){d(!0,a);const i=Tt.getLostPoint(l);(0==a||e>i)&&(e=i,t=a)}return t}())},l.createTableTag=function(e,t){e=e||2;let a="";a+='<table style="',a+=" border-width: 0px; border-style: none;",a+=" border-collapse: collapse;",a+=" padding: 0px; margin: "+(t=void 0===t?4*e:t)+"px;",a+='">',a+="<tbody>";for(let t=0;t<l.getModuleCount();t+=1){a+="<tr>";for(let i=0;i<l.getModuleCount();i+=1)a+='<td style="',a+=" border-width: 0px; border-style: none;",a+=" border-collapse: collapse;",a+=" padding: 0px; margin: 0px;",a+=" width: "+e+"px;",a+=" height: "+e+"px;",a+=" background-color: ",a+=l.isDark(t,i)?"#000000":"#ffffff",a+=";",a+='"/>';a+="</tr>"}return a+="</tbody>",a+="</table>",a},l.createSvgTag=function(e,t,a,i){let n={};"object"==typeof arguments[0]&&(n=arguments[0],e=n.cellSize,t=n.margin,a=n.alt,i=n.title),e=e||2,t=void 0===t?4*e:t,(a="string"==typeof a?{text:a}:a||{}).text=a.text||null,a.id=a.text?a.id||"qrcode-description":null,(i="string"==typeof i?{text:i}:i||{}).text=i.text||null,i.id=i.text?i.id||"qrcode-title":null;const s=l.getModuleCount()*e+2*t;let r,o,d,c,h,p="";for(h="l"+e+",0 0,"+e+" -"+e+",0 0,-"+e+"z ",p+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',p+=n.scalable?"":' width="'+s+'px" height="'+s+'px"',p+=' viewBox="0 0 '+s+" "+s+'" ',p+=' preserveAspectRatio="xMinYMin meet"',p+=i.text||a.text?' role="img" aria-labelledby="'+g([i.id,a.id].join(" ").trim())+'"':"",p+=">",p+=i.text?'<title id="'+g(i.id)+'">'+g(i.text)+"</title>":"",p+=a.text?'<description id="'+g(a.id)+'">'+g(a.text)+"</description>":"",p+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',p+='<path d="',d=0;d<l.getModuleCount();d+=1)for(c=d*e+t,r=0;r<l.getModuleCount();r+=1)l.isDark(d,r)&&(o=r*e+t,p+="M"+o+","+c+h);return p+='" stroke="transparent" fill="black"/>',p+="</svg>",p},l.createDataURL=function(e,t){e=e||2,t=void 0===t?4*e:t;const a=l.getModuleCount()*e+2*t,i=t,n=a-t;return Bt(a,a,function(t,a){if(i<=t&&t<n&&i<=a&&a<n){const n=Math.floor((t-i)/e),s=Math.floor((a-i)/e);return l.isDark(s,n)?0:1}return 1})},l.createImgTag=function(e,t,a){e=e||2,t=void 0===t?4*e:t;const i=l.getModuleCount()*e+2*t;let n="";return n+="<img",n+=' src="',n+=l.createDataURL(e,t),n+='"',n+=' width="',n+=i,n+='"',n+=' height="',n+=i,n+='"',a&&(n+=' alt="',n+=g(a),n+='"'),n+="/>",n};const g=function(e){let t="";for(let a=0;a<e.length;a+=1){const i=e.charAt(a);switch(i){case"<":t+="&lt;";break;case">":t+="&gt;";break;case"&":t+="&amp;";break;case'"':t+="&quot;";break;default:t+=i}}return t};return l.createASCII=function(e,t){if((e=e||1)<2)return function(e){e=void 0===e?2:e;const t=1*l.getModuleCount()+2*e,a=e,i=t-e;let n,s,r,o,d;const c={"██":"█","█ ":"▀"," █":"▄","  ":" "},h={"██":"▀","█ ":"▀"," █":" ","  ":" "};let p="";for(n=0;n<t;n+=2){for(r=Math.floor((n-a)/1),o=Math.floor((n+1-a)/1),s=0;s<t;s+=1)d="█",a<=s&&s<i&&a<=n&&n<i&&l.isDark(r,Math.floor((s-a)/1))&&(d=" "),a<=s&&s<i&&a<=n+1&&n+1<i&&l.isDark(o,Math.floor((s-a)/1))?d+=" ":d+="█",p+=e<1&&n+1>=i?h[d]:c[d];p+="\n"}return t%2&&e>0?p.substring(0,p.length-t-1)+Array(t+1).join("▀"):p.substring(0,p.length-1)}(t);e-=1,t=void 0===t?2*e:t;const a=l.getModuleCount()*e+2*t,i=t,n=a-t;let s,r,o,d;const c=Array(e+1).join("██"),h=Array(e+1).join("  ");let p="",_="";for(s=0;s<a;s+=1){for(o=Math.floor((s-i)/e),_="",r=0;r<a;r+=1)d=1,i<=r&&r<n&&i<=s&&s<n&&l.isDark(o,Math.floor((r-i)/e))&&(d=0),_+=d?c:h;for(o=0;o<e;o+=1)p+=_+"\n"}return p.substring(0,p.length-1)},l.renderTo2dContext=function(e,t){t=t||2;const a=l.getModuleCount();for(let i=0;i<a;i++)for(let n=0;n<a;n++)e.fillStyle=l.isDark(i,n)?"black":"white",e.fillRect(n*t,i*t,t,t)},l};pt.stringToBytes=function(e){const t=[];for(let a=0;a<e.length;a+=1){const i=e.charCodeAt(a);t.push(255&i)}return t},pt.createStringToBytes=function(e,t){const a=function(){const a=Lt(e),i=function(){const e=a.read();if(-1==e)throw"eof";return e};let n=0;const s={};for(;;){const e=a.read();if(-1==e)break;const t=i(),r=i()<<8|i();s[String.fromCharCode(e<<8|t)]=r,n+=1}if(n!=t)throw n+" != "+t;return s}(),i="?".charCodeAt(0);return function(e){const t=[];for(let n=0;n<e.length;n+=1){const s=e.charCodeAt(n);if(s<128)t.push(s);else{const s=a[e.charAt(n)];"number"==typeof s?(255&s)==s?t.push(s):(t.push(s>>>8),t.push(255&s)):t.push(i)}}return t}};const _t=1,ut=2,mt=4,ft=8,gt={L:1,M:0,Q:3,H:2},bt=0,vt=1,yt=2,wt=3,xt=4,kt=5,$t=6,At=7,Tt=function(){const e=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],t=1335,a=7973,i={},n=function(e){let t=0;for(;0!=e;)t+=1,e>>>=1;return t};return i.getBCHTypeInfo=function(e){let a=e<<10;for(;n(a)-n(t)>=0;)a^=t<<n(a)-n(t);return 21522^(e<<10|a)},i.getBCHTypeNumber=function(e){let t=e<<12;for(;n(t)-n(a)>=0;)t^=a<<n(t)-n(a);return e<<12|t},i.getPatternPosition=function(t){return e[t-1]},i.getMaskFunction=function(e){switch(e){case bt:return function(e,t){return(e+t)%2==0};case vt:return function(e,t){return e%2==0};case yt:return function(e,t){return t%3==0};case wt:return function(e,t){return(e+t)%3==0};case xt:return function(e,t){return(Math.floor(e/2)+Math.floor(t/3))%2==0};case kt:return function(e,t){return e*t%2+e*t%3==0};case $t:return function(e,t){return(e*t%2+e*t%3)%2==0};case At:return function(e,t){return(e*t%3+(e+t)%2)%2==0};default:throw"bad maskPattern:"+e}},i.getErrorCorrectPolynomial=function(e){let t=Dt([1],0);for(let a=0;a<e;a+=1)t=t.multiply(Dt([1,Mt.gexp(a)],0));return t},i.getLengthInBits=function(e,t){if(1<=t&&t<10)switch(e){case _t:return 10;case ut:return 9;case mt:case ft:return 8;default:throw"mode:"+e}else if(t<27)switch(e){case _t:return 12;case ut:return 11;case mt:return 16;case ft:return 10;default:throw"mode:"+e}else{if(!(t<41))throw"type:"+t;switch(e){case _t:return 14;case ut:return 13;case mt:return 16;case ft:return 12;default:throw"mode:"+e}}},i.getLostPoint=function(e){const t=e.getModuleCount();let a=0;for(let i=0;i<t;i+=1)for(let n=0;n<t;n+=1){let s=0;const r=e.isDark(i,n);for(let a=-1;a<=1;a+=1)if(!(i+a<0||t<=i+a))for(let o=-1;o<=1;o+=1)n+o<0||t<=n+o||0==a&&0==o||r==e.isDark(i+a,n+o)&&(s+=1);s>5&&(a+=3+s-5)}for(let i=0;i<t-1;i+=1)for(let n=0;n<t-1;n+=1){let t=0;e.isDark(i,n)&&(t+=1),e.isDark(i+1,n)&&(t+=1),e.isDark(i,n+1)&&(t+=1),e.isDark(i+1,n+1)&&(t+=1),0!=t&&4!=t||(a+=3)}for(let i=0;i<t;i+=1)for(let n=0;n<t-6;n+=1)e.isDark(i,n)&&!e.isDark(i,n+1)&&e.isDark(i,n+2)&&e.isDark(i,n+3)&&e.isDark(i,n+4)&&!e.isDark(i,n+5)&&e.isDark(i,n+6)&&(a+=40);for(let i=0;i<t;i+=1)for(let n=0;n<t-6;n+=1)e.isDark(n,i)&&!e.isDark(n+1,i)&&e.isDark(n+2,i)&&e.isDark(n+3,i)&&e.isDark(n+4,i)&&!e.isDark(n+5,i)&&e.isDark(n+6,i)&&(a+=40);let i=0;for(let a=0;a<t;a+=1)for(let n=0;n<t;n+=1)e.isDark(n,a)&&(i+=1);return a+=10*(Math.abs(100*i/t/t-50)/5),a},i}(),Mt=function(){const e=new Array(256),t=new Array(256);for(let t=0;t<8;t+=1)e[t]=1<<t;for(let t=8;t<256;t+=1)e[t]=e[t-4]^e[t-5]^e[t-6]^e[t-8];for(let a=0;a<255;a+=1)t[e[a]]=a;const a={glog:function(e){if(e<1)throw"glog("+e+")";return t[e]},gexp:function(t){for(;t<0;)t+=255;for(;t>=256;)t-=255;return e[t]}};return a}(),Dt=function(e,t){if(void 0===e.length)throw e.length+"/"+t;const a=function(){let a=0;for(;a<e.length&&0==e[a];)a+=1;const i=new Array(e.length-a+t);for(let t=0;t<e.length-a;t+=1)i[t]=e[t+a];return i}(),i={getAt:function(e){return a[e]},getLength:function(){return a.length},multiply:function(e){const t=new Array(i.getLength()+e.getLength()-1);for(let a=0;a<i.getLength();a+=1)for(let n=0;n<e.getLength();n+=1)t[a+n]^=Mt.gexp(Mt.glog(i.getAt(a))+Mt.glog(e.getAt(n)));return Dt(t,0)},mod:function(e){if(i.getLength()-e.getLength()<0)return i;const t=Mt.glog(i.getAt(0))-Mt.glog(e.getAt(0)),a=new Array(i.getLength());for(let e=0;e<i.getLength();e+=1)a[e]=i.getAt(e);for(let i=0;i<e.getLength();i+=1)a[i]^=Mt.gexp(Mt.glog(e.getAt(i))+t);return Dt(a,0).mod(e)}};return i},zt=function(){const e=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],t=function(e,t){const a={};return a.totalCount=e,a.dataCount=t,a},a={};return a.getRSBlocks=function(a,i){const n=function(t,a){switch(a){case gt.L:return e[4*(t-1)+0];case gt.M:return e[4*(t-1)+1];case gt.Q:return e[4*(t-1)+2];case gt.H:return e[4*(t-1)+3];default:return}}(a,i);if(void 0===n)throw"bad rs block @ typeNumber:"+a+"/errorCorrectionLevel:"+i;const s=n.length/3,r=[];for(let e=0;e<s;e+=1){const a=n[3*e+0],i=n[3*e+1],s=n[3*e+2];for(let e=0;e<a;e+=1)r.push(t(i,s))}return r},a}(),St=function(){const e=[];let t=0;const a={getBuffer:function(){return e},getAt:function(t){const a=Math.floor(t/8);return 1==(e[a]>>>7-t%8&1)},put:function(e,t){for(let i=0;i<t;i+=1)a.putBit(1==(e>>>t-i-1&1))},getLengthInBits:function(){return t},putBit:function(a){const i=Math.floor(t/8);e.length<=i&&e.push(0),a&&(e[i]|=128>>>t%8),t+=1}};return a},Ct=function(e){const t=_t,a=e,i={getMode:function(){return t},getLength:function(e){return a.length},write:function(e){const t=a;let i=0;for(;i+2<t.length;)e.put(n(t.substring(i,i+3)),10),i+=3;i<t.length&&(t.length-i==1?e.put(n(t.substring(i,i+1)),4):t.length-i==2&&e.put(n(t.substring(i,i+2)),7))}},n=function(e){let t=0;for(let a=0;a<e.length;a+=1)t=10*t+s(e.charAt(a));return t},s=function(e){if("0"<=e&&e<="9")return e.charCodeAt(0)-"0".charCodeAt(0);throw"illegal char :"+e};return i},Et=function(e){const t=ut,a=e,i={getMode:function(){return t},getLength:function(e){return a.length},write:function(e){const t=a;let i=0;for(;i+1<t.length;)e.put(45*n(t.charAt(i))+n(t.charAt(i+1)),11),i+=2;i<t.length&&e.put(n(t.charAt(i)),6)}},n=function(e){if("0"<=e&&e<="9")return e.charCodeAt(0)-"0".charCodeAt(0);if("A"<=e&&e<="Z")return e.charCodeAt(0)-"A".charCodeAt(0)+10;switch(e){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+e}};return i},Pt=function(e){const t=mt,a=pt.stringToBytes(e),i={getMode:function(){return t},getLength:function(e){return a.length},write:function(e){for(let t=0;t<a.length;t+=1)e.put(a[t],8)}};return i},jt=function(e){const t=ft,a=pt.stringToBytes;!function(){const e=a("友");if(2!=e.length||38726!=(e[0]<<8|e[1]))throw"sjis not supported."}();const i=a(e),n={getMode:function(){return t},getLength:function(e){return~~(i.length/2)},write:function(e){const t=i;let a=0;for(;a+1<t.length;){let i=(255&t[a])<<8|255&t[a+1];if(33088<=i&&i<=40956)i-=33088;else{if(!(57408<=i&&i<=60351))throw"illegal char at "+(a+1)+"/"+i;i-=49472}i=192*(i>>>8&255)+(255&i),e.put(i,13),a+=2}if(a<t.length)throw"illegal char at "+(a+1)}};return n},Nt=function(){const e=[],t={writeByte:function(t){e.push(255&t)},writeShort:function(e){t.writeByte(e),t.writeByte(e>>>8)},writeBytes:function(e,a,i){a=a||0,i=i||e.length;for(let n=0;n<i;n+=1)t.writeByte(e[n+a])},writeString:function(e){for(let a=0;a<e.length;a+=1)t.writeByte(e.charCodeAt(a))},toByteArray:function(){return e},toString:function(){let t="";t+="[";for(let a=0;a<e.length;a+=1)a>0&&(t+=","),t+=e[a];return t+="]",t}};return t},Lt=function(e){const t=e;let a=0,i=0,n=0;const s={read:function(){for(;n<8;){if(a>=t.length){if(0==n)return-1;throw"unexpected end of file./"+n}const e=t.charAt(a);if(a+=1,"="==e)return n=0,-1;e.match(/^\s$/)||(i=i<<6|r(e.charCodeAt(0)),n+=6)}const e=i>>>n-8&255;return n-=8,e}},r=function(e){if(65<=e&&e<=90)return e-65;if(97<=e&&e<=122)return e-97+26;if(48<=e&&e<=57)return e-48+52;if(43==e)return 62;if(47==e)return 63;throw"c:"+e};return s},Bt=function(e,t,a){const i=function(e,t){const a=e,i=t,n=new Array(e*t),s={setPixel:function(e,t,i){n[t*a+e]=i},write:function(e){e.writeString("GIF87a"),e.writeShort(a),e.writeShort(i),e.writeByte(128),e.writeByte(0),e.writeByte(0),e.writeByte(0),e.writeByte(0),e.writeByte(0),e.writeByte(255),e.writeByte(255),e.writeByte(255),e.writeString(","),e.writeShort(0),e.writeShort(0),e.writeShort(a),e.writeShort(i),e.writeByte(0);const t=r(2);e.writeByte(2);let n=0;for(;t.length-n>255;)e.writeByte(255),e.writeBytes(t,n,255),n+=255;e.writeByte(t.length-n),e.writeBytes(t,n,t.length-n),e.writeByte(0),e.writeString(";")}},r=function(e){const t=1<<e,a=1+(1<<e);let i=e+1;const s=o();for(let e=0;e<t;e+=1)s.add(String.fromCharCode(e));s.add(String.fromCharCode(t)),s.add(String.fromCharCode(a));const r=Nt(),l=function(e){const t=e;let a=0,i=0;return{write:function(e,n){if(e>>>n!=0)throw"length over";for(;a+n>=8;)t.writeByte(255&(e<<a|i)),n-=8-a,e>>>=8-a,i=0,a=0;i|=e<<a,a+=n},flush:function(){a>0&&t.writeByte(i)}}}(r);l.write(t,i);let d=0,c=String.fromCharCode(n[d]);for(d+=1;d<n.length;){const e=String.fromCharCode(n[d]);d+=1,s.contains(c+e)?c+=e:(l.write(s.indexOf(c),i),s.size()<4095&&(s.size()==1<<i&&(i+=1),s.add(c+e)),c=e)}return l.write(s.indexOf(c),i),l.write(a,i),l.flush(),r.toByteArray()},o=function(){const e={};let t=0;const a={add:function(i){if(a.contains(i))throw"dup key:"+i;e[i]=t,t+=1},size:function(){return t},indexOf:function(t){return e[t]},contains:function(t){return void 0!==e[t]}};return a};return s}(e,t);for(let n=0;n<t;n+=1)for(let t=0;t<e;t+=1)i.setPixel(t,n,a(t,n));const n=Nt();i.write(n);const s=function(){let e=0,t=0,a=0,i="";const n={},s=function(e){i+=String.fromCharCode(r(63&e))},r=function(e){if(e<0)throw"n:"+e;if(e<26)return 65+e;if(e<52)return e-26+97;if(e<62)return e-52+48;if(62==e)return 43;if(63==e)return 47;throw"n:"+e};return n.writeByte=function(i){for(e=e<<8|255&i,t+=8,a+=1;t>=6;)s(e>>>t-6),t-=6},n.flush=function(){if(t>0&&(s(e<<6-t),e=0,t=0),a%3!=0){const e=3-a%3;for(let t=0;t<e;t+=1)i+="="}},n.toString=function(){return i},n}(),r=n.toByteArray();for(let e=0;e<r.length;e+=1)s.writeByte(r[e]);return s.flush(),"data:image/gif;base64,"+s};pt.stringToBytes=e=>Array.from((new TextEncoder).encode(e));const Ot=e=>e.replace(/\\/g,"\\\\").replace(/;/g,"\\;").replace(/,/g,"\\,").replace(/\r?\n/g,"\\n"),It=e=>String(e).padStart(2,"0"),qt=e=>`${e.getUTCFullYear()}${It(e.getUTCMonth()+1)}${It(e.getUTCDate())}T${It(e.getUTCHours())}${It(e.getUTCMinutes())}${It(e.getUTCSeconds())}Z`,Ft=e=>`${e.getFullYear()}${It(e.getMonth()+1)}${It(e.getDate())}`;function Rt(e){const t=pt(0,"M");t.addData(e,"Byte"),t.make();const a=t.getModuleCount();let i="";for(let e=0;e<a;e++)for(let n=0;n<a;n++)t.isDark(e,n)&&(i+=`M${n} ${e}h1v1h-1z`);return{size:a,path:i}}const Ht=["now","day","timeline","week","month","agenda","tasks"],Wt=["day","timeline","week","month","agenda"],Kt=de,Ut=["classic","planner","blueprint","aurora","concrete","night","contrast","clear"],Vt={default:de,pastel:["#B8A9FA","#8EE5C3","#FCD98A","#FDA4AF","#8FE3F0","#D8B4FE","#C7EE8C","#FDBA8C","#F9A8D4","#A5C8FB"],vivid:["#7C3AED","#059669","#D97706","#E11D48","#0891B2","#9333EA","#65A30D","#EA580C","#DB2777","#2563EB"],earth:["#8D6E63","#6B8E23","#C49A6C","#B5651D","#5F9EA0","#9C7A97","#A0A060","#CD853F","#B07A7A","#708090"],system:["#0088FF","#34C759","#FF8D28","#B02FC2","#FF2D55","#00C3D0","#6155F5","#FF383C","#00C8B3","#AC7F5E"],colorblind:["#E69F00","#56B4E9","#009E73","#F0E442","#0072B2","#D55E00","#CC79A7","#999999","#882255","#44AA99"]};function Gt(e){const t=[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)/255),a=t.map(e=>e<=.03928?e/12.92:((e+.055)/1.055)**2.4);return.2126*a[0]+.7152*a[1]+.0722*a[2]}function Yt(e){if(!/^#[0-9a-f]{6}$/i.test(e))return"#11181f";const t=Gt(e);return 1.05/(t+.05)>(t+.05)/(Gt("#11181f")+.05)?"#ffffff":"#11181f"}function Jt(e){const t=e?.palette&&Vt[e.palette];return t||("clear"===e?.style?Vt.system:"contrast"===e?.style?Vt.colorblind:de)}const Zt={"clear-night":"weather-night",cloudy:"weather-cloudy",fog:"weather-fog",hail:"weather-hail",lightning:"weather-lightning","lightning-rainy":"weather-lightning-rainy",partlycloudy:"weather-partly-cloudy",pouring:"weather-pouring",rainy:"weather-rainy",snowy:"weather-snowy","snowy-rainy":"weather-snowy-rainy",sunny:"weather-sunny",windy:"weather-windy","windy-variant":"weather-windy-variant",exceptional:"weather-cloudy-alert"},Qt=[[/zahnarzt|dentist|kieferortho|zähne|zaehne|teeth|zahnputz/i,"🦷"],[/hausaufgab|homework/i,"📚"],[/ranzen|schultasche|school ?bag/i,"🎒"],[/aufräum|aufraeum|tidy/i,"🧸"],[/arzt|doctor|doktor|klinik|hospital|therapie|physio|impf/i,"🩺"],[/geburtstag|geb\.|birthday|jubiläum|jubilaeum|anniversary/i,"🎂"],[/schwimm|swim|hallenbad|baden/i,"🏊"],[/fußball|fussball|soccer|football|training/i,"⚽"],[/sport|gym|fitness|turnen|joggen|laufen|workout/i,"🏃"],[/reit|pferd|pony|horse/i,"🐴"],[/tanz|ballett|dance/i,"🩰"],[/klavier|gitarre|musik|music|chor|singen|band|orchester|instrument/i,"🎵"],[/schule|unterricht|klasse|klassenverbund|school|nachhilfe|lernen|prüfung|pruefung|klausur/i,"🎒"],[/kita|kindergarten|krippe|hort/i,"🧸"],[/frühstück|fruehstueck|breakfast/i,"🥐"],[/schlaf|nap|ruhezeit|mittagsschlaf/i,"😴"],[/mittag|lunch|abendessen|dinner|essen|kochen|restaurant|brunch/i,"🍽️"],[/kaffee|coffee|café|cafe/i,"☕"],[/urlaub|ferien|vacation|holiday|reise|trip|strand|beach/i,"🏖️"],[/flug|flight|airport|flughafen/i,"✈️"],[/zug|bahn|train|abfahrt|ankunft/i,"🚆"],[/kino|film|movie|cinema/i,"🎬"],[/party|feier|fest|celebration/i,"🎉"],[/einkauf|shopping|supermarkt|einkaufen|besorgung/i,"🛒"],[/putz|reinig|cleaning|wäsche|waesche|müll|muell|garbage|trash/i,"🧹"],[/spiel|freispiel|play|angebotszeit/i,"🧸"],[/meeting|besprechung|termin|call|konferenz|conference|office|büro|buero|arbeit|work/i,"💼"],[/friseur|haircut|hairdresser|frisör|frisoer/i,"💇"],[/kirche|church|gottesdienst|messe|religion/i,"⛪"],[/pause|hofpause|break/i,"⏸️"]],Xt=/\p{Extended_Pictographic}/u,ea=e=>new Date(e.length<=10?`${e}T23:59:59`:e),ta=e=>String(e).padStart(2,"0"),aa=e=>new Date(e.getTime()-6e4*e.getTimezoneOffset()).toISOString().slice(0,16),ia=e=>new Date(e.getTime()-6e4*e.getTimezoneOffset()).toISOString().slice(0,10),na=e=>{const t=new Date(e);return t.setHours(0,0,0,0),t},sa=(e,t,a=Kt)=>e.color||a[t%a.length],ra=e=>{let t=0;for(let a=0;a<e.length;a++)t=31*t+e.charCodeAt(a)>>>0;return Kt[t%Kt.length]};function oa(e){const t=e?.states??{},a=Object.keys(t).filter(e=>e.startsWith("calendar.")),i=e=>e.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]/g,""),n=[];for(const e of Object.keys(t)){if(!e.startsWith("person."))continue;const s=e.slice(7),r=t[e].attributes?.friendly_name??s,o=i(s),l=i(r),d=a.filter(e=>{const a=i(e.slice(9)),n=i(t[e].attributes?.friendly_name??"");return a===o||a.includes(o)||l.length>2&&(a.includes(l)||n.includes(l))});if(n.push({name:r,person:e,calendar:1===d.length?d[0]:d.length?d:""}),n.length>=10)break}return n}class la extends oe{constructor(){super(...arguments),this._events=[],this._view="day",this._day=((new Date).getDay()+6)%7,this._weekOffset=0,this._monthOffset=0,this._loadError=!1,this._loading=!1,this._fitPx=0,this._shownP=[],this._pick=null,this._narrow=!1,this._pinsOpen=!1,this._hiddenP=[],this._dragStartY=0,this._dragStartX=0,this._dragAxis="y",this._dragPx=1,this._dragGrid=30,this._suppressClick=!1,this._raw=[],this._countdowns=[],this._countdownKey="",this._family=[],this._fetchedKey="",this._tasks={},this._search="",this._searchOpen=!1,this._rawAll=[],this._taskSig={},this._forecast={},this._weatherKey="",this._scrolledKey="",this._lastInteract=Date.now(),this._onInteract=()=>{this._saverOn&&(this._eatClick=!0,this.requestUpdate()),this._lastInteract=Date.now(),this._nightWindow()&&(this._wakeUntil=Date.now()+6e4*this._wakeMin,this.requestUpdate())},this._themeKey="",this._themeVars=[],this._hadMotion=!1,this._wakeUntil=0,this._wasNight=!1,this._onVisible=()=>{"hidden"!==document.visibilityState&&this.hass&&this._config&&this._refetch()},this._onKeyDown=e=>{"Escape"===e.key&&this._dialog?(e.stopPropagation(),this._closeDialog()):"Tab"===e.key&&this._dialog&&this._trapTab(e)},this._calData=new Map,this._fetchGen=0,this._cacheTried=!1,this._subs=[],this._subKey="",this._prevWeek=()=>{this._weekOffset-=1},this._nextWeek=()=>{this._weekOffset+=1},this._thisWeek=()=>{const e=this._homePosition();this._weekOffset=e.week,this._day=e.day},this._prevMonth=()=>{this._monthOffset-=1},this._nextMonth=()=>{this._monthOffset+=1},this._thisMonth=()=>{this._monthOffset=0},this._swiped=!1,this._eatClick=!1,this._saverPhotos=[],this._saverUrl="",this._saverKey="",this._saverIdx=0,this._boardH=0,this._bgUrl="",this._bgKey="",this._onSwipeStart=e=>{if(this._swipe=void 0,!this._config?.swipe||1!==e.touches.length||this._dialog||this._drag)return;const t=e.composedPath().filter(e=>e instanceof Element),a=t.some(e=>e.matches(".draggable, .switch, .tabs, input, select, textarea"));if(a)return;const i=e.touches[0],n=[...t,document.scrollingElement].filter(e=>!!e).map(e=>[e,e.scrollLeft]);this._swipe={x:i.clientX,y:i.clientY,t:e.timeStamp,scroll:n}},this._onSwipeEnd=e=>{const t=this._swipe;this._swipe=void 0;const a=e.changedTouches[0];if(!t||!a)return;const i=a.clientX-t.x,n=a.clientY-t.y;Math.abs(i)<60||Math.abs(i)<2*Math.abs(n)||e.timeStamp-t.t>800||t.scroll.some(([e,t])=>Math.abs(e.scrollLeft-t)>2)||(this._swiped=!0,this._swipeStep(i<0?1:-1))},this._onSwipeCancel=()=>{this._swipe=void 0},this._onClickAfterSwipe=e=>{(this._swiped||this._eatClick)&&(this._swiped=!1,this._eatClick=!1,e.stopPropagation(),e.preventDefault())},this._toast="",this._presence={},this._presenceKey="",this._listDraft={},this._quickOpen=!1,this._mealieIng={},this._quickText="",this._hiddenMsg="",this._runToastAction=()=>{const e=this._toastAction;this._toast="",this._toastAction=void 0,this._toastTimer&&clearTimeout(this._toastTimer),e?.run()},this._onDragMove=e=>{if(!this._drag)return;e.preventDefault();const t="x"===this._dragAxis?e.clientX-this._dragStartX:e.clientY-this._dragStartY,a=this._drag.moved||Math.abs(t)>4;this._drag={...this._drag,deltaMin:t/this._dragPx,moved:a}},this._onDragUp=()=>{window.removeEventListener("pointermove",this._onDragMove),window.removeEventListener("pointerup",this._onDragUp);const e=this._drag;e&&(e.moved?(this._suppressClick=!0,this._commitDrag(e)):this._drag=void 0)}}static async getConfigElement(){return await Promise.resolve().then(function(){return va}),document.createElement("ha-family-board-card-editor")}static getStubConfig(e){const t=e?oa(e):[];return{type:"custom:family-board-card",view:"day",time_grid:30,start_hour:6,end_hour:22,show_weekends:!0,show_now_line:!0,color_by:"person",persons:t.length?t:[{name:"Person 1",person:"",calendar:""},{name:"Person 2",person:"",calendar:""}]}}setConfig(e){if(!e.persons||!Array.isArray(e.persons))throw new Error(this._t("err_no_persons"));this._config=e;const t=this._enabledViews,a=e.view??"day";this._view=t.includes(a)?a:t[0];const i=this._homePosition();this._day=i.day,this._weekOffset=i.week,this._hiddenP=e.persons.map((e,t)=>e.hidden?t:-1).filter(e=>e>=0),this._loadPick();const n=Number(e.col_min_width);Number.isFinite(n)&&n>=60?this.style.setProperty("--fb-col-min",`${Math.min(n,400)}px`):this.style.removeProperty("--fb-col-min"),this.toggleAttribute("compact",!0===e.compact),this.toggleAttribute("simple",!0===e.simple);const s=Ut.includes(e.style)?e.style:"classic";"classic"===s?this.removeAttribute("fbstyle"):this.setAttribute("fbstyle",s),this._themeKey="",this._applyHaTheme(),this.toggleAttribute("slim",!0===e.slim_header);const r=Number(e.event_size);Number.isFinite(r)&&r>=8&&r<=20?(this.style.setProperty("--fb-event-size",`${r}px`),this.style.setProperty("--fb-chip-size",`${Math.max(r-1,8)}px`)):(this.style.removeProperty("--fb-event-size"),this.style.removeProperty("--fb-chip-size"));const o=Number(e.radius);Number.isFinite(o)&&o>=0&&o<=20?(this.style.setProperty("--fb-radius",`${o}px`),this.style.setProperty("--fb-radius-sm",`${Math.max(o-2,2)}px`)):(this.style.removeProperty("--fb-radius"),this.style.removeProperty("--fb-radius-sm"));const l=Number(e.past_opacity);Number.isFinite(l)&&l>=10&&l<=100?this.style.setProperty("--fb-past-opacity",""+l/100):this.style.removeProperty("--fb-past-opacity"),this.isConnected&&this._startTimer()}get _enabledViews(){const e=this._config?.views;if(!0===this._config?.simple){const t=(Array.isArray(e)?e:[]).filter(e=>["now","day","tasks"].includes(e));return Ht.filter(e=>(t.length?t:["now","day"]).includes(e))}const t=Array.isArray(e)?Ht.filter(t=>e.includes(t)&&!("tasks"===t&&!1===this._config?.show_tasks)):[];return t.length?t:"now"===this._config?.view?["now",...Wt]:[...Wt]}get _firstDayJs(){return"sunday"===this._config?.first_day?0:1}get _weekStartJs(){return"today"===this._config?.first_day?(new Date).getDay():this._firstDayJs}_todayIndex(){return((new Date).getDay()-this._weekStartJs+7)%7}_weekStart(e){const t=na(e);return t.setDate(t.getDate()-(t.getDay()-this._weekStartJs+7)%7),t}_homePosition(){const e=Math.trunc(Number(this._config?.day_offset??0));if(!Number.isFinite(e)||0===e)return{day:this._todayIndex(),week:0};const t=na(new Date),a=ue(t,e),i=fe(this._weekStart(t),this._weekStart(a))/7;return{day:(a.getDay()-this._weekStartJs+7)%7,week:i}}getCardSize(){return 12}_scheduleTick(){const e=6e4-Date.now()%6e4+50;this._tick=window.setTimeout(()=>{this._kioskReturn(),this._ridePush(),this.requestUpdate(),this._scheduleTick()},e)}connectedCallback(){super.connectedCallback(),document.addEventListener("keydown",this._onKeyDown),document.addEventListener("visibilitychange",this._onVisible),window.addEventListener("focus",this._onVisible),this._startTimer(),this.addEventListener("pointerdown",this._onInteract),this.addEventListener("touchstart",this._onSwipeStart,{passive:!0}),this.addEventListener("touchend",this._onSwipeEnd,{passive:!0}),this.addEventListener("touchcancel",this._onSwipeCancel,{passive:!0}),this.addEventListener("click",this._onClickAfterSwipe,!0),this._scheduleTick(),this._measureNarrow(),"undefined"!=typeof ResizeObserver&&(this._ro=new ResizeObserver(()=>requestAnimationFrame(()=>{this._measureFit(),this._measureNarrow()})),this._ro.observe(this))}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("keydown",this._onKeyDown),document.removeEventListener("visibilitychange",this._onVisible),window.removeEventListener("focus",this._onVisible),this.removeEventListener("pointerdown",this._onInteract),this._unsubscribe(),this._fetchedKey="",this.removeEventListener("touchstart",this._onSwipeStart),this.removeEventListener("touchend",this._onSwipeEnd),this.removeEventListener("touchcancel",this._onSwipeCancel),this.removeEventListener("click",this._onClickAfterSwipe,!0),this._stopTimer(),this._saverTimer&&(clearInterval(this._saverTimer),this._saverTimer=void 0),this._tick&&(clearTimeout(this._tick),this._tick=void 0),this._ro?.disconnect(),this._ro=void 0,window.removeEventListener("pointermove",this._onDragMove),window.removeEventListener("pointerup",this._onDragUp)}_colorVars(e){const t=e=>"string"==typeof e&&/^#[0-9a-f]{6}$/i.test(e.trim())?e.trim():void 0,a={},i=(e,t)=>{t&&(a[e]=t)},n=t(e.accent_color);i("--fb-accent",n),i("--primary-color",n),i("--fb-now-color",t(e.now_color));const s=t(e.background_color);for(const e of["--card-background-color","--ha-card-background","--primary-background-color"])i(e,s);const r=s?Gt(s)<.18:void 0;return i("--primary-text-color",void 0===r?void 0:r?"#f1f1f1":"#1f1f1f"),i("--secondary-text-color",void 0===r?void 0:r?"#b4b4b4":"#5f5f5f"),i("--secondary-background-color",s?`color-mix(in srgb, ${s} 88%, ${r?"#ffffff":"#000000"})`:void 0),i("--divider-color",s?r?"rgba(255, 255, 255, 0.14)":"rgba(0, 0, 0, 0.12)":void 0),a}get _palette(){return Jt(this._config)}get _progressOn(){return!1!==this._config?.show_progress}_isCurrent(e){const t=Date.now();return e.ref.start.getTime()<=t&&t<e.ref.end.getTime()}_progressPct(e){const t=e.ref.start.getTime(),a=e.ref.end.getTime();return a<=t?0:Math.min(100,Math.max(0,(Date.now()-t)/(a-t)*100))}get _wakeMin(){return Math.max(Number(this._config.auto_return)||0,2)}get _motion(){const e=this._config?.night_wake_entity;return(Array.isArray(e)?e:e?[e]:[]).some(e=>"on"===this.hass?.states[e]?.state)}_applyHaTheme(){if(!this._config)return;const e=this.hass?.themes,t=!0===e?.darkMode;this.toggleAttribute("fbdark",t);const a=this._config.ha_theme,i=a?e?.themes?.[a]:void 0,n=`${a??""}|${t}|${i?JSON.stringify(i):""}`;if(n===this._themeKey)return;this._themeKey=n;const s={};if(i&&"object"==typeof i){const{modes:e,...a}=i;for(const[i,n]of Object.entries({...a,...e?.[t?"dark":"light"]??{}}))"string"!=typeof n&&"number"!=typeof n||(s[`--${i}`]=String(n))}Object.assign(s,this._colorVars(this._config));for(const e of this._themeVars)e in s||this.style.removeProperty(e);for(const[e,t]of Object.entries(s))this.style.setProperty(e,t);this._themeVars=Object.keys(s)}willUpdate(e){if(this._applyHaTheme(),e.has("hass")){const e=this._motion;(e||this._hadMotion)&&this._nightWindow()&&(this._wakeUntil=Date.now()+6e4*this._wakeMin),this._hadMotion=e}}static _clockMin(e){const t=/^(\d{1,2}):(\d{2})/.exec(String(e??"").trim());if(!t)return null;const a=60*Number(t[1])+Number(t[2]);return a>=0&&a<1440?a:null}_nightWindow(){const e=la._clockMin(this._config?.night_start),t=la._clockMin(this._config?.night_end);if(null===e||null===t||e===t)return!1;const a=new Date,i=60*a.getHours()+a.getMinutes();return e<t?i>=e&&i<t:i>=e||i<t}get _night(){return this._nightWindow()&&!this._dialog&&Date.now()>=this._wakeUntil&&!this._motion}get _dataView(){return this._night?"now":this._view}_kioskReturn(){const e=Number(this._config?.auto_return??0);if(!Number.isFinite(e)||e<=0)return;if(Date.now()-this._lastInteract<6e4*e)return;if(this._dialog)return;const t=this._config.view??"day",a=this._enabledViews.includes(t)?t:this._enabledViews[0];this._view!==a&&(this._view=a);const i=this._homePosition();this._weekOffset!==i.week&&(this._weekOffset=i.week),0!==this._monthOffset&&(this._monthOffset=0),this._hiddenP.length&&(this._hiddenP=[]),this._shownP.length&&(this._shownP=[]),this._day=i.day}_trapTab(e){const t=this.renderRoot,a=t.querySelector(".dialog");if(!a)return;const i=[...a.querySelectorAll('button, input, select, textarea, a[href], [tabindex]:not([tabindex="-1"])')].filter(e=>!e.disabled&&null!==e.offsetParent);if(!i.length)return;const n=i[0],s=i[i.length-1],r=t.activeElement,o=!!r&&a.contains(r);!e.shiftKey||o&&r!==n&&r!==a?e.shiftKey||o&&r!==s||(e.preventDefault(),n.focus()):(e.preventDefault(),s.focus())}_startTimer(){this._stopTimer();const e=this._config?.refresh_interval??300;e>0&&(this._timer=window.setInterval(()=>this._refetch(),1e3*e))}_stopTimer(){this._timer&&(clearInterval(this._timer),this._timer=void 0)}updated(e){(e.has("hass")||e.has("_config"))&&this.hass&&this._config?(this._maybeFetch(),this._maybeFetchWeather(),this._maybeFetchCountdowns(),this._maybeFetchTasks(),this._maybeFetchPresence(),this._ridePush(),this._maybeLoadSaver(),this._maybeLoadBackground()):(e.has("_view")||e.has("_weekOffset")||e.has("_monthOffset"))&&this.hass&&this._config&&(this._maybeFetch(),this._maybeFetchCountdowns()),!this._saverOn&&!this._night&&this.offsetHeight>200&&(this._boardH=this.offsetHeight),this._syncSaver();const t=this._night;this.toggleAttribute("night",t),t!==this._wasNight&&this.hass&&this._config&&(this._wasNight=t,this._maybeFetch(),this._maybeFetchCountdowns()),e.has("_dialog")&&this._manageDialogFocus(e.get("_dialog")),this._syncTabs(e.has("_view")||e.has("_config")),this._measureFit(),this._syncHeaderOffset(),this._maybeScrollToNow()}_syncHeaderOffset(){const e=this.renderRoot?.querySelector(".board"),t=e?.querySelector(".header-row");if(!e||!t)return;const a=`${t.offsetHeight}px`;e.style.getPropertyValue("--fb-head-h")!==a&&e.style.setProperty("--fb-head-h",a)}_measureFit(){if(this._applyFullHeight(),!this._config?.fit_height||"day"!==this._view)return void(0!==this._fitPx&&(this._fitPx=0));const e=this.renderRoot?.querySelector(".board");if(!e)return;const t=e.querySelector(".header-row"),a=e.querySelector(".allday-row"),i=this._visibleDays.includes(this._day)?this._day:this._visibleDays[0],n=this._dayWindow(i),s=n.endMin-n.startMin;if(s<=0)return;const r=(t?.offsetHeight??0)+(a?.offsetHeight??0),o=e.clientHeight-r-2;if(o<=0)return;const l=Math.min(96,Math.max(40,this._hourHeight))/60,d=Math.max(40/60,Math.min(l,o/s));Math.abs(d-this._fitPx)>.02&&(this._fitPx=d)}_applyFullHeight(){const e=this.renderRoot?.querySelectorAll(".board, .tlwrap, .weekwrap, .monthwrap, .agenda");for(const t of e??[]){if(!this._config?.full_height){t.style.height&&(t.style.height="",t.style.maxHeight="");continue}const e=t.getBoundingClientRect().top+window.scrollY,a=`${Math.max(200,Math.round(window.innerHeight-e-16))}px`;t.style.height!==a&&(t.style.height=a,t.style.maxHeight=a)}}_maybeScrollToNow(){!1!==this._config?.scroll_to_now&&("day"===this._view?this._scrollDayToNow():"timeline"===this._view?this._scrollTimelineToNow():"agenda"===this._view&&this._scrollAgendaToToday())}_scrollOnce(e){const t=`${this._view}|${this._weekOffset}|${this._day}|${e}`;return t!==this._scrolledKey&&(this._scrolledKey=t,!0)}static _offsetIn(e,t){return t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop}_scrollDayToNow(){const e=this._visibleDays.includes(this._day)?this._day:this._visibleDays[0];if(!this._isRealToday(e))return;const t=this.renderRoot?.querySelector(".board"),a=this.renderRoot?.querySelector(".nowline");t&&a&&this._scrollOnce(String(this._config?.hour_height))&&requestAnimationFrame(()=>{const e=a.offsetTop-t.clientHeight/3;t.scrollTo({top:Math.max(0,e),behavior:"smooth"})})}_scrollTimelineToNow(){const e=this._visibleDays.includes(this._day)?this._day:this._visibleDays[0];if(!this._isRealToday(e))return;const t=this.renderRoot?.querySelector(".tlwrap"),a=this.renderRoot?.querySelector(".tlnow");t&&a&&this._scrollOnce(String(this._config?.hour_width))&&requestAnimationFrame(()=>{const e=a.getBoundingClientRect().left-t.getBoundingClientRect().left+t.scrollLeft;t.scrollTo({left:Math.max(0,e-t.clientWidth/3),behavior:"smooth"})})}_scrollAgendaToToday(){const e=this._visibleDays.find(e=>this._isRealToday(e));if(void 0===e)return;const t=this.renderRoot?.querySelector(".agenda");if(!t)return;const a=Array.from(t.querySelectorAll(".agenda-day")),i=a.find(t=>Number(t.dataset.day)>=e);i&&this._scrollOnce(String(a.length))&&requestAnimationFrame(()=>{t.scrollTo({top:Math.max(0,la._offsetIn(t,i)),behavior:"smooth"})})}_manageDialogFocus(e){this._dialog&&!e?(this._restoreFocus=this.renderRoot?.activeElement,requestAnimationFrame(()=>{const e=this.renderRoot?.querySelector(".dialog"),t=e?.querySelector("input:not([disabled])");(t??e)?.focus()})):!this._dialog&&e&&(this._restoreFocus?.focus?.(),this._restoreFocus=void 0)}_weekBounds(){const e=new Date,t=new Date(e);t.setHours(0,0,0,0),t.setDate(e.getDate()-(e.getDay()-this._weekStartJs+7)%7+7*this._weekOffset);const a=new Date(t);return a.setDate(t.getDate()+7),{monday:t,nextMonday:a}}_monthGrid(){const e=new Date,t=new Date(e.getFullYear(),e.getMonth()+this._monthOffset,1),a=(t.getDay()-this._firstDayJs+7)%7,i=na(new Date(t.getFullYear(),t.getMonth(),1-a)),n=new Date(t.getFullYear(),t.getMonth()+1,0).getDate();return{gridStart:i,weeks:Math.ceil((a+n)/7),month:t.getMonth(),year:t.getFullYear()}}_fetchRange(){if("now"===this._dataView){const e=na(new Date);return{start:e,end:ue(e,8)}}if("month"===this._view){const{gridStart:e,weeks:t}=this._monthGrid();return{start:e,end:ue(e,7*t)}}const{monday:e,nextMonday:t}=this._weekBounds();return{start:e,end:t}}async _maybeFetch(){const e=this._config.persons.map(e=>this._calsOf(e).join("+")).join(",")+`|${this._familyCals().join("+")}`,t=`${"now"===this._dataView?`n${ia(new Date)}`:"month"===this._view?`m${this._monthOffset}`:`w${this._weekOffset}${"today"===this._config.first_day?ia(new Date):""}`}|${e}`;t!==this._fetchedKey&&(this._fetchedKey=t,this._cacheTried||(this._cacheTried=!0,this._loadCache(t)),await this._fetchEvents())}async _refetch(){this._fetchedKey="",await this._maybeFetch()}_listEntities(){const e=this._config?.lists;return(Array.isArray(e)?e:e?[e]:[]).filter(e=>"string"==typeof e&&e.startsWith("todo."))}_taskEntities(){const e=[],t=this._config?.pinboard;"string"==typeof t&&t.startsWith("todo.")&&e.push(t);for(const t of this._listEntities())e.includes(t)||e.push(t);const a=this._config?.shopping_list;"string"==typeof a&&a.startsWith("todo.")&&!e.includes(a)&&e.push(a);for(const t of this._persons){if(!1===this._config?.show_tasks)break;const a=Array.isArray(t.tasks)?t.tasks:t.tasks?[t.tasks]:[];for(const t of a)t&&!e.includes(t)&&e.push(t)}return e}async _maybeFetchTasks(){const e=this._taskEntities();if(0===e.length)return void(Object.keys(this._tasks).length&&(this._tasks={},this._taskSig={}));const t=e.filter(e=>{const t=this.hass.states[e],a=t?`${t.state}|${t.last_changed}`:"missing";return this._taskSig[e]!==a&&(this._taskSig[e]=a,!0)});if(0===t.length)return;const a={...this._tasks};await Promise.all(t.map(async e=>{try{const t=await this.hass.callWS({type:"todo/item/list",entity_id:e});a[e]=t?.items??[]}catch(t){a[e]=[]}})),this._tasks=a}_itemsOf(e){const t=[];if(!1===this._config?.show_tasks)return t;for(const a of this._personLists(e))for(const e of this._tasks[a]??[])t.push({entity:a,item:e,summary:e.summary});if(this._config.lists_by_name){const a=this._persons[e],i=[this._personName(a,e),...qe(a.claim_prefix)],n=this._personLists(e);for(const e of this._listEntities())if(!n.includes(e))for(const a of this._tasks[e]??[]){const n=Fe(a.summary,i);null!==n&&n.trim()&&t.push({entity:e,item:a,summary:n.trim()})}}return t}_tasksFor(e,t){if(this._isOff(e))return[];const a=this._persons[e],i=this._itemsOf(e);if(0===i.length)return[];const n=na(t),s=ue(n,1),r=new Date,o=na(r).getTime()===n.getTime(),l=[];for(const{entity:t,item:d,summary:c}of i){if("needs_action"!==d.status||!d.due)continue;if(this._search&&!He(this._search,[c,a?.name]))continue;const i=ea(d.due);if(isNaN(i.getTime()))continue;const h=i.getTime()<r.getTime(),p=i.getTime()>=n.getTime()&&i.getTime()<s.getTime();if(h?!o:!p)continue;l.push({personIdx:e,entity:t,uid:d.uid,summary:c,due:i,allDayDue:d.due.length<=10,overdue:h})}return l.sort((e,t)=>e.due.getTime()-t.due.getTime())}_countdownPatterns(){const e=this._config.countdowns;return(Array.isArray(e)?e:[]).map(e=>String(e).trim().toLowerCase()).filter(Boolean)}async _maybeFetchCountdowns(){const e=this._countdownPatterns(),t=Math.min(Math.max(Number(this._config.countdown_days??60)||60,1),366),a=[...this._config.persons.flatMap((e,t)=>this._calsOf(e).map(e=>[e,t])),...this._familyCals().map(e=>[e,-1])].filter(([e])=>this.hass.states[e]);if(!e.length||"now"!==this._dataView||!a.length)return this._countdowns.length&&(this._countdowns=[]),void(this._countdownKey="");const i=na(new Date),n=`${ia(i)}|${t}|${e.join(",")}|${a.map(([e])=>e).join(",")}`;if(n===this._countdownKey)return;this._countdownKey=n;const s=encodeURIComponent(i.toISOString()),r=encodeURIComponent(ue(i,t+1).toISOString()),o=[];await Promise.all(a.map(async([t,a])=>{try{const i=await this.hass.callApi("GET",`calendars/${t}?start=${s}&end=${r}`);for(const n of i){const i=be(n,a,t,"");if(!i||this._hidden(i.summary)||!this._allowed(i.summary))continue;if(this._isPrivate(t,n))continue;i.summary=this._cleanTitle(i.summary);const s=i.summary.toLowerCase();e.some(e=>s.includes(e))&&o.push(i)}}catch(e){}}));const l=new Set;this._countdowns=o.sort((e,t)=>e.start.getTime()-t.start.getTime()).filter(e=>{const t=`${e.summary}|${e.start.getTime()}`;return!l.has(t)&&(l.add(t),!0)})}_countdownBand(){const e=new Date,t=na(e),a=this._countdowns.filter(t=>t.start.getTime()>e.getTime()).slice(0,6);if(!a.length)return K;const i=new Intl.RelativeTimeFormat(this.hass.locale?.language||void 0,{numeric:"auto"});return H`<div class="cdband" role="list">
      ${a.map(e=>{const a=fe(t,na(e.start)),n=0===a?it(this.hass,e.start):i.format(a,"day"),s=e.personIdx>=0?sa(this._persons[e.personIdx],e.personIdx,this._palette):this._calMeta(e.calendar).color||"var(--secondary-text-color)",r=this._calIcon(e.calendar);return H`<span class="cdchip" role="listitem" style="--fc:${s}">
          ${r?H`<ha-icon .icon=${r}></ha-icon>`:Xt.test(e.summary)?K:H`<span aria-hidden="true">${this._autoIcon(e.summary,!0)||"⏳"}</span>`}<span class="famtext">${this._shown(e.summary,e.start)}</span> <b>${n}</b>
        </span>`})}
    </div>`}async _maybeFetchWeather(){const e=this._config.weather_entity;if(!e||!1===this._config.show_weather||!this.hass.states[e])return Object.keys(this._forecast).length&&(this._forecast={}),void(this._weatherKey="");const t=`${e}|${(new Date).toISOString().slice(0,10)}`;if(t!==this._weatherKey){this._weatherKey=t;try{const t=await this.hass.callWS({type:"call_service",domain:"weather",service:"get_forecasts",service_data:{type:"daily"},target:{entity_id:e},return_response:!0}),a=t?.response?.[e]?.forecast??[],i={};for(const e of a)e?.datetime&&(i[ia(new Date(e.datetime))]={temp:Math.round(e.temperature),low:"number"==typeof e.templow?Math.round(e.templow):void 0,condition:e.condition});this._forecast=i}catch(e){this._forecast={}}}}_weatherChip(e,t="full"){const a=this._forecast[ia(e)];if(!a)return K;const i=Zt[a.condition]||"weather-cloudy",n=this.hass.config?.unit_system?.temperature??"°",s=void 0===a.low?`${a.temp}${n}`:`${a.temp}${n} / ${a.low}${n}`,r="icon"===t?"":"short"===t?`${a.temp}${n}`:s;return H`<span class="wx ${t}" title="${a.condition} · ${s}">
      <ha-icon icon="mdi:${i}"></ha-icon>${r}
    </span>`}_hidden(e){const t=this._config.hide_patterns;if(!Array.isArray(t)||0===t.length)return!1;const a=e.toLowerCase();return t.some(e=>{const t=String(e).trim().toLowerCase();return t.length>0&&a.includes(t)})}_allowed(e){const t=this._config.show_patterns;if(!Array.isArray(t)||0===t.length)return!0;const a=e.toLowerCase();return t.some(e=>{const t=String(e).trim().toLowerCase();return t.length>0&&a.includes(t)})}_cleanTitle(e){const t=this._config.replace_patterns;if(!Array.isArray(t)||0===t.length)return e;let a=e;for(const e of t){const t=String(e),i=t.indexOf("=>"),n=(i>=0?t.slice(0,i):t).trim(),s=i>=0?t.slice(i+2).trim():"";0!==n.length&&(a=a.split(n).join(s))}return a.replace(/\s{2,}/g," ").trim()||e}_isPrivate(e,t){if(!0===t?.fb_private||!0===this._calMeta(e).private)return!0;const a=this._config.private_patterns;if(!Array.isArray(a)||0===a.length)return!1;const i=`${t?.summary??""} ${t?.description??""}`.toLowerCase();return a.some(e=>{const t=String(e).trim().toLowerCase();return t.length>0&&i.includes(t)})}_makePrivate(e){e.summary=`🔒 ${this._t("private")}`,delete e.location,delete e.description,e.private=!0}_matchesTentative(e){const t=this._config.tentative_patterns;if(!Array.isArray(t)||0===t.length)return!1;const a=e.toLowerCase();return t.some(e=>{const t=String(e).trim().toLowerCase();return t.length>0&&a.includes(t)})}_allCals(){const e=[...this._config.persons.flatMap(e=>this._calsOf(e)),...this._familyCals(),...this._routedCals()];return[...new Set(e)].filter(e=>this.hass.states[e])}_flagsOf(e,t){const a=!1!==this._calMeta(t).name_flags&&e.name?.trim()?[e.name.trim()]:[];return[...qe(e.claim_prefix),...qe(e.title_prefix),...a]}_withFlag(e,t,a){const i=this._persons[e];if(!i)return a;const n=qe(i.title_prefix),s=this._routedCals().includes(t);if(!(n.length>0||s&&!this._calsOf(i).includes(t)))return a;const r=s?this._flagsOf(i,t):n;if(!r.length||null!==Fe(a,r))return a;const o=n[0]??r[0];return/[:/|–—-]$/u.test(o)?`${o} ${a}`:`${o}: ${a}`}_routedCals(){return Object.entries(this._config.calendars??{}).filter(([,e])=>!0===e?.route_by_prefix).map(([e])=>e)}async _fetchEvents(){const e=++this._fetchGen,{start:t,end:a}=this._fetchRange(),i=encodeURIComponent(t.toISOString()),n=encodeURIComponent(a.toISOString()),s=this._allCals();let r=!1;this._loading=!0;const o=new Map;await Promise.all(s.map(async e=>{try{o.set(e,await this.hass.callApi("GET",`calendars/${e}?start=${i}&end=${n}`))}catch(e){r=!0}})),e===this._fetchGen&&(this._calData=o,this._rebuild(),this._loadError=r&&0===this._raw.length,this._loading=!1,this._saveCache(),this._subscribe(t,a,s))}_rebuild(){const e=[],t=this._config.persons,a=this._routedCals(),i=e=>t.map(t=>({claim_prefix:this._flagsOf(t,e)}));t.forEach((t,n)=>{const s=sa(t,n,this._palette),r=this._calsOf(t);for(const o of[...r,...a.filter(e=>!r.includes(e))]){const l=this._calMeta(o),d=l.title_field,c=a.includes(o);for(const a of this._calData.get(o)??[]){const h=be(a,n,o,s);if(!h)continue;let p=!1;if(c){const e=Re(h.summary,i(o)),t=e.find(e=>e.idx===n);if(e.length?!t:!r.includes(o))continue;t&&(p=!0,l.strip_prefix&&t.rest&&(h.summary=t.rest))}if(p||!qe(t.title_prefix).length||null!==Fe(h.summary,t.title_prefix)){if(d){const e=a[d];"string"==typeof e&&e.trim()&&(h.summary=e.trim())}!this._hidden(h.summary)&&this._allowed(h.summary)&&(this._matchesTentative(h.summary)&&(h.tentative=!0),h.summary=this._cleanTitle(h.summary),this._isPrivate(o,a)&&this._makePrivate(h),e.push(h))}}}});const n=[];for(const e of this._familyCals()){const t=a.includes(e);for(const a of this._calData.get(e)??[]){const s=be(a,-1,e,this._calMeta(e).color??"");s&&t&&Re(s.summary,i(e)).length||s&&!this._hidden(s.summary)&&this._allowed(s.summary)&&(s.summary=this._cleanTitle(s.summary),n.push(s))}}let s=e;if(this._config.filter_duplicates){const t=new Set;s=e.filter(e=>{const a=`${e.personIdx}|${e.summary}|${e.start.getTime()}|${e.end.getTime()}`;return!t.has(a)&&(t.add(a),!0)})}if(this._rawAll=s,this._search){const e=this._search,a=a=>!a.private&&He(e,[a.summary,a.source,a.location,a.description,t[a.personIdx]?.name]);s=s.filter(a),n.splice(0,n.length,...n.filter(a))}this._family=n.sort((e,t)=>Number(t.allDay)-Number(e.allDay)||e.start.getTime()-t.start.getTime()),this._raw=s;const{monday:r}=this._weekBounds();this._events="month"===this._view?[]:s.flatMap(e=>function(e,t){return ve(e,t,7)}(e,r)),this._ridePush()}async _subscribe(e,t,a){const i=this.hass?.connection,n=`${e.toISOString()}|${t.toISOString()}|${a.join(",")}`;if(n!==this._subKey&&(this._unsubscribe(),this._subKey=n,"function"==typeof i?.subscribeMessage))for(const s of a)try{const a=await i.subscribeMessage(e=>{n===this._subKey&&Array.isArray(e?.events)&&(this._calData.set(s,e.events.map(ge)),this._rebuild(),this._saveCache())},{type:"calendar/event/subscribe",entity_id:s,start:e.toISOString(),end:t.toISOString()});if(n!==this._subKey)return void Promise.resolve(a()).catch(()=>{});this._subs.push(a)}catch(e){return}}_unsubscribe(){for(const e of this._subs)Promise.resolve(e()).catch(()=>{});this._subs=[],this._subKey=""}get _cacheId(){const e=this._config.persons.map(e=>this._calsOf(e).join("+")).join(",");return`family-board-card:${e}|${this._familyCals().join("+")}`}_saveCache(){try{const e=JSON.stringify({key:this._fetchedKey,at:Date.now(),cals:[...this._calData].map(([e,t])=>[e,t.map(t=>this._isPrivate(e,t)?{...t,summary:"",location:void 0,description:void 0,uid:void 0,fb_private:!0}:t)])});e.length<5e5&&localStorage.setItem(this._cacheId,e)}catch(e){}}_loadCache(e){try{const t=JSON.parse(localStorage.getItem(this._cacheId)??"null");if(!t||t.key!==e||Date.now()-t.at>864e5||!Array.isArray(t.cals))return;this._calData=new Map(t.cals),this._rebuild()}catch(e){}}_familyCals(){const e=this._config.family_calendars,t=(Array.isArray(e)?e:e?[e]:[]).filter(Boolean);return[...t,...this._mealCals().filter(e=>!t.includes(e))]}_mealCals(){const e=this._config?.meal_calendars;return(Array.isArray(e)?e:e?[e]:[]).filter(Boolean)}_familyOn(e){const t=na(e).getTime(),a=ue(na(e),1).getTime(),i=this._mealCals(),n=e=>i.includes(e.calendar)?0:1;return this._family.filter(e=>e.start.getTime()<a&&e.end.getTime()>t).sort((e,t)=>n(e)-n(t))}_familyChip(e,t){const a=this._calMeta(e.calendar).color||"var(--secondary-text-color)",i=this._calIcon(e.calendar),n=!i&&this._iconsOn?this._autoIcon(e.summary):"",s=ia(e.start)===ia(t),r=!e.allDay&&s?it(this.hass,e.start):"",o=`${this._shown(e.summary,e.start)}${r?`, ${r}`:""} (${this._calLabel(e.calendar)})`;return this._mealCals().includes(e.calendar)?H`<button
        class="famchip meal"
        style="--fc:${a}"
        title=${o}
        aria-label=${o}
        @click=${t=>{t.stopPropagation(),this._meal=e,this._loadMealie(e)}}
      >
        ${i?H`<ha-icon .icon=${i}></ha-icon>`:K}<span class="famtext"
          >${this._shown(e.summary,e.start)}</span
        >
      </button>`:H`<span class="famchip" style="--fc:${a}" title=${o}>
      ${i?H`<ha-icon .icon=${i}></ha-icon>`:K}${n}${r?H`<b>${r}</b> `:K}<span class="famtext">${this._shown(e.summary,e.start)}</span>
    </span>`}_familyBand(e){const t=this._familyOn(e);return t.length?H`<div class="famband" role="list" aria-label=${this._t("family")}>
      ${t.map(t=>H`<span role="listitem">${this._familyChip(t,e)}</span>`)}
    </div>`:K}_calsOf(e){return Array.isArray(e.calendar)?e.calendar.filter(Boolean):e.calendar?[e.calendar]:[]}_writableCals(e){return this._calsOf(e).filter(e=>this._canCreate(e))}_personCanCreate(e){return this._writableCals(e).length>0}_calFeatures(e){if(!e||this._locked)return 0;const t=this.hass.states[e];return Number(t?.attributes?.supported_features??0)}_canCreate(e){return!!(1&this._calFeatures(e))}_canUpdate(e){return!!(4&this._calFeatures(e))}_canDelete(e){return!!(2&this._calFeatures(e))}get _persons(){return this._config.persons}get _grid(){return this._config.time_grid??30}get _tlPxPerMin(){return Math.min(240,Math.max(48,Number(this._config.hour_width)||96))/60}get _hourHeight(){const e=Number(this._config.hour_height??64)||64;return this._simple?Math.max(e,96):e}get _pxPerMin(){if(this._config.fit_height&&this._fitPx>0)return this._fitPx;return Math.min(96,Math.max(40,this._hourHeight))/60}get _startMin(){return 60*(this._config.start_hour??6)}get _endMin(){return 60*(this._config.end_hour??22)}_dayWindow(e){const t=this._startMin,a=this._endMin;if(!1===this._config.trim_hours)return{startMin:t,endMin:a};const i=this._events.filter(t=>t.day===e&&!t.allDay);if(0===i.length)return{startMin:t,endMin:a};let n=Math.min(...i.map(e=>e.startMin)),s=Math.max(...i.map(e=>e.endMin));if(this._isRealToday(e)){const e=new Date,i=60*e.getHours()+e.getMinutes();i>=t&&i<=a&&(n=Math.min(n,i),s=Math.max(s,i))}let r=Math.max(t,60*Math.floor(n/60)),o=Math.min(a,60*Math.ceil(s/60));return o-r<360&&(o=Math.min(a,r+360),r=Math.max(t,o-360)),{startMin:r,endMin:o}}_jsDay(e){return(this._weekStartJs+e)%7}get _visibleDays(){const e=[0,1,2,3,4,5,6];return!1===this._config.show_weekends?e.filter(e=>{const t=this._jsDay(e);return 0!==t&&6!==t}):e}_t(e){return et(this.hass,e)}_calMeta(e){return e&&this._config.calendars?.[e]||{}}_mapUrl(e){const t=this._config.map_url,a=encodeURIComponent(e);return"string"==typeof t&&t.includes("{location}")?t.replace("{location}",a):`https://www.google.com/maps/search/?api=1&query=${a}`}_calIcon(e){const t=this._calMeta(e).icon;return t||!e?t:this._mealCals().includes(e)?"mdi:silverware-fork-knife":void 0}_calIconEl(e){const t=this._calIcon(e.ref.calendar);return t?H`<ha-icon class="cicon" .icon=${t}></ha-icon>`:K}_calLabel(e){return this._calMeta(e).label??(this.hass.states[e]?.attributes?.friendly_name||e)}_eventColor(e){const t=this._config.color_by;return"location"===t&&e.location?ra(e.location):"calendar"===t&&e.ref.calendar?this._calMeta(e.ref.calendar).color??ra(e.ref.calendar):e.color}_isPast(e){return!1!==this._config.dim_past&&e.ref.end.getTime()<=Date.now()}_relativeDay(e){const t=fe(new Date,e);return 0===t?this._t("today"):1===t?this._t("tomorrow"):-1===t?this._t("yesterday"):null}_syncTabs(e){const t=this.renderRoot?.querySelector(".switch");if(t){if(e){const e=t.querySelector("button.on");if(e){const a=e.offsetLeft-t.offsetLeft;a<t.scrollLeft?t.scrollLeft=a-8:a+e.offsetWidth>t.scrollLeft+t.clientWidth&&(t.scrollLeft=a+e.offsetWidth-t.clientWidth+8)}}this._fadeTabs(t)}}_fadeTabs(e){const t=e.scrollWidth-e.clientWidth;e.classList.toggle("fade-l",t>1&&e.scrollLeft>1),e.classList.toggle("fade-r",t>1&&e.scrollLeft<t-1)}_measureNarrow(){this._narrow=!0===window.matchMedia?.("(max-width: 600px)")?.matches}_isOff(e){return!1===this._picked(e)||(!!this._hiddenP.includes(e)||this._away(e)&&!this._shownP.includes(e))}_away(e){const t=this._persons[e];if(!t)return!1;if(t.present_entity){const e=this.hass?.states[t.present_entity]?.state;if(!function(e,t){if(void 0===e||"unavailable"===e||"unknown"===e)return!0;const a=e.trim().toLowerCase();if(void 0!==t)return(Array.isArray(t)?t:[t]).map(e=>String(e).trim().toLowerCase()).includes(a);if(["on","home","true","yes","open"].includes(a))return!0;const i=Number(a);return!isNaN(i)&&""!==a&&i>0}(e,t.present_state))return!0}if(t.present_from){const e=Number(t.present_every??2)||2;if(!function(e,t,a){const i=e.match(/^(\d{4})-(\d{2})-(\d{2})/);if(!(i&&t>=1))return!0;const n=new Date(Number(i[1]),Number(i[2])-1,Number(i[3]));if(isNaN(n.getTime()))return!0;const s=(n.getDay()-a.getDay()+7)%7,r=ue(n,-s),o=Math.floor(fe(r,a)/7),l=Math.round(t);return(o%l+l)%l===0}(t.present_from,e,this._weekBounds().monday))return!0}return!1}_meIdx(){const e=this.hass?.user?.id;return e&&this._config.show_me?this._persons.findIndex(t=>!!t.person&&this.hass.states[t.person]?.attributes?.user_id===e):-1}_pickList(){if(this._config.person_filter&&this._pick)return this._pick;const e=this._meIdx();return"only"===this._config.show_me&&e>=0?[e]:[]}_picked(e){const t=this._pickList();return t.length?t.includes(e):void 0}_order(){const e=this._persons.map((e,t)=>t).filter(e=>!1!==this._picked(e)),t=this._meIdx();return t>=0&&e.includes(t)?[t,...e.filter(e=>e!==t)]:e}_cols(e){return this._order().map(t=>e(this._persons[t],t))}get _pickKey(){return`family-board-card:pick:${this._persons.map(e=>e.person??e.name??"").join(",")}`}_pickPerson(e){const t=this._pickList();let a;a=void 0===e?[]:t.includes(e)?t.filter(t=>t!==e):[...t,e].sort((e,t)=>e-t),a.length>=this._persons.length&&(a=[]),this._pick=a,this._hiddenP=this._hiddenP.filter(e=>!a.includes(e));try{localStorage.setItem(this._pickKey,JSON.stringify(a))}catch{}}_loadPick(){if(this._pick=null,this._config.person_filter)try{const e=JSON.parse(localStorage.getItem(this._pickKey)??"null");Array.isArray(e)&&(this._pick=e.filter(e=>Number.isInteger(e)&&e>=0&&e<this._persons.length))}catch{}}_filterBar(){const e=this._pickList();return H`<div class="pfilter" role="group" aria-label=${this._t("filter_people")}>
      <button
        class="pfall ${e.length?"":"on"}"
        aria-pressed=${e.length?"false":"true"}
        @click=${()=>this._pickPerson()}
      >
        ${this._t("filter_all")}
      </button>
      ${this._persons.map((t,a)=>{const i=e.includes(a);return H`<button
          class="pfchip ${i?"on":""}"
          aria-pressed=${i?"true":"false"}
          title=${this._personName(t,a)}
          @click=${()=>this._pickPerson(a)}
        >
          ${this._avatar(t,a)}<span class="pfname">${this._personName(t,a)}</span>
        </button>`})}
    </div>`}_togglePerson(e){this._isOff(e)?(this._hiddenP=this._hiddenP.filter(t=>t!==e),this._away(e)&&(this._shownP=[...this._shownP,e])):(this._hiddenP=[...this._hiddenP,e],this._shownP=this._shownP.filter(t=>t!==e))}_timedFor(e,t){if(this._isOff(t))return[];const a=this._events.filter(a=>a.day===e&&a.personIdx===t&&!a.allDay&&!this._isBackground(a));return ye(a)}_bgMinMin(){const e=Number(this._config.background_hours??3);return!Number.isFinite(e)||e<=0?0:60*e}_isBackground(e){const t=this._bgMinMin();return t>0&&!e.allDay&&e.endMin-e.startMin>=t}_bgFor(e,t){return this._isOff(t)?[]:this._events.filter(a=>a.day===e&&a.personIdx===t&&!a.allDay&&this._isBackground(a)).sort((e,t)=>t.endMin-t.startMin-(e.endMin-e.startMin))}_maxCols(){const e=Number(this._config.max_columns);return!Number.isFinite(e)||e<1?3:Math.min(Math.round(e),8)}_dayLayout(e,t){const a=this._timedFor(e,t),i=this._maxCols(),n=new Map;for(const e of a){const t=n.get(e.cluster);t?t.push(e):n.set(e.cluster,[e])}const s=[],r=[];for(const e of n.values()){if(e[0].cols<=i){s.push(...e);continue}let t=0,a=1/0,n=-1/0;for(const r of e)r.col<=i-2?s.push({...r,cols:i,span:Math.max(1,Math.min(r.span,i-r.col))}):(t++,a=Math.min(a,r.startMin),n=Math.max(n,r.endMin));t>0&&r.push({col:i-1,cols:i,startMin:a,endMin:n,count:t})}return{events:s,overflows:r}}_shown(e,t){if(!0!==this._config.birthday_age)return e;const a=function(e,t){const a=Me.exec(e);if(!a)return null;if(void 0===a[2]&&!Te.test(e))return null;const i=t.getFullYear()-Number(a[1]??a[2]);return i<1||i>130?null:{title:(e.slice(0,a.index)+e.slice(a.index+a[0].length)).replace(/\s{2,}/g," ").trim()||e,age:i}}(e,t);return a?`${a.title} (${this._t("turns_age").replace("{n}",String(a.age))})`:e}_evTitle(e){const t=this._shown(e.title,e.ref.start),a=e.parts&&e.parts>1?`${t} (${e.part}/${e.parts})`:t,i=this._autoIcon(e.title);return i?`${i} ${a}`:a}_autoIcon(e,t=!1){if(!this._iconsOn&&!t)return"";if(!e||Xt.test(e))return"";const a=this._config.icon_patterns;if(Array.isArray(a)){const t=e.toLowerCase();for(const e of a){const a=String(e),i=a.indexOf("=>");if(i<0)continue;const n=a.slice(0,i).trim().toLowerCase(),s=a.slice(i+2).trim();if(n&&s&&t.includes(n))return s}}for(const[t,a]of Qt)if(t.test(e))return a;return""}_isTentative(e){return!0===e.ref.tentative}_showDayAgenda(e){this._day=e,this._enabledViews.includes("agenda")&&(this._view="agenda")}_openDayView(e){this._day=e,this._enabledViews.includes("day")&&(this._view="day")}_allDayFor(e,t){return this._isOff(t)?[]:this._events.filter(a=>a.day===e&&a.personIdx===t&&a.allDay)}_eventsFor(e,t){return this._isOff(t)?[]:this._events.filter(a=>a.day===e&&a.personIdx===t).sort((e,t)=>Number(t.allDay)-Number(e.allDay)||e.startMin-t.startMin)}_dateForDay(e){const{monday:t}=this._weekBounds();return ue(t,e)}_isRealToday(e){return 0===this._weekOffset&&e===this._todayIndex()}_dateLabel(e){return new Intl.DateTimeFormat(this.hass.locale?.language||void 0,{weekday:"long",day:"numeric",month:"long"}).format(e)}_evLabel(e){const t=e.allDay?this._t("all_day"):`${it(this.hass,e.ref.start)}–${it(this.hass,e.ref.end)}`,a=this._persons[e.personIdx],i=this._rideDriver(e.ref),n=void 0===i?"":null===i?this._t("alert_no_driver"):`${this._t("ride_by")} ${i}`;return[this._evTitle(e),t,a?this._personName(a,e.personIdx):"",n].filter(Boolean).join(", ")}_onItemKey(e,t){"Enter"!==e.key&&" "!==e.key||(e.preventDefault(),e.stopPropagation(),this._openEvent(t))}_dayHasEvents(e){return this._persons.some((t,a)=>this._eventsFor(e,a).length>0)}_personName(e,t){return e.name||this.hass.states[e.person??""]?.attributes?.friendly_name||`Person ${t+1}`}_avatar(e,t){const a=sa(e,t,this._palette),i=e.person?this.hass.states[e.person]:void 0,n=i?.attributes?.entity_picture,s=this._personName(e,t).slice(0,2).toUpperCase();return n?H`<div
          class="avatar"
          aria-hidden="true"
          style="background-image:url('${n}');box-shadow:0 0 0 2px ${a}55"
        ></div>`:H`<div
          class="avatar initials"
          aria-hidden="true"
          style="background:${a}${"clear"===this._config.style?`;color:${Yt(a)}`:""}"
        >
          ${s}
        </div>`}_badges(e){const t=Array.isArray(e.badges)?e.badges.filter(Boolean):[];return 0===t.length?K:H`<div class="pbadges">
      ${t.map(e=>{const t=this.hass.states[e];if(!t)return K;const a=t.attributes?.icon,i=t.attributes?.unit_of_measurement??"";return H`<span
          class="pbadge"
          title=${t.attributes?.friendly_name??e}
          role="button"
          tabindex="0"
          @click=${t=>{t.stopPropagation(),this._moreInfo(e)}}
          @keydown=${t=>{"Enter"!==t.key&&" "!==t.key||(t.preventDefault(),this._moreInfo(e))}}
        >
          ${a?H`<ha-icon .icon=${a}></ha-icon>`:K}
          <span>${t.state}${i}</span>
        </span>`})}
    </div>`}_moreInfo(e){this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0}))}_goToDate(e){this._showDate(e),this._view=this._enabledViews.includes("day")?"day":this._view}_showDate(e){const t=e=>{const t=na(e);return t.setDate(t.getDate()-(t.getDay()-this._weekStartJs+7)%7),t},a=fe(t(na(new Date)),t(e))/7;this._weekOffset=a,this._day=(e.getDay()-this._weekStartJs+7)%7}_swipeStep(e){if("day"===this._view||"timeline"===this._view){const t=this._visibleDays;let a=this._dateForDay(this._day);for(let i=0;i<7&&(a=ue(a,e),!t.includes((a.getDay()-this._weekStartJs+7)%7));i++);this._showDate(a)}else"week"===this._view||"agenda"===this._view?this._weekOffset+=e:"month"===this._view&&(this._monthOffset+=e)}get _saverOn(){if(!this._config?.screensaver_media||!this._saverPhotos.length)return!1;if(this._dialog||this._night)return!1;const e=Math.max(Number(this._config.screensaver_after??10)||10,1);return Date.now()-this._lastInteract>=6e4*e}async _maybeLoadSaver(){const e=this._config.screensaver_media;if(!e)return this._saverKey="",void(this._saverPhotos.length&&(this._saverPhotos=[]));const t=`${e}|${(new Date).toISOString().slice(0,13)}`;if(t!==this._saverKey){this._saverKey=t;try{const t=await this.hass.callWS({type:"media_source/browse_media",media_content_id:e}),a=(t?.children??[]).filter(e=>e?.media_content_id&&("image"===e.media_class||String(e.media_content_type??"").startsWith("image/"))).map(e=>String(e.media_content_id));for(let e=a.length-1;e>0;e--){const t=Math.floor(Math.random()*(e+1));[a[e],a[t]]=[a[t],a[e]]}this._saverPhotos=a,this._saverIdx=0}catch(e){this._saverPhotos=[]}}}async _maybeLoadBackground(){const e=String(this._config.background_image??"").trim(),t=Math.floor(Date.now()/18e5),a=e.startsWith("media-source://")?`${e}|${t}`:e;if(a!==this._bgKey)if(this._bgKey=a,e)if(e.startsWith("media-source://"))try{const t=await this.hass.callWS({type:"media_source/resolve_media",media_content_id:e}),a=String(t?.url??""),i=this.hass.hassUrl;this._bgUrl=a.startsWith("/")&&"function"==typeof i?i(a):a}catch(e){this._bgUrl=""}else this._bgUrl=e;else this._bgUrl=""}_bgStyle(){if(!this._bgUrl)return"";const e=Math.min(95,Math.max(0,Number(this._config.background_dim??70))),t=this._bgUrl.replace(/["\\\n\r]/g,e=>encodeURIComponent(e));return`--fb-bg-image:url("${t}");--fb-bg-dim:${e}%`}async _nextPhoto(){const e=this._saverPhotos;if(!e.length)return;const t=e[this._saverIdx%e.length];this._saverIdx=(this._saverIdx+1)%e.length;try{const e=await this.hass.callWS({type:"media_source/resolve_media",media_content_id:t}),a=String(e?.url??"");if(!a)return;const i=this.hass.hassUrl;this._saverUrl=a.startsWith("/")&&"function"==typeof i?i(a):a}catch(e){}}_syncSaver(){const e=this._saverOn;if(e&&!this._saverTimer){const e=Math.max(Number(this._config.screensaver_interval??20)||20,5);this._nextPhoto(),this._saverTimer=window.setInterval(()=>{this._nextPhoto(),this.requestUpdate()},1e3*e)}else!e&&this._saverTimer&&(clearInterval(this._saverTimer),this._saverTimer=void 0,this._saverUrl="")}_renderSaver(){const e=new Date,t=new Intl.DateTimeFormat(this.hass.locale?.language||void 0,{weekday:"long",day:"numeric",month:"long"}).format(e),a=this._saverUrl;return H`<ha-card
      class="saver"
      style=${this._boardH?`height:${this._boardH}px`:""}
      role="button"
      tabindex="0"
      aria-label="${it(this.hass,e)} ${t} – ${this._t("saver_close")}"
      @keydown=${e=>{"Enter"!==e.key&&" "!==e.key&&"Escape"!==e.key||(e.preventDefault(),this._lastInteract=Date.now(),this.requestUpdate())}}
    >
      ${a?H`<div class="saverbg" style="background-image:url('${a}')"></div>
              <img class="saverimg" src=${a} alt="" />`:K}
      ${this._messageBanner(!0)}
      <div class="saverclock">
        <span class="savertime">${it(this.hass,e)}</span>
        <span class="saverdate">${t}</span>
      </div>
    </ha-card>`}render(){if(!this._config||!this.hass)return K;if(this._night)return H`<ha-card class="nightcard">${this._renderNow()}</ha-card>`;if(this._saverOn)return this._renderSaver();const e=this._config.title??this._t("board_title");return H`
      <ha-card class=${this._bgUrl?"hasbg":""} style=${this._bgStyle()}>
        <div class="top">
          <div class="titlewrap">
            <div class="title">${e}</div>
            ${this._config.show_search&&!this._simple?this._searchButton():K}
            ${this._quickOn?this._quickButton():K}
            ${this._importOn?this._importButton():K}
            ${this._config.show_overdue?this._overduePill():K}
          </div>
          ${this._enabledViews.length>1?H`<div
                  class="switch"
                  role="tablist"
                  @scroll=${e=>this._fadeTabs(e.currentTarget)}
                  @keydown=${e=>this._onTabKey(e,this._enabledViews,this._view,e=>this._view=e)}
                >
                  ${this._enabledViews.map(e=>H`<button
                        role="tab"
                        aria-selected=${this._view===e}
                        tabindex=${this._view===e?0:-1}
                        class=${this._view===e?"on":""}
                        @click=${()=>this._view=e}
                      >
                        ${this._t(e)}
                      </button>`)}
                </div>`:K}
        </div>
        ${this._searchOpen?this._searchBar():K}
        ${this._quickOpen&&this._quickOn?this._quickBar():K}
        ${this._config.person_filter&&!this._simple?this._filterBar():K}
        ${!this._config.show_focus||"now"===this._view||this._search||this._narrow&&["day","week","timeline"].includes(this._view)?K:this._renderFocus()}
        ${"now"!==this._view?this._messageBanner():K}
        ${"day"===this._view||"timeline"===this._view?this._pinboard():K}
        ${!(this._config.show_alerts||this._lateOn||this._ridesOn)||"day"!==this._view&&"timeline"!==this._view||this._search?K:this._renderAlerts()}
        ${"now"===this._view?this._renderNow():"day"===this._view?this._renderDay():"timeline"===this._view?this._renderTimeline():"week"===this._view?this._renderWeek():"month"===this._view?this._renderMonth():"tasks"===this._view?this._renderTasks():this._renderAgenda()}
        ${"day"===this._view||"timeline"===this._view||"tasks"===this._view?this._listsBand():K}
      </ha-card>
      ${this._dialog?this._renderDialog():K}
      ${void 0!==this._pingFor?this._renderPing():K}
      ${this._meal?this._renderMeal():K} ${this._imp?this._renderImport():K}
      ${this._toast?this._renderToast():K}
    `}_focusFor(e){const t=Date.now(),a=this._raw.filter(t=>t.personIdx===e&&!t.allDay).sort((e,t)=>e.start.getTime()-t.start.getTime()),i=a.find(e=>e.start.getTime()<=t&&t<e.end.getTime()),n=a.find(e=>e.start.getTime()>t);return{current:i,next:n}}get _lateOn(){return Number(this._config.late_warning)>0}_lateWarnings(){if(!this._lateOn)return[];const e=this._persons.map(e=>e.person?this.hass.states[e.person]?.state:void 0);return function(e,t,a,i){if(!(i>0))return[];const n=a.getTime(),s=[];return t.forEach((t,a)=>{if("home"!==t)return;const r=e.filter(e=>{const t=(e.location??"").trim();if(e.personIdx!==a||e.allDay||!t||we.test(t))return!1;const s=e.start.getTime();return s-6e4*i<=n&&n<s+6e5}).sort((e,t)=>e.start.getTime()-t.start.getTime())[0];r&&s.push({personIdx:a,title:r.summary,location:r.location.trim(),start:r.start})}),s}(this._raw,e,new Date,Number(this._config.late_warning)).filter(e=>!this._isOff(e.personIdx))}get _ridesOn(){return this._persons.some(e=>!0===e.driver)}get _rideWords(){const e=this._config.ride_patterns;return Array.isArray(e)&&e.length?e.map(String):xe}get _drivers(){return this._persons.map((e,t)=>({idx:t,name:this._personName(e,t),on:!0===e.driver})).filter(e=>e.on).map(({idx:e,name:t})=>({idx:e,name:t}))}_rideDriver(e){if(!this._ridesOn||e.allDay||!$e(e.summary,this._rideWords))return;const t=Ae(e,this._drivers);return void 0===t?null:this._personName(this._persons[t],t)}_rideTag(e){const t=this._rideDriver(e.ref);return void 0===t?K:H`<span class="eride ${null===t?"none":""}">🚗 ${t??"?"}</span>`}_renderAlerts(){const e=this._visibleDays.includes(this._day)?this._day:this._visibleDays[0],t=this._persons.map((e,t)=>t).filter(e=>!this._isOff(e)),a=this._events.filter(a=>a.day===e&&t.includes(a.personIdx)&&!this._isBackground(a)),i=new Date,n=this._config.show_alerts?function(e,t){const a=e.filter(e=>!e.allDay&&e.endMin>e.startMin),i=[];for(const e of t.persons){const n=a.filter(t=>t.personIdx===e).sort((e,t)=>e.startMin-t.startMin||e.endMin-t.endMin);for(let t=0;t<n.length;t++)for(let a=t+1;a<n.length;a++){const s=n[t],r=n[a];if(r.startMin>=s.endMin)break;i.push({kind:"conflict",personIdx:e,startMin:Math.max(s.startMin,r.startMin),endMin:Math.min(s.endMin,r.endMin),titles:[s.title,r.title]})}if(t.gapMin>0){let a=-1,s="";for(const r of n)a>=0&&r.startMin-a>=t.gapMin&&i.push({kind:"gap",personIdx:e,startMin:a,endMin:r.startMin,titles:[s,r.title]}),r.endMin>a&&(a=r.endMin,s=r.title)}}if(t.persons.length>1){const e=new Set;for(const t of a)e.add(t.startMin),e.add(t.endMin);const n=[...e].sort((e,t)=>e-t);let s=null;for(let e=0;e<n.length-1;e++){const r=n[e],o=n[e+1],l=t.persons.filter(e=>a.some(t=>t.personIdx===e&&t.startMin<=r&&t.endMin>=o));l.length===t.persons.length?s&&s.endMin===r?s.endMin=o:(s={kind:"empty",startMin:r,endMin:o,titles:[]},i.push(s)):s=null}}const n=t.nowMin;return i.filter(e=>e.endMin>e.startMin&&(void 0===n||e.endMin>n)).sort((e,t)=>e.startMin-t.startMin||e.endMin-t.endMin)}(a,{persons:t,gapMin:Math.max(0,this._config.gap_min??60),nowMin:this._isRealToday(e)?60*i.getHours()+i.getMinutes():void 0}):[],s=this._isRealToday(e)?this._lateWarnings():[],r=this._dateForDay(e),o=this._ridesOn?function(e,t){const a=[],i=t.now?.getTime();for(const n of e){if(n.allDay||!$e(n.summary,t.words))continue;if(n.start>=t.to||n.end<=t.from)continue;if(void 0!==i&&n.end.getTime()<=i)continue;const s=Ae(n,t.drivers);if(void 0===s){a.push({kind:"no_driver",personIdx:n.personIdx,title:n.summary,start:n.start});continue}const r=e.find(e=>e!==n&&!e.allDay&&e.personIdx===s&&e.start<n.end&&n.start<e.end&&!($e(e.summary,t.words)&&Ae(e,t.drivers)!==s));r&&a.push({kind:"driver_busy",personIdx:n.personIdx,driverIdx:s,title:n.summary,start:n.start,busyWith:r.summary})}return a.sort((e,t)=>e.start.getTime()-t.start.getTime())}(this._raw.filter(e=>!this._isOff(e.personIdx)),{words:this._rideWords,drivers:this._drivers,from:r,to:ue(r,1),now:this._isRealToday(e)?i:void 0}):[];if(0===n.length&&0===s.length&&0===o.length)return K;const l={conflict:"⚠️",gap:"⏳",empty:"🏠"};return H`
      <div class="alerts">
        ${s.map(e=>H`
            <div class="alert a-late" title=${e.location}>
              <span>🚪</span>
              <span>
                <b>${this._personName(this._persons[e.personIdx],e.personIdx)}</b>
                ${this._t("alert_late")} – ${e.title}
                <small>${it(this.hass,e.start)}</small>
              </span>
            </div>
          `)}
        ${o.map(e=>{const t=this._personName(this._persons[e.personIdx],e.personIdx),a=void 0===e.driverIdx?"":this._personName(this._persons[e.driverIdx],e.driverIdx);return H`
            <div class="alert a-ride" title=${e.busyWith??e.title}>
              <span>🚗</span>
              <span>
                ${"no_driver"===e.kind?H`<b>${t}</b> ${e.title} – ${this._t("alert_no_driver")}`:H`<b>${a}</b> ${this._t("alert_driver_busy")} – ${e.title}`}
                <small>${it(this.hass,e.start)}</small>
              </span>
            </div>
          `})}
        ${n.map(e=>{const t=void 0===e.personIdx?"":this._personName(this._persons[e.personIdx],e.personIdx),a=`${nt(this.hass,e.startMin)}–${nt(this.hass,e.endMin)}`;return H`
            <div class="alert a-${e.kind}" title=${e.titles.join(" · ")}>
              <span>${l[e.kind]}</span>
              <span>
                ${t?H`<b>${t}</b> `:K}${this._t(`alert_${e.kind}`)}
                <small>${a}</small>
              </span>
            </div>
          `})}
      </div>
    `}_taskChip(e){const t=e.allDayDue?"":it(this.hass,e.due),a=e.overdue?this._t("task_overdue"):this._t("task_due");return this._checkOn?H`
        <div
          class="taskchip checkable ${e.overdue?"overdue":""}"
          title="${e.summary} · ${a}${t?` ${t}`:""}"
        >
          ${this._taskCheckBox(e)}
          <button class="taskopen" @click=${t=>this._openTask(t,e)}>
            <span class="tasktext">${this._taskTitle(e)}</span>
            ${t?H`<span class="tasktime">${t}</span>`:K}
          </button>
        </div>
      `:H`
      <div
        class="taskchip ${e.overdue?"overdue":""}"
        tabindex="0"
        role="button"
        title="${e.summary} · ${a}${t?` ${t}`:""}"
        @click=${()=>this._moreInfo(e.entity)}
        @keydown=${t=>{"Enter"!==t.key&&" "!==t.key||(t.preventDefault(),this._moreInfo(e.entity))}}
      >
        <span class="taskbox">${e.overdue?"!":"✓"}</span>
        <span class="tasktext">${this._taskTitle(e)}</span>
        ${t?H`<span class="tasktime">${t}</span>`:K}
      </div>
    `}_taskCheckBox(e){return H`<button
      class="taskbox check"
      aria-label="${this._t("task_check")}: ${e.summary}"
      title=${this._t("task_check")}
      @click=${t=>{t.stopPropagation(),this._checkTask(e,!0)}}
    >
      ${e.overdue?"!":K}
    </button>`}get _locked(){return!!this._simple||!0===this._config.lock&&!this.hass?.user?.is_admin}get _simple(){return!0===this._config?.simple}get _iconsOn(){const e=this._config?.auto_icons;return!0===e||this._simple&&!1!==e}get _checkOn(){const e=this._config?.task_check;return!0===e||this._simple&&!1!==e}_openTask(e,t){e.stopPropagation(),this._moreInfo(t.entity)}async _checkTask(e,t){const a=t?"completed":"needs_action";this._setTaskStatus(e.entity,e.uid,a);try{await this.hass.callService("todo","update_item",{entity_id:e.entity,item:e.uid,status:a}),this._haptic(t?"success":"light"),t&&this._showToast(this._t("task_done").replace("{task}",e.summary),{label:this._t("undo"),run:()=>this._checkTask(e,!1)})}catch(a){this._setTaskStatus(e.entity,e.uid,t?"needs_action":"completed"),this._fail()}}_setTaskStatus(e,t,a){const i=this._tasks[e];i&&(this._tasks={...this._tasks,[e]:i.map(e=>e.uid===t?{...e,status:a}:e)})}_taskTitle(e){const t=this._autoIcon(e.summary);return t?`${t} ${e.summary}`:e.summary}_addTaskList(e){if(!this._checkOn||this._locked||this._isOff(e))return;return this._personLists(e).find(e=>!!(16&Number(this.hass.states[e]?.attributes?.supported_features)))}_taskAdder(e,t){const a=this._addTaskList(e);if(!a)return K;const i=this._personName(this._persons[e],e);return this._taskDraft?.idx!==e?H`<button
        class="taskadd"
        aria-label="${this._t("task_add")}: ${i}"
        @click=${t=>{t.stopPropagation(),this._taskDraft={idx:e,text:""},this.updateComplete.then(()=>this.renderRoot.querySelector(".taskform input")?.focus())}}
      >
        ＋ ${this._t("task_add")}
      </button>`:H`<form
      class="taskform"
      @click=${e=>e.stopPropagation()}
      @submit=${e=>this._taskSave(e,a,t)}
    >
      <input
        aria-label="${this._t("task_add")}: ${i}"
        .value=${this._taskDraft.text}
        @input=${t=>this._taskDraft={idx:e,text:t.target.value}}
        @keydown=${e=>{"Escape"===e.key&&(this._taskDraft=void 0)}}
      />
      <button type="submit">${this._t("save")}</button>
    </form>`}async _taskSave(e,t,a){e.preventDefault();const i=(this._taskDraft?.text??"").trim();if(this._taskDraft=void 0,!i)return;const n=`${a.getFullYear()}-${String(a.getMonth()+1).padStart(2,"0")}-${String(a.getDate()).padStart(2,"0")}`;try{await this.hass.callService("todo","add_item",{entity_id:t,item:i,due_date:n}),this._taskSig[t]="",this._maybeFetchTasks()}catch(e){this._fail()}}_personLists(e){if(!1===this._config?.show_tasks)return[];const t=this._persons[e];return Array.isArray(t?.tasks)?t.tasks:t?.tasks?[t.tasks]:[]}_renderTasks(){const e=this._cols((e,t)=>[e,t]).filter(([,e])=>!this._isOff(e)&&(this._personLists(e).length>0||this._itemsOf(e).length>0));if(0===e.length)return H`<div class="tasksview empty">${this._t("tasks_none")}</div>`;const t=na(new Date),a=ue(t,1),i=Date.now(),n=new Intl.DateTimeFormat(this.hass.locale?.language||void 0,{weekday:"short",day:"numeric",month:"short"});return H`<div class="tasksview">
      ${e.map(([e,s])=>{const r=[];for(const{entity:t,item:n,summary:o}of this._itemsOf(s)){if("needs_action"!==n.status)continue;if(this._search&&!He(this._search,[o,e.name]))continue;const l=n.due?ea(n.due):void 0,d=l&&!isNaN(l.getTime()),c=d?l.getTime()<i?0:l.getTime()<a.getTime()?1:2:3;r.push({personIdx:s,entity:t,uid:n.uid,summary:o,due:d?l:new Date(864e13),allDayDue:!n.due||n.due.length<=10,overdue:0===c,group:c})}r.sort((e,t)=>e.group-t.group||e.due.getTime()-t.due.getTime());const o=sa(e,s,this._palette),l=this._personName(e,s),d=["tasks_overdue","tasks_today","tasks_later","tasks_nodate"];return H`<section class="tcol" style="--pc:${o}" aria-label=${l}>
          <div class="thead">
            ${this._avatar(e,s)}
            <span class="tname">${l}</span>
            <span class="tcount"
              >${this._t("tasks_open").replace("{n}",String(r.length))}</span
            >
          </div>
          ${[0,1,2,3].map(e=>{const t=r.filter(t=>t.group===e);return t.length?H`<div class="tgroup ${0===e?"late":""}">
              <div class="tglabel">${this._t(d[e])}</div>
              ${t.map(t=>H`<div class="titem ${t.overdue?"overdue":""}">
                    ${this._taskCheckBox(t)}
                    <button class="taskopen" @click=${e=>this._openTask(e,t)}>
                      <span class="tasktext">${this._taskTitle(t)}</span>
                      ${3===e?K:H`<span class="tasktime"
                              >${1===e?t.allDayDue?"":it(this.hass,t.due):n.format(t.due)}</span
                            >`}
                    </button>
                  </div>`)}
            </div>`:K})}
          ${0===r.length?H`<div class="tdone">${this._t("tasks_all_done")}</div>`:K}
          ${this._tasksViewAdder(s,t)}
        </section>`})}
    </div>`}_tasksViewAdder(e,t){if(this._locked)return K;const a=this._personLists(e),i=a.find(e=>!!(16&Number(this.hass.states[e]?.attributes?.supported_features))),n=i??a[0];if(!n)return K;const s=this._listDraft[`p${e}`]??"",r=this._personName(this._persons[e],e);return H`<form
      class="listform"
      @submit=${async a=>{a.preventDefault();const s=(this._listDraft[`p${e}`]??"").trim();if(this._listDraft={...this._listDraft,[`p${e}`]:""},s)try{await this.hass.callService("todo","add_item",{entity_id:n,item:s,...i?{due_date:ia(t)}:{}}),this._taskSig[n]="",this._maybeFetchTasks()}catch(e){this._fail()}}}
    >
      <input
        aria-label="${this._t("task_add")}: ${r}"
        placeholder="＋ ${this._t("task_add")}"
        .value=${s}
        @input=${t=>this._listDraft={...this._listDraft,[`p${e}`]:t.target.value}}
      />
    </form>`}_overduePill(){const e=new Date,t=this._persons.flatMap((t,a)=>this._tasksFor(a,e).filter(e=>e.overdue));return 0===t.length?K:H`<span
      class="overdue-pill"
      role="status"
      title=${t.map(e=>e.summary).join(", ")}
      >${this._t("overdue_count").replace("{n}",String(t.length))}</span
    >`}_renderFocus(){return H`
      <div class="focus">
        ${this._cols((e,t)=>{if(this._isOff(t))return K;const{current:a,next:i}=this._focusFor(t),n=sa(e,t,this._palette),s=e=>this._iconsOn?this._autoIcon(e.summary):"";return H`
            <div class="fchip" title=${this._personName(e,t)}>
              ${this._avatar(e,t)}
              <div class="fbody">
                <span class="fname">${this._personName(e,t)}</span>
                ${a?H`<span class="fnow">
                        <span class="fdot" style="background:${n}"></span>${s(a)}
                        ${this._shown(a.summary,a.start)}
                        <small>${this._t("until")} ${it(this.hass,a.end)}</small>
                      </span>`:i?H`<span class="fnext">
                          ${this._t("focus_next")}: ${s(i)}
                          ${this._shown(i.summary,i.start)}
                          <small>${rt(this.hass,i.start)}</small>
                        </span>`:H`<span class="ffree">${this._t("focus_free")}</span>`}
              </div>
            </div>
          `})}
      </div>
    `}_allDayToday(e){const t=Date.now();return this._raw.filter(a=>a.personIdx===e&&a.allDay&&a.start.getTime()<=t&&t<a.end.getTime())}_nextLabel(e){if(ia(e)===ia(new Date))return e.getTime()-Date.now()<36e5?rt(this.hass,e):it(this.hass,e);return`${this._relativeDay(e)??st(this.hass,"short",0)[e.getDay()]} ${it(this.hass,e)}`}_renderNow(){const e=new Date,t=new Intl.DateTimeFormat(this.hass.locale?.language||void 0,{weekday:"long",day:"numeric",month:"long"}).format(e),a=e=>this._iconsOn?this._autoIcon(e.summary):"",i=this._lateWarnings();return H`
      <div class="now">
        <div class="nowhead">
          <span class="nowclock">${it(this.hass,e)}</span>
          <span class="nowdate">${t}</span>
          ${this._weatherChip(e)}
          ${this._loading&&0===this._raw.length?H`<span class="spinner"></span>`:K}
        </div>
        ${this._messageBanner()} ${this._familyBand(e)} ${this._countdownBand()}
        ${this._pinboard()}
        <ul class="nowlist">
          ${this._cols((t,n)=>{if(this._isOff(n))return K;const{current:s,next:r}=this._focusFor(n),o=sa(t,n,this._palette),l=this._personName(t,n),d=t.person?this.hass.states[t.person]:void 0,c=this._allDayToday(n),h=s?Math.min(100,Math.max(0,(e.getTime()-s.start.getTime())/Math.max(1,s.end.getTime()-s.start.getTime())*100)):0;return H`
              <li class="nrow" style="--pc:${o}">
                ${this._avatar(t,n)}
                <div class="nbody">
                  <div class="nname">
                    ${l}${d?H`<span class="nstat">${this._statusText(t)}</span>`:K}
                    ${this._pingBtn(n)}
                  </div>
                  ${c.map(e=>H`<span class="nallday">${a(e)} ${this._shown(e.summary,e.start)}</span>`)}
                  ${s?H`<div class="ncur">
                          <span class="ndot" aria-hidden="true"></span>
                          <span class="ntitle"
                            >${a(s)} ${this._shown(s.summary,s.start)}</span
                          >
                          <span class="nuntil"
                            >${this._t("until")} ${it(this.hass,s.end)}</span
                          >
                          <div
                            class="nprog"
                            role="progressbar"
                            aria-label=${this._shown(s.summary,s.start)}
                            aria-valuenow=${Math.round(h)}
                            aria-valuemin="0"
                            aria-valuemax="100"
                          >
                            <i style="width:${h}%"></i>
                          </div>
                        </div>`:H`<div class="ncur nfree">${this._t("focus_free")}</div>`}
                  ${(()=>{const e=i.find(e=>e.personIdx===n);return e?H`<div class="nlate">
                          🚪 ${e.title} ${it(this.hass,e.start)} · ${this._t("alert_late")}
                        </div>`:K})()}
                  ${r?H`<div class="nnext">
                          ${this._t("focus_next")}: ${a(r)}
                          ${this._shown(r.summary,r.start)}
                          <b>${this._nextLabel(r.start)}</b>
                        </div>`:K}
                </div>
              </li>
            `})}
        </ul>
      </div>
    `}_weekNav(){const{monday:e}=this._weekBounds();return H`
      <div class="weeknav">
        <button class="nav" aria-label=${this._t("prev_week")} @click=${this._prevWeek}>‹</button>
        <button class="nav-now" @click=${this._thisWeek}>
          ${function(e,t){const a=new Date(t);a.setDate(a.getDate()+6);const i=new Intl.DateTimeFormat(tt(e),{day:"numeric",month:"short"});return`${i.format(t)} – ${i.format(a)}`}(this.hass,e)}
        </button>
        <button class="nav" aria-label=${this._t("next_week")} @click=${this._nextWeek}>›</button>
      </div>
    `}_onTabKey(e,t,a,i){const n=t.length,s=t.indexOf(a),r="ArrowRight"===e.key?(s+1)%n:"ArrowLeft"===e.key?(s-1+n)%n:"Home"===e.key?0:"End"===e.key?n-1:-1;if(r<0||0===n)return;e.preventDefault(),i(t[r]);const o=e.currentTarget;this.updateComplete.then(()=>o.querySelectorAll('[role="tab"]')[r]?.focus())}_renderDayTabs(){const e=st(this.hass,"short",this._weekStartJs);return H`
      <div
        class="tabs"
        role="tablist"
        @keydown=${e=>this._onTabKey(e,this._visibleDays,this._day,e=>this._day=e)}
      >
        ${this._visibleDays.map(t=>H`
            <button
              role="tab"
              aria-selected=${t===this._day}
              tabindex=${t===this._day?0:-1}
              class="${t===this._day?"on":""} ${this._isRealToday(t)?"today":""}"
              @click=${()=>this._day=t}
            >
              ${e[t]}
            </button>
          `)}
      </div>
    `}_renderDay(){const e=this._visibleDays.includes(this._day)?this._day:this._visibleDays[0],t=this._pxPerMin,a=60*t,{startMin:i,endMin:n}=this._dayWindow(e),s=(n-i)*t,r=st(this.hass,"long",this._weekStartJs),o=[];for(let e=i/60;e<=n/60;e++)o.push(e);const l=new Date,d=Math.max(i,Math.min(n,60*l.getHours()+l.getMinutes())),c=!1!==this._config.show_now_line&&this._isRealToday(e),h=this._dateForDay(e),p=this._persons.some((t,a)=>this._allDayFor(e,a).length>0||this._tasksFor(a,h).length>0||!!this._addTaskList(a));return H`
      <div class="dayhead">
        <span class="dayname">
          ${this._relativeDay(this._dateForDay(e))??r[e]}
          ${this._weatherChip(this._dateForDay(e))}${this._loading&&0===this._raw.length?H`<span class="spinner"></span>`:K}
        </span>
        ${this._config.slim_header?this._renderDayTabs():K} ${this._weekNav()}
      </div>
      ${this._config.slim_header?K:this._renderDayTabs()}
      ${this._loadError?H`<div class="banner">${this._t("load_error")}</div>`:K}
      ${this._familyBand(this._dateForDay(e))}
      <div class="board">
        <div class="header-row">
          <div class="axis-spacer"></div>
          ${this._cols((e,t)=>{const a=e.person?this.hass.states[e.person]:void 0,i=this._isOff(t);return H`
              <div class="pcell">
                <div
                  class="phead ${i?"off":""}"
                  role="button"
                  tabindex="0"
                  title=${this._personName(e,t)}
                  aria-pressed=${this._isOff(t)?"false":"true"}
                  @click=${()=>this._togglePerson(t)}
                  @keydown=${e=>{"Enter"!==e.key&&" "!==e.key||(e.preventDefault(),this._togglePerson(t))}}
                >
                  ${this._avatar(e,t)}
                  ${i?K:H`<div class="pmeta">
                          <div class="pname">${this._personName(e,t)}</div>
                          <div class="pstatus">${a?this._statusText(e):""}</div>
                          ${this._badges(e)}
                        </div>`}
                </div>
                ${i?K:this._pingBtn(t)}
              </div>
            `})}
        </div>
        ${p?H`
                <div class="allday-row">
                  <div class="axis-spacer allday-label">${this._t("all_day")}</div>
                  ${this._cols((t,a)=>H`
                      <div class="allday-cell ${this._isOff(a)?"off":""}">
                        ${this._tasksFor(a,h).map(e=>this._taskChip(e))}
                        ${this._taskAdder(a,h)}
                        ${this._allDayFor(e,a).map(e=>{const t=this._eventColor(e),a=this._isTentative(e);return H`
                            <div
                              class="adchip ${a?"tentative":""}"
                              style="border-left:3px ${a?"dashed":"solid"} ${t};background:${t}30;background:color-mix(in srgb, ${t} var(--fb-fill-chip, 22%), var(--card-background-color, #fff))"
                              title="${this._evTitle(e)}"
                              tabindex="0"
                              role="button"
                              @click=${()=>this._openEvent(e)}
                              aria-label=${this._evLabel(e)}
                              @keydown=${t=>this._onItemKey(t,e)}
                            >
                              ${e.continuesBefore?"« ":""}${this._evTitle(e)}${e.continuesAfter?" »":""}
                            </div>
                          `})}
                      </div>
                    `)}
                </div>
              `:K}
        <div class="body" style="height:${s}px">
          <div class="axis">
            ${o.map(e=>H`<div class="hour" style="top:${(60*e-i)*t}px">
                  ${ta(e)}:00
                </div>`)}
          </div>
          ${this._cols((s,r)=>{const o=this._personCanCreate(s),l=this._dayLayout(e,r);return H`
              <div
                class="col ${o?"creatable":""} ${this._isOff(r)?"off":""}"
                @click=${a=>this._onColClick(a,r,e,t,i)}
                style="background-image:
                  repeating-linear-gradient(var(--fb-row-shade) 0 ${a}px, transparent ${a}px ${2*a}px),
                  repeating-linear-gradient(var(--fb-halfhour) 0 1px, transparent 1px ${a/2}px),
                  repeating-linear-gradient(var(--fb-hourline) 0 1px, transparent 1px ${a}px)"
              >
                ${this._bgFor(e,r).filter(e=>e.endMin>i&&e.startMin<n).map((e,a)=>{const n=(e.startMin-i)*t,s=Math.max((e.endMin-e.startMin)*t-3,16),r=this._eventColor(e),o=this._isTentative(e);return H`
                      <div
                        class="band ${this._isPast(e)?"past":""} ${o?"tentative":""}"
                        tabindex="0"
                        role="button"
                        @click=${t=>{t.stopPropagation(),this._openEvent(e)}}
                        aria-label=${this._evLabel(e)}
                        @keydown=${t=>this._onItemKey(t,e)}
                        style="top:${n+1.5}px;height:${s}px;
                               border:1.5px dashed ${r}55;
                               background:${r}0d;
                               background:repeating-linear-gradient(45deg,
                                 color-mix(in srgb, ${r} 8%, transparent) 0 8px,
                                 transparent 8px 16px)"
                        title="${this._evTitle(e)} · ${nt(this.hass,e.startMin)}–${nt(this.hass,e.endMin)}"
                      >
                        <span
                          class="etitle"
                          style="margin-top:${19*a}px;
                                 background:${r}26;
                                 background:color-mix(in srgb, ${r} 16%, var(--card-background-color, #fff))"
                          >${e.continuesBefore?"« ":""}${this._evTitle(e)}${e.continuesAfter?" »":""}</span
                        >
                      </div>
                    `})}
                ${(()=>{let e=-1/0;return l.events.filter(e=>e.endMin>i&&e.startMin<n).map(a=>{const{sMin:n,eMin:s,dragging:r}=this._dragPreview(a);let o=(n-i)*t;const l=Math.max((s-n)*t-3,16),d=this._eventColor(a),c=a.col/a.cols*100,h=(a.span??1)/a.cols*100,p=this._isTentative(a),_=l<(!0===this._config.simple?40:24),u=this._draggable(a);return _&&1===a.cols&&!r&&(o=Math.max(o,e+1),e=o+l),H`
                        <div
                          class="event ${this._isPast(a)?"past":""} ${p?"tentative":""} ${_?"slim":""} ${u?"draggable":""} ${r?"dragging":""}"
                          tabindex="0"
                          role="button"
                          @pointerdown=${e=>this._onEventPointerDown(e,a,"move")}
                          @click=${e=>{e.stopPropagation(),this._suppressClick?this._suppressClick=!1:this._openEvent(a)}}
                          aria-label=${this._evLabel(a)}
                          @keydown=${e=>this._onItemKey(e,a)}
                          style="top:${o+1.5}px;height:${l}px;
                               left:calc(${c}% + 2px);width:calc(${h}% - 4px);
                               border-left:3px ${p?"dashed":"solid"} ${d};
                               --pc:${d};background:${d}40;
                               background:color-mix(in srgb, ${d} var(--fb-fill, 32%), var(--card-background-color, #fff))"
                          title="${this._evTitle(a)} · ${nt(this.hass,a.startMin)}–${nt(this.hass,a.endMin)}"
                        >
                          <span class="etitle"
                            >${this._calIconEl(a)}${a.continuesBefore?"« ":""}${this._evTitle(a)}${l>32||r?K:this._rideTag(a)}</span
                          >
                          ${l>32||r?H`<span class="etime"
                                  >${nt(this.hass,n)}–${nt(this.hass,s)}${this._rideTag(a)}</span
                                >`:K}
                          ${this._progressOn&&this._isCurrent(a)&&!r?H`<div class="eprog">
                                  <div style="width:${this._progressPct(a)}%"></div>
                                </div>`:K}
                          ${u&&!_?H`<div
                                  class="rz"
                                  @pointerdown=${e=>this._onEventPointerDown(e,a,"resize")}
                                ></div>`:K}
                        </div>
                      `})})()}
                ${l.overflows.filter(e=>e.endMin>i&&e.startMin<n).map(a=>{const n=(a.startMin-i)*t,s=Math.max((a.endMin-a.startMin)*t-3,16),r=a.col/a.cols*100,o=100/a.cols;return H`
                      <div
                        class="event overflow"
                        tabindex="0"
                        role="button"
                        title="${a.count} ${this._t("more_events")}"
                        @click=${t=>{t.stopPropagation(),this._showDayAgenda(e)}}
                        @keydown=${t=>{"Enter"!==t.key&&" "!==t.key||(t.preventDefault(),this._showDayAgenda(e))}}
                        style="top:${n+1.5}px;height:${s}px;
                               left:calc(${r}% + 2px);width:calc(${o}% - 4px)"
                      >
                        <span class="etitle">+${a.count}</span>
                      </div>
                    `})}
              </div>
            `})}
          ${c?H`<div class="nowline" style="top:${(d-i)*t}px">
                  <span>${nt(this.hass,d)}</span>
                </div>`:K}
          ${this._loading||this._loadError||this._dayHasEvents(e)?K:H`<div class="empty">${this._t("no_events")}</div>`}
        </div>
      </div>
    `}_renderTimeline(){const e=this._visibleDays.includes(this._day)?this._day:this._visibleDays[0],{startMin:t,endMin:a}=this._dayWindow(e),i=Math.min(240,Math.max(48,Number(this._config.hour_width)||96)),n=i/60,s=(a-t)*n,r=st(this.hass,"long",this._weekStartJs),o=[];for(let e=t/60;e<=a/60;e++)o.push(e);const l=new Date,d=60*l.getHours()+l.getMinutes(),c=!1!==this._config.show_now_line&&this._isRealToday(e)&&d>=t&&d<=a;return H`
      <div class="dayhead">
        <span class="dayname">
          ${this._relativeDay(this._dateForDay(e))??r[e]}
          ${this._weatherChip(this._dateForDay(e))}${this._loading&&0===this._raw.length?H`<span class="spinner"></span>`:K}
        </span>
        ${this._config.slim_header?this._renderDayTabs():K} ${this._weekNav()}
      </div>
      ${this._config.slim_header?K:this._renderDayTabs()}
      ${this._loadError?H`<div class="banner">${this._t("load_error")}</div>`:K}
      ${this._familyBand(this._dateForDay(e))}
      <div class="tlwrap">
        <div class="tlgrid" style="min-width:calc(var(--fb-tl-label, 150px) + ${s}px)">
          <div class="tlhead">
            <div class="tlcorner"></div>
            <div class="tlhours" style="width:${s}px">
              ${o.map(e=>H`<span class="tlhour" style="left:${(60*e-t)*n}px"
                    >${ta(e)}:00</span
                  >`)}
            </div>
          </div>
          ${this._cols((r,o)=>{const l=this._isOff(o),d=l?[]:this._events.filter(t=>t.day===e&&t.personIdx===o),c=ye(d),h=c.length?Math.max(...c.map(e=>e.cols)):1,p=this._personCanCreate(r),_=r.person?this.hass.states[r.person]:void 0;return H`
              <div class="tlrow ${l?"off":""}">
                <div
                  class="tlperson"
                  role="button"
                  tabindex="0"
                  aria-pressed=${this._isOff(o)?"false":"true"}
                  @click=${()=>this._togglePerson(o)}
                  @keydown=${e=>{"Enter"!==e.key&&" "!==e.key||(e.preventDefault(),this._togglePerson(o))}}
                >
                  ${this._avatar(r,o)}
                  <div>
                    <div class="pname">${this._personName(r,o)}</div>
                    <div class="pstatus">${_?this._statusLabel(_.state):""}</div>
                  </div>
                </div>
                <div
                  class="tlcanvas ${p?"creatable":""}"
                  style="width:${s}px;height:${30*h+8}px;
                         background-image:repeating-linear-gradient(90deg, var(--fb-hourline) 0 1px, transparent 1px ${i}px),
                         repeating-linear-gradient(90deg, var(--fb-halfhour) 0 1px, transparent 1px ${i/2}px)"
                  @click=${a=>this._onTimelineClick(a,o,e,n,t)}
                >
                  ${this._presenceStrip(r,o,e,t,n)}
                  ${c.filter(e=>e.endMin>t&&e.startMin<a).map(e=>{const i=this._dragPreview(e),s=Math.max(i.sMin,t),r=Math.min(i.eMin,a),o=Math.max((r-s)*n-3,20),l=this._eventColor(e),d=this._isTentative(e),c=e.continuesBefore||e.startMin<t,h=e.continuesAfter||e.endMin>a,p=this._draggable(e);return H`
                        <div
                          class="tlbar ${this._isPast(e)?"past":""} ${d?"tentative":""} ${p?"draggable":""} ${i.dragging?"dragging":""}"
                          tabindex="0"
                          role="button"
                          @pointerdown=${t=>this._onEventPointerDown(t,e,"move","x")}
                          @click=${t=>{t.stopPropagation(),this._suppressClick?this._suppressClick=!1:this._openEvent(e)}}
                          aria-label=${this._evLabel(e)}
                          @keydown=${t=>this._onItemKey(t,e)}
                          style="left:${(s-t)*n+1.5}px;width:${o}px;
                                 top:${30*e.col+4}px;height:${24}px;
                                 border-left:3px ${d?"dashed":"solid"} ${l};
                                 --pc:${l};background:${l}40;
                                 background:color-mix(in srgb, ${l} var(--fb-fill, 32%), var(--card-background-color, #fff))"
                          title="${this._evTitle(e)}${e.allDay?` · ${this._t("all_day")}`:` · ${nt(this.hass,e.startMin)}–${nt(this.hass,e.endMin)}`}"
                        >
                          <span class="etitle"
                            >${c?"« ":""}${this._evTitle(e)}${h?" »":""}</span
                          >
                          ${!e.allDay&&(o>120||i.dragging)?H`<span class="etime"
                                  >${nt(this.hass,i.sMin)}–${nt(this.hass,i.eMin)}</span
                                >`:K}
                          ${p?H`<div
                                  class="rzx"
                                  @pointerdown=${t=>this._onEventPointerDown(t,e,"resize","x")}
                                ></div>`:K}
                        </div>
                      `})}
                </div>
              </div>
            `})}
          ${c?H`<div
                  class="tlnow"
                  style="left:calc(var(--fb-tl-label, 150px) + ${(d-t)*n}px)"
                >
                  <span>${nt(this.hass,d)}</span>
                </div>`:K}
        </div>
        ${this._loading||this._loadError||this._dayHasEvents(e)?K:H`<div class="empty">${this._t("no_events")}</div>`}
      </div>
    `}_onTimelineClick(e,t,a,i,n){const s=this._persons[t];if(!this._personCanCreate(s))return;const r=e.currentTarget.getBoundingClientRect();let o=n+(e.clientX-r.left)/i;const l=this._grid;o=Math.round(o/l)*l,o=Math.max(0,Math.min(o,1440-l)),this._openCreate(t,a,o)}_renderWeek(){const e=st(this.hass,"short",this._weekStartJs),t=new Intl.DateTimeFormat(this.hass.locale?.language||void 0,{day:"numeric",month:"numeric"}),a=this._cols((e,t)=>({p:e,i:t})).filter(({i:e})=>!0!==this._config.hide_empty_persons||this._events.some(t=>t.personIdx===e)),i=a.length>0?a:this._cols((e,t)=>({p:e,i:t})),n=`${this._familyCals().length?118:70}px repeat(${i.length}, minmax(110px, 1fr))`;return H`
      <div class="weekhead">${this._weekNav()}</div>
      <div class="weekwrap">
        <div class="weekgrid" style="grid-template-columns:${n}">
          <div class="corner"></div>
          ${i.map(({p:e,i:t})=>H`<div
                class="wphead ${this._isOff(t)?"off":""}"
                role="button"
                tabindex="0"
                aria-pressed=${this._isOff(t)?"false":"true"}
                @click=${()=>this._togglePerson(t)}
                @keydown=${e=>{"Enter"!==e.key&&" "!==e.key||(e.preventDefault(),this._togglePerson(t))}}
              >
                ${this._avatar(e,t)}<span>${this._personName(e,t)}</span>
              </div>`)}
          ${this._visibleDays.map(a=>H`
              <div
                class="wday ${this._isRealToday(a)?"today":""}"
                role="button"
                tabindex="0"
                title=${this._t("day")}
                @click=${()=>this._openDayView(a)}
                @keydown=${e=>{"Enter"!==e.key&&" "!==e.key||(e.preventDefault(),this._openDayView(a))}}
              >
                <span class="sr">${this._dateLabel(this._dateForDay(a))}:</span>
                ${this._config.week_dates?H`<span class="wdname" aria-hidden="true"
                        ><b>${e[a]}</b
                        ><small>${t.format(this._dateForDay(a))}</small></span
                      >`:H`<b>${e[a]}</b>`}${this._weatherChip(this._dateForDay(a),"short")}
                ${this._familyOn(this._dateForDay(a)).map(e=>this._familyChip(e,this._dateForDay(a)))}
              </div>
              ${i.map(({p:e,i:t})=>{const i=this._personCanCreate(e);return H`
                  <div
                    class="wcell ${this._isRealToday(a)?"today":""} ${i?"creatable":""}"
                    @click=${()=>i&&this._openCreate(t,a)}
                  >
                    ${this._eventsFor(a,t).map(e=>{const t=this._eventColor(e),a=this._isTentative(e);return H`
                        <div
                          class="wchip ${this._isPast(e)?"past":""} ${a?"tentative":""}"
                          style="border-left:2.5px ${a?"dashed":"solid"} ${t};background:${t}30;background:color-mix(in srgb, ${t} var(--fb-fill-chip, 22%), var(--card-background-color, #fff))"
                          title="${this._evTitle(e)}"
                          tabindex="0"
                          role="button"
                          @click=${t=>{t.stopPropagation(),this._openEvent(e)}}
                          aria-label=${this._evLabel(e)}
                          @keydown=${t=>this._onItemKey(t,e)}
                        >
                          <span
                            >${this._calIconEl(e)}${e.continuesBefore?"« ":""}${this._evTitle(e)}</span
                          >
                          ${e.allDay?K:H`<small>${nt(this.hass,e.startMin)}</small>`}
                        </div>
                      `})}
                  </div>
                `})}
            `)}
        </div>
      </div>
    `}_renderAgenda(){const e=st(this.hass,"long",this._weekStartJs),t=new Intl.DateTimeFormat(this.hass.locale?.language||"en",{day:"numeric",month:"short"}),a=e=>{if(!this._config.filter_duplicates)return e;const t=new Set;return e.filter(e=>{const a=`${this._evTitle(e)}|${e.ref.start.getTime()}|${e.ref.end.getTime()}`;return!t.has(a)&&(t.add(a),!0)})},i=this._visibleDays.find(e=>this._isRealToday(e)),n=this._config.hide_past&&void 0!==i?this._visibleDays.filter(e=>e>=i):this._visibleDays,s=n.map(e=>({d:e,items:a(this._events.filter(t=>t.day===e&&!this._isOff(t.personIdx)).sort((e,t)=>Number(t.allDay)-Number(e.allDay)||e.startMin-t.startMin))})).filter(e=>e.items.length>0||this._familyOn(this._dateForDay(e.d)).length>0||this._persons.some((t,a)=>this._tasksFor(a,this._dateForDay(e.d)).length>0));return H`
      <div class="weekhead">${this._weekNav()}</div>
      ${this._loadError?H`<div class="banner">${this._t("load_error")}</div>`:K}
      <div class="agenda">
        ${0===s.length?H`<div class="agenda-empty">
                ${this._loading?H`<span class="spinner"></span>`:this._t("no_events")}
              </div>`:s.map(a=>H`
                  <div class="agenda-day" data-day=${a.d}>
                    <div class="agenda-date ${this._isRealToday(a.d)?"today":""}">
                      ${this._relativeDay(this._dateForDay(a.d))??e[a.d]} ·
                      ${t.format(this._dateForDay(a.d))}
                      ${this._weatherChip(this._dateForDay(a.d))}
                    </div>
                    ${this._familyBand(this._dateForDay(a.d))}
                    ${a.items.map(e=>this._agendaRow(e))}
                    ${this._persons.flatMap((e,t)=>this._tasksFor(t,this._dateForDay(a.d)).map(e=>this._agendaTask(e)))}
                  </div>
                `)}
      </div>
    `}_agendaTask(e){const t=this._persons[e.personIdx],a=sa(t,e.personIdx,this._palette),i=H`<span class="agenda-time"
      >${e.allDayDue?this._t("all_day"):it(this.hass,e.due)}</span
    >`,n=H`<span class="agenda-meta"
      >${this._personName(t,e.personIdx)} ·
      ${e.overdue?this._t("task_overdue"):this._t("task_due")}</span
    >`;return this._checkOn?H`
        <div class="agenda-row task checkable ${e.overdue?"overdue":""}">
          ${i}
          <span class="agenda-bar" style="background:${a}"></span>
          <span class="agenda-main">
            <span class="agenda-title"
              >${this._taskCheckBox(e)}<button
                class="taskopen"
                @click=${t=>this._openTask(t,e)}
              >
                ${this._taskTitle(e)}
              </button></span
            >
            ${n}
          </span>
        </div>
      `:H`
      <div
        class="agenda-row task ${e.overdue?"overdue":""}"
        tabindex="0"
        role="button"
        @click=${()=>this._moreInfo(e.entity)}
        @keydown=${t=>{"Enter"!==t.key&&" "!==t.key||(t.preventDefault(),this._moreInfo(e.entity))}}
      >
        ${i}
        <span class="agenda-bar" style="background:${a}"></span>
        <span class="agenda-main">
          <span class="agenda-title">${e.overdue?"! ":"✓ "}${this._taskTitle(e)}</span>
          ${n}
        </span>
      </div>
    `}_agendaRow(e){const t=this._eventColor(e),a=this._personName(this._persons[e.personIdx],e.personIdx),i=e.allDay?this._t("all_day"):`${nt(this.hass,e.startMin)}–${nt(this.hass,e.endMin)}`,n=this._isCurrent(e),s=this._isTentative(e),r=e.allDay||n||e.continuesBefore?"":rt(this.hass,e.ref.start);return H`
      <div
        class="agenda-row ${this._isPast(e)?"past":""} ${n?"current":""} ${s?"tentative":""}"
        tabindex="0"
        role="button"
        @click=${()=>this._openEvent(e)}
        @keydown=${t=>this._onItemKey(t,e)}
      >
        <span class="agenda-time">${i}</span>
        <span class="agenda-bar" style="background:${t}"></span>
        <span class="agenda-main">
          <span class="agenda-title"
            >${this._calIconEl(e)}${e.continuesBefore?"« ":""}${this._evTitle(e)}${e.continuesAfter?" »":""}</span
          >
          <span class="agenda-meta"
            >${a}${e.location?` · ${e.location}`:""}${this._rideTag(e)}</span
          >
          ${n&&this._progressOn?H`<span class="agenda-prog"
                  ><span style="width:${this._progressPct(e)}%;background:${t}"></span
                ></span>`:K}
        </span>
        ${r?H`<span class="agenda-cd">${r}</span>`:K}
      </div>
    `}_renderMonth(){const{gridStart:e,weeks:t,month:a,year:i}=this._monthGrid(),n=7*t,s=st(this.hass,"short",this._firstDayJs),r=this.hass.locale?.language||"en",o=new Intl.DateTimeFormat(r,{month:"long",year:"numeric"}).format(new Date(i,a,1)),l=new Map;for(const t of this._raw)if(!this._isOff(t.personIdx))for(const a of ve(t,e,n)){const e=l.get(a.day);e?e.push(a):l.set(a.day,[a])}const d=na(new Date).getTime();return H`
      <div class="weekhead">
        <div class="weeknav">
          <button class="nav" aria-label=${this._t("prev_month")} @click=${this._prevMonth}>
            ‹
          </button>
          <button class="nav-now" @click=${this._thisMonth}>${o}</button>
          <button class="nav" aria-label=${this._t("next_month")} @click=${this._nextMonth}>
            ›
          </button>
        </div>
      </div>
      ${this._loadError?H`<div class="banner">${this._t("load_error")}</div>`:K}
      <div class="monthwrap">
        <div class="monthhead">${s.map(e=>H`<div class="mhcell">${e}</div>`)}</div>
        <div class="monthgrid">
          ${Array.from({length:n},(t,i)=>{const n=ue(e,i),s=n.getMonth()===a,r=n.getTime()===d,o=(l.get(i)||[]).sort((e,t)=>Number(t.allDay)-Number(e.allDay)||e.startMin-t.startMin);return H`
              <div
                class="mcell ${s?"":"out"} ${r?"today":""} ${0===n.getDay()||6===n.getDay()?"wkend":""}"
                role="button"
                tabindex="0"
                @click=${()=>this._goToDate(n)}
                @keydown=${e=>{"Enter"!==e.key&&" "!==e.key||(e.preventDefault(),this._goToDate(n))}}
              >
                <span class="sr">${this._dateLabel(n)}:</span>
                <div class="mtop">
                  <div class="mdate ${r?"today":""}">${n.getDate()}</div>
                  ${this._weatherChip(n,"icon")}
                </div>
                <div class="mchips">
                  ${this._familyOn(n).map(e=>this._familyChip(e,n))}
                  ${o.slice(0,3).map(e=>{const t=this._eventColor(e),a=this._isTentative(e);return H`<div
                      class="mchip ${this._isPast(e)?"past":""} ${a?"tentative":""}"
                      style="background:${t}30;background:color-mix(in srgb, ${t} var(--fb-fill-chip, 22%), var(--card-background-color, #fff));border-left:2px ${a?"dashed":"solid"} ${t}"
                      title="${this._evTitle(e)}"
                      @click=${t=>{t.stopPropagation(),this._openEvent(e)}}
                    >
                      ${e.continuesBefore?"« ":""}${this._evTitle(e)}
                    </div>`})}
                  ${o.length>3?H`<div class="mmore">+${o.length-3}</div>
                          <span class="sr"
                            >${o.slice(3).map(e=>this._evTitle(e)).join(", ")}</span
                          >`:K}
                </div>
              </div>
            `})}
        </div>
      </div>
    `}_searchButton(){return H`<button
      class="searchbtn ${this._search?"active":""}"
      aria-label=${this._t("search")}
      title=${this._t("search")}
      aria-expanded=${this._searchOpen?"true":"false"}
      @click=${()=>this._searchOpen?this._closeSearch():this._openSearch()}
    >
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
        <path
          fill="currentColor"
          d="M9.5 3a6.5 6.5 0 0 1 5.16 10.45l5.45 5.44-1.42 1.42-5.44-5.45A6.5 6.5 0 1 1 9.5 3m0 2a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9"
        />
      </svg>
    </button>`}async _openSearch(){this._searchOpen=!0,await this.updateComplete,this.renderRoot.querySelector(".searchbar input")?.focus()}_closeSearch(){this._searchOpen=!1,this._search&&(this._search="",this._rebuild()),this.renderRoot.querySelector(".searchbtn")?.focus()}_searchBar(){const e=this._raw.length+this._family.length;return H`<div class="searchbar" role="search">
      <input
        type="search"
        .value=${this._search}
        placeholder=${this._t("search_ph")}
        aria-label=${this._t("search")}
        @input=${e=>{this._search=e.target.value,this._rebuild()}}
        @keydown=${e=>{"Escape"===e.key&&(e.preventDefault(),this._closeSearch())}}
      />
      ${this._search.trim()?H`<span class="searchcount" role="status"
              >${e?this._t("search_hits").replace("{n}",String(e)):this._t("search_none")}</span
            >`:K}
      <button class="searchclose" aria-label=${this._t("search_close")} @click=${this._closeSearch}>
        ×
      </button>
    </div>`}get _quickOn(){return!0===this._config.quick_add&&!this._simple&&this._persons.some(e=>this._personCanCreate(e))}_quickButton(){return H`<button
      class="searchbtn quickbtn"
      aria-label=${this._t("quick_add")}
      title=${this._t("quick_add")}
      aria-expanded=${this._quickOpen?"true":"false"}
      @click=${()=>this._quickOpen?this._closeQuick():this._openQuick()}
    >
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
        <path fill="currentColor" d="M11 5h2v6h6v2h-6v6h-2v-6H5v-2h6z" />
      </svg>
    </button>`}async _openQuick(){this._quickOpen=!0,await this.updateComplete,this.renderRoot.querySelector(".quickbar input")?.focus()}_closeQuick(){this._quickOpen=!1,this._quickText="",this.renderRoot.querySelector(".quickbtn")?.focus()}_quickParse(){const e=this._persons.map((e,t)=>this._personName(e,t)),t=function(e,t,a){const i=new Date(a);i.setHours(0,0,0,0);const n={title:"",repeat:""},s=e.trim().split(/\s+/).filter(Boolean),r=e=>ze(e).replace(/[.,;:!?]+$/,""),o=new Set,l=t.map(e=>ze(e.trim()));for(let e=0;e<s.length&&void 0===n.person;e++){const t=l.findIndex(t=>t&&t===r(s[e]).replace(/['’]s$/,""));t<0||(n.person=t,o.add(e),/^(und|and|&|\+)$/.test(r(s[e+1]??""))&&o.add(e+1))}const d=(e,t=1)=>{for(let a=0;a<t;a++)o.add(e+a)};let c,h=!1;for(let e=0;e<s.length;e++){if(o.has(e)||!s[e])continue;const t=r(s[e]),a=s[e+1]?r(s[e+1]):"",l=s[e+2]?r(s[e+2]):"";if(("alle"===t||"every"===t)&&/^(2|zwei|two)$/.test(a)&&/^(wochen|weeks)$/.test(l)){n.repeat="BIWEEKLY",d(e,3);continue}if("every"===t&&"other"===a&&"week"===l){n.repeat="BIWEEKLY",d(e,3);continue}if("alle"===t&&"14"===a&&"tage"===l){n.repeat="BIWEEKLY",d(e,3);continue}if(/^(taglich|daily)$/.test(t)||("jeden"===t||"every"===t)&&/^(tag|day)$/.test(a)){n.repeat="DAILY",d(e,"jeden"===t||"every"===t?2:1);continue}if(/^(wochentlich|weekly)$/.test(t)||("jede"===t||"every"===t)&&/^(woche|week)$/.test(a)){n.repeat="WEEKLY",d(e,"jede"===t||"every"===t?2:1);continue}if(/^(monatlich|monthly)$/.test(t)||("jeden"===t||"every"===t)&&/^(monat|month)$/.test(a)){n.repeat="MONTHLY",d(e,"jeden"===t||"every"===t?2:1);continue}if(/^(jahrlich|yearly|annually)$/.test(t)||("jedes"===t||"every"===t)&&/^(jahr|year)$/.test(a)){n.repeat="YEARLY",d(e,"jedes"===t||"every"===t?2:1);continue}if(("jeden"===t||"every"===t)&&void 0!==Ve(a)){""===n.repeat&&(n.repeat="WEEKLY"),c=Ve(a),d(e,2);continue}if(/^(montags|dienstags|mittwochs|donnerstags|freitags|samstags|sonntags)$/.test(t)){""===n.repeat&&(n.repeat="WEEKLY"),c=Ve(t),d(e);continue}if("heute"===t||"today"===t){n.date=new Date(i),d(e);continue}if("ubermorgen"===t||"day"===t&&"after"===a&&"tomorrow"===l){n.date=ue(i,2),d(e,"day"===t?3:1);continue}if("morgen"===t||"tomorrow"===t){n.date=ue(i,1),d(e);continue}if(("nachsten"===t||"nachste"===t||"next"===t||"kommenden"===t)&&void 0!==Ve(a)){c=Ve(a),h=!0,d(e,2);continue}const p=Ve(t),_=e>0?r(s[e-1]):"";if(void 0!==p&&(!Ke.has(t)||"am"===_||"on"===_)){c=p,d(e);continue}let u=t.match(/^(\d{1,2})\.(\d{1,2})\.?(\d{2,4})?$/);if(u){const t=u[3]?2===u[3].length?2e3+Number(u[3]):Number(u[3]):i.getFullYear();let a=new Date(t,Number(u[2])-1,Number(u[1]));if(!u[3]&&a<i&&(a=new Date(t+1,Number(u[2])-1,Number(u[1]))),a.getMonth()===Number(u[2])-1){n.date=a,d(e);continue}}if(u=t.match(/^(\d{4})-(\d{2})-(\d{2})$/),u){n.date=new Date(Number(u[1]),Number(u[2])-1,Number(u[3])),d(e);continue}u=t.match(/^(\d{1,2})(?:[:.](\d{2}))?(am|pm|h)?$/);const m="uhr"===a||"h"===a||"am"===a||"pm"===a||"o'clock"===a;if(u&&(u[2]||u[3]||m||"um"===_||"at"===_)){let t=Number(u[1]);const i=Number(u[2]??0),s="am"===u[3]||"pm"===u[3]?u[3]:"am"===a||"pm"===a?a:"";if("pm"===s&&t<12&&(t+=12),"am"===s&&12===t&&(t=0),t<24&&i<60){n.startMin=60*t+i,d(e,m?2:1);continue}}}if(void 0!==c&&!n.date){let e=(c-i.getDay()+7)%7;h&&0===e&&(e=7),n.date=ue(i,e)}n.date||void 0===n.startMin&&!n.repeat||(n.date=new Date(i));const p=s.filter((e,t)=>e&&!o.has(t));for(;p.length&&Ue.has(r(p[p.length-1]));)p.pop();for(;p.length&&Ue.has(r(p[0]));)p.shift();return n.title=p.filter((e,t,a)=>!(Ue.has(r(e))&&t>0&&t<a.length-1&&/^(um|at|ab)$/.test(r(e)))).join(" ").replace(/\s+/g," ").trim(),n.title&&(n.title=n.title[0].toUpperCase()+n.title.slice(1)),n}(this._quickText,e,new Date),a=(e=>void 0!==e&&this._personCanCreate(this._persons[e]))(t.person)?t.person:this._persons.findIndex(e=>this._personCanCreate(e)),i=void 0!==t.person&&a!==t.person?`${e[t.person]} ${t.title}`.trim():t.title;return{...t,title:i,idx:a,date:t.date??na(new Date)}}_quickBar(){const e=this._quickText.trim()?this._quickParse():void 0,t=e?[this._personName(this._persons[e.idx],e.idx),e.date.toLocaleDateString(this.hass.locale?.language||void 0,{weekday:"short",day:"numeric",month:"short"}),void 0!==e.startMin?it(this.hass,new Date(2e3,0,1,0,e.startMin)):this._t("all_day"),e.repeat?this._t(`repeat_${e.repeat.toLowerCase()}`):"",e.title||"…"].filter(Boolean).join(" · "):this._t("quick_hint");return H`<form
      class="searchbar quickbar"
      @submit=${e=>{e.preventDefault(),this._quickGo()}}
    >
      <input
        .value=${this._quickText}
        placeholder=${this._t("quick_ph")}
        aria-label=${this._t("quick_add")}
        aria-describedby="quickpreview"
        @input=${e=>this._quickText=e.target.value}
        @keydown=${e=>{"Escape"===e.key&&(e.preventDefault(),this._closeQuick())}}
      />
      <span class="searchcount quickpreview" id="quickpreview" role="status">${t}</span>
      <button
        class="searchclose"
        type="button"
        aria-label=${this._t("search_close")}
        @click=${this._closeQuick}
      >
        ×
      </button>
    </form>`}_quickGo(){if(!this._quickText.trim())return;const e=this._quickParse();if(e.idx<0)return;const t=void 0===e.startMin,a={summary:e.title,repeat:e.repeat,allDay:t};t&&(a.start=ia(e.date),a.end=ia(e.date)),this._quickOpen=!1,this._quickText="",this._openCreateAt(e.idx,e.date,e.startMin,a)}get _importOn(){const e=this._config.ai_import;return(!0===e||"string"==typeof e&&e.startsWith("ai_task."))&&this._persons.some(e=>this._personCanCreate(e))}_importButton(){return H`<button
      class="searchbtn importbtn"
      aria-label=${this._t("imp_title")}
      title=${this._t("imp_title")}
      @click=${()=>this._imp={text:"",busy:!1}}
    >
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
        <path
          fill="currentColor"
          d="M6 2h8l6 6v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2m7 1.5V9h5.5zM8 12v2h8v-2zm0 4v2h5v-2z"
        />
      </svg>
    </button>`}async _importFind(){const e=this._imp;if(!e||!e.text.trim()&&!e.file)return;this._imp={...e,busy:!0,error:void 0,found:void 0};const t=this._persons.map((e,t)=>this._personName(e,t)),a=`Find every date in this letter that a family should put into its calendar. Today is ${ia(new Date)}. Family members: ${t.join(", ")}. Answer with only a JSON array. Each item: {"title": short title in the letter's language, "date": "YYYY-MM-DD", "start": "HH:MM" (leave out if none), "end": "HH:MM" (leave out if none), "person": one of the family names if the letter is clearly about that person (else leave out)}. Leave out deadlines that are already past. `+(e.text.trim()?`Letter:\n\n${e.text.trim().slice(0,12e3)}`:"The letter is in the attached picture."),i=this._config.ai_import;let n;try{let t;if(e.file){const a=new FormData;a.append("media_content_id","media-source://media_source/local/."),a.append("file",e.file);const i=await this.hass.fetchWithAuth("/api/media_source/local_source/upload",{method:"POST",body:a});if(!i.ok)throw new Error(`upload ${i.status}`);n=String((await i.json())?.media_content_id??""),t=[{media_content_id:n,media_content_type:e.file.type||"image/jpeg"}]}const s=await this.hass.callWS({type:"call_service",domain:"ai_task",service:"generate_data",service_data:{task_name:"Family Board: letter to events",instructions:a,..."string"==typeof i?{entity_id:i}:{},...t?{attachments:t}:{}},return_response:!0}),r=this._persons.findIndex(e=>this._personCanCreate(e)),o=Je(s?.response?.data).map(e=>{const t=e.person?this._persons.findIndex((t,a)=>ze(this._personName(t,a))===ze(e.person)&&this._personCanCreate(t)):-1;return{...e,on:!0,idx:t>=0?t:r}});this._imp={...this._imp,busy:!1,found:o}}catch(e){const t=e?.message??"";this._imp={...this._imp,busy:!1,error:this._t("imp_failed")+(t?` (${t})`:"")}}finally{n&&this.hass.callWS({type:"media_source/local_source/remove",media_content_id:n}).catch(()=>{})}}async _importSave(){const e=(this._imp?.found??[]).filter(e=>e.on&&e.idx>=0);if(!e.length)return;this._imp={...this._imp,busy:!0};let t=0;for(const a of e){const e=this._writableCals(this._persons[a.idx])[0];if(!e)continue;const i={summary:this._withFlag(a.idx,e,a.title)};if(void 0===a.startMin)i.dtstart=ia(a.date),i.dtend=ia(ue(a.date,1));else{const e=new Date(a.date);e.setHours(0,a.startMin,0,0);const t=new Date(a.date);t.setHours(0,a.endMin??a.startMin+60,0,0),i.dtstart=e.toISOString(),i.dtend=t.toISOString()}try{await this.hass.callWS({type:"calendar/event/create",entity_id:e,event:i}),t++}catch(e){}}this._imp=void 0,this._showToast(this._t("imp_saved").replace("{n}",String(t))),await this._refetch()}_renderImport(){const e=this._imp,t=()=>this._imp=void 0,a=new Intl.DateTimeFormat(this.hass.locale?.language||void 0,{weekday:"short",day:"numeric",month:"short"}),i=e=>void 0===e?"":it(this.hass,new Date(2e3,0,1,0,e)),n=this._persons.map((e,t)=>[e,t]).filter(([e])=>this._personCanCreate(e)),s=(e.found??[]).filter(e=>e.on).length;return H`<div class="backdrop" @click=${()=>!e.busy&&t()}></div>
      <div
        class="pingmenu impmenu"
        role="dialog"
        aria-modal="true"
        aria-label=${this._t("imp_title")}
        @keydown=${a=>{"Escape"!==a.key||e.busy||t()}}
      >
        <div class="pinghead">${this._t("imp_title")}</div>
        ${e.found?e.found.length?H`<div class="impfound" role="list">
                    ${e.found.map((t,s)=>H`<div class="improw" role="listitem">
                          <input
                            type="checkbox"
                            .checked=${t.on}
                            aria-label=${t.title}
                            @change=${a=>{const i=[...e.found];i[s]={...t,on:a.target.checked},this._imp={...e,found:i}}}
                          />
                          <span class="impwhat"
                            >${t.title}<small
                              >${a.format(t.date)}${void 0!==t.startMin?` · ${i(t.startMin)}${void 0!==t.endMin?`–${i(t.endMin)}`:""}`:` · ${this._t("all_day")}`}</small
                            ></span
                          >
                          <select
                            aria-label="${this._t("imp_who")}: ${t.title}"
                            @change=${a=>{const i=[...e.found];i[s]={...t,idx:Number(a.target.value)},this._imp={...e,found:i}}}
                          >
                            ${n.map(([e,a])=>H`<option value=${a} ?selected=${a===t.idx}>
                                  ${this._personName(e,a)}
                                </option>`)}
                          </select>
                        </div>`)}
                  </div>
                  <button
                    class="pingtopic impgo"
                    ?disabled=${!s||e.busy}
                    @click=${this._importSave}
                  >
                    ${this._t("imp_save").replace("{n}",String(s))}
                  </button>`:H`<div class="mealtext">${this._t("imp_none")}</div>`:H`<textarea
                  class="imptext"
                  rows="8"
                  aria-label=${this._t("imp_paste")}
                  placeholder=${this._t("imp_paste")}
                  .value=${e.text}
                  ?disabled=${e.busy}
                  @input=${t=>this._imp={...e,text:t.target.value}}
                ></textarea>
                ${this.hass?.user?.is_admin?H`<label class="impfile">
                        <span>📷 ${this._t("imp_photo")}</span>
                        <input
                          type="file"
                          accept="image/*"
                          capture="environment"
                          ?disabled=${e.busy}
                          @change=${e=>{const t=e.target.files?.[0];this._imp={...this._imp,file:t??void 0}}}
                        />
                        ${e.file?H`<small>${e.file.name}</small>`:K}
                      </label>`:K}
                <div class="mealday">${this._t("imp_hint")}</div>
                ${e.error?H`<div class="imperr" role="alert">${e.error}</div>`:K}
                <button
                  class="pingtopic impgo"
                  ?disabled=${!e.text.trim()&&!e.file||e.busy}
                  @click=${this._importFind}
                >
                  ${e.busy?this._t("imp_busy"):this._t("imp_find")}
                </button>`}
        <button class="pingcancel" ?disabled=${e.busy} @click=${t}>
          ${this._t("cancel")}
        </button>
      </div>`}_dnd(e){return!!e.dnd_entity&&function(e){const t=String(e??"").trim().toLowerCase();return!!t&&!["off","unavailable","unknown","none","false","0"].includes(t)}(this.hass.states[e.dnd_entity]?.state)}_statusText(e){const t=e.person?this.hass.states[e.person]:void 0;if(!t)return this._dnd(e)?`🔕 ${this._t("dnd")}`:"";const a=[this._statusLabel(t.state)];if(this._config.show_presence&&t.last_changed){const e=new Date(t.last_changed);!isNaN(e.getTime())&&e>=na(new Date)&&a.push(`${this._t("since")} ${it(this.hass,e)}`)}if(e.eta&&"home"!==t.state){const t=this.hass.states[e.eta],i=t?function(e,t){const a=Number(e);if(!Number.isFinite(a)||a<0)return;const i=String(t??"min").toLowerCase();return"h"===i?Math.round(60*a):"s"===i?Math.round(a/60):Math.round(a)}(t.state,t.attributes?.unit_of_measurement):void 0;void 0!==i&&a.push(this._t("eta_home").replace("{n}",String(i)))}return this._dnd(e)&&a.push(`🔕 ${this._t("dnd")}`),a.join(" · ")}_notifyOf(e){if("auto"!==e.notify)return function(e){if("string"!=typeof e)return;const t=e.trim().replace(/^notify\./,"");return/^[a-z0-9_]+$/.test(t)?t:void 0}(e.notify);if(!e.person)return;const t=this.hass.states[e.person]?.attributes?.device_trackers;return function(e,t){if(Array.isArray(e))for(const a of e){const e="string"==typeof a?a.split(".")[1]:void 0;if(e&&`mobile_app_${e}`in t)return`mobile_app_${e}`}}(t,this.hass.services?.notify??{})}_pingBtn(e){const t=this._persons[e];if(!this._notifyOf(t))return K;const a=this._personName(t,e);return H`<button
      class="pingbtn"
      aria-label=${this._t("ping_to").replace("{name}",a)}
      title=${this._t("ping_to").replace("{name}",a)}
      @click=${t=>{t.stopPropagation(),this._pingFor=e}}
      @keydown=${e=>e.stopPropagation()}
    >
      📣
    </button>`}get _pingTopics(){const e=this._config.ping_topics,t=Array.isArray(e)&&e.length?e.map(String):["ping_t1","ping_t2","ping_t3","ping_t4"].map(e=>this._t(e));return t.map(lt).filter(e=>!!e)}async _sendPing(e,t){const a=this._persons[e],i=this._notifyOf(a);if(this._pingFor=void 0,!i)return;const n=this._personName(a,e),s=function(e,t,a,i,n={}){const s={tag:"family-board-ping",group:"family-board"};return e.urgent?(s.push={sound:{name:"default",critical:1,volume:1},"interruption-level":"critical"},s.ttl=0,s.priority="high",s.channel="alarm_stream"):n.quiet&&(s.push={"interruption-level":"passive"},s.channel="Family Board quiet",s.importance="low"),e.ask&&(s.actions=[{action:`${ot}|${t}|`,title:i.custom,behavior:"textInput"},...i.quick.map(e=>({action:`${ot}|${t}|${e}`,title:e}))]),{title:a,message:`${e.icon} ${e.text}`,data:s}}(t,n,this._config.title??this._t("board_title"),{custom:this._t("ping_answer"),quick:[this._t("ping_q1"),this._t("ping_q2")]},{quiet:this._dnd(a)});try{await this.hass.callService("notify",i,s),this._haptic("success"),this._showToast(this._t("ping_sent").replace("{name}",n))}catch(e){this._haptic("failure"),this._showToast(this._t("ping_failed"))}}_haptic(e){this.dispatchEvent(new CustomEvent("haptic",{detail:e,bubbles:!0,composed:!0}))}_fail(){this._haptic("failure"),this._showToast(this._t("save_failed"))}_showToast(e,t){this._toast=e,this._toastAction=t,this._toastTimer&&clearTimeout(this._toastTimer),this._toastTimer=window.setTimeout(()=>{this._toast="",this._toastAction=void 0},t?6e3:3500)}_renderToast(){const e=this._toastAction,t=e?H`<button class="toastbtn" @click=${this._runToastAction}>${e.label}</button>`:K;return H`<div class="toast" role="status">${this._toast}${t}</div>`}_mealKey(e){return`${e.calendar}|${ia(e.start)}|${e.summary}`}async _loadMealie(e){const t=this._config.mealie_entry,a=this._mealKey(e);if(!t||a in this._mealieIng||Ge(e.description).length)return;this._mealieIng={...this._mealieIng,[a]:null};const i=async(e,a)=>(await this.hass.callWS({type:"call_service",domain:"mealie",service:e,service_data:{config_entry_id:t,...a},return_response:!0}))?.response;try{const t=ia(e.start),n=function(e,t,a){const i=e?.mealplan;if(!Array.isArray(i))return;const n=i.filter(e=>e&&"object"==typeof e&&String(e.mealplan_date??"").startsWith(t)),s=n.filter(e=>e.recipe?.recipe_id),r=ze(a.trim()),o=s.find(e=>ze(String(e.recipe?.name??"").trim())===r);return(o??(1===s.length?s[0]:void 0))?.recipe?.recipe_id}(await i("get_mealplan",{start_date:t,end_date:t}),t,e.summary),s=n?function(e){const t=e?.recipe?.ingredients;if(!Array.isArray(t))return[];const a=[];for(const e of t){if(!e||"object"!=typeof e)continue;const t=e,i=t.food?.name,n=[i,t.display,t.original_text,t.note].map(e=>"string"==typeof e?e.trim():"").find(Boolean);n&&!a.some(e=>ze(e)===ze(n))&&a.push(n)}return a}(await i("get_recipe",{recipe_id:n})):[];this._mealieIng={...this._mealieIng,[a]:s}}catch(e){this._mealieIng={...this._mealieIng,[a]:[]}}}_mealNeeds(e){const t=Ge(e.description),a=t.length?t:this._mealieIng[this._mealKey(e)]??[],i=this._config.shopping_list,n=new Set((i?this._tasks[i]??[]:[]).filter(e=>"needs_action"===e.status).map(e=>e.summary.trim().toLowerCase()));return{all:a,missing:a.filter(e=>!n.has(e.toLowerCase()))}}_renderMeal(){const e=this._meal,t=()=>this._meal=void 0,a=this._config.shopping_list,i=!!a&&!!this.hass.states[a],{all:n,missing:s}=this._mealNeeds(e),r=new Intl.DateTimeFormat(this.hass.locale?.language||void 0,{weekday:"long",day:"numeric",month:"long"}).format(e.start),o=(e.description??"").split(/\r?\n/).filter(e=>e.trim()&&!n.some(t=>e.includes(t))&&!/^(zutaten|ingredients)\s*:?$/i.test(e.trim())).join("\n");return H`<div class="backdrop" @click=${t}></div>
      <div
        class="pingmenu mealmenu"
        role="dialog"
        aria-modal="true"
        aria-label=${e.summary}
        @keydown=${e=>{"Escape"===e.key&&t()}}
      >
        <div class="pinghead"><span aria-hidden="true">🍽</span> ${e.summary}</div>
        <div class="mealday">${r}</div>
        ${o?H`<div class="mealtext">${o}</div>`:K}
        ${null===this._mealieIng[this._mealKey(e)]?H`<div class="mealday" role="status">${this._t("meal_loading")}</div>`:K}
        ${n.length?H`<div class="meallabel">${this._t("meal_ingredients")}</div>
                <ul class="mealing">
                  ${n.map(e=>H`<li class=${s.includes(e)?"":"have"}>
                        ${e}${s.includes(e)?K:H` <small>✓</small>`}
                      </li>`)}
                </ul>`:K}
        ${i&&n.length?H`<button
                class="pingtopic mealshop"
                ?disabled=${0===s.length}
                @click=${()=>this._mealShop(e)}
              >
                🛒
                ${s.length?this._t("meal_to_list").replace("{n}",String(s.length)).replace("{list}",this._calLabel(a)):this._t("meal_all_there")}
              </button>`:K}
        <button class="pingcancel" @click=${t}>${this._t("close")}</button>
      </div>`}async _mealShop(e){const t=this._config.shopping_list;if(!t)return;const{missing:a}=this._mealNeeds(e);this._meal=void 0;try{for(const e of a)await this.hass.callService("todo","add_item",{entity_id:t,item:e});this._taskSig[t]="",this._maybeFetchTasks(),this._showToast(this._t("meal_added").replace("{n}",String(a.length)).replace("{list}",this._calLabel(t)))}catch(e){this._fail()}}_renderPing(){const e=this._pingFor,t=this._persons[e],a=this._personName(t,e),i=this._t("ping_to").replace("{name}",a);return H`<div class="backdrop" @click=${()=>this._pingFor=void 0}></div>
      <div
        class="pingmenu"
        role="dialog"
        aria-modal="true"
        aria-label=${i}
        @keydown=${e=>{"Escape"===e.key&&(this._pingFor=void 0)}}
      >
        <div class="pinghead">${this._avatar(t,e)} ${i}</div>
        ${this._dnd(t)?H`<div class="pingnote" role="note">
                🔕 ${this._t("dnd_note").replace("{name}",a)}
              </div>`:K}
        ${this._pingTopics.map(t=>H`<button class="pingtopic" @click=${()=>this._sendPing(e,t)}>
              <span aria-hidden="true">${t.icon}</span> ${t.text}${t.urgent?H` <small>${this._t("ping_urgent")}</small>`:K}${t.ask?H` <small>${this._t("ping_asks")}</small>`:K}
            </button>`)}
        <button class="pingcancel" @click=${()=>this._pingFor=void 0}>
          ${this._t("cancel")}
        </button>
      </div>`}_wallMessage(){const e=this._config.message_entity,t=e?this.hass.states[e]:void 0;if(!t)return;const a=this._persons.map((e,t)=>this._personName(e,t)),i=function(e,t){if("string"!=typeof e)return;const a=e.trim();if(!a||"unknown"===a||"unavailable"===a)return;const i=/^([^:]{1,40}):\s*(.+)$/s.exec(a);if(i){const e=i[1].trim().toLocaleLowerCase(),a=t.findIndex(t=>t&&t.trim().toLocaleLowerCase()===e);if(a>=0)return{text:i[2].trim(),personIdx:a,name:t[a]}}return{text:a}}(t.state,a);if(!i)return;const n=new Date(t.last_changed),s=Number(this._config.message_hours??3)||3;return isNaN(n.getTime())||Date.now()-n.getTime()>36e5*s||this._hiddenMsg===`${t.state}|${t.last_changed}`?void 0:{...i,at:n,key:`${t.state}|${t.last_changed}`}}_messageBanner(e=!1){const t=this._wallMessage();if(!t)return K;const a=void 0!==t.personIdx?this._persons[t.personIdx]:void 0;return H`<div class="wallmsg ${e?"onsaver":""}" role="status">
      ${a?this._avatar(a,t.personIdx):H`<span class="wallicon" aria-hidden="true">💬</span>`}
      <span class="walltext">
        ${t.name?H`<b>${t.name}</b> `:K}${t.text}
        <small>${it(this.hass,t.at)}</small>
      </span>
      ${e?K:H`<button
              class="wallclose"
              aria-label=${this._t("message_hide")}
              title=${this._t("message_hide")}
              @click=${()=>this._dismissMessage(t.key)}
            >
              ✕
            </button>`}
    </div>`}async _dismissMessage(e){this._hiddenMsg=e,this.requestUpdate();try{await this.hass.callService("input_text","set_value",{entity_id:this._config.message_entity,value:""})}catch(e){}}_listsBand(){const e=this._listEntities().filter(e=>this.hass.states[e]);return 0===e.length?K:H`<div class="lists">
      ${e.map(e=>{const t=this.hass.states[e],a=String(t.attributes?.friendly_name??e),i=(this._tasks[e]??[]).filter(e=>"needs_action"===e.status),n=this._listDraft[e];return H`<section class="list" aria-label=${a}>
          <div class="listhead">
            <span class="listname">${a}</span><span class="listcount">${i.length}</span>
          </div>
          <div class="listitems" role="list">
            ${i.map(t=>H`<div class="listitem" role="listitem">
                  <button
                    class="taskbox check"
                    aria-label="${this._t("task_check")}: ${t.summary}"
                    title=${this._t("task_check")}
                    @click=${()=>this._checkTask({entity:e,uid:t.uid,summary:t.summary},!0)}
                  ></button>
                  <span class="listtext"
                    >${this._autoIcon(t.summary)?`${this._autoIcon(t.summary)} `:""}${t.summary}</span
                  >
                </div>`)}
          </div>
          <form class="listform" @submit=${t=>this._listAdd(t,e)}>
            <input
              aria-label="${this._t("list_add")}: ${a}"
              placeholder="＋ ${this._t("list_add")}"
              .value=${n??""}
              @input=${t=>this._listDraft={...this._listDraft,[e]:t.target.value}}
            />
          </form>
        </section>`})}
    </div>`}async _listAdd(e,t){e.preventDefault();const a=(this._listDraft[t]??"").trim();if(this._listDraft={...this._listDraft,[t]:""},a)try{await this.hass.callService("todo","add_item",{entity_id:t,item:a}),this._taskSig[t]="",this._maybeFetchTasks()}catch(e){this._fail()}}_pinboard(){const e=this._config.pinboard;if(!e||!this.hass.states[e])return K;const t=(this._tasks[e]??[]).filter(e=>"needs_action"===e.status),a=["#FEF08A","#BBF7D0","#BFDBFE","#FBCFE8","#FED7AA"];return this._narrow&&!this._pinsOpen&&void 0===this._pinDraft?H`<div class="pinboard folded">
        <button class="pinfold" aria-expanded="false" @click=${()=>this._pinsOpen=!0}>
          📌 ${this._t("pins_n").replace("{n}",String(t.length))}
        </button>
      </div>`:H`<div class="pinboard">
      <div class="pinlist" role="list" aria-label=${this._t("pinboard")}>
        ${t.map((t,i)=>H`<div
              class="pin"
              role="listitem"
              style="--pin:${a[i%a.length]};--tilt:${1.2*(i%3-1)}deg"
            >
              <span class="pintext">${t.summary}</span>
              <button
                class="pindone"
                aria-label=${`${this._t("pin_done")}: ${t.summary}`}
                title=${this._t("pin_done")}
                @click=${()=>this._pinDone(e,t.uid)}
              >
                ✓
              </button>
            </div>`)}
      </div>
      ${void 0===this._pinDraft?H`<button class="pinadd" @click=${()=>this._pinDraft=""}>
              ＋ ${this._t("pin_add")}
            </button>`:H`<form class="pinform" @submit=${t=>this._pinSave(t,e)}>
              <input
                class="pininput"
                aria-label=${this._t("pin_add")}
                .value=${this._pinDraft}
                @input=${e=>this._pinDraft=e.target.value}
                @keydown=${e=>{"Escape"===e.key&&(this._pinDraft=void 0)}}
              />
              <button type="submit" class="pinsave">${this._t("save")}</button>
            </form>`}
      ${this._narrow?H`<button
              class="pinfold"
              aria-expanded="true"
              aria-label=${this._t("pinboard")}
              @click=${()=>this._pinsOpen=!1}
            >
              ▴
            </button>`:K}
    </div>`}async _pinDone(e,t){try{await this.hass.callService("todo","update_item",{entity_id:e,item:t,status:"completed"}),this._taskSig[e]="",this._maybeFetchTasks()}catch(e){this._fail()}}async _pinSave(e,t){e.preventDefault();const a=(this._pinDraft??"").trim();if(this._pinDraft=void 0,a)try{await this.hass.callService("todo","add_item",{entity_id:t,item:a}),this._taskSig[t]="",this._maybeFetchTasks()}catch(e){this._fail()}}async _maybeFetchPresence(){if(!this._config.show_presence||"timeline"!==this._view)return;const e=this._persons.map(e=>e.person).filter(e=>!!e);if(!e.length)return;const t=new Date,a=e.map(e=>this.hass.states[e]?.last_changed??"").join("|"),i=`${ia(t)}|${a}|${Math.floor(t.getTime()/3e5)}`;if(i===this._presenceKey)return;this._presenceKey=i;const n=na(t);try{const a=await this.hass.callWS({type:"history/history_during_period",start_time:n.toISOString(),end_time:t.toISOString(),entity_ids:e,minimal_response:!0,no_attributes:!0,significant_changes_only:!1}),i={};for(const s of e)i[s]=ht(a?.[s]??[],n,t);this._presence=i}catch(e){this._presence={}}}_presenceStrip(e,t,a,i,n){if(!this._config.show_presence||!e.person||!this._isRealToday(a))return K;const s=this._presence[e.person]??[];return s.length?H`<div class="tlpresence" aria-hidden="true">
      ${s.map(e=>{const t=60*e.from.getHours()+e.from.getMinutes(),a=60*e.to.getHours()+e.to.getMinutes()||1440,s=Math.max(0,(t-i)*n),r=Math.max(0,(a-i)*n-s);if(r<=0)return K;const o="home"===e.state?"var(--success-color, #22c55e)":"not_home"===e.state?"var(--secondary-text-color, #888)":"var(--info-color, #3b82f6)";return H`<span
          style="left:${s}px;width:${r}px;background:${o}"
          title="${this._statusLabel(e.state)} ${it(this.hass,e.from)}–${it(this.hass,e.to)}"
        ></span>`})}
    </div>`:K}_ridePush(){const e=Number(this._config?.ride_push)||0;if(e<=0||!this._ridesOn||!this.hass)return;const t=Date.now();let a={};try{a=JSON.parse(localStorage.getItem("fb-ride-push")??"{}")||{}}catch(e){a={}}let i=!1;for(const n of this._rawAll){if(n.allDay||null==this._rideDriver(n))continue;const s=Ae(n,this._drivers),r=void 0===s?void 0:this._persons[s],o=r?this._notifyOf(r):void 0;if(!r||!o)continue;const l=`${n.uid??n.summary}-${n.start.getTime()}`.replace(/[^\w-]/g,""),d=n.start.getTime();if(!a[l]&&d-6e4*e<=t&&t<d){const e=!!r.person&&"home"===this.hass.states[r.person]?.state,t=dt(l,`🚗 ${n.summary}`,`${it(this.hass,n.start)}${n.location?` · ${n.location}`:""}`,n.start);this.hass.callService("notify",o,t).catch(()=>{}),a[l]={home:e,until:d+6e5,service:o},i=!0}}for(const[e,n]of Object.entries(a)){const s=n.home&&this._leftHome(n.service);(t>n.until||s)&&(this.hass.callService("notify",n.service,ct(e)).catch(()=>{}),delete a[e],i=!0)}if(i)try{localStorage.setItem("fb-ride-push",JSON.stringify(a))}catch(e){}}_leftHome(e){const t=this._persons.find(t=>this._notifyOf(t)===e),a=t?.person?this.hass.states[t.person]?.state:void 0;return void 0!==a&&"home"!==a}_statusLabel(e){return"home"===e?this._t("status_home"):"not_home"===e?this._t("status_away"):"unknown"===e||"unavailable"===e?"–":e}_onColClick(e,t,a,i,n){const s=this._persons[t];if(!this._personCanCreate(s))return;const r=e.currentTarget.getBoundingClientRect();let o=n+(e.clientY-r.top)/i;const l=this._grid;o=Math.round(o/l)*l,o=Math.max(0,Math.min(o,1440-l)),this._openCreate(t,a,o)}_openCreate(e,t,a){this._openCreateAt(e,na(this._dateForDay(t)),a)}_openCreateAt(e,t,a,i={}){const n=this._persons[e],s=this._writableCals(n);if(0===s.length)return;const r=a??Math.max(this._startMin,540),o=new Date(t);o.setHours(0,r,0,0);const l=new Date(o.getTime()+36e5);this._dialog={mode:"create",personIdx:e,calendar:s[0],calendarOptions:s.length>1?s:void 0,canUpdate:!0,canDelete:!1,summary:"",location:"",description:"",allDay:!1,start:aa(o),end:aa(l),recurrenceRange:"",repeat:"",repeatUntil:"",...i}}_openEvent(e){this._qr=void 0;const t=e.ref;if(t.private)return;const a=t.calendar,i=this._canUpdate(a)&&!!t.uid,n=this._canDelete(a)&&!!t.uid;this._dialog={mode:"edit",personIdx:t.personIdx,calendar:a,uid:t.uid,recurrence_id:t.recurrence_id,recurring:!(!t.recurrence_id&&!t.rrule),recurrenceRange:"",repeat:"",repeatUntil:"",canUpdate:i,canDelete:n,summary:t.source??t.summary,location:t.location??"",description:t.description??"",allDay:t.allDay,start:t.allDay?ia(t.start):aa(t.start),end:t.allDay?ia(ue(t.end,-1)):aa(t.end)}}_dlgField(e,t){this._dialog&&(this._dialog={...this._dialog,[e]:t,error:void 0})}_toggleAllDay(e){if(!this._dialog)return;const t=this._dialog;e&&!t.allDay?this._dialog={...t,allDay:e,start:t.start.slice(0,10),end:t.end.slice(0,10),error:void 0}:!e&&t.allDay&&(this._dialog={...t,allDay:e,start:`${t.start}T09:00`,end:`${t.end}T10:00`,error:void 0})}_buildPayload(e){const t={summary:e.summary.trim()||this._t("default_title")};if(e.location.trim()&&(t.location=e.location.trim()),e.description.trim()&&(t.description=e.description.trim()),e.allDay){const a=new Date(`${e.end}T00:00:00`);a.setDate(a.getDate()+1),t.dtstart=e.start,t.dtend=ia(a)}else t.dtstart=new Date(e.start).toISOString(),t.dtend=new Date(e.end).toISOString();const a="create"===e.mode?function(e,t,a){if(!e)return"";let i="BIWEEKLY"===e?"FREQ=WEEKLY;INTERVAL=2":`FREQ=${e}`;if(t)if(a)i+=`;UNTIL=${t.replace(/-/g,"")}`;else{const[e,a,n]=t.split("-").map(Number);i+=`;UNTIL=${new Date(e,a-1,n,23,59,59).toISOString().replace(/[-:]/g,"").replace(/\.\d{3}/,"")}`}return i}(e.repeat,e.repeatUntil,e.allDay):"";return a&&(t.rrule=a),t}_validate(e){const t=e.allDay?new Date(`${e.start}T00:00:00`):new Date(e.start),a=e.allDay?new Date(`${e.end}T00:00:00`):new Date(e.end);return isNaN(t.getTime())||isNaN(a.getTime())?this._t("err_invalid"):a.getTime()<t.getTime()?this._t("err_end_before"):e.allDay||a.getTime()!==t.getTime()?e.repeat&&e.repeatUntil&&e.repeatUntil<e.start.slice(0,10)?this._t("err_until_before"):null:this._t("err_end_equal")}_dragPreview(e){const t=this._drag;if(!t||t.raw!==e.ref)return{sMin:e.startMin,eMin:e.endMin,dragging:!1};const a=this._dragGrid;if("move"===t.mode){const i=Math.round((e.startMin+t.deltaMin)/a)*a;return{sMin:i,eMin:e.endMin+(i-e.startMin),dragging:!0}}const i=Math.max(a,Math.round((e.endMin-e.startMin+t.deltaMin)/a)*a);return{sMin:e.startMin,eMin:e.startMin+i,dragging:!0}}_draggable(e){return!1!==this._config.drag_drop&&!e.allDay&&!e.ref.private&&!e.ref.rrule&&!!e.ref.uid&&this._canUpdate(e.ref.calendar)&&!e.continuesBefore&&!e.continuesAfter}_onEventPointerDown(e,t,a,i="y"){0===e.button&&this._draggable(t)&&(e.stopPropagation(),this._dragStartY=e.clientY,this._dragStartX=e.clientX,this._dragAxis=i,this._dragPx="x"===i?this._tlPxPerMin:this._pxPerMin,this._dragGrid=this._grid,this._drag={raw:t.ref,mode:a,deltaMin:0,moved:!1,busy:!1},e.target.setPointerCapture?.(e.pointerId),window.addEventListener("pointermove",this._onDragMove),window.addEventListener("pointerup",this._onDragUp))}async _commitDrag(e){const t=e.raw,{start:a,end:i}=function(e,t,a,i,n){const s=Math.max(1,n),r=new Date(e);r.setHours(0,0,0,0);const o=r.getTime(),l=(e.getTime()-o)/6e4,d=(t.getTime()-e.getTime())/6e4;if("move"===i){const e=Math.round((l+a)/s)*s,t=new Date(o+6e4*e);return{start:t,end:new Date(t.getTime()+6e4*d)}}let c=Math.round((d+a)/s)*s;return c<s&&(c=s),{start:e,end:new Date(e.getTime()+6e4*c)}}(t.start,t.end,e.deltaMin,e.mode,this._dragGrid);if(a.getTime()!==t.start.getTime()||i.getTime()!==t.end.getTime()){this._drag={...e,busy:!0};try{const e={summary:t.summary,dtstart:a.toISOString(),dtend:i.toISOString()};t.location&&(e.location=t.location),t.description&&(e.description=t.description),await this.hass.callWS({type:"calendar/event/update",entity_id:t.calendar,uid:t.uid,recurrence_id:t.recurrence_id,recurrence_range:"",event:e}),this._drag=void 0,await this._refetch()}catch(e){this._drag=void 0,this._loadError=!1,await this._refetch()}}else this._drag=void 0}async _saveDialog(){if(!this._dialog)return;const e=this._dialog,t=this._validate(e);if(t)this._dialog={...e,error:t};else{this._dialog={...e,busy:!0,error:void 0};try{const t=this._buildPayload(e);if("create"===e.mode){const a=await this._createForAll(e,t);if(a.length){const[t,...i]=a;return this._dialog={...e,busy:!1,personIdx:t,calendar:this._writableCals(this._persons[t])[0],calendarOptions:void 0,also:i,error:`${this._t("save_failed_for")} ${a.map(e=>this._personName(this._persons[e],e)).join(", ")}`},void await this._refetch()}}else await this.hass.callWS({type:"calendar/event/update",entity_id:e.calendar,uid:e.uid,recurrence_id:e.recurrence_id,recurrence_range:e.recurring?e.recurrenceRange:"",event:t});this._dialog=void 0,this._haptic("success"),await this._refetch()}catch(t){this._dialog={...e,busy:!1,error:t?.message||this._t("save_failed")}}}}async _createForAll(e,t){const a=String(t.summary??""),i=[{idx:e.personIdx,cal:e.calendar,summary:this._withFlag(e.personIdx,e.calendar,a)}];for(const t of e.also??[]){if(t===e.personIdx)continue;const n=this._writableCals(this._persons[t])[0];if(!n)continue;const s=this._withFlag(t,n,a);i.some(e=>e.cal===n&&e.summary===s)||i.push({idx:t,cal:n,summary:s})}const n=[];for(const[e,a]of i.entries())try{await this.hass.callWS({type:"calendar/event/create",entity_id:a.cal,event:{...t,summary:a.summary}})}catch(t){if(0===e)throw t;n.push(a.idx)}return n}_alsoCandidates(e){return this._persons.map((e,t)=>t).filter(t=>t!==e.personIdx&&this._writableCals(this._persons[t]).length>0)}_alsoRow(e){const t=this._alsoCandidates(e);return t.length?H`<div class="dlg-also" role="group" aria-label=${this._t("also_for")}>
      <span class="dlg-also-l">${this._t("also_for")}</span>
      ${t.map(t=>{const a=this._persons[t],i=(e.also??[]).includes(t);return H`<button
          type="button"
          class="pfchip ${i?"on":""}"
          aria-pressed=${i?"true":"false"}
          ?disabled=${e.busy}
          @click=${()=>this._toggleAlso(t)}
        >
          ${this._avatar(a,t)}<span class="pfname">${this._personName(a,t)}</span>
        </button>`})}
    </div>`:K}_toggleAlso(e){const t=this._dialog;if(!t)return;const a=t.also??[];this._dialog={...t,also:a.includes(e)?a.filter(t=>t!==e):[...a,e]}}async _deleteDialog(){if(!this._dialog||!this._dialog.uid)return;const e=this._dialog;this._dialog={...e,busy:!0,error:void 0};try{await this.hass.callWS({type:"calendar/event/delete",entity_id:e.calendar,uid:e.uid,recurrence_id:e.recurrence_id,recurrence_range:e.recurring?e.recurrenceRange:""}),this._dialog=void 0,this._haptic("success"),await this._refetch()}catch(t){this._dialog={...e,busy:!1,error:t?.message||this._t("delete_failed")}}}_closeDialog(){this._dialog=void 0,this._qr=void 0}_renderDialog(){const e=this._dialog,t="edit"===e.mode&&!e.canUpdate,a=this._calLabel(e.calendar),i="create"===e.mode?this._t("new_event"):t?this._t("event"):this._t("edit_event");return H`
      <div
        class="overlay"
        @click=${e=>{e.target===e.currentTarget&&this._closeDialog()}}
      >
        <div class="dialog" role="dialog" aria-modal="true" aria-label=${i} tabindex="-1">
          <div class="dlg-head">
            <span>${i}</span>
            <button class="icon" aria-label=${this._t("close")} @click=${this._closeDialog}>
              ✕
            </button>
          </div>
          ${e.calendarOptions&&e.calendarOptions.length>1?H`<label class="fld">
                  <span>${this._t("field_calendar")}</span>
                  <select
                    .value=${e.calendar}
                    @change=${e=>this._dlgField("calendar",e.target.value)}
                  >
                    ${e.calendarOptions.map(t=>H`<option value=${t} ?selected=${t===e.calendar}>
                          ${this._calLabel(t)}
                        </option>`)}
                  </select>
                </label>`:H`<div class="dlg-cal">${a}</div>`}

          <label class="fld">
            <span>${this._t("field_title")}</span>
            <input
              type="text"
              .value=${e.summary}
              ?disabled=${t}
              autofocus
              @input=${e=>this._dlgField("summary",e.target.value)}
            />
          </label>
          ${"create"===e.mode?this._alsoRow(e):K}

          <label class="chk">
            <input
              type="checkbox"
              .checked=${e.allDay}
              ?disabled=${t}
              @change=${e=>this._toggleAllDay(e.target.checked)}
            />
            <span>${this._t("field_all_day")}</span>
          </label>

          <div class="row">
            <label class="fld">
              <span>${this._t("field_start")}</span>
              <input
                type=${e.allDay?"date":"datetime-local"}
                .value=${e.start}
                ?disabled=${t}
                @input=${e=>this._dlgField("start",e.target.value)}
              />
            </label>
            <label class="fld">
              <span>${this._t("field_end")}</span>
              <input
                type=${e.allDay?"date":"datetime-local"}
                .value=${e.end}
                ?disabled=${t}
                @input=${e=>this._dlgField("end",e.target.value)}
              />
            </label>
          </div>

          ${"create"!==e.mode||t?K:H`<div class="row">
                  <label class="fld">
                    <span>${this._t("field_repeat")}</span>
                    <select
                      .value=${e.repeat}
                      @change=${e=>this._dlgField("repeat",e.target.value)}
                    >
                      ${["","DAILY","WEEKLY","BIWEEKLY","MONTHLY","YEARLY"].map(t=>H`<option value=${t} ?selected=${e.repeat===t}>
                            ${this._t(`repeat_${t.toLowerCase()||"none"}`)}
                          </option>`)}
                    </select>
                  </label>
                  ${e.repeat?H`<label class="fld">
                          <span>${this._t("field_repeat_until")}</span>
                          <input
                            type="date"
                            .value=${e.repeatUntil}
                            min=${e.start.slice(0,10)}
                            @input=${e=>this._dlgField("repeatUntil",e.target.value)}
                          />
                        </label>`:K}
                </div>`}

          <label class="fld">
            <span>
              ${this._t("field_location")}
              ${e.location.trim()?H`<a
                      class="maplink"
                      href=${this._mapUrl(e.location)}
                      target="_blank"
                      rel="noopener noreferrer"
                      @click=${e=>e.stopPropagation()}
                      >${this._t("open_map")}</a
                    >`:K}
            </span>
            <input
              type="text"
              .value=${e.location}
              ?disabled=${t}
              @input=${e=>this._dlgField("location",e.target.value)}
            />
          </label>

          <label class="fld">
            <span>${this._t("field_note")}</span>
            <textarea
              rows="2"
              .value=${e.description}
              ?disabled=${t}
              @input=${e=>this._dlgField("description",e.target.value)}
            ></textarea>
          </label>

          ${"edit"===e.mode&&e.recurring&&!t?H`<div class="recur">
                  <span class="recur-label">${this._t("recurring")}</span>
                  <label class="recur-opt">
                    <input
                      type="radio"
                      name="recur"
                      ?checked=${""===e.recurrenceRange}
                      @change=${()=>this._dlgField("recurrenceRange","")}
                    />
                    <span>${this._t("recur_this")}</span>
                  </label>
                  <label class="recur-opt">
                    <input
                      type="radio"
                      name="recur"
                      ?checked=${"THISANDFUTURE"===e.recurrenceRange}
                      @change=${()=>this._dlgField("recurrenceRange","THISANDFUTURE")}
                    />
                    <span>${this._t("recur_future")}</span>
                  </label>
                </div>`:K}
          ${t?H`<div class="ro-note">${this._t("read_only")}</div>`:K}
          ${e.error?H`<div class="dlg-error">${e.error}</div>`:K}
          ${this._config.event_qr&&"edit"===e.mode?this._dialogQr(e):K}

          <div class="dlg-actions">
            ${"edit"===e.mode&&e.canDelete?H`<button class="danger" ?disabled=${e.busy} @click=${this._deleteDialog}>
                    ${this._t("delete")}
                  </button>`:K}
            <span class="spacer"></span>
            <button class="ghost" ?disabled=${e.busy} @click=${this._closeDialog}>
              ${this._t("cancel")}
            </button>
            ${t?K:H`<button class="primary" ?disabled=${e.busy} @click=${this._saveDialog}>
                    ${e.busy?"…":this._t("save")}
                  </button>`}
          </div>
        </div>
      </div>
    `}_dialogQr(e){const t=e.location.trim(),a="map"===this._qr&&t?"map":this._qr;let i;if("event"===a){const a=e.allDay?new Date(`${e.start}T00:00:00`):new Date(e.start),n=e.allDay?ue(new Date(`${e.end}T00:00:00`),1):new Date(e.end);isNaN(a.getTime())||isNaN(n.getTime())||(i=Rt(function(e){const t=["BEGIN:VCALENDAR","VERSION:2.0","BEGIN:VEVENT",`SUMMARY:${Ot(e.summary)}`];e.allDay?t.push(`DTSTART;VALUE=DATE:${Ft(e.start)}`,`DTEND;VALUE=DATE:${Ft(e.end)}`):t.push(`DTSTART:${qt(e.start)}`,`DTEND:${qt(e.end)}`),e.location?.trim()&&t.push(`LOCATION:${Ot(e.location.trim())}`);const a=e.description?.trim();return a&&t.push(`DESCRIPTION:${Ot(a.slice(0,300))}`),t.push("END:VEVENT","END:VCALENDAR"),t.join("\r\n")}({summary:e.summary.trim()||this._t("default_title"),start:a,end:n,allDay:e.allDay,location:t,description:e.description})))}else"map"===a&&(i=Rt(this._mapUrl(t)));const n=e=>this._qr=this._qr===e?void 0:e;return H`<div class="dlg-qr">
      <div class="qrbtns">
        <button class="ghost" aria-pressed=${"event"===a} @click=${()=>n("event")}>
          📱 ${this._t("qr_event")}
        </button>
        ${t?H`<button class="ghost" aria-pressed=${"map"===a} @click=${()=>n("map")}>
                🧭 ${this._t("qr_map")}
              </button>`:K}
      </div>
      ${i?H`<svg
                class="qrcode"
                role="img"
                aria-label=${"map"===a?this._t("qr_map"):this._t("qr_event")}
                viewBox="-4 -4 ${i.size+8} ${i.size+8}"
                shape-rendering="crispEdges"
              >
                <rect x="-4" y="-4" width=${i.size+8} height=${i.size+8} fill="#fff" />
                <path d=${i.path} fill="#000" />
              </svg>
              <div class="qrhint">
                ${this._t("map"===a?"qr_map_hint":"qr_event_hint")}
              </div>`:K}
    </div>`}}la.styles=r`
    :host {
      font-family: var(--ha-font-family-body, var(--mdc-typography-font-family, inherit));
      /* grid tokens — theme-aware, calm by default */
      --fb-hourline: var(--divider-color, #8884);
      --fb-halfhour: color-mix(in srgb, var(--divider-color, #8884) 45%, transparent);
      --fb-row-shade: color-mix(in srgb, var(--secondary-text-color, #888) 5%, transparent);
      /* secondary text on tinted event backgrounds: the theme's secondary grey
         drops below a readable contrast there (2.8:1 in dark mode), so derive
         it from the primary text colour instead */
      --fb-soft-text: color-mix(in srgb, var(--primary-text-color, #212121) 85%, transparent);
      /* small grey text (agenda times and places, weather chips): a step
         towards the primary text, so it stays readable on tinted rows and
         grey chips too (4.5:1) */
      --fb-small-text: color-mix(
        in srgb,
        var(--secondary-text-color, #727272) 80%,
        var(--primary-text-color, #212121)
      );
      /* customization tokens — override via theme or card-mod */
      --fb-accent: var(--primary-color);
      --fb-now-color: var(--error-color, #ff5252);
      --fb-radius: 7px;
      --fb-radius-sm: 5px;
      --fb-avatar-size: 34px;
      --fb-past-opacity: 0.5;
      --fb-title-size: 16px;
      --fb-name-size: 13px;
      --fb-event-size: 11.5px;
      --fb-time-size: 9.5px;
      --fb-chip-size: 10.5px;
    }
    ha-card {
      overflow: hidden;
      color: var(--primary-text-color);
    }
    /* background_image: the picture, with the card colour laid over it.
       Doubled class: it must win over the backgrounds of the ready-made styles. */
    :host ha-card.hasbg.hasbg {
      background:
        linear-gradient(
          color-mix(in srgb, var(--card-background-color, #fff) var(--fb-bg-dim), transparent),
          color-mix(in srgb, var(--card-background-color, #fff) var(--fb-bg-dim), transparent)
        ),
        var(--fb-bg-image) center / cover no-repeat;
    }
    .top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 12px 16px;
      border-bottom: 1px solid var(--divider-color);
    }
    /* ---- ready-made looks (style:) ------------------------------
       Complete designs: a drawn scene behind the board (CSS/SVG, a few
       bytes, no photos), their own surface and text colours, type,
       event cards and avatar rings. Classic keeps the HA theme. */
    :host([fbstyle]) ha-card {
      display: block; /* it is in Home Assistant; say so for any other host */
      background-color: var(--fb-scene-base, var(--card-background-color));
      background-image: var(--fb-scene, none);
      background-size: var(--fb-scene-size, auto);
    }
    :host([fbstyle]) .event,
    :host([fbstyle]) .tlbar {
      box-shadow: var(--fb-event-shadow, none);
    }
    :host([fbstyle]) .avatar {
      box-shadow: var(--fb-avatar-ring, none);
    }

    /* Planner: a dotted notebook page, serif headings, index cards */
    :host([fbstyle="planner"]) {
      --fb-scene-base: #fbf8f1;
      --fb-scene: radial-gradient(circle, #d6ccb6 1px, transparent 1.4px);
      --fb-scene-size: 18px 18px;
      --card-background-color: #fbf8f1;
      --ha-card-background: #fbf8f1;
      --primary-background-color: #f3eee2;
      --secondary-background-color: #efe8d8;
      --primary-text-color: #2b2620;
      --secondary-text-color: #675d4e;
      --divider-color: #e2d9c6;
      --primary-color: #b4473a;
      --text-primary-color: #fff;
      --fb-accent: #b4473a;
      --fb-now-color: #b4473a;
      --fb-soft-text: #4a4237;
      --fb-radius: 4px;
      --fb-radius-sm: 3px;
      --fb-fill: 0%;
      --fb-fill-chip: 14%;
      --fb-event-shadow: 0 1px 2px rgba(70, 50, 20, 0.12), 0 3px 8px rgba(70, 50, 20, 0.1);
      --fb-avatar-ring: 0 0 0 2px #fff, 0 1px 4px rgba(70, 50, 20, 0.25);
      --fb-title-size: 19px;
    }
    :host([fbstyle="planner"]) :is(.title, .nowclock, .pname, .nname, .dayhead, .weeknav) {
      font-family: Georgia, "Iowan Old Style", "Palatino Linotype", "Book Antiqua", serif;
    }
    :host([fbstyle="planner"]) .event {
      border-top: 3px solid var(--pc);
    }

    /* Clear: a calm system look - grouped background, white inset panels,
       system type, soft tinted events, a translucent bar; light and dark
       follow Home Assistant's mode */
    :host([fbstyle="clear"]) {
      --fb-scene-base: #f2f2f7;
      --card-background-color: #ffffff;
      --ha-card-background: #ffffff;
      --primary-background-color: #f2f2f7;
      --secondary-background-color: rgba(118, 118, 128, 0.12);
      --primary-text-color: #000000;
      --secondary-text-color: #6c6c70;
      --divider-color: rgba(60, 60, 67, 0.16);
      /* the increased-contrast system blue: small blue text stays readable */
      --primary-color: #1e6ef4;
      --text-primary-color: #ffffff;
      --fb-accent: #1e6ef4;
      --fb-now-color: #ff383c;
      --fb-soft-text: #3a3a3c;
      --fb-hourline: rgba(60, 60, 67, 0.12);
      --fb-halfhour: rgba(60, 60, 67, 0.05);
      --fb-row-shade: transparent;
      --fb-fill: 16%;
      --fb-fill-chip: 18%;
      --fb-radius: 9px;
      --fb-radius-sm: 6px;
      --fb-panel: #ffffff;
      --fb-bar: rgba(249, 249, 249, 0.82);
      --fb-seg: rgba(118, 118, 128, 0.12);
      --fb-seg-on: #ffffff;
      --fb-avatar-ring: 0 0 0 2px #ffffff, 0 1px 3px rgba(0, 0, 0, 0.12);
      --fb-title-size: 22px;
      --fb-name-size: 13px;
      font-family:
        -apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "Helvetica Neue",
        system-ui, sans-serif;
    }
    :host([fbstyle="clear"][fbdark]) {
      --fb-scene-base: #000000;
      --card-background-color: #1c1c1e;
      --ha-card-background: #1c1c1e;
      --primary-background-color: #000000;
      --secondary-background-color: rgba(118, 118, 128, 0.24);
      --primary-text-color: #ffffff;
      --secondary-text-color: #98989f;
      --divider-color: rgba(84, 84, 88, 0.6);
      --primary-color: #0091ff;
      --fb-accent: #0091ff;
      --fb-now-color: #ff4245;
      --fb-soft-text: #e5e5ea;
      --fb-hourline: rgba(84, 84, 88, 0.45);
      --fb-halfhour: rgba(84, 84, 88, 0.2);
      --fb-fill: 30%;
      --fb-fill-chip: 32%;
      --fb-panel: #1c1c1e;
      --fb-bar: rgba(22, 22, 24, 0.8);
      --fb-seg: rgba(118, 118, 128, 0.24);
      --fb-seg-on: #636366;
      --fb-avatar-ring: 0 0 0 2px #1c1c1e;
    }
    :host([fbstyle="clear"]) ha-card {
      border: none;
      border-radius: 22px;
      box-shadow: none;
    }
    :host([fbstyle="clear"]) .top {
      position: sticky;
      top: 0;
      z-index: 8;
      background: var(--fb-bar);
      backdrop-filter: saturate(180%) blur(20px);
      -webkit-backdrop-filter: saturate(180%) blur(20px);
      border-bottom: 0.5px solid var(--divider-color);
      padding: 14px 20px;
    }
    :host([fbstyle="clear"]) .title {
      font-weight: 700;
      letter-spacing: -0.02em;
    }
    /* the view switch as a segmented control */
    :host([fbstyle="clear"]) .switch {
      background: var(--fb-seg);
      border-radius: 9px;
      padding: 2px;
      gap: 0;
    }
    :host([fbstyle="clear"]) .switch button {
      border-radius: 7px;
      font-weight: 500;
      color: var(--primary-text-color);
      background: transparent;
    }
    :host([fbstyle="clear"]) .switch button.on {
      background: var(--fb-seg-on);
      color: var(--primary-text-color);
      font-weight: 600;
      box-shadow:
        0 3px 8px rgba(0, 0, 0, 0.12),
        0 3px 1px rgba(0, 0, 0, 0.04);
    }
    /* content on inset panels, like grouped lists */
    :host([fbstyle="clear"]) :is(.board, .tlwrap, .weekwrap, .monthwrap, .agenda) {
      background: var(--fb-panel);
      border-radius: 14px;
      margin: 0 12px 12px;
    }
    :host([fbstyle="clear"]) .focus {
      padding: 10px 12px;
    }
    :host([fbstyle="clear"]) .event,
    :host([fbstyle="clear"]) .wchip {
      border-left: 3px solid var(--pc);
      font-weight: 600;
    }
    :host([fbstyle="clear"]) :is(.pname, .nname) {
      font-weight: 600;
      letter-spacing: -0.01em;
    }

    /* Blueprint: an architect's drawing, major and minor grid, technical type */
    :host([fbstyle="blueprint"]) {
      --fb-scene-base: #123a63;
      --fb-scene:
        linear-gradient(rgba(198, 222, 255, 0.16) 1px, transparent 1px),
        linear-gradient(90deg, rgba(198, 222, 255, 0.16) 1px, transparent 1px),
        linear-gradient(rgba(198, 222, 255, 0.06) 1px, transparent 1px),
        linear-gradient(90deg, rgba(198, 222, 255, 0.06) 1px, transparent 1px);
      --fb-scene-size: 100px 100px, 100px 100px, 20px 20px, 20px 20px;
      --card-background-color: #123a63;
      --ha-card-background: #123a63;
      --primary-background-color: #0f3155;
      --secondary-background-color: rgba(255, 255, 255, 0.08);
      --primary-text-color: #eef5ff;
      --secondary-text-color: #b3cbe6;
      --divider-color: rgba(198, 222, 255, 0.28);
      --primary-color: #f6c445;
      --text-primary-color: #10233a;
      --fb-accent: #f6c445;
      --fb-now-color: #ff8a65;
      --fb-soft-text: #d5e4f6;
      --fb-hourline: rgba(198, 222, 255, 0.24);
      --fb-halfhour: rgba(198, 222, 255, 0.1);
      --fb-row-shade: rgba(255, 255, 255, 0.03);
      --fb-radius: 2px;
      --fb-radius-sm: 2px;
      --fb-fill: 14%;
      --fb-fill-chip: 18%;
      --fb-avatar-ring: 0 0 0 1.5px #eef5ff;
    }
    :host([fbstyle="blueprint"])
      :is(.title, .nowclock, .etime, .hour, .tlhours, .nuntil, .weeknav) {
      font-family: ui-monospace, "SF Mono", "Cascadia Mono", Menlo, Consolas, monospace;
      letter-spacing: 0.02em;
    }
    :host([fbstyle="blueprint"]) .title {
      text-transform: uppercase;
      letter-spacing: 0.12em;
    }
    :host([fbstyle="blueprint"]) :is(.event, .tlbar) {
      outline: 1.5px solid var(--pc, currentColor);
      outline-offset: -1.5px;
    }

    /* Aurora: soft colour clouds behind frosted surfaces */
    :host([fbstyle="aurora"]) {
      --fb-scene-base: #f3f1fb;
      --fb-scene:
        radial-gradient(at 12% 8%, #c4b5fd 0, transparent 46%),
        radial-gradient(at 88% 4%, #99f6e4 0, transparent 42%),
        radial-gradient(at 72% 92%, #fbcfe8 0, transparent 46%),
        radial-gradient(at 8% 88%, #bfdbfe 0, transparent 42%);
      --fb-scene-size: 100% 100%;
      --card-background-color: rgba(255, 255, 255, 0.62);
      --ha-card-background: rgba(255, 255, 255, 0.62);
      --primary-background-color: #f3f1fb;
      --secondary-background-color: rgba(255, 255, 255, 0.5);
      --primary-text-color: #1d1b2f;
      --secondary-text-color: #4a4566;
      --divider-color: rgba(40, 30, 90, 0.12);
      --primary-color: #6d28d9;
      --text-primary-color: #fff;
      --fb-accent: #6d28d9;
      --fb-soft-text: #34304d;
      --fb-radius: 14px;
      --fb-radius-sm: 10px;
      --fb-fill: 34%;
      --fb-fill-chip: 30%;
      --fb-event-shadow: 0 4px 14px rgba(80, 60, 160, 0.14);
      --fb-avatar-ring: 0 0 0 2px rgba(255, 255, 255, 0.9), 0 4px 10px rgba(80, 60, 160, 0.25);
    }

    /* Concrete & wood: calm materials, square edges, a wooden header */
    :host([fbstyle="concrete"]) {
      --fb-scene-base: #d9d6d0;
      --fb-scene: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .35 0 0 0 0 .34 0 0 0 0 .32 0 0 0 .5 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
      --fb-scene-size: 240px 240px;
      --card-background-color: #efede9;
      --ha-card-background: #efede9;
      --primary-background-color: #e6e3de;
      --secondary-background-color: #e3e0da;
      --primary-text-color: #24221f;
      --secondary-text-color: #5a554d;
      --divider-color: rgba(0, 0, 0, 0.12);
      --primary-color: #8a5230;
      --text-primary-color: #fff;
      --fb-accent: #8a5230;
      --fb-now-color: #b5462e;
      --fb-soft-text: #3d3934;
      --fb-radius: 0px;
      --fb-radius-sm: 0px;
      --fb-fill: 0%;
      --fb-fill-chip: 10%;
      --fb-event-shadow: 0 1px 0 rgba(0, 0, 0, 0.12), 0 2px 6px rgba(0, 0, 0, 0.06);
      --fb-avatar-ring: 0 0 0 2px #efede9;
    }
    :host([fbstyle="concrete"]) ha-card {
      font-family: "Avenir Next", "Segoe UI", "Helvetica Neue", Arial, sans-serif;
    }
    :host([fbstyle="concrete"]) .top {
      background-color: #8d5b37;
      background-image:
        url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='600' height='120'><filter id='w'><feTurbulence type='fractalNoise' baseFrequency='.004 .18' numOctaves='3' seed='7'/><feColorMatrix values='0 0 0 0 .38 0 0 0 0 .22 0 0 0 0 .1 0 0 0 .55 0'/></filter><rect width='100%' height='100%' filter='url(%23w)'/></svg>"),
        linear-gradient(180deg, #a06a42, #7e4f2e);
      background-size:
        600px 100%,
        auto;
      border-bottom: none;
    }
    :host([fbstyle="concrete"]) .top .title {
      color: #fff7ec;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      text-shadow: 0 1px 2px rgba(0, 0, 0, 0.35);
    }
    :host([fbstyle="concrete"]) .top .switch {
      background: rgba(255, 247, 236, 0.92);
    }

    /* Night: a starry sky, glowing event edges */
    :host([fbstyle="night"]) {
      --fb-scene-base: #0d1230;
      --fb-scene:
        url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='320' height='320'><circle cx='231' cy='286' r='1' fill='%23fff' opacity='0.9'/><circle cx='260' cy='300' r='0.7' fill='%23fff' opacity='0.5'/><circle cx='262' cy='243' r='1.5' fill='%23fff' opacity='0.5'/><circle cx='48' cy='228' r='0.8' fill='%23fff' opacity='0.5'/><circle cx='46' cy='275' r='1.5' fill='%23fff' opacity='0.35'/><circle cx='304' cy='202' r='1' fill='%23fff' opacity='0.5'/><circle cx='319' cy='7' r='1.2' fill='%23fff' opacity='0.35'/><circle cx='30' cy='18' r='0.7' fill='%23fff' opacity='0.5'/><circle cx='307' cy='15' r='1' fill='%23fff' opacity='0.7'/><circle cx='225' cy='302' r='0.7' fill='%23fff' opacity='0.5'/><circle cx='150' cy='255' r='0.6' fill='%23fff' opacity='0.35'/><circle cx='234' cy='142' r='1' fill='%23fff' opacity='0.35'/><circle cx='130' cy='161' r='0.7' fill='%23fff' opacity='0.7'/><circle cx='15' cy='35' r='1.2' fill='%23fff' opacity='0.35'/><circle cx='205' cy='55' r='0.8' fill='%23fff' opacity='0.9'/><circle cx='34' cy='8' r='1.5' fill='%23fff' opacity='0.35'/><circle cx='109' cy='107' r='0.6' fill='%23fff' opacity='0.9'/><circle cx='192' cy='203' r='1' fill='%23fff' opacity='0.35'/><circle cx='289' cy='101' r='1.5' fill='%23fff' opacity='0.7'/><circle cx='172' cy='44' r='0.8' fill='%23fff' opacity='0.7'/><circle cx='7' cy='209' r='0.6' fill='%23fff' opacity='0.5'/><circle cx='126' cy='51' r='0.6' fill='%23fff' opacity='0.35'/><circle cx='238' cy='249' r='0.7' fill='%23fff' opacity='0.5'/><circle cx='229' cy='260' r='0.7' fill='%23fff' opacity='0.5'/><circle cx='214' cy='196' r='0.6' fill='%23fff' opacity='0.9'/><circle cx='215' cy='108' r='0.6' fill='%23fff' opacity='0.7'/><circle cx='303' cy='155' r='0.6' fill='%23fff' opacity='0.5'/><circle cx='95' cy='201' r='1.2' fill='%23fff' opacity='0.35'/><circle cx='21' cy='74' r='0.7' fill='%23fff' opacity='0.9'/><circle cx='132' cy='4' r='1.2' fill='%23fff' opacity='0.7'/><circle cx='151' cy='197' r='0.6' fill='%23fff' opacity='0.35'/><circle cx='46' cy='106' r='1.2' fill='%23fff' opacity='0.5'/><circle cx='7' cy='307' r='0.8' fill='%23fff' opacity='0.7'/><circle cx='318' cy='232' r='0.7' fill='%23fff' opacity='0.9'/></svg>"),
        radial-gradient(ellipse at 80% 0%, rgba(139, 156, 255, 0.25), transparent 55%),
        linear-gradient(160deg, #0b1026 0%, #1b1446 100%);
      --fb-scene-size: 320px 320px, 100% 100%, 100% 100%;
      --card-background-color: rgba(20, 24, 58, 0.78);
      --ha-card-background: rgba(20, 24, 58, 0.78);
      --primary-background-color: #0d1230;
      --secondary-background-color: rgba(255, 255, 255, 0.08);
      --primary-text-color: #eceefa;
      --secondary-text-color: #aeb4d6;
      --divider-color: rgba(255, 255, 255, 0.12);
      --primary-color: #8b9cff;
      --text-primary-color: #0d1230;
      --fb-accent: #8b9cff;
      --fb-now-color: #ff8a8a;
      --fb-soft-text: #d6daf2;
      --fb-hourline: rgba(255, 255, 255, 0.1);
      --fb-halfhour: rgba(255, 255, 255, 0.04);
      --fb-fill: 24%;
      --fb-fill-chip: 26%;
      --fb-radius: 10px;
      --fb-avatar-ring: 0 0 0 2px rgba(139, 156, 255, 0.6), 0 0 12px rgba(139, 156, 255, 0.45);
    }
    :host([fbstyle="night"]) :is(.event, .tlbar) {
      box-shadow:
        0 0 0 1px color-mix(in srgb, var(--pc, #8b9cff) 55%, transparent),
        0 0 14px color-mix(in srgb, var(--pc, #8b9cff) 30%, transparent);
    }

    /* translucent surfaces: headers that stay put need body and blur */
    :host(:is([fbstyle="aurora"], [fbstyle="night"]))
      :is(
        .header-row,
        .allday-row,
        .axis,
        .axis-spacer,
        .corner,
        .tlhead,
        .tlperson,
        .tlcorner,
        .wday,
        .wphead,
        .monthhead,
        .agenda-date
      ) {
      background: color-mix(in srgb, var(--primary-background-color) 88%, transparent);
      -webkit-backdrop-filter: blur(14px);
      backdrop-filter: blur(14px);
    }

    /* High contrast: no tint, a full outline in the person's colour */
    :host([fbstyle="contrast"]) {
      --fb-fill: 0%;
      --fb-fill-chip: 0%;
      --fb-radius: 4px;
      --fb-radius-sm: 4px;
      --fb-event-size: 13px;
      --fb-time-size: 11px;
      --fb-past-opacity: 0.7;
      --fb-hourline: var(--primary-text-color, #212121);
      --fb-soft-text: var(--primary-text-color, #212121);
    }
    :host([fbstyle="contrast"]) .event,
    :host([fbstyle="contrast"]) .tlbar {
      outline: 2px solid var(--pc, currentColor);
      outline-offset: -2px;
      font-weight: 600;
    }
    :host([fbstyle="contrast"]) .nowline {
      border-top-width: 3px;
    }

    /* simple: big type and big targets for grandparents and kids */
    :host([simple]) {
      --fb-title-size: 22px;
      --fb-name-size: 17px;
      --fb-event-size: 16px;
      --fb-time-size: 13px;
      --fb-chip-size: 15px;
      --fb-avatar-size: 48px;
      --fb-event-pad: 8px 10px;
      --fb-head-pad: 10px 6px;
    }
    :host([simple]) .taskbox.check {
      width: 26px;
      height: 26px;
      line-height: 23px;
      font-size: 15px;
    }
    :host([simple]) .titem,
    :host([simple]) .listitem {
      font-size: 17px;
    }
    :host([simple]) .switch button {
      font-size: 17px;
      padding: 10px 18px;
    }

    /* one-switch compact density */
    :host([compact]) {
      --fb-title-size: 14px;
      --fb-name-size: 11.5px;
      --fb-event-size: 10.5px;
      --fb-time-size: 9px;
      --fb-chip-size: 9.5px;
      --fb-avatar-size: 26px;
      --fb-event-pad: 2px 5px;
      --fb-head-pad: 5px 4px;
      --fb-axis-width: 44px;
    }
    :host([compact]) .top,
    :host([compact]) .dayhead,
    :host([compact]) .weekhead {
      padding: 6px 10px;
    }
    :host([compact]) .tabs {
      margin: 4px 10px 0;
    }
    :host([compact]) .focus {
      padding: 5px 10px;
    }
    :host([compact]) .fchip {
      padding: 4px 8px;
    }
    /* "now / next" glance bar */
    .alerts {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      padding: 0 12px 6px;
    }
    .alert {
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 4px 9px;
      border-radius: 999px;
      font-size: var(--fb-chip-size, 10.5px);
      line-height: 1.3;
      border: 1px solid var(--divider-color);
      background: var(--secondary-background-color);
      color: var(--primary-text-color);
    }
    .alert.a-conflict {
      border-color: color-mix(in srgb, var(--error-color, #db4437) 55%, transparent);
      background: color-mix(in srgb, var(--error-color, #db4437) 12%, transparent);
    }
    .alert.a-late {
      border-color: color-mix(in srgb, var(--error-color, #db4437) 70%, transparent);
      background: color-mix(in srgb, var(--error-color, #db4437) 18%, transparent);
      font-weight: 600;
    }
    .alert.a-ride {
      border-color: color-mix(in srgb, var(--warning-color, #ffa600) 60%, transparent);
      background: color-mix(in srgb, var(--warning-color, #ffa600) 16%, transparent);
    }
    .eride {
      margin-left: 6px;
      font-weight: 600;
      white-space: nowrap;
    }
    .eride.none {
      color: var(--error-color, #db4437);
    }
    /* ---- companion app ---- */
    /* the day header cell takes the column width; the head inside fills it */
    .pcell {
      position: relative;
      display: flex;
      flex: 1 1 0;
      min-width: var(--fb-col-min, 120px);
    }
    .pcell:has(> .phead.off) {
      flex: 0 0 48px;
      min-width: 48px;
    }
    .pcell > .phead {
      flex: 1;
      min-width: 0;
    }
    .pcell > .pingbtn {
      position: absolute;
      top: 6px;
      right: 6px;
    }
    .pingbtn {
      border: none;
      background: color-mix(in srgb, var(--fb-accent, #03a9f4) 14%, transparent);
      border-radius: 999px;
      padding: 2px 7px;
      margin-left: 4px;
      font-size: 13px;
      cursor: pointer;
      line-height: 1.4;
    }
    .backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.35);
      z-index: 20;
    }
    .pingmenu {
      position: fixed;
      left: 50%;
      top: 50%;
      transform: translate(-50%, -50%);
      z-index: 21;
      display: flex;
      flex-direction: column;
      gap: 8px;
      min-width: 260px;
      max-width: calc(100vw - 32px);
      padding: 16px;
      border-radius: 16px;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
    }
    .pinghead {
      display: flex;
      align-items: center;
      gap: 10px;
      font-weight: 700;
      margin-bottom: 4px;
    }
    .pingtopic,
    .pingcancel {
      text-align: left;
      border: 1px solid var(--divider-color);
      background: var(--secondary-background-color);
      color: var(--primary-text-color);
      border-radius: 12px;
      padding: 12px 14px;
      font: inherit;
      font-size: 15px;
      cursor: pointer;
    }
    button.famchip.meal {
      font-family: inherit;
      cursor: pointer;
    }
    button.famchip.meal:hover,
    button.famchip.meal:focus-visible {
      border-style: solid;
    }
    .impmenu {
      width: min(520px, calc(100vw - 32px));
      max-height: calc(100vh - 48px);
      overflow: auto;
    }
    .imptext {
      font: inherit;
      font-size: 14px;
      padding: 8px 10px;
      border-radius: 8px;
      border: 1px solid var(--divider-color);
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
      resize: vertical;
    }
    .impfile {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
      font-size: 14px;
    }
    .impfile input {
      font: inherit;
      font-size: 13px;
      max-width: 100%;
    }
    .impfile small {
      color: var(--secondary-text-color);
    }
    .imperr {
      color: var(--error-color, #db4437);
      font-size: 13px;
    }
    .impgo {
      text-align: center;
      font-weight: 600;
    }
    .impgo:disabled {
      opacity: 0.6;
      cursor: default;
    }
    .impfound {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .improw {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr) auto;
      gap: 8px;
      align-items: center;
      padding: 6px 8px;
      border-radius: 8px;
      background: var(--secondary-background-color);
    }
    .improw input {
      width: 20px;
      height: 20px;
    }
    .impwhat {
      display: flex;
      flex-direction: column;
      font-size: 14px;
      font-weight: 600;
      min-width: 0;
    }
    .impwhat small {
      font-weight: 400;
      color: var(--secondary-text-color);
    }
    .improw select {
      font: inherit;
      font-size: 13px;
      padding: 4px;
      border-radius: 6px;
      border: 1px solid var(--divider-color);
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
    }
    .mealmenu {
      max-width: min(440px, calc(100vw - 32px));
    }
    .mealday,
    .meallabel {
      font-size: 13px;
      color: var(--secondary-text-color);
    }
    .meallabel {
      font-weight: 600;
      margin-top: 4px;
    }
    .mealtext {
      font-size: 14px;
      white-space: pre-line;
    }
    .mealing {
      margin: 0;
      padding-left: 20px;
      font-size: 14px;
      max-height: 40vh;
      overflow: auto;
    }
    .mealing li.have {
      color: var(--secondary-text-color);
    }
    .mealshop:disabled {
      opacity: 0.6;
      cursor: default;
    }
    .pingnote {
      font-size: 13px;
      padding: 8px 10px;
      border-radius: 10px;
      background: var(--secondary-background-color);
    }
    .pingtopic small {
      color: var(--secondary-text-color);
    }
    .pingcancel {
      text-align: center;
      background: transparent;
    }
    .toast {
      position: fixed;
      left: 50%;
      bottom: 24px;
      transform: translateX(-50%);
      z-index: 22;
      background: #222;
      color: #fff;
      padding: 10px 16px;
      border-radius: 999px;
      font-size: 14px;
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
    }
    .wallmsg {
      display: flex;
      align-items: center;
      gap: 10px;
      margin: 8px 16px;
      padding: 10px 12px;
      border-radius: 14px;
      background: color-mix(
        in srgb,
        var(--fb-accent, #03a9f4) 14%,
        var(--card-background-color, #fff)
      );
      border: 1px solid color-mix(in srgb, var(--fb-accent, #03a9f4) 40%, transparent);
      font-size: 16px;
    }
    .wallmsg .walltext {
      flex: 1;
      min-width: 0;
    }
    .wallmsg small {
      color: var(--fb-soft-text); /* the theme grey falls short on the tint */
      margin-left: 6px;
      font-size: 12px;
    }
    .wallicon {
      font-size: 22px;
    }
    .wallclose {
      border: none;
      background: transparent;
      color: var(--secondary-text-color);
      font-size: 16px;
      cursor: pointer;
      padding: 4px 8px;
    }
    .wallmsg.onsaver {
      position: absolute;
      left: 24px;
      right: 24px;
      top: 20px;
      margin: 0;
      font-size: 22px;
      background: rgba(0, 0, 0, 0.55);
      border-color: rgba(255, 255, 255, 0.25);
      color: #fff;
      z-index: 1;
    }
    .wallmsg.onsaver small {
      color: #ddd;
    }
    .pinboard {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      padding: 8px 16px 4px;
      align-items: flex-start;
    }
    .pinlist {
      display: contents;
    }
    .pin {
      position: relative;
      display: flex;
      align-items: flex-start;
      gap: 6px;
      max-width: 220px;
      padding: 10px 10px 10px 12px;
      background: var(--pin);
      color: #1f2937;
      border-radius: 4px;
      box-shadow: 0 3px 8px rgba(0, 0, 0, 0.15);
      transform: rotate(var(--tilt));
      font-size: 14px;
      line-height: 1.35;
    }
    .pintext {
      flex: 1;
      overflow-wrap: anywhere;
    }
    .pindone {
      border: none;
      background: rgba(0, 0, 0, 0.08);
      color: #1f2937;
      border-radius: 999px;
      width: 24px;
      height: 24px;
      flex: none;
      cursor: pointer;
    }
    .pinadd {
      border: 1.5px dashed var(--divider-color);
      background: transparent;
      color: var(--secondary-text-color);
      border-radius: 8px;
      padding: 10px 12px;
      font: inherit;
      font-size: 13px;
      cursor: pointer;
    }
    .pinform {
      display: flex;
      gap: 6px;
    }
    .pininput {
      font: inherit;
      padding: 8px 10px;
      border-radius: 8px;
      border: 1px solid var(--divider-color);
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
      min-width: 180px;
    }
    .pinsave {
      border: none;
      border-radius: 8px;
      padding: 8px 12px;
      background: var(--primary-color);
      color: var(--text-primary-color, #fff);
      font: inherit;
      cursor: pointer;
    }
    .tlpresence {
      position: absolute;
      left: 0;
      right: 0;
      bottom: 1px;
      height: 5px;
      pointer-events: none;
    }
    .tlpresence span {
      position: absolute;
      top: 0;
      bottom: 0;
      border-radius: 2px;
      opacity: 0.85;
    }
    .nlate {
      font-size: 14px;
      font-weight: 700;
      color: var(--error-color, #db4437);
    }
    .alert.a-gap {
      border-color: color-mix(in srgb, var(--warning-color, #ffa600) 60%, transparent);
      background: color-mix(in srgb, var(--warning-color, #ffa600) 14%, transparent);
    }
    .alert small {
      opacity: 0.7;
      margin-left: 3px;
    }
    .focus {
      display: flex;
      gap: 8px;
      overflow-x: auto;
      padding: 8px 16px;
      border-bottom: 1px solid var(--divider-color);
      scrollbar-width: thin;
    }
    .fchip {
      display: flex;
      align-items: center;
      gap: 8px;
      flex: 1 1 0;
      min-width: 160px;
      background: var(--secondary-background-color);
      border-radius: 12px;
      padding: 6px 10px;
    }
    .fchip .avatar {
      flex: 0 0 auto;
    }
    .fbody {
      display: flex;
      flex-direction: column;
      min-width: 0;
      line-height: 1.25;
    }
    .fname {
      font-size: 11px;
      color: var(--secondary-text-color);
      font-weight: 600;
    }
    /* block, not flex: on a flex container text-overflow has no effect and a
       chip too narrow for its text would be cut mid-character */
    .fnow,
    .fnext,
    .ffree {
      font-size: 12.5px;
      font-weight: 600;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .fnow small,
    .fnext small {
      margin-left: 3px;
    }
    .ffree {
      color: var(--secondary-text-color);
      font-weight: 500;
    }
    .fnow small,
    .fnext small {
      color: var(--secondary-text-color);
      font-weight: 500;
      font-variant-numeric: tabular-nums;
    }
    .fdot {
      display: inline-block;
      vertical-align: middle;
      width: 8px;
      height: 8px;
      margin-right: 4px;
      border-radius: 50%;
      flex: 0 0 8px;
      animation: fb-pulse 2s ease-out infinite;
    }
    .title {
      font-weight: 600;
      font-size: var(--fb-title-size);
    }
    .titlewrap {
      display: flex;
      align-items: center;
      gap: 6px;
      min-width: 0;
    }
    .searchbtn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 32px;
      height: 32px;
      border: none;
      border-radius: 50%;
      background: transparent;
      color: var(--secondary-text-color);
      cursor: pointer;
      flex: none;
    }
    .searchbtn:hover,
    .searchbtn.active {
      background: var(--secondary-background-color);
      color: var(--primary-text-color);
    }
    .searchbar {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px 16px;
      border-bottom: 1px solid var(--divider-color);
    }
    .searchbar input {
      flex: 1 1 auto;
      min-width: 0;
      font: inherit;
      font-size: 14px;
      padding: 7px 12px;
      border-radius: 999px;
      border: 1px solid var(--divider-color);
      background: var(--secondary-background-color);
      color: var(--primary-text-color);
    }
    .searchbar input::-webkit-search-cancel-button {
      display: none; /* the bar has its own close button */
    }
    .searchcount {
      flex: none;
      font-size: 12px;
      color: var(--fb-small-text);
      white-space: nowrap;
    }
    .quickpreview {
      white-space: normal;
      max-width: 45%;
      text-align: right;
    }
    .searchclose {
      flex: none;
      width: 32px;
      height: 32px;
      border: none;
      border-radius: 50%;
      background: transparent;
      color: var(--secondary-text-color);
      font-size: 20px;
      line-height: 1;
      cursor: pointer;
    }

    .switch,
    .tabs {
      display: inline-flex;
      gap: 2px;
      background: var(--secondary-background-color);
      border-radius: 9px;
      padding: 2px;
    }
    /* with many views the toggle may not fit a phone: scroll it, never the card */
    .switch {
      max-width: 100%;
      overflow-x: auto;
      scrollbar-width: none;
    }
    .switch::-webkit-scrollbar {
      display: none;
    }
    /* more tabs to the side: a soft edge says "swipe" */
    .switch.fade-r {
      mask-image: linear-gradient(to right, #000 calc(100% - 28px), transparent);
    }
    .switch.fade-l {
      mask-image: linear-gradient(to left, #000 calc(100% - 28px), transparent);
    }
    .switch.fade-l.fade-r {
      mask-image: linear-gradient(
        to right,
        transparent,
        #000 28px,
        #000 calc(100% - 28px),
        transparent
      );
    }
    .switch button {
      flex: none;
    }
    .switch button,
    .tabs button {
      border: none;
      cursor: pointer;
      background: transparent;
      color: var(--secondary-text-color);
      padding: 5px 12px;
      border-radius: 999px;
      font: inherit;
      font-size: 13px;
      transition:
        background 0.12s ease,
        color 0.12s ease;
    }
    .switch button:hover:not(.on),
    .tabs button:hover:not(.on) {
      background: var(--secondary-background-color);
      color: var(--primary-text-color);
    }
    .switch button.on,
    .tabs button.on {
      background: var(--primary-color);
      color: var(--text-primary-color, #fff);
      font-weight: 600;
      box-shadow: 0 1px 4px color-mix(in srgb, var(--primary-color) 45%, transparent);
    }
    .tabs button.today:not(.on) {
      box-shadow: inset 0 -2px 0 var(--fb-accent);
    }
    .tabs {
      margin: 8px 16px 0;
      flex-wrap: wrap;
    }
    .dayhead,
    .weekhead {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 10px 16px;
      border-bottom: 1px solid var(--divider-color);
      flex-wrap: wrap;
    }
    /* Wrapper only exists for the slim header; normally it must not affect
       layout at all, which is what display: contents buys us. */
    .pmeta {
      display: contents;
    }
    :host([slim]) .pmeta {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      min-width: 0;
    }
    :host([slim]) .phead {
      flex-direction: row;
      align-items: center;
      justify-content: center;
      gap: 7px;
      padding: 5px 6px;
    }
    :host([slim]) .pname,
    :host([slim]) .pstatus {
      text-align: left;
    }
    :host([slim]) .dayhead,
    :host([slim]) .weekhead {
      padding: 5px 12px;
    }
    :host([slim]) .tabs {
      margin: 0;
    }
    .dayname {
      font-weight: 700;
      font-size: 15.5px;
      display: inline-flex;
      align-items: center;
    }
    .weeknav {
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }
    .nav,
    .nav-now {
      border: none;
      background: var(--secondary-background-color);
      color: var(--primary-text-color);
      border-radius: 7px;
      cursor: pointer;
      font: inherit;
      font-size: 13px;
      padding: 5px 10px;
    }
    .nav {
      font-size: 16px;
      line-height: 1;
      padding: 4px 9px;
    }
    .nav-now {
      font-weight: 600;
      font-variant-numeric: tabular-nums;
    }
    .banner {
      margin: 8px 16px 0;
      padding: 8px 12px;
      border-radius: 8px;
      font-size: 12.5px;
      color: var(--text-primary-color, #fff);
      background: var(--error-color, #ff5252);
    }
    .spinner {
      display: inline-block;
      width: 12px;
      height: 12px;
      margin-left: 8px;
      vertical-align: middle;
      border: 2px solid var(--divider-color);
      border-top-color: var(--primary-color);
      border-radius: 50%;
      animation: fb-spin 0.7s linear infinite;
    }
    @keyframes fb-spin {
      to {
        transform: rotate(360deg);
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .spinner {
        animation-duration: 2s;
      }
    }
    .empty {
      position: absolute;
      top: 0;
      left: var(--fb-axis-width, 56px);
      right: 0;
      bottom: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--secondary-text-color);
      font-size: 13px;
      pointer-events: none;
    }
    .board {
      max-height: var(--fb-board-max-height, 58vh);
      overflow: auto;
      margin-top: 8px;
    }
    /* keep header, all-day and body columns pixel-aligned: borders must not
       change box width, or the vertical dividers break between the rows. */
    .axis-spacer,
    .phead,
    .axis,
    .col,
    .allday-cell,
    .allday-label {
      box-sizing: border-box;
    }
    .header-row {
      display: flex;
      position: sticky;
      top: 0;
      z-index: 5;
      background: var(--card-background-color, var(--ha-card-background));
      border-bottom: 1px solid var(--divider-color);
    }
    .axis-spacer {
      width: var(--fb-axis-width, 56px);
      flex: 0 0 var(--fb-axis-width, 56px);
      position: sticky;
      left: 0;
      background: inherit;
    }
    .phead {
      flex: 1 1 0;
      min-width: var(--fb-col-min, 120px);
      padding: var(--fb-head-pad, 10px 6px);
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
      border-left: 1px solid var(--divider-color);
      position: relative;
    }
    .taskchip {
      display: flex;
      align-items: center;
      gap: 5px;
      margin-bottom: 3px;
      padding: 2px 6px;
      border-radius: var(--fb-radius-sm, 5px);
      font-size: var(--fb-chip-size, 10.5px);
      line-height: 1.35;
      cursor: pointer;
      border: 1px dashed var(--divider-color);
      color: var(--primary-text-color);
      background: var(--secondary-background-color);
    }
    .taskchip.overdue {
      border-style: solid;
      border-color: color-mix(in srgb, var(--warning-color, #ffa600) 65%, transparent);
      background: color-mix(in srgb, var(--warning-color, #ffa600) 14%, transparent);
    }
    .taskchip .taskbox {
      flex: 0 0 auto;
      width: 12px;
      height: 12px;
      border-radius: 3px;
      border: 1px solid var(--divider-color);
      font-size: 9px;
      line-height: 11px;
      text-align: center;
      opacity: 0.75;
    }
    .taskchip.overdue .taskbox {
      border-color: var(--warning-color, #ffa600);
      color: var(--warning-color, #ffa600);
      font-weight: 700;
      opacity: 1;
    }
    .taskchip .tasktime {
      flex: 0 0 auto;
      margin-left: auto;
      opacity: 0.7;
      font-variant-numeric: tabular-nums;
    }
    .taskchip .tasktext {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    /* task_check: a real box to tap, big enough for a finger on the wall */
    .taskchip.checkable {
      cursor: default;
      padding: 0 6px 0 0;
    }
    .taskopen {
      all: unset;
      display: flex;
      align-items: center;
      gap: 5px;
      flex: 1 1 auto;
      min-width: 0;
      min-height: 26px;
      cursor: pointer;
    }
    .taskopen:focus-visible,
    .taskbox.check:focus-visible,
    .toastbtn:focus-visible {
      outline: 2px solid var(--fb-accent, var(--primary-color));
      outline-offset: 1px;
    }
    .taskbox.check {
      all: unset;
      box-sizing: border-box;
      flex: 0 0 auto;
      width: 18px;
      height: 18px;
      margin: 4px 2px 4px 5px;
      border-radius: 4px;
      border: 1.5px solid currentColor;
      font-size: 11px;
      font-weight: 700;
      line-height: 15px;
      text-align: center;
      cursor: pointer;
      opacity: 0.8;
      background: var(--card-background-color, #fff);
    }
    .taskbox.check:hover {
      opacity: 1;
      background: color-mix(in srgb, currentColor 12%, transparent);
    }
    .taskchip.overdue .taskbox.check,
    .agenda-row.overdue .taskbox.check {
      border-color: var(--warning-color, #ffa600);
      color: var(--warning-color, #ffa600);
      opacity: 1;
    }
    .agenda-row.checkable .agenda-title {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .agenda-row.checkable .taskbox.check {
      margin: 0;
      width: 22px;
      height: 22px;
      line-height: 19px;
    }
    .agenda-row.checkable .taskopen {
      display: inline;
      min-height: 0;
    }
    .tasksview {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 12px;
      padding: 12px;
    }
    .tasksview.empty {
      display: block;
      color: var(--fb-small-text, var(--secondary-text-color));
      text-align: center;
      padding: 32px 16px;
    }
    .tcol {
      display: flex;
      flex-direction: column;
      gap: 6px;
      min-width: 0;
      padding: 10px;
      border-radius: var(--fb-radius, 10px);
      border-top: 4px solid var(--pc);
      background: var(--secondary-background-color);
    }
    .thead {
      display: flex;
      align-items: center;
      gap: 8px;
      font-weight: 600;
    }
    .tname {
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .tcount {
      margin-left: auto;
      font-size: 12px;
      font-weight: 500;
      color: var(--fb-small-text, var(--secondary-text-color));
      white-space: nowrap;
    }
    .tgroup {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .tglabel {
      font-size: 12px;
      font-weight: 600;
      color: var(--fb-small-text, var(--secondary-text-color));
      margin-top: 4px;
    }
    .tgroup.late .tglabel {
      color: var(--primary-text-color);
    }
    .titem {
      display: flex;
      align-items: center;
      gap: 4px;
      padding-right: 8px;
      border-radius: var(--fb-radius-sm, 6px);
      background: var(--card-background-color, #fff);
      font-size: 14px;
      color: var(--pc);
    }
    .titem.overdue {
      box-shadow: inset 0 0 0 1px var(--warning-color, #ffa600);
    }
    .titem .taskopen {
      color: var(--primary-text-color);
      min-height: 36px;
    }
    .titem .tasktext {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      min-width: 0;
    }
    .titem .tasktime {
      margin-left: auto;
      font-size: 12px;
      color: var(--fb-small-text, var(--secondary-text-color));
      white-space: nowrap;
    }
    .titem .taskbox.check {
      width: 22px;
      height: 22px;
      line-height: 19px;
      margin: 6px 4px 6px 8px;
    }
    .tdone {
      font-size: 13px;
      color: var(--fb-small-text, var(--secondary-text-color));
      padding: 6px 0;
    }
    .lists {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
      gap: 10px;
      padding: 10px 12px 12px;
      border-top: 1px solid var(--divider-color);
    }
    .list {
      border: 1px solid var(--divider-color);
      border-radius: var(--fb-radius, 10px);
      padding: 8px 10px;
      display: flex;
      flex-direction: column;
      gap: 4px;
      min-width: 0;
    }
    .listhead {
      display: flex;
      align-items: baseline;
      gap: 6px;
      font-weight: 600;
      font-size: 14px;
    }
    .listcount {
      margin-left: auto;
      font-weight: 500;
      font-size: 12px;
      color: var(--secondary-text-color);
    }
    .listitem {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 14px;
      min-height: 28px;
    }
    .listitem .taskbox.check {
      margin: 0;
      width: 20px;
      height: 20px;
      line-height: 17px;
    }
    .listtext {
      min-width: 0;
      overflow-wrap: anywhere;
    }
    .listform input {
      width: 100%;
      box-sizing: border-box;
      font: inherit;
      font-size: 13px;
      padding: 5px 8px;
      border-radius: var(--fb-radius-sm, 5px);
      border: 1px dashed var(--divider-color);
      background: transparent;
      color: var(--primary-text-color);
    }
    .taskadd {
      all: unset;
      box-sizing: border-box;
      display: block;
      width: 100%;
      margin-bottom: 3px;
      padding: 3px 8px;
      border-radius: var(--fb-radius-sm, 5px);
      border: 1px dashed var(--divider-color);
      font-size: var(--fb-chip-size, 10.5px);
      color: var(--secondary-text-color);
      cursor: pointer;
    }
    .taskadd:hover,
    .taskadd:focus-visible {
      color: var(--primary-text-color);
      border-color: var(--secondary-text-color);
    }
    .taskform {
      display: flex;
      gap: 4px;
      margin-bottom: 3px;
    }
    .taskform input {
      flex: 1 1 auto;
      min-width: 0;
      font: inherit;
      font-size: 13px;
      padding: 4px 6px;
      border-radius: var(--fb-radius-sm, 5px);
      border: 1px solid var(--divider-color);
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
    }
    .taskform button {
      border: none;
      border-radius: var(--fb-radius-sm, 5px);
      padding: 4px 8px;
      background: var(--primary-color);
      color: var(--text-primary-color, #fff);
      font: inherit;
      font-size: 12px;
      cursor: pointer;
    }
    .overdue-pill {
      flex: 0 0 auto;
      padding: 2px 10px;
      border-radius: 999px;
      font-size: 12.5px;
      font-weight: 600;
      white-space: nowrap;
      color: var(--primary-text-color);
      background: color-mix(in srgb, var(--warning-color, #ffa600) 22%, transparent);
      border: 1px solid color-mix(in srgb, var(--warning-color, #ffa600) 60%, transparent);
    }
    .toastbtn {
      all: unset;
      margin-left: 12px;
      font-weight: 700;
      text-decoration: underline;
      cursor: pointer;
    }
    /* Sticks right below the person header: the board scrolls to the current
       time on load, and an all-day row inside the scroller would be gone
       before anyone saw it. The offset is the measured header height. */
    .allday-row {
      display: flex;
      position: sticky;
      top: var(--fb-head-h, 0px);
      z-index: 4;
      border-bottom: 1px solid var(--divider-color);
      background: var(--card-background-color, var(--ha-card-background));
    }
    .allday-label {
      font-size: 10px;
      color: var(--secondary-text-color);
      display: flex;
      align-items: center;
      justify-content: flex-end;
      padding-right: 8px;
    }
    .allday-cell {
      flex: 1 1 0;
      min-width: var(--fb-col-min, 120px);
      border-left: 1px solid var(--divider-color);
      padding: 4px;
      display: flex;
      flex-direction: column;
      gap: 3px;
    }
    .adchip {
      border-radius: var(--fb-radius-sm);
      padding: 2px 6px;
      font-size: var(--fb-chip-size);
      font-weight: 600;
      cursor: pointer;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .avatar {
      width: var(--fb-avatar-size);
      height: var(--fb-avatar-size);
      border-radius: 50%;
      background-size: cover;
      background-position: center;
    }
    .avatar.initials {
      display: flex;
      align-items: center;
      justify-content: center;
      color: #11181f;
      font-weight: 700;
      font-size: 13px;
    }
    .pname {
      font-weight: 600;
      font-size: var(--fb-name-size);
    }
    .pstatus {
      font-size: 10.5px;
      color: var(--secondary-text-color);
    }
    .body {
      display: flex;
      position: relative;
    }
    .axis {
      width: var(--fb-axis-width, 56px);
      flex: 0 0 var(--fb-axis-width, 56px);
      position: sticky;
      left: 0;
      background: var(--card-background-color, var(--ha-card-background));
      z-index: 4;
      border-right: 1px solid var(--divider-color);
    }
    .hour {
      position: absolute;
      right: 8px;
      transform: translateY(-50%);
      font-size: 11px;
      color: var(--secondary-text-color);
      font-variant-numeric: tabular-nums;
    }
    /* first hour label would be clipped by the header above */
    .hour:first-child {
      transform: none;
      margin-top: 1px;
    }
    .col {
      flex: 1 1 0;
      min-width: var(--fb-col-min, 120px);
      position: relative;
      border-left: 1px solid var(--divider-color);
    }
    .col.creatable {
      cursor: copy;
    }
    .event {
      position: absolute;
      border-radius: var(--fb-radius);
      padding: var(--fb-event-pad, 4px 7px);
      overflow: hidden;
      display: flex;
      flex-direction: column;
      gap: 2px;
      box-sizing: border-box;
      cursor: pointer;
      z-index: 2;
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);
      transition:
        box-shadow 0.12s ease,
        transform 0.12s ease;
    }
    .event:hover {
      box-shadow: 0 3px 10px rgba(0, 0, 0, 0.18);
      transform: translateY(-1px);
      z-index: 4;
    }
    /* long "background" events (OGS, Freispiel …): faint full-width band behind
       the normal event blocks so short lessons keep the full column width. */
    .band {
      position: absolute;
      left: 2px;
      right: 2px;
      border-radius: var(--fb-radius);
      padding: 3px 7px;
      overflow: hidden;
      box-sizing: border-box;
      cursor: pointer;
      z-index: 1;
      display: flex;
      justify-content: flex-end; /* keep label clear of left-aligned event blocks */
      align-items: flex-start;
    }
    .band .etitle {
      max-width: 90%;
      font-weight: 600;
      font-size: 10px;
      color: var(--primary-text-color);
      border-radius: 999px;
      padding: 1px 8px;
    }
    .cicon {
      --mdc-icon-size: 13px;
      width: 13px;
      height: 13px;
      vertical-align: -2px;
      margin-right: 3px;
      opacity: 0.85;
    }
    .event.draggable {
      touch-action: none;
      cursor: grab;
    }
    .event.dragging {
      cursor: grabbing;
      z-index: 20;
      box-shadow: 0 6px 18px rgba(0, 0, 0, 0.28);
      opacity: 0.94;
      transition: none;
    }
    /* resize grabber at the bottom edge */
    .rz {
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      height: 9px;
      cursor: ns-resize;
      touch-action: none;
    }
    .rz::after {
      content: "";
      position: absolute;
      left: 50%;
      bottom: 2px;
      width: 20px;
      height: 3px;
      transform: translateX(-50%);
      border-radius: 2px;
      background: currentColor;
      opacity: 0;
      transition: opacity 0.12s ease;
    }
    .event.draggable:hover .rz::after {
      opacity: 0.4;
    }
    .event.tentative {
      opacity: 0.72;
      border-style: dashed;
      background-image: repeating-linear-gradient(
        135deg,
        transparent 0 6px,
        rgba(255, 255, 255, 0.06) 6px 12px
      );
    }
    .event.overflow {
      background: var(--secondary-background-color);
      border: 1px dashed var(--divider-color);
      align-items: center;
      justify-content: center;
      color: var(--secondary-text-color);
      z-index: 6;
    }
    .event.overflow .etitle {
      font-weight: 700;
    }
    /* very short events (breaks etc.): thin single-line strip drawn on top so
       neighbours' min-height can't cover them */
    .event.slim {
      z-index: 3;
      flex-direction: row;
      align-items: center;
      gap: 4px;
      padding: 0 5px;
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
    }
    .event.slim .etitle {
      font-size: calc(var(--fb-event-size) - 1.5px);
      font-weight: 600;
    }
    .event.slim .etime,
    .event.slim .eprog {
      display: none;
    }
    .phead {
      cursor: pointer;
    }
    .phead.off,
    .col.off,
    .allday-cell.off {
      flex: 0 0 48px;
      min-width: 48px;
    }
    .phead.off .avatar,
    .wphead.off .avatar,
    .tlrow.off .avatar {
      opacity: 0.35;
      filter: grayscale(0.8);
    }
    .wphead {
      cursor: pointer;
    }
    .wphead.off span {
      opacity: 0.4;
    }
    .tlperson {
      cursor: pointer;
    }
    .tlrow.off .pname,
    .tlrow.off .pstatus {
      opacity: 0.4;
    }
    .pbadges {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 3px;
      margin-top: 2px;
    }
    .pbadge {
      display: inline-flex;
      align-items: center;
      gap: 2px;
      font-size: 10px;
      font-weight: 600;
      color: var(--secondary-text-color);
      background: var(--secondary-background-color);
      border-radius: 999px;
      padding: 1px 7px;
      cursor: pointer;
      white-space: nowrap;
    }
    .pbadge ha-icon {
      --mdc-icon-size: 12px;
      width: 12px;
      height: 12px;
      display: inline-flex;
      align-items: center;
    }
    @media (pointer: coarse) {
      .switch button,
      .tabs button {
        padding: 8px 14px;
      }
      /* fingers: small boxes keep their look but take a bigger touch area */
      .taskbox.check,
      .pindone,
      .weeknav .nav,
      .pfchip,
      .pinfold {
        position: relative;
      }
      .taskbox.check::after,
      .pindone::after,
      .weeknav .nav::after {
        content: "";
        position: absolute;
        inset: -10px;
      }
      .weeknav .nav {
        min-width: 36px;
        min-height: 36px;
      }
      .pindone {
        width: 30px;
        height: 30px;
      }
      .listitem {
        min-height: 40px;
      }
    }
    /* new event: who else it goes to */
    .dlg-also {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 6px;
      margin: -2px 0 10px;
    }
    .dlg-also-l {
      font-size: 12.5px;
      color: var(--secondary-text-color);
      margin-right: 2px;
    }
    /* person filter: who this device shows */
    .pfilter {
      display: flex;
      gap: 6px;
      padding: 6px 16px 2px;
      overflow-x: auto;
      scrollbar-width: none;
    }
    .pfilter::-webkit-scrollbar {
      display: none;
    }
    .pfall,
    .pfchip {
      position: relative;
      flex: none;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      min-height: 36px;
      padding: 3px 12px 3px 4px;
      border-radius: 999px;
      border: 1.5px solid var(--divider-color);
      background: transparent;
      color: var(--primary-text-color);
      font: inherit;
      font-size: 13px;
      cursor: pointer;
    }
    .pfall {
      padding: 3px 14px;
    }
    .pfchip .avatar {
      width: 28px;
      height: 28px;
      font-size: 11px;
    }
    .pfall.on,
    .pfchip.on {
      border-color: var(--fb-accent, var(--primary-color));
      background: color-mix(in srgb, var(--fb-accent, var(--primary-color)) 14%, transparent);
      font-weight: 600;
    }
    /* phones: avatars alone, so everyone fits in one row */
    @media (max-width: 600px) {
      .pfchip {
        padding: 3px;
      }
      /* the name stays for screen readers, only the eye skips it */
      .pfchip .pfname {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip-path: inset(50%);
        white-space: nowrap;
      }
    }
    .pinboard.folded {
      padding-top: 4px;
      padding-bottom: 4px;
    }
    .pinfold {
      border: 1.5px solid var(--divider-color);
      background: transparent;
      color: var(--primary-text-color);
      border-radius: 999px;
      min-height: 36px;
      padding: 4px 14px;
      font: inherit;
      font-size: 13px;
      cursor: pointer;
    }
    /* phones: tighter columns, smaller chrome, everything still scrollable */
    @media (max-width: 600px) {
      .focus {
        flex-wrap: wrap;
        overflow-x: visible;
      }
      .fchip {
        min-width: 140px;
      }
      :host {
        --fb-col-min: 96px;
        --fb-avatar-size: 28px;
        --fb-axis-width: 42px;
        --fb-title-size: 14px;
        --fb-name-size: 11.5px;
        --fb-event-size: 10.5px;
        --fb-chip-size: 10px;
      }
      .top {
        flex-wrap: wrap;
        gap: 6px;
      }
      .switch button {
        padding: 5px 9px;
      }
      .phead {
        padding: 6px 4px;
        gap: 2px;
      }
      .hour {
        font-size: 9.5px;
        right: 4px;
      }
      .weeknav {
        gap: 4px;
      }
      .band .etitle {
        font-size: 9px;
        padding: 1px 6px;
      }
      .pbadge {
        font-size: 9px;
        padding: 1px 5px;
      }
    }
    .wchip,
    .adchip,
    .mchip {
      transition: box-shadow 0.12s ease;
    }
    .wchip:hover,
    .adchip:hover,
    .mchip:hover {
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.15);
    }
    .agenda-row {
      transition: background 0.12s ease;
    }
    .agenda-row.task .agenda-title {
      font-weight: 600;
    }
    .agenda-row.task.overdue .agenda-title {
      color: var(--warning-color, #ffa600);
    }
    .agenda-row:hover {
      background: var(--secondary-background-color);
    }
    .wchip.tentative,
    .mchip.tentative,
    .adchip.tentative {
      opacity: 0.72;
      border-style: dashed;
    }
    .agenda-row.tentative .agenda-bar {
      opacity: 0.55;
    }
    .agenda-row.tentative .agenda-title {
      font-style: italic;
    }
    .etitle {
      font-size: var(--fb-event-size);
      font-weight: 600;
      line-height: 1.3;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .etime {
      font-size: var(--fb-time-size);
      color: var(--fb-soft-text);
      font-variant-numeric: tabular-nums;
    }
    .nowline {
      position: absolute;
      left: var(--fb-axis-width, 56px);
      right: 0;
      border-top: 2px solid var(--fb-now-color);
      z-index: 7;
      pointer-events: none;
    }
    .nowline::after {
      content: "";
      position: absolute;
      left: -3px;
      top: -5px;
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--fb-now-color);
      animation: fb-pulse 2s ease-out infinite;
    }
    @keyframes fb-pulse {
      0%,
      100% {
        box-shadow: 0 0 0 0 color-mix(in srgb, var(--fb-now-color) 40%, transparent);
      }
      50% {
        box-shadow: 0 0 0 7px transparent;
      }
    }
    @keyframes fb-fade {
      from {
        opacity: 0;
        transform: translateY(4px);
      }
      to {
        opacity: 1;
        transform: none;
      }
    }
    .board,
    .weekwrap,
    .agenda,
    .monthgrid {
      animation: fb-fade 0.18s ease;
    }
    .board::-webkit-scrollbar,
    .weekwrap::-webkit-scrollbar,
    .agenda::-webkit-scrollbar {
      width: 8px;
      height: 8px;
    }
    .board::-webkit-scrollbar-thumb,
    .weekwrap::-webkit-scrollbar-thumb,
    .agenda::-webkit-scrollbar-thumb {
      background: var(--divider-color);
      border-radius: 8px;
    }
    @media (prefers-reduced-motion: reduce) {
      .board,
      .weekwrap,
      .agenda,
      .monthgrid,
      .nowline::after,
      .event {
        animation: none !important;
        transition: none !important;
      }
    }
    .nowline span {
      /* start at the axis' left edge, whatever its width; a long 12-hour label
         ("10:20 AM") may reach over the line, so it sits above the dot */
      position: absolute;
      left: calc(2px - var(--fb-axis-width, 56px));
      z-index: 1;
      white-space: nowrap;
      top: -8px;
      font-size: 10px;
      font-weight: 600;
      color: var(--text-primary-color, #fff);
      background: var(--fb-now-color);
      padding: 1px 5px;
      border-radius: 5px;
      font-variant-numeric: tabular-nums;
    }
    /* timeline (horizontal) */
    .tlwrap {
      overflow: auto;
      max-height: var(--fb-board-max-height, 58vh);
      margin-top: 8px;
      animation: fb-fade 0.18s ease;
    }
    .tlgrid {
      position: relative;
    }
    .tlhead {
      display: flex;
      position: sticky;
      top: 0;
      z-index: 5;
      background: var(--card-background-color, var(--ha-card-background));
      border-bottom: 1px solid var(--divider-color);
      height: 26px;
    }
    .tlcorner {
      width: var(--fb-tl-label, 150px);
      flex: 0 0 var(--fb-tl-label, 150px);
      position: sticky;
      left: 0;
      background: inherit;
      z-index: 2;
    }
    .tlhours {
      position: relative;
    }
    .tlhour {
      position: absolute;
      top: 5px;
      transform: translateX(-50%);
      font-size: 10.5px;
      color: var(--secondary-text-color);
      font-variant-numeric: tabular-nums;
    }
    /* the outer labels would be half cut off by the scroll box: pull the first
       one inside the grid and hang the last one to the left of its line */
    .tlhour:first-child {
      transform: none;
    }
    .tlhour:last-child {
      transform: translateX(-100%);
    }
    .tlrow {
      display: flex;
      border-bottom: 1px solid var(--divider-color);
    }
    .tlperson {
      width: var(--fb-tl-label, 150px);
      flex: 0 0 var(--fb-tl-label, 150px);
      position: sticky;
      left: 0;
      z-index: 4;
      background: var(--card-background-color, var(--ha-card-background));
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 6px 8px;
      box-sizing: border-box;
      border-right: 1px solid var(--divider-color);
    }
    .tlperson .pname {
      font-size: 12.5px;
    }
    .tlcanvas {
      position: relative;
      flex: 0 0 auto;
    }
    .tlcanvas.creatable {
      cursor: copy;
    }
    .tlbar {
      position: absolute;
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 0 7px;
      border-radius: var(--fb-radius);
      overflow: hidden;
      box-sizing: border-box;
      cursor: pointer;
      white-space: nowrap;
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);
      transition:
        box-shadow 0.12s ease,
        transform 0.12s ease;
    }
    .tlbar.draggable {
      cursor: grab;
      touch-action: pan-y;
    }
    .tlbar.dragging {
      cursor: grabbing;
      z-index: 20;
      box-shadow: 0 6px 18px rgba(0, 0, 0, 0.28);
      opacity: 0.94;
      transition: none;
    }
    /* resize grabber on the right edge (timeline runs horizontally) */
    .rzx {
      position: absolute;
      top: 0;
      bottom: 0;
      right: 0;
      width: 9px;
      cursor: ew-resize;
      touch-action: none;
    }
    .rzx::after {
      content: "";
      position: absolute;
      top: 50%;
      right: 3px;
      transform: translateY(-50%);
      height: 12px;
      width: 2px;
      border-radius: 1px;
      background: currentColor;
      opacity: 0;
      transition: opacity 0.12s ease;
    }
    .tlbar:hover .rzx::after {
      opacity: 0.45;
    }
    .tlbar:hover {
      box-shadow: 0 3px 10px rgba(0, 0, 0, 0.18);
      transform: translateY(-1px);
      z-index: 3;
    }
    .tlbar.tentative {
      opacity: 0.72;
      border-style: dashed;
    }
    .tlbar .etime {
      flex: 0 0 auto;
    }
    .tlnow {
      position: absolute;
      top: 0;
      bottom: 0;
      border-left: 2px solid var(--fb-now-color);
      z-index: 6;
      pointer-events: none;
    }
    .tlnow span {
      position: absolute;
      top: 2px;
      left: -1px;
      transform: translateX(-50%);
      white-space: nowrap; /* "10:20 AM" broke onto two lines */
      font-size: 10px;
      font-weight: 600;
      color: var(--text-primary-color, #fff);
      background: var(--fb-now-color);
      padding: 1px 5px;
      border-radius: 5px;
      font-variant-numeric: tabular-nums;
    }
    /* agenda */
    .agenda {
      max-height: var(--fb-agenda-max-height, 60vh);
      overflow: auto;
      padding: 4px 0 8px;
    }
    .agenda-empty {
      padding: 28px 16px;
      text-align: center;
      color: var(--secondary-text-color);
      font-size: 13px;
    }
    .agenda-day {
      padding: 0 12px;
    }
    .agenda-date {
      position: sticky;
      top: 0;
      z-index: 2;
      background: var(--card-background-color, var(--ha-card-background));
      font-weight: 600;
      font-size: 13px;
      padding: 8px 4px 4px;
      border-bottom: 1px solid var(--divider-color);
    }
    .agenda-date.today {
      color: color-mix(in srgb, var(--fb-accent) 60%, var(--primary-text-color));
    }
    .agenda-row {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 8px 4px;
      cursor: pointer;
      border-bottom: 1px solid var(--divider-color);
    }
    .agenda-row:hover {
      background: var(--secondary-background-color);
    }
    .agenda-time {
      flex: 0 0 auto;
      min-width: 92px;
      white-space: nowrap;
      font-size: 12px;
      color: var(--fb-small-text);
      font-variant-numeric: tabular-nums;
    }
    .agenda-bar {
      flex: 0 0 4px;
      align-self: stretch;
      border-radius: 2px;
    }
    .agenda-main {
      display: flex;
      flex-direction: column;
      min-width: 0;
    }
    .agenda-title {
      font-size: 13.5px;
      font-weight: 600;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .agenda-meta {
      font-size: 11px;
      color: var(--fb-small-text);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    /* month */
    .monthwrap {
      overflow: auto;
      max-height: var(--fb-month-max-height, 62vh);
      padding: 0 8px 8px;
    }
    .monthhead {
      display: grid;
      grid-template-columns: repeat(7, 1fr);
      position: sticky;
      top: 0;
      z-index: 2;
      background: var(--card-background-color, var(--ha-card-background));
    }
    .mhcell {
      text-align: center;
      font-size: 11px;
      font-weight: 600;
      color: var(--secondary-text-color);
      padding: 6px 0;
      border-bottom: 1px solid var(--divider-color);
    }
    .monthgrid {
      display: grid;
      grid-template-columns: repeat(7, 1fr);
      grid-auto-rows: minmax(64px, 1fr);
    }
    .mcell {
      border-right: 1px solid var(--divider-color);
      border-bottom: 1px solid var(--divider-color);
      padding: 3px;
      cursor: pointer;
      overflow: hidden;
      box-sizing: border-box;
    }
    .mcell:nth-child(7n) {
      border-right: none;
    }
    .mcell.out {
      background: color-mix(in srgb, var(--secondary-text-color, #888) 4%, transparent);
    }
    .mcell.out .mdate {
      opacity: 0.45;
    }
    .mcell:hover {
      background: var(--secondary-background-color);
    }
    .mcell.today {
      background: color-mix(in srgb, var(--fb-accent) 7%, transparent);
      box-shadow: inset 0 0 0 1.5px var(--fb-accent);
    }
    .mcell.wkend:not(.today) {
      background: color-mix(in srgb, var(--secondary-text-color, #888) 3.5%, transparent);
    }
    .mdate {
      font-size: 12px;
      font-weight: 600;
      width: 22px;
      height: 22px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-variant-numeric: tabular-nums;
    }
    .mdate.today {
      background: var(--fb-accent);
      color: var(--text-primary-color, #fff);
      border-radius: 50%;
    }
    .mchips {
      display: flex;
      flex-direction: column;
      gap: 2px;
      margin-top: 2px;
    }
    .mchip {
      font-size: 10px;
      font-weight: 600;
      padding: 1px 4px;
      border-radius: 3px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .mmore {
      font-size: 9.5px;
      color: var(--secondary-text-color);
      padding-left: 4px;
    }
    /* text only for screen readers (the visible text stays part of the name) */
    .sr {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip: rect(0 0 0 0);
      clip-path: inset(50%);
      white-space: nowrap;
    }
    /* containing block for .sr (the week's .wday already is one: sticky) */
    .mcell {
      position: relative;
    }

    /* shared family calendars: holidays, bin collection … above the people */
    .famband {
      display: flex;
      flex-wrap: wrap;
      gap: 4px 6px;
      padding: 6px 16px;
      border-bottom: 1px solid var(--divider-color);
    }
    .now .famband,
    .agenda .famband {
      padding: 0 0 8px;
      border-bottom: none;
    }
    .agenda .famband {
      padding-top: 6px;
    }
    .famchip {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      max-width: 100%;
      min-width: 0;
      font-size: 12px;
      font-weight: 600;
      line-height: 1.3;
      padding: 2px 8px;
      border-radius: 999px;
      border: 1px dashed var(--fc);
      background: color-mix(in srgb, var(--fc) 10%, var(--card-background-color, #fff));
      color: var(--primary-text-color);
    }
    .famchip ha-icon {
      --mdc-icon-size: 14px;
      color: var(--fc);
      flex: none;
    }
    .famchip b {
      font-weight: 700;
      font-variant-numeric: tabular-nums;
    }
    .famtext {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      min-width: 0;
    }
    .wday .famchip,
    .mchips .famchip {
      font-size: 10px;
      padding: 1px 6px;
      align-self: stretch;
    }
    /* the week's day column is narrow: let a title take two lines there */
    .wday .famchip {
      border-radius: 8px;
      flex-wrap: wrap;
      row-gap: 0;
    }
    .wday .famtext {
      white-space: normal;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow-wrap: break-word;
      hyphens: auto;
    }
    .wday:has(.famchip) {
      flex-direction: column;
      align-items: flex-start;
      justify-content: center;
      gap: 3px;
    }

    /* night screen: dark, dimmed, calm - for the hours nobody looks closely.
       Colours set outright (no opacity), so it stays dark on any theme and
       any page behind the card. */
    ha-card.saver {
      display: block;
      position: relative;
      overflow: hidden;
      height: 100%;
      min-height: 60vh;
      background: #000;
      cursor: pointer;
    }
    .saverbg {
      position: absolute;
      inset: -40px;
      background-size: cover;
      background-position: center;
      filter: blur(28px) brightness(0.55);
    }
    .saverimg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: contain;
      animation: saverin 1.2s ease;
    }
    @keyframes saverin {
      from {
        opacity: 0;
      }
      to {
        opacity: 1;
      }
    }
    .saverclock {
      position: absolute;
      left: 24px;
      bottom: 20px;
      display: flex;
      flex-direction: column;
      color: #fff;
      text-shadow: 0 2px 12px rgba(0, 0, 0, 0.7);
    }
    .savertime {
      font-size: 64px;
      font-weight: 700;
      line-height: 1;
      font-variant-numeric: tabular-nums;
    }
    .saverdate {
      font-size: 20px;
      margin-top: 6px;
    }
    @media (prefers-reduced-motion: reduce) {
      .saverimg {
        animation: none;
      }
    }
    :host([night]) ha-card {
      --ha-card-background: #000;
      --card-background-color: #000;
      --primary-text-color: #a3a3a3;
      --secondary-text-color: #747474;
      --divider-color: #1c1c1c;
      --secondary-background-color: #111;
      /* derived from the day's text colour on :host - redo it for the night */
      --fb-soft-text: #8c8c8c;
      display: block;
      background: #000;
      color: var(--primary-text-color);
    }
    :host([night]) .now {
      padding-top: 24px;
    }
    :host([night]) .nowclock {
      font-size: clamp(56px, 14vw, 120px);
      font-weight: 300;
      letter-spacing: -0.02em;
    }
    :host([night]) .nrow {
      background: #0b0b0b;
      border-left-color: color-mix(in srgb, var(--pc) 45%, #000);
    }
    :host([night]) .famchip,
    :host([night]) .cdchip {
      background: #111;
      border-color: #2a2a2a;
    }
    :host([night]) .avatar,
    :host([night]) .nprog,
    :host([night]) .ndot {
      filter: grayscale(0.5) brightness(0.6);
    }

    /* countdowns in the now view: "🏖️ Holiday · in 12 days" */
    .cdband {
      display: flex;
      flex-wrap: wrap;
      gap: 6px 8px;
      margin: -2px 0 12px;
    }
    .cdchip {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      max-width: 100%;
      min-width: 0;
      font-size: 13px;
      font-weight: 600;
      padding: 3px 10px;
      border-radius: 999px;
      background: color-mix(in srgb, var(--fc) 14%, var(--card-background-color, #fff));
      border: 1px solid color-mix(in srgb, var(--fc) 45%, transparent);
    }
    .cdchip ha-icon {
      --mdc-icon-size: 15px;
      color: var(--fc);
      flex: none;
    }
    .cdchip b {
      font-weight: 700;
      white-space: nowrap;
      color: var(--fb-soft-text);
    }

    /* "now" view: large, calm glance for wall tablets and small displays */
    .now {
      padding: 12px 16px 16px;
    }
    .nowhead {
      display: flex;
      align-items: baseline;
      flex-wrap: wrap;
      gap: 4px 14px;
      margin-bottom: 12px;
    }
    .nowclock {
      font-size: clamp(32px, 7vw, 56px);
      font-weight: 700;
      line-height: 1;
      font-variant-numeric: tabular-nums;
    }
    .nowdate {
      font-size: clamp(14px, 2.4vw, 18px);
      color: var(--secondary-text-color);
    }
    .nowhead .wx {
      align-self: center;
      margin-left: 0;
    }
    .nowlist {
      list-style: none;
      margin: 0;
      padding: 0;
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
      gap: 10px;
    }
    .nrow {
      display: flex;
      gap: 12px;
      align-items: flex-start;
      padding: 12px 14px;
      border-radius: var(--fb-radius);
      background: color-mix(in srgb, var(--pc) 9%, var(--card-background-color, #fff));
      border-left: 4px solid var(--pc);
      min-width: 0;
    }
    .nrow .avatar {
      width: 44px;
      height: 44px;
      flex: none;
      font-size: 15px;
    }
    .nbody {
      min-width: 0;
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .nname {
      font-weight: 700;
      font-size: 15px;
      display: flex;
      align-items: baseline;
      gap: 8px;
    }
    .nstat {
      font-weight: 400;
      font-size: 12px;
      color: var(--fb-soft-text);
    }
    .nallday {
      align-self: flex-start;
      font-size: 12px;
      font-weight: 600;
      padding: 1px 8px;
      border-radius: 999px;
      background: color-mix(in srgb, var(--pc) 22%, transparent);
    }
    .ncur {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      gap: 2px 8px;
      font-size: clamp(17px, 2.6vw, 22px);
      font-weight: 700;
      line-height: 1.25;
    }
    .ncur .ntitle {
      min-width: 0;
      overflow-wrap: anywhere;
    }
    .ndot {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: var(--pc);
      align-self: center;
      flex: none;
    }
    .nuntil {
      font-size: 13px;
      font-weight: 500;
      color: var(--fb-soft-text);
    }
    .nfree {
      color: var(--secondary-text-color);
      font-weight: 500;
    }
    .nprog {
      flex-basis: 100%;
      height: 4px;
      border-radius: 2px;
      background: color-mix(in srgb, var(--pc) 20%, transparent);
      overflow: hidden;
      margin-top: 2px;
    }
    .nprog i {
      display: block;
      height: 100%;
      background: var(--pc);
    }
    .nnext {
      font-size: 14px;
      color: var(--fb-soft-text);
      overflow-wrap: anywhere;
    }
    .nnext b {
      color: var(--primary-text-color);
      font-weight: 600;
      white-space: nowrap;
    }
    /* weather chip */
    .wx {
      display: inline-flex;
      align-items: center;
      gap: 3px;
      font-size: 12px;
      font-weight: 600;
      color: var(--fb-small-text);
      vertical-align: middle;
      font-variant-numeric: tabular-nums;
      background: var(--secondary-background-color);
      border-radius: 999px;
      padding: 2px 9px 2px 5px;
      margin-left: 6px;
    }
    .wx ha-icon {
      --mdc-icon-size: 18px;
      color: var(--primary-text-color);
    }
    .agenda-date .wx {
      margin-left: 4px;
    }
    .wx.short {
      font-size: 11px;
      padding: 1px 6px 1px 3px;
      margin-left: 4px;
    }
    .wx.short ha-icon {
      --mdc-icon-size: 15px;
    }
    /* the week's day column is narrow: weather goes under the weekday */
    .wday:has(.wx) {
      flex-direction: column;
      align-items: flex-start;
      justify-content: center;
      gap: 3px;
    }
    .wday .wx.short {
      margin-left: 0;
    }
    .wx.icon {
      background: none;
      padding: 0;
      margin: 0;
    }
    .wx.icon ha-icon {
      --mdc-icon-size: 15px;
      color: var(--secondary-text-color);
    }
    .mtop {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    /* faded past events + map link */
    .past {
      opacity: var(--fb-past-opacity);
    }
    /* progress bar inside a running day event */
    .eprog {
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      height: 3px;
      background: var(--divider-color);
    }
    .eprog > div {
      height: 100%;
      background: var(--fb-now-color);
    }
    /* agenda: countdown + running progress */
    .agenda-cd {
      flex: 0 0 auto;
      font-size: 11px;
      font-weight: 600;
      /* the accent alone is too light for small text (HA's blue: 2.4:1) */
      color: color-mix(in srgb, var(--fb-accent) 60%, var(--primary-text-color));
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
    }
    .agenda-row.current {
      background: color-mix(in srgb, var(--fb-accent) 6%, transparent);
    }
    .agenda-prog {
      display: block;
      height: 3px;
      margin-top: 4px;
      border-radius: 2px;
      background: var(--divider-color);
      overflow: hidden;
    }
    .agenda-prog > span {
      display: block;
      height: 100%;
    }
    .maplink {
      margin-left: 8px;
      font-size: 11px;
      color: var(--primary-color);
      text-decoration: none;
    }
    .maplink:hover {
      text-decoration: underline;
    }
    /* week */
    .weekwrap {
      overflow: auto;
      max-height: var(--fb-week-max-height, 60vh);
    }
    .weekgrid {
      display: grid;
    }
    .corner {
      position: sticky;
      left: 0;
      top: 0;
      z-index: 6;
      background: var(--card-background-color, var(--ha-card-background));
      border-bottom: 1px solid var(--divider-color);
    }
    .wphead {
      position: sticky;
      top: 0;
      z-index: 5;
      background: var(--card-background-color, var(--ha-card-background));
      border-bottom: 1px solid var(--divider-color);
      border-left: 1px solid var(--divider-color);
      padding: 8px 6px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
      font-size: 12px;
      font-weight: 600;
    }
    .wphead .avatar {
      width: 28px;
      height: 28px;
    }
    .wday {
      position: sticky;
      left: 0;
      z-index: 4;
      background: var(--card-background-color, var(--ha-card-background));
      border-right: 1px solid var(--divider-color);
      border-bottom: 1px solid var(--divider-color);
      padding: 8px;
      cursor: pointer;
      display: flex;
      align-items: center;
      font-size: 12.5px;
    }
    .wday .wdname {
      display: inline-flex;
      flex-direction: column;
      line-height: 1.15;
    }
    .wday .wdname small {
      font-size: 11px;
      opacity: 0.75;
      font-variant-numeric: tabular-nums;
    }
    .wcell {
      min-height: 70px;
      border-left: 1px solid var(--divider-color);
      border-bottom: 1px solid var(--divider-color);
      padding: 4px;
      display: flex;
      flex-direction: column;
      gap: 3px;
    }
    .wcell.creatable {
      cursor: copy;
    }
    .wday.today,
    .wcell.today {
      background: color-mix(in srgb, var(--fb-accent) 8%, transparent);
    }
    .wchip {
      border-radius: var(--fb-radius-sm);
      padding: 3px 5px;
      display: flex;
      align-items: center;
      gap: 4px;
      overflow: hidden;
      cursor: pointer;
    }
    .wchip span {
      font-size: var(--fb-chip-size);
      font-weight: 600;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .wchip small {
      margin-left: auto;
      font-size: 8.5px;
      color: var(--fb-soft-text);
      font-variant-numeric: tabular-nums;
    }
    /* focus visibility for a11y */
    button:focus-visible,
    .event:focus-visible,
    .wchip:focus-visible,
    .adchip:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: 1px;
    }
    /* dialog */
    .overlay {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.45);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 99;
      padding: 16px;
    }
    .dialog {
      background: var(--card-background-color, var(--ha-card-background, #fff));
      color: var(--primary-text-color);
      border-radius: 14px;
      padding: 16px;
      width: 100%;
      max-width: 420px;
      max-height: 90vh;
      overflow: auto;
      box-shadow: 0 12px 40px rgba(0, 0, 0, 0.4);
      box-sizing: border-box;
    }
    .dlg-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-weight: 600;
      font-size: 16px;
    }
    .dlg-cal {
      font-size: 12px;
      color: var(--secondary-text-color);
      margin: 2px 0 10px;
    }
    .icon {
      border: none;
      background: transparent;
      color: var(--secondary-text-color);
      cursor: pointer;
      font-size: 16px;
    }
    .fld {
      display: flex;
      flex-direction: column;
      gap: 3px;
      margin-bottom: 10px;
    }
    .fld > span {
      font-size: 12px;
      color: var(--secondary-text-color);
    }
    .row {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
    }
    /* Start and end sit side by side only while both actually fit. A flex item
       defaults to min-width: auto, so without the wrap the end field used to be
       pushed out past the dialog edge. How wide a datetime-local control is
       depends on the BROWSER locale (a 12-hour "09:50 AM" needs noticeably more
       room than "09:50"), so the breakpoint cannot be a fixed pixel value -
       min-content lets the browser decide and the row stacks when it must. */
    .row > .fld {
      flex: 1 1 auto;
      min-width: min-content;
    }
    .row .fld {
      flex: 1;
    }
    input,
    textarea,
    select {
      font: inherit;
      font-size: 14px;
      color: var(--primary-text-color);
      background: var(--secondary-background-color);
      border: 1px solid var(--divider-color);
      border-radius: 8px;
      padding: 8px 10px;
      box-sizing: border-box;
      width: 100%;
    }
    input:disabled,
    textarea:disabled {
      opacity: 0.7;
    }
    .recur {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 4px 12px;
      margin-bottom: 10px;
      padding: 8px 10px;
      border-radius: 8px;
      background: var(--secondary-background-color);
    }
    .recur-label {
      font-size: 12px;
      color: var(--secondary-text-color);
      width: 100%;
    }
    .recur-opt {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 13px;
      cursor: pointer;
    }
    .recur-opt input {
      width: auto;
    }
    .chk {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 10px;
      font-size: 13px;
    }
    .chk input {
      width: auto;
    }
    .ro-note {
      font-size: 12px;
      color: var(--secondary-text-color);
      background: var(--secondary-background-color);
      border-radius: 8px;
      padding: 8px 10px;
      margin-bottom: 10px;
    }
    .dlg-error {
      font-size: 12.5px;
      color: var(--error-color, #ff5252);
      margin-bottom: 10px;
    }
    .dlg-qr {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
      margin-top: 4px;
    }
    .qrbtns {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      justify-content: center;
    }
    .qrbtns button {
      border: 2px solid transparent;
      border-radius: 8px;
      padding: 6px 12px;
      cursor: pointer;
      font: inherit;
      font-size: 13px;
      font-weight: 600;
    }
    .qrbtns button[aria-pressed="true"] {
      border-color: var(--fb-accent, var(--primary-color));
    }
    .qrcode {
      width: min(220px, 70vw);
      height: auto;
      border-radius: 8px;
    }
    .qrhint {
      font-size: 13px;
      color: var(--secondary-text-color);
      text-align: center;
    }
    .dlg-actions {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-top: 4px;
    }
    .dlg-actions .spacer {
      flex: 1;
    }
    .dlg-actions button {
      border: none;
      border-radius: 8px;
      padding: 8px 14px;
      cursor: pointer;
      font: inherit;
      font-size: 13px;
      font-weight: 600;
    }
    .primary {
      background: var(--primary-color);
      color: var(--text-primary-color, #fff);
    }
    .ghost {
      background: var(--secondary-background-color);
      color: var(--primary-text-color);
    }
    .danger {
      background: var(--error-color, #ff5252);
      color: #fff;
    }
    button:disabled {
      opacity: 0.6;
      cursor: default;
    }
  `,e([pe({attribute:!1})],la.prototype,"hass",void 0),e([_e()],la.prototype,"_config",void 0),e([_e()],la.prototype,"_events",void 0),e([_e()],la.prototype,"_view",void 0),e([_e()],la.prototype,"_day",void 0),e([_e()],la.prototype,"_weekOffset",void 0),e([_e()],la.prototype,"_monthOffset",void 0),e([_e()],la.prototype,"_dialog",void 0),e([_e()],la.prototype,"_loadError",void 0),e([_e()],la.prototype,"_loading",void 0),e([_e()],la.prototype,"_fitPx",void 0),e([_e()],la.prototype,"_shownP",void 0),e([_e()],la.prototype,"_pick",void 0),e([_e()],la.prototype,"_narrow",void 0),e([_e()],la.prototype,"_pinsOpen",void 0),e([_e()],la.prototype,"_hiddenP",void 0),e([_e()],la.prototype,"_drag",void 0),e([_e()],la.prototype,"_countdowns",void 0),e([_e()],la.prototype,"_family",void 0),e([_e()],la.prototype,"_tasks",void 0),e([_e()],la.prototype,"_search",void 0),e([_e()],la.prototype,"_searchOpen",void 0),e([_e()],la.prototype,"_forecast",void 0),e([_e()],la.prototype,"_saverPhotos",void 0),e([_e()],la.prototype,"_saverUrl",void 0),e([_e()],la.prototype,"_bgUrl",void 0),e([_e()],la.prototype,"_pingFor",void 0),e([_e()],la.prototype,"_toast",void 0),e([_e()],la.prototype,"_toastAction",void 0),e([_e()],la.prototype,"_presence",void 0),e([_e()],la.prototype,"_pinDraft",void 0),e([_e()],la.prototype,"_taskDraft",void 0),e([_e()],la.prototype,"_listDraft",void 0),e([_e()],la.prototype,"_quickOpen",void 0),e([_e()],la.prototype,"_meal",void 0),e([_e()],la.prototype,"_mealieIng",void 0),e([_e()],la.prototype,"_qr",void 0),e([_e()],la.prototype,"_imp",void 0),e([_e()],la.prototype,"_quickText",void 0),customElements.get("family-board-card")||customElements.define("family-board-card",la),window.customCards=window.customCards||[],window.customCards.push({type:"family-board-card",name:"Family Board Card",description:"Family calendar / who-is-where board for multiple people – day, timeline, week, month and agenda views.",preview:!0,documentationURL:"https://github.com/renespeaker/ha-family-board-card"}),console.info("%c FAMILY-BOARD-CARD %c v0.43.0 ","background:#5B8CFF;color:#fff;border-radius:3px 0 0 3px","background:#222;color:#fff;border-radius:0 3px 3px 0");const da={l_title:"Card title",l_refresh_interval:"Auto refresh (sec., 0 = off)",l_view:"Default view",l_views:"Available views (switcher)",l_time_grid:"Time grid",l_start_hour:"Start hour",l_end_hour:"End hour",l_hour_height:"Height per hour",l_hour_width:"Timeline: width per hour",l_fit_height:"Auto-fit: squeeze the day so it fits without scrolling",l_full_height:"Full height: stretch to the bottom of the screen",l_trim_hours:"Hide empty hours at the edges",l_col_min_width:"Min. column width per person",l_background_hours:"Show long events as a background band from (hrs.)",l_max_columns:"Max. columns per day",l_first_day:"Week starts on",l_scroll_to_now:"Auto-scroll to now",l_swipe:"Swipe to page",l_night_start:"Night screen from",l_night_end:"Night screen until",l_night_wake_entity:"Wake on motion",l_screensaver_media:"Photo screensaver (media folder)",l_screensaver_after:"Photos after (min without touch)",l_screensaver_interval:"Seconds per photo",l_day_offset:"Start on (days from today)",l_slim_header:"Slim header",l_color_by:"Color by",l_show_weekends:"Show weekend",l_show_now_line:"Now line",l_dim_past:"Dim past events",l_show_progress:"Show progress bar",l_hide_patterns:"Hide events",l_show_patterns:"Only show events matching",l_replace_patterns:"Replace titles",l_filter_duplicates:"Merge duplicate events",l_hide_past:"Agenda: hide days that are over",l_tentative_patterns:"Mark as tentative",l_auto_icons:"Auto icons by keyword",l_icon_patterns:"Custom icon rules",l_show_focus:"“Now / next” bar",l_simple:"Simple mode (grandparents, kids)",h_simple:"Big type, only now/day/tasks, nobody edits – tick off and look. Icons and check boxes come on by themselves",l_event_qr:"QR code in the event",h_event_qr:"Scan with the phone: add the event to your own calendar, or get the way to its place",l_show_search:"Search button (show only events matching a text)",l_task_check:"Check off tasks on the board",h_task_check:"A box next to each task marks it done in its todo list; a toast offers undo.",l_show_overdue:"Overdue counter next to the title",h_show_overdue:"Shows “3 overdue” while tasks are overdue; hidden when all is done.",h_show_search:"Searches title, place, notes and person in the period shown.",l_show_alerts:"Day check (double bookings, gaps, nobody home)",l_gap_min:"Flag a gap from (min., 0 = off)",l_late_warning:"Warn when still at home (min. before, 0 = off)",l_drag_drop:"Move events by dragging (day view)",l_family_calendars:"Family calendars",l_mealie_entry:"Mealie (ingredients from the recipe)",h_mealie_entry:"Pick your Mealie integration: a meal whose notes list no ingredients gets them from its recipe",l_meal_calendars:"Meal plan (calendars)",h_meal_calendars:"e.g. the Mealie meal plan or a local calendar: shown first with 🍽; a tap shows the recipe and ingredients",l_shopping_list:"Shopping list for ingredients",h_shopping_list:"Any todo list (Bring!, local …): a tap puts the missing ingredients on it",l_lock:"Lock: only admins change things",h_lock:"Other users can look and check off, but not create, move, edit or delete events or add tasks",l_lists:"Lists side by side",h_lists:"Todo lists below the day view (shopping, household …): check off and add right there",l_lists_by_name:"Hand out list items by name",h_lists_by_name:"“Mia: take out the bins” on one of these lists shows as Mia's task – on the board and in the tasks view",l_quick_add:"New event by sentence",h_quick_add:"“Ben football Saturday 11am” – who, what, when in German or English; opens the event to check",l_ai_import:"Dates from a letter (AI Task)",h_ai_import:"Paste a school letter or e-mail; Home Assistant's AI Task finds the dates, you check them before saving. Needs an AI Task entity",l_countdowns:"Countdowns",l_countdown_days:"Countdowns look ahead",l_weather_entity:"Weather entity",l_show_weather:"Show weather",l_hide_empty_persons:"Week: hide persons without events",l_week_dates:"Week: show the date under the weekday",l_auto_return:"Return to the start view after idle (min., 0 = off)",l_event_size:"Event font size",l_radius:"Corner radius of the blocks",l_past_opacity:"Opacity of past events",l_name:"Display name",l_person:"Person (avatar & status)",l_calendar:"Calendars (multiple possible)",l_tasks:"Task lists (due items appear on the board)",l_dnd_entity:"Do not disturb (phone sensor)",h_dnd_entity:"The companion app’s do-not-disturb sensor (Android) or focus sensor (iOS): 🔕 on the board, pings arrive quietly",l_present_entity:"Here while … (entity)",h_present_entity:"e.g. an input_boolean or a person: the column folds away while it says “not here” (off, not_home, 0)",l_present_state:"… has one of these states",h_present_state:"Optional: the states that mean “here”, e.g. “Dad” for an input_select",l_present_from:"Here in the week of",h_present_from:"Alternating weeks: any day of a week this person is here",l_present_every:"… and then every N weeks",h_present_every:"2 = every other week",l_color:"Custom color (hex, optional)",l_badges:"Badges (e.g. battery, sensors)",l_hidden:"Hidden on start",l_driver:"Drives (pick-ups, drop-offs)",l_title_prefix:"Only events with this flag (filters all of this person's calendars)",h_title_prefix:'One flag per person is enough, e.g. R. Recognised: "R: …", "R+B: …", "B/R - …", "[R] …", "… (R)"; case and accents don\'t matter. Several: separate with ";".',h_claim_prefix:'One flag per person is enough, e.g. R. Joint flags ("R+B: …") show in every named column. On a calendar marked shared, the person\'s name counts too.',l_claim_prefix:"Flag for shared calendars (recommended)",l_ride_patterns:"Words for rides",l_private_patterns:"Private events",l_birthday_age:"Birthdays with age",l_compact:"Compact layout",l_map_url:"Map link (template)",h_scroll_to_now:"Day view to the current time, timeline to the now line, agenda to today",h_swipe:"Touch screens: swipe left or right for the next or previous day, week or month",h_night_start:"Wall tablet: a dark, dimmed clock with the next events; a tap wakes the board",h_night_end:"Morning: back to the normal board",h_screensaver_media:"A folder from Media, e.g. media-source://media_source/local/photos – a slideshow with clock after a while without touch; a tap brings the board back",h_night_wake_entity:"Motion or presence sensor: when it reports “on”, the board wakes like after a tap",h_day_offset:"0 = today, 1 = tomorrow, -1 = yesterday. For a display that should show the day ahead",h_slim_header:"Weekday buttons move up onto the navigation line and the avatar sits next to the name - saves about 40 px",h_hide_patterns:"Text patterns, e.g. “Recess” – matches are hidden",h_show_patterns:"Allow list: only events whose title contains one of the patterns",h_replace_patterns:"e.g. “Homeroom => Lesson” (without => the text is removed)",h_tentative_patterns:"Matches are drawn dashed / translucent",h_filter_duplicates:"The same event in several calendars is shown only once",h_hide_past:"The list starts at today. Paging back to an earlier week still shows everything",h_auto_return:"Kiosk: jumps back to “today” after X minutes without a touch",h_background_hours:"0 = off. Long all-day-ish events (after-school care …) as a subtle band",h_fit_height:"Compresses the day until everything is visible without scrolling",h_full_height:"For panel view / wall tablet",h_trim_hours:"Shows only the hours that actually contain events",h_col_min_width:"Below this the board scrolls horizontally",h_family_calendars:"Calendars for everyone – holidays, bin collection, school holidays. Shown above the people, never counted as a double booking",h_countdowns:'Now view: words like holiday or birthday - matching events show as "in 12 days" chips',h_countdown_days:"How many days ahead countdowns are shown (default 60)",h_weather_entity:"Daily forecast in the header (HA location)",h_auto_icons:"e.g. doctor → 🩺, sport → 🏃, birthday → 🎂 (titles with emoji stay untouched)",h_icon_patterns:"Own rules, e.g. “Grandma => 👵”",h_show_focus:"Compact bar above the views: what is running now / coming next",h_show_alerts:"Chips above the day and timeline views: one person booked twice, an unsupervised window between two events, or everyone out at the same time",h_gap_min:"How long a hole between two of a person's events has to be before it is worth a warning",h_late_warning:"An event with a place starts soon and the person entity still says home: warning in the day check and the now view",h_drag_drop:"Writable calendars only; drag to move, bottom edge changes the duration",h_views:"Which switchers appear at the top",h_tasks:"Open tasks due today - and overdue ones - show up as chips. Check them off on the board with “Check off tasks on the board” under Appearance, or in your todo app",h_badges:"Small chips below the person header; click opens details",h_color:"Leave empty for the palette color",h_hidden:"Column starts collapsed; a click on the header brings it back",h_driver:"Rides such as “pick up Mia” get a driver; the day check warns when nobody drives or the driver is busy",h_ride_patterns:"Empty = pick up, drop off, ride, abholen, bringen …",h_birthday_age:"“Grandma’s birthday (1946)” or “Max *2019” shows as “… (turns 80)”",h_private_patterns:"Text in title or description, e.g. “#private” – shows only “Private” and the time",h_compact:"Smaller fonts and tighter spacing in a single switch",h_map_url:"{location} is substituted, e.g. https://maps.apple.com/?q={location}",o_person:"Person",o_location:"Location",o_calendar:"Calendar",o_monday:"Monday",o_sunday:"Sunday",o_today:"Today (rolling week)",g_views:"🗓️ Views",g_layout:"📐 Layout & size",g_filters:"🧹 Filters & clean-up",g_tasks:"✅ To-dos, lists & meals",l_show_tasks:"To-dos on the board",h_show_tasks:"Shows the people’s task lists (set per person under People → Task lists) as chips, in the tasks view and the counter",g_looks:"🎨 Appearance (fine-tuning)",g_kiosk:"🖥️ Kiosk & extras",w_title:"👨‍👩‍👧‍👦 Welcome to the family board!",w_text:"Ready in two clicks – the card detects your family automatically from the person and calendar entities of your Home Assistant.",w_detect:"✨ Step 1: detect persons automatically",w_hint:"Optionally afterwards: pick a profile (below) or fine-tune the settings in the groups. Of course you can also add persons by hand:",w_empty:"＋ Start empty",p_tablet:"🖥️ Wall tablet",p_tablet_title:"Full screen, auto-fit, return to today",p_phone:"📱 Phone",p_phone_title:"Agenda as start view, compact columns",p_reset:"🧩 Default",p_reset_title:"Reset the layout settings",s_persons:"People",s_calendars:"Calendars (color & label)",s_settings:"Settings",b_add_person:"＋ Add person",b_detect:"✨ Detect automatically",b_up:"Move up",b_down:"Move down",b_remove:"Remove",b_auto:"Automatic",ph_label:"Custom label",ph_icon:"Icon, e.g. mdi:school",ph_title_field:"Title from field (e.g. description)",cal_private:"Private – show only “Private” and the time",cal_route:"Shared – hand events titled “Name …” to that person (claim prefix)",cal_strip:"Drop the name from the title there",cal_names:"People's names count as flags too",person_n:"Person",cal_hint_1:"Colors apply with “Color by: calendar”, labels in the event dialog. Icon = mdi icon in front of the title. “Title from field” uses e.g.",cal_hint_2:"instead of",cal_hint_3:"as the event title.",g_phone:"📱 Phone & pin board",o_auto_phone:"Find automatically (from the person)",l_notify:"Phone (companion app)",h_notify:"Pings from the wall tablet and ride reminders go here",l_eta:"Travel time home (sensor, minutes)",h_eta:"e.g. a Waze or Google travel-time sensor: “home in 12 min” while away",l_pinboard:"Pin board (to-do list)",h_pinboard:"Its open items show as sticky notes; anyone adds from the phone or by voice",l_message_entity:"Wall messages (input_text)",h_message_entity:"“Name: text” in this helper shows big on the wall; the automation template writes phone replies here",l_message_hours:"Show a message for (hours)",mk_calendar:"＋ New calendar",mk_list:"＋ New to-do list",mk_calendar_name:"Name of the new calendar",mk_list_name:"Name of the new list",mk_create:"Create",mk_cancel:"Cancel",mk_busy:"Creating …",mk_exists:"A calendar or list with this name already exists.",mk_no_entity:"Created, but the new entity did not show up – reload and pick it by hand.",mk_failed:"Could not create it.",mk_hint:"Creates a Local Calendar or Local To-do in Home Assistant and puts it on this person.",mk_tasks_suffix:"to-dos",l_person_filter:"Pick whose plans are shown",h_person_filter:"Avatars above the board: tap one to see only that person, “All” brings everyone back. Each phone keeps its own pick.",l_show_me:"My own plans first",h_show_me:"The person of the Home Assistant user looking at the card comes first, or alone. A wall tablet with its own user still shows everyone.",o_me_off:"Off",o_me_first:"Me first",o_me_only:"Only me",l_show_presence:"Show where everyone really was",h_show_presence:"“since 17:10” in the status, and today's places as a strip in the timeline",l_ping_topics:"Message topics",h_ping_topics:"e.g. “🍽️ Dinner's ready”; a leading “?” asks for an answer",l_ride_push:"Ride reminder to the driver (min before, 0 = off)",s_look:"Look",st_classic:"Classic",st_planner:"Planner",st_blueprint:"Blueprint",st_aurora:"Aurora",st_concrete:"Concrete & wood",st_night:"Night sky",st_contrast:"High contrast",st_clear:"Clear",pal_default:"Standard",pal_pastel:"Pastel",pal_vivid:"Vivid",pal_earth:"Earthy",pal_colorblind:"Colour-blind safe",pal_system:"System",l_accent_color:"Accent colour",l_now_color:"Now line",l_background_color:"Background",l_background_image:"Own background picture",h_background_image:"e.g. /local/family.jpg or media-source://media_source/local/photos/garden.jpg",l_background_dim:"Picture covered by the card colour",h_background_dim:"More = text easier to read, less = more of the picture",l_ha_theme:"Theme for this card (installed Home Assistant themes)",h_ha_theme:"Used by the Classic style; the other styles bring their own colours. Light and dark follow Home Assistant.",look_hint:"A = from your Home Assistant theme. Light and dark mode keep working; text stays readable on any background."},ca={en:da,de:{l_title:"Kartentitel",l_refresh_interval:"Auto-Aktualisierung (Sek., 0 = aus)",l_view:"Standardansicht",l_views:"Verfügbare Ansichten (Umschalter)",l_time_grid:"Zeitraster",l_start_hour:"Startstunde",l_end_hour:"Endstunde",l_hour_height:"Höhe pro Stunde",l_hour_width:"Zeitstrahl: Breite pro Stunde",l_fit_height:"Auto-Fit: Tag ohne Scrollen einpassen",l_full_height:"Volle Höhe: bis zum unteren Bildschirmrand",l_trim_hours:"Leere Randstunden automatisch ausblenden",l_col_min_width:"Min. Spaltenbreite pro Person",l_background_hours:"Lange Termine als Hintergrund-Band ab (Std.)",l_max_columns:"Max. Spalten pro Tag",l_first_day:"Wochenstart",l_scroll_to_now:"Auto-Scroll zu jetzt",l_swipe:"Wischen zum Blättern",l_night_start:"Nachtbildschirm ab",l_night_end:"Nachtbildschirm bis",l_night_wake_entity:"Bei Bewegung aufwecken",l_screensaver_media:"Foto-Bildschirmschoner (Medienordner)",l_screensaver_after:"Fotos nach (Min. ohne Berührung)",l_screensaver_interval:"Sekunden pro Foto",l_day_offset:"Beginnt bei (Tage ab heute)",l_slim_header:"Schlanker Kopfbereich",l_color_by:"Einfärben nach",l_show_weekends:"Wochenende anzeigen",l_show_now_line:"Jetzt-Linie",l_dim_past:"Vergangene Termine ausgrauen",l_show_progress:"Fortschrittsbalken anzeigen",l_hide_patterns:"Termine ausblenden",l_show_patterns:"Nur Termine zeigen mit",l_replace_patterns:"Titel ersetzen",l_filter_duplicates:"Doppelte Termine zusammenfassen",l_hide_past:"Agenda: vergangene Tage ausblenden",l_tentative_patterns:"Als vorläufig markieren",l_auto_icons:"Auto-Symbole nach Stichwort",l_icon_patterns:"Eigene Symbol-Regeln",l_show_focus:"„Jetzt / als Nächstes“-Leiste",l_simple:"Einfacher Modus (Großeltern, Kinder)",h_simple:"Große Schrift, nur Jetzt/Tag/Aufgaben, niemand bearbeitet – nur schauen und abhaken. Symbole und Kästchen kommen von selbst",l_event_qr:"QR-Code im Termin",h_event_qr:"Mit dem Handy scannen: Termin in den eigenen Kalender übernehmen oder den Weg zum Ort anzeigen",l_show_search:"Suchknopf (nur Termine mit einem Text zeigen)",l_task_check:"Aufgaben im Board abhaken",h_task_check:"Ein Kästchen neben jeder Aufgabe hakt sie in ihrer Todo-Liste ab; „Rückgängig“ holt sie zurück.",l_show_overdue:"Zähler „überfällig“ neben dem Titel",h_show_overdue:"Zeigt „3 überfällig“, solange Aufgaben überfällig sind; verschwindet, wenn alles erledigt ist.",h_show_search:"Durchsucht Titel, Ort, Notizen und Person im angezeigten Zeitraum.",l_show_alerts:"Tages-Check (Doppelbuchung, Lücken, niemand zuhause)",l_gap_min:"Lücke melden ab (Min., 0 = aus)",l_late_warning:"Warnen, wenn noch zuhause (Min. vorher, 0 = aus)",l_drag_drop:"Termine per Ziehen verschieben (Tagesansicht)",l_family_calendars:"Familien-Kalender",l_mealie_entry:"Mealie (Zutaten aus dem Rezept)",h_mealie_entry:"Eure Mealie-Integration wählen: ein Essen ohne Zutaten in der Notiz bekommt sie aus seinem Rezept",l_meal_calendars:"Essensplan (Kalender)",h_meal_calendars:"z. B. der Mealie-Essensplan oder ein lokaler Kalender: steht vorne mit 🍽; ein Tipp zeigt Rezept und Zutaten",l_shopping_list:"Einkaufsliste für Zutaten",h_shopping_list:"Jede Todo-Liste (Bring!, lokal …): ein Tipp setzt die fehlenden Zutaten drauf",l_lock:"Sperre: nur Admins ändern",h_lock:"Andere Benutzer können schauen und abhaken, aber keine Termine anlegen, verschieben, ändern oder löschen und keine Aufgaben anlegen",l_lists:"Listen nebeneinander",h_lists:"Todo-Listen unter der Tagesansicht (Einkauf, Haushalt …): direkt abhaken und ergänzen",l_lists_by_name:"Einträge per Namen verteilen",h_lists_by_name:"„Mia: Müll rausbringen“ auf einer dieser Listen erscheint als Mias Aufgabe – im Board und in der Ansicht Aufgaben",l_quick_add:"Termin per Satz",h_quick_add:"„Ben Fußball Samstag 11 Uhr“ – wer, was, wann auf Deutsch oder Englisch; öffnet den Termin zum Prüfen",l_ai_import:"Termine aus einem Brief (AI Task)",h_ai_import:"Elternbrief oder Mail einfügen; die KI von Home Assistant findet die Termine, du prüfst sie vor dem Speichern. Braucht eine AI-Task-Entität",l_countdowns:"Countdowns",l_countdown_days:"Countdowns schauen voraus",l_weather_entity:"Wetter-Entität",l_show_weather:"Wetter anzeigen",l_hide_empty_persons:"Woche: Personen ohne Termine ausblenden",l_week_dates:"Woche: Datum unter dem Wochentag zeigen",l_auto_return:"Nach Inaktivität zur Startansicht (Min., 0 = aus)",l_event_size:"Schriftgröße Termine",l_radius:"Ecken-Radius der Blöcke",l_past_opacity:"Deckkraft vergangener Termine",l_name:"Anzeigename",l_person:"Person (Avatar & Status)",l_calendar:"Kalender (mehrere möglich)",l_tasks:"Aufgabenlisten (Fälliges erscheint im Board)",l_dnd_entity:"Nicht stören (Handy-Sensor)",h_dnd_entity:"Der „Nicht stören“-Sensor (Android) oder Fokus-Sensor (iOS) der Home-Assistant-App: 🔕 im Board, Nachrichten kommen still an",l_present_entity:"Da, solange … (Entität)",h_present_entity:"z. B. ein input_boolean oder eine Person: die Spalte klappt weg, solange sie „nicht da“ meldet (off, not_home, 0)",l_present_state:"… einen dieser Zustände hat",h_present_state:"Optional: die Zustände, die „da“ bedeuten, z. B. „Papa“ bei einem input_select",l_present_from:"Da in der Woche vom",h_present_from:"Wechselmodell: irgendein Tag einer Woche, in der die Person da ist",l_present_every:"… und dann alle N Wochen",h_present_every:"2 = jede zweite Woche",l_color:"Eigene Farbe (Hex, optional)",l_badges:"Badges (z. B. Akku, Sensoren)",l_hidden:"Beim Start ausgeblendet",l_driver:"Fährt (Abholen, Bringen)",l_title_prefix:"Nur Termine mit diesem Kürzel (filtert alle Kalender der Person)",h_title_prefix:"Ein Kürzel pro Person reicht, z. B. R. Erkannt wird „R: …“, „R+B: …“, „B/R - …“, „[R] …“, „… (R)“; Groß-/Kleinschreibung und Akzente egal. Mehrere: mit „;“ trennen.",h_claim_prefix:"Ein Kürzel pro Person reicht, z. B. R. Gemeinsame („R+B: …“) erscheinen in jeder genannten Spalte. Bei einem geteilten Kalender zählt auch der Name der Person.",l_claim_prefix:"Kürzel für geteilte Kalender (empfohlen)",l_ride_patterns:"Wörter für Fahrten",l_private_patterns:"Private Termine",l_birthday_age:"Geburtstage mit Alter",l_compact:"Kompakte Darstellung",l_map_url:"Karten-Link (Vorlage)",h_scroll_to_now:"Tag zur aktuellen Uhrzeit, Zeitstrahl zur Jetzt-Linie, Agenda zu heute",h_swipe:"Touchscreens: nach links oder rechts wischen für den nächsten oder vorigen Tag, Woche oder Monat",h_night_start:"Wandtablet: dunkle, gedimmte Uhr mit den nächsten Terminen; Antippen weckt das Board",h_night_end:"Morgens: zurück zum normalen Board",h_screensaver_media:"Ein Ordner aus „Medien“, z. B. media-source://media_source/local/fotos – nach einer Weile ohne Berührung eine Diashow mit Uhr; Antippen holt das Board zurück",h_night_wake_entity:"Bewegungs- oder Präsenzmelder: meldet er „an“, wacht das Board auf wie nach einem Antippen",h_day_offset:"0 = heute, 1 = morgen, -1 = gestern. Für Anzeigen, die den kommenden Tag zeigen sollen",h_slim_header:"Wochentage rutschen auf die Navigationszeile und der Avatar neben den Namen – spart rund 40 px",h_hide_patterns:"Textmuster, z. B. „Hofpause“ – Treffer werden ausgeblendet",h_show_patterns:"Allow-Liste: nur Termine, deren Titel eines der Muster enthält",h_replace_patterns:"z. B. „Klassenverbund => Unterricht“ (ohne => wird der Text entfernt)",h_tentative_patterns:"Treffer werden gestrichelt/transparent dargestellt",h_filter_duplicates:"Gleicher Termin in mehreren Kalendern nur einmal",h_hide_past:"Die Liste beginnt bei heute. Blätterst du in eine frühere Woche, siehst du weiterhin alles",h_auto_return:"Kiosk: springt nach X Minuten ohne Berührung zurück zu „heute“",h_background_hours:"0 = aus. Lange Dauertermine (OGS, Betreuung …) als dezentes Band",h_fit_height:"Staucht den Tag, bis alles ohne Scrollen sichtbar ist",h_full_height:"Für Panel-Ansicht / Wandtablet",h_trim_hours:"Zeigt nur die Stunden, in denen wirklich Termine liegen",h_col_min_width:"Darunter wird horizontal gescrollt",h_family_calendars:"Kalender für alle – Feiertage, Müllabfuhr, Schulferien. Erscheinen über den Personen und zählen nie als Doppelbuchung",h_countdowns:'Jetzt-Ansicht: Stichworte wie Urlaub oder Geburtstag - passende Termine erscheinen als "in 12 Tagen"-Chips',h_countdown_days:"Wie viele Tage voraus Countdowns erscheinen (Standard 60)",h_weather_entity:"Tages-Vorhersage im Kopf (HA-Standort)",h_auto_icons:"z. B. Arzt → 🩺, Sport → 🏃, Geburtstag → 🎂 (Titel mit Emoji bleiben unberührt)",h_icon_patterns:"eigene Regeln, z. B. „Oma => 👵“",h_show_focus:"Kompakte Leiste über den Ansichten: was läuft jetzt / kommt als Nächstes",h_show_alerts:"Chips über Tages- und Zeitstrahl-Ansicht: eine Person doppelt verplant, eine unbetreute Lücke zwischen zwei Terminen oder alle gleichzeitig unterwegs",h_gap_min:"Ab welcher Länge ein Loch zwischen zwei Terminen einer Person eine Warnung wert ist",h_late_warning:"Ein Termin mit Ort beginnt gleich, die Person ist laut person-Entität noch zuhause: Warnung im Tages-Check und in der Jetzt-Ansicht",h_drag_drop:"Nur bei schreibbaren Kalendern; Ziehen verschiebt, unterer Rand ändert die Dauer",h_views:"Welche Umschalter oben erscheinen",h_tasks:"Heute fällige und überfällige Aufgaben erscheinen als Chips. Abhaken geht im Board („Aufgaben im Board abhaken“ unter Aussehen) oder in deiner To-do-App",h_badges:"Kleine Chips unter dem Personenkopf; Klick öffnet Details",h_color:"Leer lassen für Palettenfarbe",h_hidden:"Spalte startet eingeklappt; ein Klick auf den Kopf holt sie zurück",h_driver:"Fahrten wie „Mia abholen“ bekommen einen Fahrer; der Tages-Check warnt, wenn niemand fährt oder der Fahrer belegt ist",h_ride_patterns:"Leer = abholen, bringen, Fahrt, pick up, drop off …",h_birthday_age:"„Geburtstag Oma (1946)“ oder „Max *2019“ wird zu „… (wird 80)“",h_private_patterns:"Text in Titel oder Beschreibung, z. B. „#privat“ – zeigt nur „Privat“ und die Uhrzeit",h_compact:"Kleinere Schriften und engere Abstände in einem Schalter",h_map_url:"{location} wird ersetzt, z. B. https://maps.apple.com/?q={location}",o_person:"Person",o_location:"Ort",o_calendar:"Kalender",o_monday:"Montag",o_sunday:"Sonntag",o_today:"Heute (rollende Woche)",g_views:"🗓️ Ansichten",g_layout:"📐 Layout & Größe",g_filters:"🧹 Filter & Aufräumen",g_tasks:"✅ To-dos, Listen & Essen",l_show_tasks:"To-dos im Board anzeigen",h_show_tasks:"Zeigt die Aufgabenlisten der Personen (pro Person unter Personen → Aufgabenlisten) als Chips, in der Aufgaben-Ansicht und im Zähler",g_looks:"🎨 Aussehen (Feintuning)",g_kiosk:"🖥️ Kiosk & Extras",w_title:"👨‍👩‍👧‍👦 Willkommen beim Familienplan!",w_text:"In zwei Klicks startklar – die Karte erkennt deine Familie automatisch aus den Personen- und Kalender-Entitäten deines Home Assistant.",w_detect:"✨ Schritt 1: Personen automatisch erkennen",w_hint:"Danach optional: Profil wählen (unten) oder Feinheiten in den Gruppen einstellen. Natürlich kannst du Personen auch von Hand anlegen:",w_empty:"＋ Leer starten",p_tablet:"🖥️ Wandtablet",p_tablet_title:"Vollbild, Auto-Fit, Rückkehr zu heute",p_phone:"📱 Handy",p_phone_title:"Agenda als Startansicht, kompakte Spalten",p_reset:"🧩 Standard",p_reset_title:"Layout-Einstellungen zurücksetzen",s_persons:"Personen",s_calendars:"Kalender (Farbe & Label)",s_settings:"Einstellungen",b_add_person:"＋ Person hinzufügen",b_detect:"✨ Automatisch erkennen",b_up:"Nach oben",b_down:"Nach unten",b_remove:"Entfernen",b_auto:"Automatisch",ph_label:"Eigenes Label",ph_icon:"Symbol, z. B. mdi:school",ph_title_field:"Titel aus Feld (z. B. description)",cal_private:"Privat – nur „Privat“ und die Uhrzeit zeigen",cal_route:"Geteilt – Termine „Name …“ an diese Person geben (Titelanfang holen)",cal_strip:"Den Namen dort aus dem Titel entfernen",cal_names:"Namen der Personen zählen auch als Kürzel",person_n:"Person",cal_hint_1:"Farben wirken bei „Einfärben nach: Kalender“, Labels im Termin-Dialog. Symbol = mdi-Icon vor dem Titel. „Titel aus Feld“ nutzt z. B.",cal_hint_2:"statt",cal_hint_3:"als Termin-Titel.",g_phone:"📱 Handy & Pinnwand",o_auto_phone:"Automatisch finden (über die Person)",l_notify:"Handy (Companion-App)",h_notify:"Hierhin gehen Nachrichten vom Wandtablet und Fahrt-Erinnerungen",l_eta:"Fahrzeit nach Hause (Sensor, Minuten)",h_eta:"z. B. ein Waze- oder Google-Fahrzeit-Sensor: „in 12 Min. zuhause“, solange unterwegs",l_pinboard:"Pinnwand (Todo-Liste)",h_pinboard:"Offene Einträge erscheinen als Notizzettel; jeder ergänzt per Handy oder Sprache",l_message_entity:"Wand-Nachrichten (input_text)",h_message_entity:"„Name: Text“ in diesem Helfer erscheint groß an der Wand; die Automations-Vorlage schreibt Antworten vom Handy hierher",l_message_hours:"Nachricht anzeigen für (Stunden)",mk_calendar:"＋ Neuer Kalender",mk_list:"＋ Neue Aufgabenliste",mk_calendar_name:"Name des neuen Kalenders",mk_list_name:"Name der neuen Liste",mk_create:"Anlegen",mk_cancel:"Abbrechen",mk_busy:"Wird angelegt …",mk_exists:"Einen Kalender oder eine Liste mit diesem Namen gibt es schon.",mk_no_entity:"Angelegt, aber die neue Entität ist nicht aufgetaucht – neu laden und von Hand wählen.",mk_failed:"Konnte nicht angelegt werden.",mk_hint:"Legt in Home Assistant einen lokalen Kalender oder eine lokale To-do-Liste an und trägt sie bei dieser Person ein.",mk_tasks_suffix:"Aufgaben",l_person_filter:"Auswählen, wessen Pläne zu sehen sind",h_person_filter:"Avatare über dem Board: Antippen zeigt nur diese Person, „Alle“ holt alle zurück. Jedes Handy merkt sich seine Wahl.",l_show_me:"Meine Pläne zuerst",h_show_me:"Die Person des angemeldeten Home-Assistant-Benutzers steht vorne oder allein. Ein Wandtablet mit eigenem Benutzer zeigt weiter alle.",o_me_off:"Aus",o_me_first:"Ich zuerst",o_me_only:"Nur ich",l_show_presence:"Zeigen, wo alle wirklich waren",h_show_presence:"„seit 17:10“ im Status und die Orte von heute als Streifen im Zeitstrahl",l_ping_topics:"Nachrichten-Themen",h_ping_topics:"z. B. „🍽️ Essen ist fertig“; ein „?“ vorne bittet um Antwort",l_ride_push:"Fahrt-Erinnerung an den Fahrer (Min. vorher, 0 = aus)",s_look:"Aussehen",st_classic:"Klassisch",st_planner:"Planer",st_blueprint:"Bauplan",st_aurora:"Aurora",st_concrete:"Beton & Holz",st_night:"Nachthimmel",st_contrast:"Hoher Kontrast",st_clear:"Klar",pal_default:"Standard",pal_pastel:"Pastell",pal_vivid:"Kräftig",pal_earth:"Erdtöne",pal_colorblind:"Farbenblind-sicher",pal_system:"System",l_accent_color:"Akzentfarbe",l_now_color:"Jetzt-Linie",l_background_color:"Hintergrund",l_background_image:"Eigenes Hintergrundbild",h_background_image:"z. B. /local/familie.jpg oder media-source://media_source/local/fotos/garten.jpg",l_background_dim:"Bild abgedeckt mit der Kartenfarbe",h_background_dim:"Mehr = Text besser lesbar, weniger = mehr vom Bild",l_ha_theme:"Theme für diese Karte (installierte Home-Assistant-Themes)",h_ha_theme:"Gilt für das Design „Klassisch“; die anderen Designs bringen eigene Farben mit. Hell und Dunkel folgen Home Assistant.",look_hint:"A = aus deinem Home-Assistant-Theme. Hell- und Dunkelmodus funktionieren weiter; Text bleibt auf jedem Hintergrund lesbar."},nl:{l_title:"Kaarttitel",l_refresh_interval:"Automatisch vernieuwen (sec., 0 = uit)",l_view:"Standaardweergave",l_views:"Beschikbare weergaves (wisselaar)",l_time_grid:"Tijdraster",l_start_hour:"Startuur",l_end_hour:"Einduur",l_hour_height:"Hoogte per uur",l_hour_width:"Tijdlijn: breedte per uur",l_fit_height:"Auto-fit: pas de dag aan zodat deze zonder scrollen past",l_full_height:"Volledige hoogte: rek uit tot de onderkant van het scherm",l_trim_hours:"Lege randuren automatisch verbergen",l_col_min_width:"Min. kolombreedte per persoon",l_background_hours:"Lange afspraken als achtergrondband tonen vanaf (uur)",l_max_columns:"Max. kolommen per dag",l_first_day:"Week begint op",l_scroll_to_now:"Automatisch scrollen naar nu",l_swipe:"Vegen om te bladeren",l_night_start:"Nachtscherm vanaf",l_night_end:"Nachtscherm tot",l_night_wake_entity:"Wakker worden bij beweging",l_screensaver_media:"Foto-screensaver (mediamap)",l_screensaver_after:"Foto's na (min. zonder aanraking)",l_screensaver_interval:"Seconden per foto",l_day_offset:"Start op (dagen vanaf vandaag)",l_slim_header:"Smalle koptekst",l_color_by:"Kleuren op basis van",l_show_weekends:"Weekend tonen",l_show_now_line:"Nu-lijn",l_dim_past:"Afgelopen afspraken dimmen",l_show_progress:"Voortgangsbalk tonen",l_hide_patterns:"Afspraken verbergen",l_show_patterns:"Toon alleen afspraken met",l_replace_patterns:"Titels vervangen",l_filter_duplicates:"Dubbele afspraken samenvoegen",l_hide_past:"Agenda: verberg voorbije dagen",l_tentative_patterns:"Markeren als voorlopig",l_auto_icons:"Automatische iconen op trefwoord",l_icon_patterns:"Eigen icoonregels",l_show_focus:"“Nu / straks”-balk",l_simple:"Eenvoudige modus (grootouders, kinderen)",h_simple:"Grote letters, alleen nu/dag/taken, niemand bewerkt – kijken en afvinken. Pictogrammen en vakjes gaan vanzelf aan",l_event_qr:"QR-code bij de afspraak",h_event_qr:"Scan met de telefoon: zet de afspraak in je eigen agenda of krijg de route",l_show_search:"Zoekknop (alleen afspraken met een tekst tonen)",l_task_check:"Taken afvinken op het bord",h_task_check:"Een vakje naast elke taak vinkt hem af in de takenlijst; „Ongedaan maken” zet hem terug.",l_show_overdue:"Teller „te laat” naast de titel",h_show_overdue:"Toont „3 te laat” zolang taken te laat zijn; verdwijnt als alles klaar is.",h_show_search:"Doorzoekt titel, plaats, notities en persoon in de getoonde periode.",l_show_alerts:"Dagcheck (dubbele boekingen, gaten, niemand thuis)",l_gap_min:"Meld een gat vanaf (min., 0 = uit)",l_late_warning:"Waarschuw als nog thuis (min. vooraf, 0 = uit)",l_drag_drop:"Afspraken verplaatsen door te slepen (dagweergave)",l_family_calendars:"Gezinsagenda's",l_mealie_entry:"Mealie (ingrediënten uit het recept)",h_mealie_entry:"Kies je Mealie-integratie: een maaltijd zonder ingrediënten in de notitie krijgt ze uit het recept",l_meal_calendars:"Maaltijdplan (agenda's)",h_meal_calendars:"bijv. het Mealie-maaltijdplan of een lokale agenda: vooraan met 🍽; tikken toont recept en ingrediënten",l_shopping_list:"Boodschappenlijst voor ingrediënten",h_shopping_list:"Elke takenlijst (Bring!, lokaal …): tikken zet de ontbrekende ingrediënten erop",l_lock:"Vergrendeling: alleen beheerders wijzigen",h_lock:"Andere gebruikers kunnen kijken en afvinken, maar geen afspraken maken, verplaatsen, wijzigen of verwijderen en geen taken toevoegen",l_lists:"Lijsten naast elkaar",h_lists:"Takenlijsten onder de dagweergave (boodschappen, huishouden …): meteen afvinken en aanvullen",l_lists_by_name:"Lijstitems per naam verdelen",h_lists_by_name:"“Mia: vuilnis buitenzetten” op een van deze lijsten verschijnt als taak van Mia – op het bord en in de takenweergave",l_quick_add:"Afspraak in één zin",h_quick_add:"“Ben football Saturday 11am” – wie, wat, wanneer in het Duits of Engels; opent de afspraak om te controleren",l_ai_import:"Afspraken uit een brief (AI Task)",h_ai_import:"Plak een schoolbrief of e-mail; de AI Task van Home Assistant vindt de data, jij controleert ze. Heeft een AI Task-entiteit nodig",l_countdowns:"Aftellers (countdowns)",l_countdown_days:"Aftellers kijken vooruit",l_weather_entity:"Weer-entiteit",l_show_weather:"Weer tonen",l_hide_empty_persons:"Week: verberg personen zonder afspraken",l_week_dates:"Week: datum onder de weekdag tonen",l_auto_return:"Terug naar startweergave na inactiviteit (min., 0 = uit)",l_event_size:"Tekstgrootte afspraken",l_radius:"Hoekradius van de blokken",l_past_opacity:"Dekking van afgelopen afspraken",l_name:"Weergavenaam",l_person:"Persoon (avatar & status)",l_calendar:"Agenda's (meerdere mogelijk)",l_tasks:"Takenlijsten (openstaande punten verschijnen op het bord)",l_dnd_entity:"Niet storen (telefoonsensor)",h_dnd_entity:"De niet-storen-sensor (Android) of focus-sensor (iOS) van de app: 🔕 op het bord, berichten komen stil binnen",l_present_entity:"Aanwezig zolang … (entiteit)",h_present_entity:"bijv. een input_boolean of een persoon: de kolom klapt in zolang die „niet hier” meldt (off, not_home, 0)",l_present_state:"… een van deze toestanden heeft",h_present_state:"Optioneel: de toestanden die „hier” betekenen, bijv. „Papa” bij een input_select",l_present_from:"Aanwezig in de week van",h_present_from:"Co-ouderschap: een willekeurige dag van een week waarin deze persoon er is",l_present_every:"… en dan elke N weken",h_present_every:"2 = om de week",l_color:"Eigen kleur (hex, optioneel)",l_badges:"Badges (bijv. batterij, sensoren)",l_hidden:"Verborgen bij opstarten",l_driver:"Rijdt (ophalen, wegbrengen)",l_title_prefix:"Alleen afspraken met deze afkorting (filtert alle agenda's van deze persoon)",h_title_prefix:'Eén afkorting per persoon is genoeg, bijv. R. Herkend: "R: …", "R+B: …", "B/R - …", "[R] …", "… (R)"; hoofdletters en accenten maken niet uit. Meerdere: scheiden met ";".',h_claim_prefix:'Eén afkorting per persoon is genoeg, bijv. R. Gezamenlijke ("R+B: …") staan in elke genoemde kolom. Bij een gedeelde agenda telt ook de naam van de persoon.',l_claim_prefix:"Afkorting voor gedeelde agenda's (aanbevolen)",l_ride_patterns:"Woorden voor ritten",l_private_patterns:"Privé-afspraken",l_birthday_age:"Verjaardagen met leeftijd",l_compact:"Compacte weergave",l_map_url:"Kaartlink (sjabloon)",h_scroll_to_now:"Dagweergave naar huidige tijd, tijdlijn naar de nu-lijn, agenda naar vandaag",h_swipe:"Touchscreens: veeg naar links of rechts voor de volgende of vorige dag, week of maand",h_night_start:"Wandtablet: een donkere, gedimde klok met de eerstvolgende afspraken; tik om te wekken",h_night_end:"Ochtend: terug naar het normale bord",h_screensaver_media:"Een map uit Media, bijv. media-source://media_source/local/photos – een diavoorstelling met klok na een tijdje zonder aanraking; een tik brengt het bord terug",h_night_wake_entity:"Bewegings- of aanwezigheidssensor: zodra deze “aan” meldt, wordt het bord wakker zoals na een tik",h_day_offset:"0 = vandaag, 1 = morgen, -1 = gisteren. Voor een scherm dat de komende dag moet tonen",h_slim_header:"Weekdagknoppen schuiven naar de navigatieregel en de avatar staat naast de naam – bespaart circa 40 px",h_hide_patterns:"Tekstpatronen, bijv. “Pauze” – overeenkomsten worden verborgen",h_show_patterns:"Allow-list: alleen afspraken waarvan de titel een van de patronen bevat",h_replace_patterns:"bijv. “Mentoruur => Les” (zonder => wordt de tekst verwijderd)",h_tentative_patterns:"Overeenkomsten worden gestippeld / semi-transparant weergegeven",h_filter_duplicates:"Dezelfde afspraak in meerdere agenda's wordt slechts één keer getoond",h_hide_past:"De lijst begint bij vandaag. Terugbladeren naar een eerdere week toont nog steeds alles",h_auto_return:"Kiosk: springt na X minuten zonder aanraking terug naar “vandaag”",h_background_hours:"0 = uit. Lange (bijna) dagvullende afspraken (BSO, opvang …) als subtiele band",h_fit_height:"Comprimeert de dag totdat alles zonder scrollen zichtbaar is",h_full_height:"Voor paneelweergave / wandtablet",h_trim_hours:"Toont alleen de uren waarin daadwerkelijk afspraken staan",h_col_min_width:"Hieronder scrollt het bord horizontaal",h_family_calendars:"Agenda's voor iedereen – feestdagen, afvalkalender, schoolvakanties. Worden boven de personen getoond en tellen nooit als dubbele boeking",h_countdowns:'Nu-weergave: woorden zoals vakantie of verjaardag - passende afspraken verschijnen als "over 12 dagen"-chips',h_countdown_days:"Hoeveel dagen vooruit aftellers worden getoond (standaard 60)",h_weather_entity:"Dagelijkse verwachting in de koptekst (HA-locatie)",h_auto_icons:"bijv. dokter → 🩺, sport → 🏃, verjaardag → 🎂 (titels met emoji blijven ongewijzigd)",h_icon_patterns:"Eigen regels, bijv. “Oma => 👵”",h_show_focus:"Compacte balk boven de weergaves: wat is er nu bezig / wat komt hierna",h_show_alerts:"Chips boven de dag- en tijdlijnweergave: één persoon dubbel geboekt, een onbeheerd gat tussen twee afspraken of iedereen tegelijk van huis",h_gap_min:"Hoe lang een gat tussen twee afspraken van een persoon moet zijn voordat het een waarschuwing waard is",h_late_warning:"Een afspraak met locatie begint bijna en de persoon-entiteit meldt nog thuis: waarschuwing in de dagcheck en nu-weergave",h_drag_drop:"Alleen bij schrijfbare agenda's; sleep om te verplaatsen, onderrand wijzigt de duur",h_views:"Welke wisselaars bovenaan verschijnen",h_tasks:"Openstaande taken voor vandaag – en achterstallige – verschijnen als chips. Afvinken kan op het bord („Taken afvinken op het bord” onder Uiterlijk) of in je taken-app",h_badges:"Kleine chips onder de persoonskop; klikken opent details",h_color:"Laat leeg voor de paletkleur",h_hidden:"Kolom start ingeklapt; een klik op de kop haalt hem terug",h_driver:"Ritten zoals “Mia ophalen” krijgen een bestuurder; de dagcheck waarschuwt als niemand rijdt of de bestuurder bezet is",h_ride_patterns:"Leeg = ophalen, brengen, rit, pick up, drop off …",h_birthday_age:"“Verjaardag Oma (1946)” of “Max *2019” wordt “… (wordt 80)”",h_private_patterns:"Tekst in titel of beschrijving, bijv. “#privé” – toont alleen “Privé” en de tijd",h_compact:"Kleinere lettertypes en krappere afstanden met één schakelaar",h_map_url:"{location} wordt vervangen, bijv. https://maps.apple.com/?q={location}",o_person:"Persoon",o_location:"Locatie",o_calendar:"Agenda",o_monday:"Maandag",o_sunday:"Zondag",o_today:"Vandaag (rollende week)",g_views:"🗓 Weergaves",g_layout:"📐 Indeling & grootte",g_filters:"🧹 Filters & opruimen",g_tasks:"✅ Taken, lijsten & maaltijden",l_show_tasks:"Taken op het bord",h_show_tasks:"Toont de takenlijsten van de personen (per persoon onder Personen → Takenlijsten) als chips, in de takenweergave en de teller",g_looks:"🎨 Uiterlijk (finetuning)",g_kiosk:"🖥 Kiosk & extra's",w_title:"👨‍👩‍👧‍👦 Welkom bij het gezinsbord!",w_text:"Klaar in twee klikken – de kaart herkent je gezin automatisch op basis van de persoons- en agenda-entiteiten in je Home Assistant.",w_detect:"✨ Stap 1: personen automatisch herkennen",w_hint:"Optioneel daarna: kies een profiel (hieronder) of stel de details in per groep. Natuurlijk kun je personen ook handmatig toevoegen:",w_empty:"＋ Leeg starten",p_tablet:"🖥 Wandtablet",p_tablet_title:"Volledig scherm, auto-fit, terug naar vandaag",p_phone:"📱 Telefoon",p_phone_title:"Agenda als startweergave, compacte kolommen",p_reset:"🧩 Standaard",p_reset_title:"Indelingsinstellingen herstellen",s_persons:"Personen",s_calendars:"Agenda's (kleur & label)",s_settings:"Instellingen",b_add_person:"＋ Persoon toevoegen",b_detect:"✨ Automatisch herkennen",b_up:"Omhoog",b_down:"Omlaag",b_remove:"Verwijderen",b_auto:"Automatisch",ph_label:"Eigen label",ph_icon:"Icoon, bijv. mdi:school",ph_title_field:"Titel uit veld (bijv. description)",cal_private:"Privé – toon alleen “Privé” en de tijd",cal_route:"Gedeeld – afspraken “Naam …” naar die persoon sturen (titelbegin ophalen)",cal_strip:"De naam daar uit de titel weglaten",cal_names:"Namen van personen tellen ook als afkorting",person_n:"Persoon",cal_hint_1:"Kleuren werken bij “Kleuren op basis van: agenda”, labels in het afspraakvenster. Icoon = mdi-icoon vóór de titel. “Titel uit veld” gebruikt bijv.",cal_hint_2:"in plaats van",cal_hint_3:"als afspraaktitel.",g_phone:"📱 Telefoon & prikbord",o_auto_phone:"Automatisch vinden (via de persoon)",l_notify:"Telefoon (companion-app)",h_notify:"Berichten van de wandtablet en ritherinneringen komen hier",l_eta:"Reistijd naar huis (sensor, minuten)",h_eta:"bijv. een Waze- of Google-reistijdsensor: “over 12 min thuis” zolang onderweg",l_pinboard:"Prikbord (takenlijst)",h_pinboard:"Open punten verschijnen als briefjes; iedereen voegt toe via telefoon of spraak",l_message_entity:"Wandberichten (input_text)",h_message_entity:"“Naam: tekst” in deze helper verschijnt groot op de wand; de automatiseringssjabloon schrijft antwoorden van de telefoon hierheen",l_message_hours:"Bericht tonen gedurende (uur)",mk_calendar:"＋ Nieuwe agenda",mk_list:"＋ Nieuwe takenlijst",mk_calendar_name:"Naam van de nieuwe agenda",mk_list_name:"Naam van de nieuwe lijst",mk_create:"Aanmaken",mk_cancel:"Annuleren",mk_busy:"Bezig …",mk_exists:"Er bestaat al een agenda of lijst met deze naam.",mk_no_entity:"Aangemaakt, maar de nieuwe entiteit verscheen niet – herlaad en kies hem met de hand.",mk_failed:"Kon niet worden aangemaakt.",mk_hint:"Maakt in Home Assistant een lokale agenda of lokale takenlijst aan en zet die bij deze persoon.",mk_tasks_suffix:"taken",l_person_filter:"Kiezen wiens plannen te zien zijn",h_person_filter:"Avatars boven het bord: tik er een aan om alleen die persoon te zien, “Iedereen” haalt iedereen terug. Elke telefoon onthoudt zijn keuze.",l_show_me:"Mijn eigen plannen eerst",h_show_me:"De persoon van de ingelogde Home Assistant-gebruiker staat vooraan of alleen. Een wandtablet met een eigen gebruiker toont nog steeds iedereen.",o_me_off:"Uit",o_me_first:"Ik eerst",o_me_only:"Alleen ik",l_show_presence:"Tonen waar iedereen echt was",h_show_presence:"“sinds 17:10” in de status en de plaatsen van vandaag als strook in de tijdlijn",l_ping_topics:"Berichtonderwerpen",h_ping_topics:"bijv. “🍽️ Het eten is klaar”; een “?” vooraan vraagt om antwoord",l_ride_push:"Ritherinnering aan de bestuurder (min vooraf, 0 = uit)",s_look:"Uiterlijk",st_classic:"Klassiek",st_planner:"Planner",st_blueprint:"Bouwtekening",st_aurora:"Aurora",st_concrete:"Beton & hout",st_night:"Sterrenhemel",st_contrast:"Hoog contrast",st_clear:"Helder",pal_default:"Standaard",pal_pastel:"Pastel",pal_vivid:"Fel",pal_earth:"Aardetinten",pal_colorblind:"Kleurenblind-veilig",pal_system:"Systeem",l_accent_color:"Accentkleur",l_now_color:"Nu-lijn",l_background_color:"Achtergrond",l_background_image:"Eigen achtergrondafbeelding",h_background_image:"bijv. /local/gezin.jpg of media-source://media_source/local/fotos/tuin.jpg",l_background_dim:"Afbeelding bedekt met de kaartkleur",h_background_dim:"Meer = tekst beter leesbaar, minder = meer van de afbeelding",l_ha_theme:"Thema voor deze kaart (geïnstalleerde Home Assistant-thema's)",h_ha_theme:"Geldt voor de stijl Klassiek; de andere stijlen hebben eigen kleuren. Licht en donker volgen Home Assistant.",look_hint:"A = uit je Home Assistant-thema. Lichte en donkere modus blijven werken; tekst blijft op elke achtergrond leesbaar."},fr:{l_title:"Titre de la carte",l_refresh_interval:"Actualisation auto (sec., 0 = désactivé)",l_view:"Vue par défaut",l_views:"Vues disponibles (sélecteur)",l_time_grid:"Grille horaire",l_start_hour:"Heure de début",l_end_hour:"Heure de fin",l_hour_height:"Hauteur par heure",l_hour_width:"Chronologie : largeur par heure",l_fit_height:"Ajustement auto : compresser la journée pour éviter le défilement",l_full_height:"Pleine hauteur : étirer jusqu'en bas de l'écran",l_trim_hours:"Masquer les heures vides aux extrémités",l_col_min_width:"Largeur min. de colonne par personne",l_background_hours:"Afficher les événements longs en bande de fond dès (h)",l_max_columns:"Colonnes max. par jour",l_first_day:"La semaine commence le",l_scroll_to_now:"Défilement auto vers l'heure actuelle",l_swipe:"Glisser pour changer de page",l_night_start:"Écran de nuit à partir de",l_night_end:"Écran de nuit jusqu'à",l_night_wake_entity:"Réveil par mouvement",l_screensaver_media:"Économiseur d'écran photo (dossier média)",l_screensaver_after:"Photos après (min sans contact)",l_screensaver_interval:"Secondes par photo",l_day_offset:"Commencer à (jours à partir d'aujourd'hui)",l_slim_header:"En-tête compact",l_color_by:"Colorer par",l_show_weekends:"Afficher le week-end",l_show_now_line:"Ligne de l'heure actuelle",l_dim_past:"Estomper les événements passés",l_show_progress:"Afficher la barre de progression",l_hide_patterns:"Masquer les événements",l_show_patterns:"Afficher uniquement les événements contenant",l_replace_patterns:"Remplacer les titres",l_filter_duplicates:"Fusionner les doublons",l_hide_past:"Agenda : masquer les jours passés",l_tentative_patterns:"Marquer comme provisoire",l_auto_icons:"Icônes auto par mot-clé",l_icon_patterns:"Règles d'icônes personnalisées",l_show_focus:"Barre « En cours / à suivre »",l_simple:"Mode simple (grands-parents, enfants)",h_simple:"Gros caractères, seulement maintenant/jour/tâches, personne ne modifie – regarder et cocher. Icônes et cases s’activent seules",l_event_qr:"Code QR dans l’événement",h_event_qr:"Scanner avec le téléphone : ajouter l’événement à son calendrier ou obtenir l’itinéraire",l_show_search:"Bouton de recherche (afficher seulement les événements contenant un texte)",l_task_check:"Cocher les tâches sur le tableau",h_task_check:"Une case à côté de chaque tâche la marque comme faite dans sa liste ; « Annuler » la rétablit.",l_show_overdue:"Compteur « en retard » à côté du titre",h_show_overdue:"Affiche « 3 en retard » tant que des tâches sont en retard ; disparaît quand tout est fait.",h_show_search:"Cherche dans le titre, le lieu, les notes et la personne sur la période affichée.",l_show_alerts:"Bilan du jour (doublons, creux, personne à la maison)",l_gap_min:"Signaler un creux dès (min, 0 = désactivé)",l_late_warning:"Avertir si encore à la maison (min avant, 0 = désactivé)",l_drag_drop:"Déplacer les événements par glisser-déposer (vue jour)",l_family_calendars:"Calendriers familiaux",l_mealie_entry:"Mealie (ingrédients de la recette)",h_mealie_entry:"Choisissez votre intégration Mealie : un repas sans ingrédients dans la note les reçoit de sa recette",l_meal_calendars:"Plan de repas (calendriers)",h_meal_calendars:"p. ex. le plan de repas Mealie ou un calendrier local : affiché en premier avec 🍽 ; un appui montre la recette et les ingrédients",l_shopping_list:"Liste de courses pour les ingrédients",h_shopping_list:"N’importe quelle liste todo (Bring!, locale …) : un appui y ajoute les ingrédients manquants",l_lock:"Verrou : seuls les admins modifient",h_lock:"Les autres utilisateurs peuvent regarder et cocher, mais pas créer, déplacer, modifier ou supprimer des événements ni ajouter des tâches",l_lists:"Listes côte à côte",h_lists:"Listes todo sous la vue jour (courses, ménage …) : cocher et ajouter directement",l_lists_by_name:"Répartir les éléments par prénom",h_lists_by_name:"« Mia : sortir les poubelles » sur une de ces listes devient une tâche de Mia – sur le tableau et dans la vue tâches",l_quick_add:"Événement en une phrase",h_quick_add:"« Ben football Saturday 11am » – qui, quoi, quand en allemand ou en anglais ; ouvre l’événement pour vérifier",l_ai_import:"Dates d’une lettre (AI Task)",h_ai_import:"Collez une lettre d’école ou un e-mail ; l’AI Task de Home Assistant trouve les dates, vous les vérifiez. Nécessite une entité AI Task",l_countdowns:"Comptes à rebours",l_countdown_days:"Horizon des comptes à rebours",l_weather_entity:"Entité météo",l_show_weather:"Afficher la météo",l_hide_empty_persons:"Semaine : masquer les personnes sans événement",l_week_dates:"Semaine : afficher la date sous le jour",l_auto_return:"Retour à la vue initiale après inactivité (min, 0 = désactivé)",l_event_size:"Taille de police des événements",l_radius:"Rayon des coins des blocs",l_past_opacity:"Opacité des événements passés",l_name:"Nom d'affichage",l_person:"Personne (avatar et statut)",l_calendar:"Calendriers (plusieurs possibles)",l_tasks:"Listes de tâches (les échéances apparaissent sur le tableau)",l_dnd_entity:"Ne pas déranger (capteur du téléphone)",h_dnd_entity:"Le capteur ne pas déranger (Android) ou concentration (iOS) de l’app : 🔕 sur le tableau, les messages arrivent en silence",l_present_entity:"Présent tant que … (entité)",h_present_entity:"p. ex. un input_boolean ou une personne : la colonne se replie tant qu’elle indique « absent » (off, not_home, 0)",l_present_state:"… a l’un de ces états",h_present_state:"Facultatif : les états qui veulent dire « présent », p. ex. « Papa » pour un input_select",l_present_from:"Présent la semaine du",h_present_from:"Garde alternée : n’importe quel jour d’une semaine où la personne est là",l_present_every:"… puis toutes les N semaines",h_present_every:"2 = une semaine sur deux",l_color:"Couleur personnalisée (hex, optionnel)",l_badges:"Badges (ex. batterie, capteurs)",l_hidden:"Masqué au démarrage",l_driver:"Conduit (chercher, déposer)",l_title_prefix:"Uniquement les événements avec cette abréviation (filtre tous les calendriers de la personne)",h_title_prefix:"Une abréviation par personne suffit, ex. R. Reconnu : « R: … », « R+B: … », « B/R - … », « [R] … », « … (R) » ; majuscules et accents sans importance. Plusieurs : séparer par « ; ».",h_claim_prefix:"Une abréviation par personne suffit, ex. R. Les communes (« R+B: … ») apparaissent dans chaque colonne nommée. Sur un calendrier partagé, le nom de la personne compte aussi.",l_claim_prefix:"Abréviation pour les calendriers partagés (recommandé)",l_ride_patterns:"Mots pour les trajets",l_private_patterns:"Événements privés",l_birthday_age:"Anniversaires avec âge",l_compact:"Disposition compacte",l_map_url:"Lien de carte (modèle)",h_scroll_to_now:"Vue jour sur l'heure actuelle, chronologie sur la ligne actuelle, agenda sur aujourd'hui",h_swipe:"Écrans tactiles : glisser à gauche ou à droite pour le jour, la semaine ou le mois suivant/précédent",h_night_start:"Tablette murale : horloge sombre et tamisée avec les prochains événements ; toucher réveille le tableau",h_night_end:"Matin : retour au tableau normal",h_screensaver_media:"Un dossier de Média, ex. media-source://media_source/local/photos – diaporama avec horloge après un temps sans contact ; toucher ramène le tableau",h_night_wake_entity:"Capteur de mouvement ou présence : lorsqu'il passe à « on », le tableau se réveille comme après un appui",h_day_offset:"0 = aujourd'hui, 1 = demain, -1 = hier. Pour un écran devant afficher le jour suivant",h_slim_header:"Les boutons des jours remontent sur la ligne de navigation et l'avatar se place à côté du nom – économise environ 40 px",h_hide_patterns:"Motifs de texte, ex. « Récréation » – les correspondances sont masquées",h_show_patterns:"Liste blanche : uniquement les événements dont le titre contient l'un des motifs",h_replace_patterns:"ex. « Vie de classe => Cours » (sans => le texte est supprimé)",h_tentative_patterns:"Les correspondances sont affichées en pointillés / translucides",h_filter_duplicates:"Un même événement présent dans plusieurs calendriers n'est affiché qu'une fois",h_hide_past:"La liste commence aujourd'hui. Revenir à une semaine précédente affiche toujours tout",h_auto_return:"Kiosque : revient à « aujourd'hui » après X minutes sans contact",h_background_hours:"0 = désactivé. Événements longs (garderie…) affichés en bande discrète",h_fit_height:"Compresse la journée jusqu'à ce que tout soit visible sans défiler",h_full_height:"Pour vue panneau / tablette murale",h_trim_hours:"Affiche uniquement les heures contenant réellement des événements",h_col_min_width:"En dessous de cette valeur, le tableau défile horizontalement",h_family_calendars:"Calendriers pour tous – jours fériés, poubelles, vacances scolaires. Affichés au-dessus des personnes, jamais comptés comme doublons",h_countdowns:'Vue actuelle : mots comme vacances ou anniversaire - les événements correspondants s\'affichent en puces "dans 12 jours"',h_countdown_days:"Nombre de jours à l'avance pour l'affichage des comptes à rebours (défaut 60)",h_weather_entity:"Prévisions du jour dans l'en-tête (emplacement HA)",h_auto_icons:"ex. médecin → 🩺, sport → 🏃, anniversaire → 🎂 (les titres avec emoji restent intacts)",h_icon_patterns:"Règles perso, ex. « Mamie => 👵 »",h_show_focus:"Barre compacte au-dessus des vues : ce qui est en cours / ce qui suit",h_show_alerts:"Puces au-dessus des vues jour et chronologie : personne réservée deux fois, créneau sans surveillance entre deux événements, ou tout le monde absent en même temps",h_gap_min:"Durée minimale d'un creux entre deux événements d'une personne avant de déclencher une alerte",h_late_warning:"Un événement avec lieu commence bientôt et l'entité personne indique toujours à la maison : alerte dans le bilan du jour et la vue actuelle",h_drag_drop:"Calendriers modifiables uniquement ; glisser pour déplacer, bord inférieur pour changer la durée",h_views:"Quels sélecteurs apparaissent en haut",h_tasks:"Les tâches ouvertes dues aujourd'hui – et en retard – s'affichent en puces. Cochez-les sur le tableau (« Cocher les tâches sur le tableau » sous Apparence) ou dans votre application todo",h_badges:"Petites puces sous l'en-tête de la personne ; cliquer ouvre les détails",h_color:"Laisser vide pour utiliser la couleur de la palette",h_hidden:"La colonne démarre réduite ; un clic sur l'en-tête la rétablit",h_driver:"Les trajets comme « chercher Mia » reçoivent un conducteur ; le bilan du jour avertit si personne ne conduit ou si le conducteur est occupé",h_ride_patterns:"Vide = chercher, déposer, trajet, pick up, drop off …",h_birthday_age:"« Anniversaire Mamie (1946) » ou « Max *2019 » s'affiche « … (aura 80 ans) »",h_private_patterns:"Texte dans le titre ou la description, ex. « #privé » – affiche uniquement « Privé » et l'heure",h_compact:"Polices plus petites et espacements réduits en un seul bouton",h_map_url:"{location} est remplacé, ex. https://maps.apple.com/?q={location}",o_person:"Personne",o_location:"Lieu",o_calendar:"Calendrier",o_monday:"Lundi",o_sunday:"Dimanche",o_today:"Aujourd'hui (semaine glissante)",g_views:"🗓 Vues",g_layout:"📐 Disposition et taille",g_filters:"🧹 Filtres et nettoyage",g_tasks:"✅ Tâches, listes & repas",l_show_tasks:"Tâches sur le tableau",h_show_tasks:"Affiche les listes de tâches des personnes (par personne sous Personnes → Listes de tâches) en puces, dans la vue tâches et le compteur",g_looks:"🎨 Apparence (réglages fins)",g_kiosk:"🖥 Kiosque et extras",w_title:"👨‍👩‍👧‍👦 Bienvenue sur le tableau familial !",w_text:"Prêt en deux clics – la carte détecte automatiquement votre famille à partir des entités personne et calendrier de votre Home Assistant.",w_detect:"✨ Étape 1 : détecter les personnes automatiquement",w_hint:"Ensuite, en option : choisissez un profil (ci-dessous) ou affinez les réglages dans les groupes. Vous pouvez aussi ajouter des personnes manuellement :",w_empty:"＋ Démarrer à vide",p_tablet:"🖥 Tablette murale",p_tablet_title:"Plein écran, ajustement auto, retour à aujourd'hui",p_phone:"📱 Téléphone",p_phone_title:"Agenda comme vue de départ, colonnes compactes",p_reset:"🧩 Défaut",p_reset_title:"Réinitialiser les paramètres de disposition",s_persons:"Personnes",s_calendars:"Calendriers (couleur et libellé)",s_settings:"Paramètres",b_add_person:"＋ Ajouter une personne",b_detect:"✨ Détecter automatiquement",b_up:"Monter",b_down:"Descendre",b_remove:"Supprimer",b_auto:"Automatique",ph_label:"Libellé personnalisé",ph_icon:"Icône, ex. mdi:school",ph_title_field:"Titre depuis le champ (ex. description)",cal_private:"Privé – afficher uniquement « Privé » et l'heure",cal_route:"Partagé – envoyer les événements « Nom … » à cette personne (préfixe à récupérer)",cal_strip:"Retirer le nom du titre dans sa colonne",cal_names:"Les prénoms comptent aussi comme abréviations",person_n:"Personne",cal_hint_1:"Les couleurs s'appliquent avec « Colorer par : calendrier », les libellés dans la boîte de dialogue. Icône = icône mdi devant le titre. « Titre depuis le champ » utilise ex.",cal_hint_2:"au lieu de",cal_hint_3:"comme titre d'événement.",g_phone:"📱 Téléphone et tableau d'affichage",o_auto_phone:"Trouver automatiquement (via la personne)",l_notify:"Téléphone (application compagnon)",h_notify:"Les messages de la tablette murale et les rappels de trajet arrivent ici",l_eta:"Temps de trajet jusqu'à la maison (capteur, minutes)",h_eta:"ex. un capteur de temps de trajet Waze ou Google : « à la maison dans 12 min » en déplacement",l_pinboard:"Tableau d'affichage (liste de tâches)",h_pinboard:"Les éléments ouverts apparaissent en notes ; chacun ajoute depuis le téléphone ou à la voix",l_message_entity:"Messages muraux (input_text)",h_message_entity:"« Nom : texte » dans cet assistant s'affiche en grand au mur ; le modèle d'automatisation y écrit les réponses du téléphone",l_message_hours:"Afficher un message pendant (heures)",mk_calendar:"＋ Nouveau calendrier",mk_list:"＋ Nouvelle liste de tâches",mk_calendar_name:"Nom du nouveau calendrier",mk_list_name:"Nom de la nouvelle liste",mk_create:"Créer",mk_cancel:"Annuler",mk_busy:"Création …",mk_exists:"Un calendrier ou une liste porte déjà ce nom.",mk_no_entity:"Créé, mais la nouvelle entité n'est pas apparue – rechargez et choisissez-la à la main.",mk_failed:"Création impossible.",mk_hint:"Crée un calendrier local ou une liste de tâches locale dans Home Assistant et l'attribue à cette personne.",mk_tasks_suffix:"tâches",l_person_filter:"Choisir quels plannings afficher",h_person_filter:"Avatars au-dessus du tableau : touchez-en un pour ne voir que cette personne, « Tous » ramène tout le monde. Chaque téléphone garde son choix.",l_show_me:"Mes plannings d'abord",h_show_me:"La personne de l'utilisateur Home Assistant connecté passe en premier, ou seule. Une tablette murale avec son propre utilisateur montre toujours tout le monde.",o_me_off:"Désactivé",o_me_first:"Moi d'abord",o_me_only:"Seulement moi",l_show_presence:"Montrer où chacun était vraiment",h_show_presence:"« depuis 17:10 » dans le statut, et les lieux du jour en bande dans la chronologie",l_ping_topics:"Sujets de message",h_ping_topics:"ex. « 🍽️ À table ! » ; un « ? » au début demande une réponse",l_ride_push:"Rappel de trajet au conducteur (min avant, 0 = désactivé)",s_look:"Apparence",st_classic:"Classique",st_planner:"Agenda papier",st_blueprint:"Plan d'architecte",st_aurora:"Aurore",st_concrete:"Béton et bois",st_night:"Ciel étoilé",st_contrast:"Contraste élevé",st_clear:"Épuré",pal_default:"Standard",pal_pastel:"Pastel",pal_vivid:"Vif",pal_earth:"Tons terre",pal_colorblind:"Adapté au daltonisme",pal_system:"Système",l_accent_color:"Couleur d'accent",l_now_color:"Ligne de l'heure actuelle",l_background_color:"Arrière-plan",l_background_image:"Image de fond personnelle",h_background_image:"p. ex. /local/famille.jpg ou media-source://media_source/local/photos/jardin.jpg",l_background_dim:"Image couverte par la couleur de la carte",h_background_dim:"Plus = texte plus lisible, moins = plus d’image",l_ha_theme:"Thème pour cette carte (thèmes Home Assistant installés)",h_ha_theme:"S'applique au style Classique ; les autres styles ont leurs propres couleurs. Clair et sombre suivent Home Assistant.",look_hint:"A = selon votre thème Home Assistant. Les modes clair et sombre continuent de fonctionner ; le texte reste lisible sur tout fond."},es:{l_title:"Título de la tarjeta",l_refresh_interval:"Actualización automática (seg., 0 = desactivado)",l_view:"Vista predeterminada",l_views:"Vistas disponibles (selector)",l_time_grid:"Cuadrícula de tiempo",l_start_hour:"Hora de inicio",l_end_hour:"Hora de fin",l_hour_height:"Altura por hora",l_hour_width:"Línea de tiempo: ancho por hora",l_fit_height:"Autoajuste: comprimir el día para que quepa sin desplazar",l_full_height:"Altura completa: estirar hasta el borde inferior de la pantalla",l_trim_hours:"Ocultar horas vacías en los extremos",l_col_min_width:"Ancho mín. de columna por persona",l_background_hours:"Mostrar eventos largos como banda de fondo desde (h)",l_max_columns:"Máx. de columnas por día",l_first_day:"La semana empieza el",l_scroll_to_now:"Desplazamiento automático a ahora",l_swipe:"Deslizar para pasar página",l_night_start:"Pantalla nocturna desde",l_night_end:"Pantalla nocturna hasta",l_night_wake_entity:"Despertar con movimiento",l_screensaver_media:"Salvapantallas de fotos (carpeta multimedia)",l_screensaver_after:"Fotos tras (min sin tocar)",l_screensaver_interval:"Segundos por foto",l_day_offset:"Empezar en (días desde hoy)",l_slim_header:"Encabezado compacto",l_color_by:"Colorear por",l_show_weekends:"Mostrar fin de semana",l_show_now_line:"Línea de hora actual",l_dim_past:"Atenuar eventos pasados",l_show_progress:"Mostrar barra de progreso",l_hide_patterns:"Ocultar eventos",l_show_patterns:"Mostrar solo eventos que coincidan con",l_replace_patterns:"Reemplazar títulos",l_filter_duplicates:"Combinar eventos duplicados",l_hide_past:"Agenda: ocultar días pasados",l_tentative_patterns:"Marcar como provisional",l_auto_icons:"Iconos automáticos por palabra clave",l_icon_patterns:"Reglas de iconos personalizadas",l_show_focus:"Barra «Ahora / próximo»",l_simple:"Modo sencillo (abuelos, niños)",h_simple:"Letra grande, solo ahora/día/tareas, nadie edita – mirar y marcar. Iconos y casillas se activan solos",l_event_qr:"Código QR en el evento",h_event_qr:"Escanéalo con el teléfono: añade el evento a tu calendario o ve la ruta",l_show_search:"Botón de búsqueda (mostrar solo eventos con un texto)",l_task_check:"Marcar tareas en el panel",h_task_check:"Una casilla junto a cada tarea la marca como hecha en su lista; «Deshacer» la recupera.",l_show_overdue:"Contador de atrasadas junto al título",h_show_overdue:"Muestra «3 atrasadas» mientras haya tareas atrasadas; desaparece cuando todo está hecho.",h_show_search:"Busca en título, lugar, notas y persona en el periodo mostrado.",l_show_alerts:"Revisión del día (dobles reservas, huecos, nadie en casa)",l_gap_min:"Marcar un hueco desde (min, 0 = desactivado)",l_late_warning:"Avisar si sigue en casa (min antes, 0 = desactivado)",l_drag_drop:"Mover eventos arrastrando (vista diaria)",l_family_calendars:"Calendarios familiares",l_mealie_entry:"Mealie (ingredientes de la receta)",h_mealie_entry:"Elige tu integración de Mealie: una comida sin ingredientes en la nota los toma de su receta",l_meal_calendars:"Plan de comidas (calendarios)",h_meal_calendars:"p. ej. el plan de comidas de Mealie o un calendario local: aparece primero con 🍽; al tocar muestra la receta y los ingredientes",l_shopping_list:"Lista de la compra para ingredientes",h_shopping_list:"Cualquier lista todo (Bring!, local …): al tocar añade los ingredientes que faltan",l_lock:"Bloqueo: solo los administradores cambian",h_lock:"Los demás usuarios pueden mirar y marcar, pero no crear, mover, editar ni borrar eventos ni añadir tareas",l_lists:"Listas una al lado de otra",h_lists:"Listas todo bajo la vista de día (compra, casa …): marcar y añadir allí mismo",l_lists_by_name:"Repartir elementos por nombre",h_lists_by_name:"«Mia: sacar la basura» en una de estas listas aparece como tarea de Mia, en el tablero y en la vista de tareas",l_quick_add:"Evento en una frase",h_quick_add:"«Ben football Saturday 11am» – quién, qué, cuándo en alemán o inglés; abre el evento para revisarlo",l_ai_import:"Fechas de una carta (AI Task)",h_ai_import:"Pega una carta del colegio o un correo; el AI Task de Home Assistant encuentra las fechas y tú las revisas. Necesita una entidad AI Task",l_countdowns:"Cuentas atrás",l_countdown_days:"Días de antelación en cuentas atrás",l_weather_entity:"Entidad meteorológica",l_show_weather:"Mostrar el tiempo",l_hide_empty_persons:"Semana: ocultar personas sin eventos",l_week_dates:"Semana: mostrar la fecha bajo el día",l_auto_return:"Volver a la vista inicial tras inactividad (min, 0 = desactivado)",l_event_size:"Tamaño de fuente de eventos",l_radius:"Radio de las esquinas de los bloques",l_past_opacity:"Opacidad de eventos pasados",l_name:"Nombre para mostrar",l_person:"Persona (avatar y estado)",l_calendar:"Calendarios (varios posibles)",l_tasks:"Listas de tareas (las pendientes aparecen en el panel)",l_dnd_entity:"No molestar (sensor del teléfono)",h_dnd_entity:"El sensor de no molestar (Android) o concentración (iOS) de la app: 🔕 en el panel, los mensajes llegan en silencio",l_present_entity:"Presente mientras … (entidad)",h_present_entity:"p. ej. un input_boolean o una persona: la columna se pliega mientras indique «no está» (off, not_home, 0)",l_present_state:"… tenga uno de estos estados",h_present_state:"Opcional: los estados que significan «está», p. ej. «Papá» en un input_select",l_present_from:"Presente la semana del",h_present_from:"Custodia alterna: cualquier día de una semana en que la persona está",l_present_every:"… y luego cada N semanas",h_present_every:"2 = una semana sí y otra no",l_color:"Color personalizado (hex, opcional)",l_badges:"Insignias (p. ej., batería, sensores)",l_hidden:"Oculto al iniciar",l_driver:"Conduce (recogidas, llevadas)",l_title_prefix:"Solo eventos con esta abreviatura (filtra todos los calendarios de la persona)",h_title_prefix:"Basta una abreviatura por persona, p. ej., R. Se reconoce «R: …», «R+B: …», «B/R - …», «[R] …», «… (R)»; mayúsculas y acentos dan igual. Varias: separar con «;».",h_claim_prefix:"Basta una abreviatura por persona, p. ej., R. Las conjuntas («R+B: …») aparecen en cada columna nombrada. En un calendario compartido también cuenta el nombre de la persona.",l_claim_prefix:"Abreviatura para calendarios compartidos (recomendado)",l_ride_patterns:"Palabras para trayectos",l_private_patterns:"Eventos privados",l_birthday_age:"Cumpleaños con edad",l_compact:"Diseño compacto",l_map_url:"Enlace de mapa (plantilla)",h_scroll_to_now:"Vista diaria a la hora actual, línea de tiempo a la línea actual, agenda a hoy",h_swipe:"Pantallas táctiles: desliza a izquierda o derecha para el día, semana o mes siguiente o anterior",h_night_start:"Tablet de pared: reloj oscuro y atenuado con los próximos eventos; un toque despierta el panel",h_night_end:"Mañana: vuelta al panel normal",h_screensaver_media:"Una carpeta de Medios, p. ej., media-source://media_source/local/photos – presentación con reloj tras un tiempo sin tocar; un toque devuelve el panel",h_night_wake_entity:"Sensor de movimiento o presencia: cuando reporta «on», el panel se despierta como tras un toque",h_day_offset:"0 = hoy, 1 = mañana, -1 = ayer. Para una pantalla que deba mostrar el día siguiente",h_slim_header:"Los botones de días suben a la barra de navegación y el avatar se sitúa junto al nombre – ahorra unos 40 px",h_hide_patterns:"Patrones de texto, p. ej., «Recreo» – las coincidencias se ocultan",h_show_patterns:"Lista permitida: solo eventos cuyo título contenga uno de los patrones",h_replace_patterns:"p. ej., «Tutoría => Clase» (sin => el texto se elimina)",h_tentative_patterns:"Las coincidencias se dibujan con línea discontinua / translúcidas",h_filter_duplicates:"El mismo evento en varios calendarios se muestra solo una vez",h_hide_past:"La lista empieza hoy. Al retroceder a una semana anterior se sigue mostrando todo",h_auto_return:"Quiosco: vuelve a «hoy» tras X minutos sin tocar la pantalla",h_background_hours:"0 = desactivado. Eventos largos (comedor, extraescolares…) como una banda sutil",h_fit_height:"Comprime el día hasta que todo sea visible sin desplazarse",h_full_height:"Para vista de panel / tablet de pared",h_trim_hours:"Muestra solo las horas que realmente contienen eventos",h_col_min_width:"Por debajo de este valor, el panel se desplaza horizontalmente",h_family_calendars:"Calendarios para todos – festivos, recogida de basura, vacaciones escolares. Se muestran sobre las personas y nunca cuentan como doble reserva",h_countdowns:'Vista actual: palabras como vacaciones o cumpleaños - los eventos coincidentes se muestran como etiquetas "en 12 días"',h_countdown_days:"Cuántos días hacia adelante se muestran las cuentas atrás (por defecto 60)",h_weather_entity:"Pronóstico diario en el encabezado (ubicación de HA)",h_auto_icons:"p. ej., médico → 🩺, deporte → 🏃, cumpleaños → 🎂 (los títulos con emoji no se modifican)",h_icon_patterns:"Reglas propias, p. ej., «Abuela => 👵»",h_show_focus:"Barra compacta sobre las vistas: qué está en curso / qué viene después",h_show_alerts:"Etiquetas sobre las vistas de día y línea de tiempo: una persona con doble reserva, un hueco sin supervisar entre dos eventos o todos fuera a la vez",h_gap_min:"Cuánto debe durar un hueco entre dos eventos de una persona para que merezca una advertencia",h_late_warning:"Un evento con ubicación empieza pronto y la entidad de la persona aún indica en casa: aviso en la revisión del día y en la vista actual",h_drag_drop:"Solo calendarios editables; arrastrar para mover, el borde inferior cambia la duración",h_views:"Qué selectores aparecen en la parte superior",h_tasks:"Las tareas pendientes para hoy – y las atrasadas – aparecen como etiquetas. Márcalas en el panel («Marcar tareas en el panel» en Apariencia) o en tu app de tareas",h_badges:"Pequeñas etiquetas bajo el encabezado de la persona; al hacer clic se abren los detalles",h_color:"Dejar vacío para usar el color de la paleta",h_hidden:"La columna inicia plegada; un clic en el encabezado la vuelve a mostrar",h_driver:"Trayectos como «recoger a Mia» reciben un conductor; la revisión del día avisa si nadie conduce o si el conductor está ocupado",h_ride_patterns:"Vacío = recoger, llevar, trayecto, pick up, drop off …",h_birthday_age:"«Cumpleaños de la abuela (1946)» o «Max *2019» se muestra como «… (cumple 80)»",h_private_patterns:"Texto en el título o descripción, p. ej., «#privado» – muestra solo «Privado» y la hora",h_compact:"Fuentes más pequeñas y espaciado más ajustado con un solo interruptor",h_map_url:"Se sustituye {location}, p. ej., https://maps.apple.com/?q={location}",o_person:"Persona",o_location:"Ubicación",o_calendar:"Calendario",o_monday:"Lunes",o_sunday:"Domingo",o_today:"Hoy (semana continua)",g_views:"🗓 Vistas",g_layout:"📐 Diseño y tamaño",g_filters:"🧹 Filtros y limpieza",g_tasks:"✅ Tareas, listas y comidas",l_show_tasks:"Tareas en el panel",h_show_tasks:"Muestra las listas de tareas de las personas (por persona en Personas → Listas de tareas) como etiquetas, en la vista de tareas y el contador",g_looks:"🎨 Apariencia (ajustes finos)",g_kiosk:"🖥 Quiosco y extras",w_title:"👨‍👩‍👧‍👦 ¡Bienvenido al panel familiar!",w_text:"Listo en dos clics – la tarjeta detecta a tu familia automáticamente a partir de las entidades de persona y calendario de tu Home Assistant.",w_detect:"✨ Paso 1: detectar personas automáticamente",w_hint:"Opcionalmente después: elige un perfil (abajo) o ajusta los detalles en los grupos. Por supuesto, también puedes añadir personas manualmente:",w_empty:"＋ Empezar vacío",p_tablet:"🖥 Tablet de pared",p_tablet_title:"Pantalla completa, autoajuste, volver a hoy",p_phone:"📱 Teléfono",p_phone_title:"Agenda como vista inicial, columnas compactas",p_reset:"🧩 Predeterminado",p_reset_title:"Restablecer los ajustes de diseño",s_persons:"Personas",s_calendars:"Calendarios (color y etiqueta)",s_settings:"Ajustes",b_add_person:"＋ Añadir persona",b_detect:"✨ Detectar automáticamente",b_up:"Subir",b_down:"Bajar",b_remove:"Eliminar",b_auto:"Automático",ph_label:"Etiqueta personalizada",ph_icon:"Icono, p. ej., mdi:school",ph_title_field:"Título desde campo (p. ej., description)",cal_private:"Privado – mostrar solo «Privado» y la hora",cal_route:"Compartido – enviar eventos «Nombre …» a esa persona (prefijo a recoger)",cal_strip:"Quitar el nombre del título allí",cal_names:"Los nombres de las personas también cuentan como abreviatura",person_n:"Persona",cal_hint_1:"Los colores se aplican con «Colorear por: calendario», las etiquetas en el diálogo del evento. Icono = icono mdi delante del título. «Título desde campo» usa p. ej.",cal_hint_2:"en lugar de",cal_hint_3:"como título del evento.",g_phone:"📱 Teléfono y tablón",o_auto_phone:"Encontrar automáticamente (a través de la persona)",l_notify:"Teléfono (app companion)",h_notify:"Aquí llegan los mensajes de la tablet de pared y los recordatorios de trayectos",l_eta:"Tiempo de viaje a casa (sensor, minutos)",h_eta:"p. ej., un sensor de tiempo de viaje de Waze o Google: «en casa en 12 min» mientras está fuera",l_pinboard:"Tablón (lista de tareas)",h_pinboard:"Los elementos abiertos aparecen como notas; cualquiera añade desde el teléfono o por voz",l_message_entity:"Mensajes de pared (input_text)",h_message_entity:"«Nombre: texto» en este ayudante se muestra en grande en la pared; la plantilla de automatización escribe aquí las respuestas del teléfono",l_message_hours:"Mostrar un mensaje durante (horas)",mk_calendar:"＋ Nuevo calendario",mk_list:"＋ Nueva lista de tareas",mk_calendar_name:"Nombre del nuevo calendario",mk_list_name:"Nombre de la nueva lista",mk_create:"Crear",mk_cancel:"Cancelar",mk_busy:"Creando …",mk_exists:"Ya existe un calendario o una lista con este nombre.",mk_no_entity:"Creado, pero la nueva entidad no apareció: recarga y elígela a mano.",mk_failed:"No se pudo crear.",mk_hint:"Crea un calendario local o una lista de tareas local en Home Assistant y la asigna a esta persona.",mk_tasks_suffix:"tareas",l_person_filter:"Elegir qué planes se ven",h_person_filter:"Avatares sobre el tablero: toca uno para ver solo a esa persona, «Todos» trae a todos de vuelta. Cada teléfono recuerda su elección.",l_show_me:"Mis planes primero",h_show_me:"La persona del usuario de Home Assistant conectado va primero, o sola. Una tableta de pared con su propio usuario sigue mostrando a todos.",o_me_off:"Desactivado",o_me_first:"Yo primero",o_me_only:"Solo yo",l_show_presence:"Mostrar dónde estuvo realmente cada uno",h_show_presence:"«desde 17:10» en el estado, y los lugares de hoy como franja en la línea de tiempo",l_ping_topics:"Temas de mensaje",h_ping_topics:"p. ej., «🍽️ La comida está lista»; un «?» delante pide respuesta",l_ride_push:"Recordatorio de trayecto al conductor (min antes, 0 = desactivado)",s_look:"Apariencia",st_classic:"Clásico",st_planner:"Agenda",st_blueprint:"Plano",st_aurora:"Aurora",st_concrete:"Hormigón y madera",st_night:"Cielo nocturno",st_contrast:"Alto contraste",st_clear:"Claro",pal_default:"Estándar",pal_pastel:"Pastel",pal_vivid:"Vivo",pal_earth:"Tonos tierra",pal_colorblind:"Apto para daltonismo",pal_system:"Sistema",l_accent_color:"Color de acento",l_now_color:"Línea de hora actual",l_background_color:"Fondo",l_background_image:"Imagen de fondo propia",h_background_image:"p. ej. /local/familia.jpg o media-source://media_source/local/fotos/jardin.jpg",l_background_dim:"Imagen cubierta por el color de la tarjeta",h_background_dim:"Más = texto más legible, menos = más imagen",l_ha_theme:"Tema para esta tarjeta (temas de Home Assistant instalados)",h_ha_theme:"Se aplica al estilo Clásico; los demás estilos traen sus propios colores. Claro y oscuro siguen a Home Assistant.",look_hint:"A = según tu tema de Home Assistant. Los modos claro y oscuro siguen funcionando; el texto sigue legible sobre cualquier fondo."}};function ha(e,t){return ca[e]?.[t]??da[t]??t}const pa=["now","day","timeline","week","month","agenda","tasks"],_a=["day","timeline","week","month","agenda"],ua=["drag_drop","show_now_line","show_progress","dim_past","show_tasks"],ma=[{name:"name",selector:{text:{}}},{name:"person",selector:{entity:{filter:{domain:"person"}}}},{name:"calendar",selector:{entity:{filter:{domain:"calendar"},multiple:!0}}},{name:"title_prefix",selector:{text:{}}},{name:"claim_prefix",selector:{text:{}}},{name:"badges",selector:{entity:{multiple:!0}}},{name:"color",selector:{text:{}}},{name:"hidden",selector:{boolean:{}}},{name:"driver",selector:{boolean:{}}},{name:"dnd_entity",selector:{entity:{filter:[{domain:"sensor"},{domain:"binary_sensor"}]}}},{name:"present_entity",selector:{entity:{}}},{name:"present_state",selector:{text:{multiple:!0}}},{name:"present_from",selector:{date:{}}},{name:"present_every",selector:{number:{min:1,max:8,step:1,mode:"box"}}}],fa={name:"tasks",selector:{entity:{filter:{domain:"todo"},multiple:!0}}},ga=(e,t,a)=>({name:"",type:"expandable",title:e,icon:t,schema:a});class ba extends oe{constructor(){super(...arguments),this._t=e=>ha(this._lang,e),this._label=e=>{const t=`l_${e.name}`,a=ha(this._lang,t);return a===t?e.name:a},this._helper=e=>{const t=`h_${e.name}`,a=ha(this._lang,t);return a===t?void 0:a}}setConfig(e){this._config=e}get _persons(){return Array.isArray(this._config.persons)?this._config.persons:[]}get _lang(){return Xe(this.hass)}_personSchema(){const e=Object.keys(this.hass?.states??{}).some(e=>e.startsWith("todo.")),t=e?[...ma,fa]:[...ma],a=Object.keys(this.hass?.services?.notify??{}).filter(e=>e.startsWith("mobile_app_")).sort();return[...t,{name:"notify",selector:{select:{mode:"dropdown",custom_value:!0,options:[{value:"auto",label:this._t("o_auto_phone")},...a.map(e=>({value:e,label:e.replace(/^mobile_app_/,"")}))]}}},{name:"eta",selector:{entity:{filter:{domain:"sensor"}}}}]}_viewOptions(){return pa.map(e=>({value:e,label:et(this.hass,e)}))}get _isFresh(){return!this._persons.some(e=>e.name||e.person||e.calendar)}get _settingsData(){const e={...this._config,time_grid:String(this._config.time_grid??30),show_me:this._config.show_me??"off"};for(const t of ua)e[t]=!1!==this._config[t];return e}_schema(){const e=this._config,t=Array.isArray(e.views)&&e.views.length?e.views:_a,a=t.includes("day"),i=t.includes("timeline"),n=t.includes("week"),s=(this._persons??[]).some(e=>Array.isArray(e.tasks)?e.tasks.length>0:!!e.tasks),r=[];(a||i)&&r.push({name:"start_hour",selector:{number:{min:0,max:23,mode:"box"}}},{name:"end_hour",selector:{number:{min:1,max:24,mode:"box"}}},{name:"trim_hours",selector:{boolean:{}}}),a&&r.push({name:"hour_height",selector:{number:{min:40,max:96,step:4,mode:"slider",unit_of_measurement:"px"}}},{name:"fit_height",selector:{boolean:{}}},{name:"col_min_width",selector:{number:{min:60,max:400,step:10,mode:"slider",unit_of_measurement:"px"}}},{name:"max_columns",selector:{number:{min:1,max:8,step:1,mode:"slider"}}},{name:"background_hours",selector:{number:{min:0,max:12,step:1,mode:"slider",unit_of_measurement:"h"}}}),i&&r.push({name:"hour_width",selector:{number:{min:48,max:240,step:8,mode:"slider",unit_of_measurement:"px"}}}),r.push({name:"slim_header",selector:{boolean:{}}},{name:"full_height",selector:{boolean:{}}});const o=[{name:"auto_return",selector:{number:{min:0,max:60,step:1,mode:"box",unit_of_measurement:"min"}}},{name:"scroll_to_now",selector:{boolean:{}}},{name:"lock",selector:{boolean:{}}},{name:"swipe",selector:{boolean:{}}},{name:"night_start",selector:{time:{}}},{name:"night_end",selector:{time:{}}},{name:"screensaver_media",selector:{text:{}}},...e.screensaver_media?[{name:"screensaver_after",selector:{number:{min:1,max:120,step:1,mode:"slider",unit_of_measurement:"min"}}},{name:"screensaver_interval",selector:{number:{min:5,max:300,step:5,mode:"slider",unit_of_measurement:"s"}}}]:[],...e.night_start?[{name:"night_wake_entity",selector:{entity:{filter:{domain:["binary_sensor","input_boolean"]},multiple:!0}}}]:[],{name:"show_now_line",selector:{boolean:{}}},{name:"show_progress",selector:{boolean:{}}},{name:"family_calendars",selector:{entity:{filter:{domain:"calendar"},multiple:!0}}},...t.includes("now")?[{name:"countdowns",selector:{text:{multiple:!0}}}]:[],...t.includes("now")&&(e.countdowns?.length??0)>0?[{name:"countdown_days",selector:{number:{min:1,max:366,mode:"box",unit_of_measurement:"d"}}}]:[],{name:"weather_entity",selector:{entity:{filter:{domain:"weather"}}}},{name:"map_url",selector:{text:{}}}];return e.weather_entity&&o.push({name:"show_weather",selector:{boolean:{}}}),o.push({name:"refresh_interval",selector:{number:{min:0,max:3600,mode:"box",unit_of_measurement:"s"}}}),[{name:"title",selector:{text:{}}},ga(this._t("g_views"),"mdi:calendar-multiselect",[{name:"view",selector:{select:{mode:"dropdown",options:this._viewOptions()}}},{name:"views",selector:{select:{multiple:!0,options:this._viewOptions()}}},{name:"time_grid",selector:{select:{mode:"dropdown",options:[{value:"60",label:"60 min"},{value:"30",label:"30 min"},{value:"15",label:"15 min"}]}}},{name:"first_day",selector:{select:{mode:"dropdown",options:[{value:"monday",label:this._t("o_monday")},{value:"sunday",label:this._t("o_sunday")},{value:"today",label:this._t("o_today")}]}}},{name:"show_weekends",selector:{boolean:{}}},{name:"day_offset",selector:{number:{min:-14,max:14,step:1,mode:"box",unit_of_measurement:"d"}}}]),ga(this._t("g_tasks"),"mdi:checkbox-marked-outline",[{name:"show_tasks",selector:{boolean:{}}},...s&&!1!==e.show_tasks?[{name:"task_check",selector:{boolean:{}}},{name:"show_overdue",selector:{boolean:{}}}]:[],{name:"lists",selector:{entity:{filter:{domain:"todo"},multiple:!0}}},...(Array.isArray(e.lists)?e.lists.length:e.lists)?[{name:"lists_by_name",selector:{boolean:{}}}]:[],{name:"meal_calendars",selector:{entity:{filter:{domain:"calendar"},multiple:!0}}},...e.meal_calendars?[{name:"shopping_list",selector:{entity:{filter:{domain:"todo"}}}},{name:"mealie_entry",selector:{config_entry:{integration:"mealie"}}}]:[]]),ga(this._t("g_layout"),"mdi:resize",r),ga(this._t("g_filters"),"mdi:broom",[{name:"hide_patterns",selector:{text:{multiple:!0}}},{name:"show_patterns",selector:{text:{multiple:!0}}},{name:"replace_patterns",selector:{text:{multiple:!0}}},{name:"filter_duplicates",selector:{boolean:{}}},...t.includes("agenda")?[{name:"hide_past",selector:{boolean:{}}}]:[],{name:"tentative_patterns",selector:{text:{multiple:!0}}},{name:"birthday_age",selector:{boolean:{}}},{name:"private_patterns",selector:{text:{multiple:!0}}},{name:"ride_patterns",selector:{text:{multiple:!0}}},...n?[{name:"hide_empty_persons",selector:{boolean:{}}},{name:"week_dates",selector:{boolean:{}}}]:[]]),ga(this._t("g_looks"),"mdi:palette",[{name:"show_focus",selector:{boolean:{}}},{name:"simple",selector:{boolean:{}}},{name:"show_search",selector:{boolean:{}}},{name:"event_qr",selector:{boolean:{}}},{name:"quick_add",selector:{boolean:{}}},{name:"ai_import",selector:{entity:{filter:{domain:"ai_task"}}}},{name:"show_alerts",selector:{boolean:{}}},{name:"late_warning",selector:{number:{min:0,max:120,step:5,mode:"slider",unit_of_measurement:"min"}}},...e.show_alerts?[{name:"gap_min",selector:{number:{min:0,max:240,step:15,mode:"slider",unit_of_measurement:"min"}}}]:[],{name:"drag_drop",selector:{boolean:{}}},{name:"compact",selector:{boolean:{}}},{name:"auto_icons",selector:{boolean:{}}},...e.auto_icons?[{name:"icon_patterns",selector:{text:{multiple:!0}}}]:[],{name:"color_by",selector:{select:{mode:"dropdown",options:[{value:"person",label:this._t("o_person")},{value:"location",label:this._t("o_location")},{value:"calendar",label:this._t("o_calendar")}]}}},{name:"dim_past",selector:{boolean:{}}},{name:"event_size",selector:{number:{min:9,max:16,step:.5,mode:"slider",unit_of_measurement:"px"}}},{name:"radius",selector:{number:{min:0,max:18,step:1,mode:"slider",unit_of_measurement:"px"}}},{name:"past_opacity",selector:{number:{min:10,max:100,step:5,mode:"slider",unit_of_measurement:"%"}}}]),ga(this._t("g_kiosk"),"mdi:tablet-dashboard",o),ga(this._t("g_phone"),"mdi:cellphone-message",[{name:"pinboard",selector:{entity:{filter:{domain:"todo"}}}},{name:"message_entity",selector:{entity:{filter:{domain:"input_text"}}}},...e.message_entity?[{name:"message_hours",selector:{number:{min:1,max:24,step:1,mode:"slider",unit_of_measurement:"h"}}}]:[],{name:"show_presence",selector:{boolean:{}}},{name:"person_filter",selector:{boolean:{}}},{name:"show_me",selector:{select:{mode:"dropdown",options:[{value:"off",label:this._t("o_me_off")},{value:"first",label:this._t("o_me_first")},{value:"only",label:this._t("o_me_only")}]}}},{name:"ping_topics",selector:{text:{multiple:!0}}},{name:"ride_push",selector:{number:{min:0,max:60,step:5,mode:"slider",unit_of_measurement:"min"}}}])]}_emit(e){this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e}}))}_settingsChanged(e){e.stopPropagation();const t={...e.detail.value};"string"==typeof t.time_grid&&(t.time_grid=Number(t.time_grid));const a="off"===t.show_me||void 0===t.show_me,i={...this._config};for(const e of ua)!1!==t[e]&&(delete t[e],delete i[e]);a&&(delete t.show_me,delete i.show_me),this._emit({...i,...t,persons:this._persons,...this._config.calendars?{calendars:this._config.calendars}:{}})}_applyPreset(e){const t={...this._config,persons:this._persons},a=e=>e.forEach(e=>delete t[e]);"tablet"===e?Object.assign(t,{view:"day",full_height:!0,fit_height:!0,trim_hours:!0,scroll_to_now:!0,swipe:!0,auto_return:5}):"phone"===e?(Object.assign(t,{view:"agenda",col_min_width:96,swipe:!0}),a(["full_height","fit_height","auto_return"])):(a(["full_height","fit_height","trim_hours","auto_return","col_min_width","hour_height","hour_width","max_columns","background_hours","event_size","radius","past_opacity"]),t.view="day"),this._emit(t)}_personChanged(e,t){t.stopPropagation();const a={...t.detail.value};a.color||delete a.color,Array.isArray(a.badges)&&0===a.badges.length&&delete a.badges,a.hidden||delete a.hidden,a.driver||delete a.driver,a.notify||delete a.notify,a.eta||delete a.eta,a.title_prefix||delete a.title_prefix,a.claim_prefix||delete a.claim_prefix,Array.isArray(a.calendar)&&(0===a.calendar.length?delete a.calendar:1===a.calendar.length&&(a.calendar=a.calendar[0]));const i=this._persons.map((t,i)=>i===e?a:t);this._emit({...this._config,persons:i})}_personData(e){const t=Array.isArray(e.calendar)?e.calendar:e.calendar?[e.calendar]:[],a=e=>Array.isArray(e)?e.join("; "):e;return{...e,calendar:t,title_prefix:a(e.title_prefix),claim_prefix:a(e.claim_prefix)}}_setPersonColor(e,t){const a=this._persons.map((a,i)=>{if(i!==e)return a;const n={...a};return t?n.color=t:delete n.color,n});this._emit({...this._config,persons:a})}_addPerson(){const e=[...this._persons,{name:"",person:"",calendar:""}];this._emit({...this._config,persons:e})}_autoDetect(){const e=oa(this.hass);if(0===e.length)return;const t=new Set(this._persons.map(e=>e.person).filter(Boolean)),a=[...this._persons.filter(e=>e.name||e.person||e.calendar)];for(const i of e)t.has(i.person)||a.push(i);this._emit({...this._config,persons:a})}_isAdmin(){return!0===this.hass?.user?.is_admin}_startMake(e,t){const a=this._persons[e].name||`${this._t("person_n")} ${e+1}`;this._make={idx:e,kind:t,name:"calendar"===t?a:`${a} ${this._t("mk_tasks_suffix")}`}}async _doMake(){const e=this._make;if(!e||!e.name.trim())return;this._make={...e,busy:!0,error:void 0};const t="calendar"===e.kind,a=e.name.trim();try{const i=await this.hass.callApi("POST","config/config_entries/flow",{handler:t?"local_calendar":"local_todo",show_advanced_options:!1}),n=await this.hass.callApi("POST",`config/config_entries/flow/${i.flow_id}`,t?{calendar_name:a}:{todo_list_name:a});if("create_entry"!==n.type)throw new Error("already_configured"===n.reason?this._t("mk_exists"):n.reason);const s=await this._entityOf(n.result?.entry_id,t?"calendar":"todo");if(!s)throw new Error(this._t("mk_no_entity"));const r=[...this._persons],o={...r[e.idx]},l=t?"calendar":"tasks",d=o[l],c=Array.isArray(d)?d:d?[d]:[];o[l]=c.length?[...c,s]:s,r[e.idx]=o,this._make=void 0,this._emit({...this._config,persons:r})}catch(t){this._make={...e,busy:!1,error:t?.message||this._t("mk_failed")}}}async _entityOf(e,t){if(e)for(let a=0;a<10;a++){const a=await this.hass.callWS({type:"config/entity_registry/list"}),i=a?.find(a=>a.config_entry_id===e&&a.entity_id.startsWith(`${t}.`));if(i)return i.entity_id;await new Promise(e=>setTimeout(e,300))}}_makeRow(e){if(!this._isAdmin())return K;const t=this._make;return t&&t.idx===e?H`<form
      class="mkform"
      @submit=${e=>{e.preventDefault(),this._doMake()}}
    >
      <label>
        <span>${this._t("calendar"===t.kind?"mk_calendar_name":"mk_list_name")}</span>
        <input
          type="text"
          .value=${t.name}
          ?disabled=${t.busy}
          @input=${e=>this._make={...t,name:e.target.value}}
        />
      </label>
      <button type="submit" class="mk primary" ?disabled=${t.busy||!t.name.trim()}>
        ${t.busy?this._t("mk_busy"):this._t("mk_create")}
      </button>
      <button type="button" class="mk" ?disabled=${t.busy} @click=${()=>this._make=void 0}>
        ${this._t("mk_cancel")}
      </button>
      ${t.error?H`<div class="mkerr" role="alert">${t.error}</div>`:K}
      <div class="mkhint">${this._t("mk_hint")}</div>
    </form>`:H`<div class="mkrow">
        <button class="mk" @click=${()=>this._startMake(e,"calendar")}>
          ${this._t("mk_calendar")}
        </button>
        <button class="mk" @click=${()=>this._startMake(e,"tasks")}>
          ${this._t("mk_list")}
        </button>
      </div>`}_removePerson(e){const t=this._persons.filter((t,a)=>a!==e);this._emit({...this._config,persons:t})}_movePerson(e,t){const a=[...this._persons],i=e+t;i<0||i>=a.length||([a[e],a[i]]=[a[i],a[e]],this._emit({...this._config,persons:a}))}_calsUsed(){const e=[];for(const t of this._persons){const a=Array.isArray(t.calendar)?t.calendar:t.calendar?[t.calendar]:[];for(const t of a)t&&!e.includes(t)&&e.push(t)}return e}_setCalMeta(e,t){const a={...this._config.calendars??{}},i={...a[e]??{}};for(const e of["private","route_by_prefix","strip_prefix"])void 0!==t[e]&&(t[e]?i[e]=!0:delete i[e]);void 0!==t.name_flags&&(t.name_flags?delete i.name_flags:i.name_flags=!1);for(const e of["color","label","icon","title_field"]){const a=t[e];void 0!==a&&(a?i[e]=a:delete i[e])}0===Object.keys(i).length?delete a[e]:a[e]=i;const n={...this._config,persons:this._persons};0===Object.keys(a).length?delete n.calendars:n.calendars=a,this._emit(n)}_calName(e){return this.hass.states[e]?.attributes?.friendly_name||e}_setLook(e,t){const a={...this._config,persons:this._persons};!t||"style"===e&&"classic"===t||"palette"===e&&"default"===t?delete a[e]:a[e]=t,this._emit(a)}_styleTile(e){const t=(this._config.style??"classic")===e,a=Jt({palette:this._config.palette,style:e});return H`
      <button
        class="look ${t?"on":""}"
        data-style=${e}
        aria-pressed=${t?"true":"false"}
        @click=${()=>this._setLook("style",e)}
      >
        <span class="mini mini-${e}" aria-hidden="true">
          <span class="mini-top"></span>
          <span class="mini-ev" style="--c:${a[0]};top:12px;height:12px"></span>
          <span class="mini-ev r" style="--c:${a[1]};top:16px;height:16px"></span>
          <span class="mini-ev" style="--c:${a[0]};top:28px;height:8px"></span>
        </span>
        <span class="look-name">${this._t(`st_${e}`)}</span>
      </button>
    `}_colorRow(e,t){const a=this._config[e];return H`
      <div class="color-row">
        <span class="color-label">${this._t(`l_${e}`)}</span>
        <div class="swatches">
          ${t.map(t=>H`<button
                class="swatch ${a?.toLowerCase()===t.toLowerCase()?"on":""}"
                style="background:${t}"
                title=${t}
                aria-label=${`${this._t(`l_${e}`)} ${t}`}
                @click=${()=>this._setLook(e,t)}
              ></button>`)}
          <button
            class="swatch none ${a?"":"on"}"
            title=${this._t("b_auto")}
            aria-label=${`${this._t(`l_${e}`)} ${this._t("b_auto")}`}
            @click=${()=>this._setLook(e)}
          >
            A
          </button>
        </div>
      </div>
    `}_renderLook(){const e=this._config.palette??"default";return H`
      <div class="section-title">${this._t("s_look")}</div>
      <div class="looks">${Ut.map(e=>this._styleTile(e))}</div>
      <div class="palettes">
        ${Object.entries(Vt).map(([t,a])=>H`
            <button
              class="pal ${e===t?"on":""}"
              aria-pressed=${e===t?"true":"false"}
              @click=${()=>this._setLook("palette",t)}
            >
              <span class="pal-dots" aria-hidden="true"
                >${a.slice(0,5).map(e=>H`<i style="background:${e}"></i>`)}</span
              >
              ${this._t(`pal_${t}`)}
            </button>
          `)}
      </div>
      <ha-form
        class="ha-theme"
        .hass=${this.hass}
        .data=${{ha_theme:this._config.ha_theme??""}}
        .schema=${[{name:"ha_theme",selector:{theme:{}}}]}
        .computeLabel=${this._label}
        .computeHelper=${this._helper}
        @value-changed=${e=>this._setLook("ha_theme",e.detail.value.ha_theme||void 0)}
      ></ha-form>
      ${this._colorRow("accent_color",["#03a9f4","#2563eb","#7c3aed","#db2777","#ea580c","#16a34a","#0f766e"])}
      ${this._colorRow("now_color",["#ef4444","#f97316","#eab308","#22c55e","#3b82f6","#a855f7"])}
      ${this._colorRow("background_color",["#ffffff","#f8f5ee","#fdf2f8","#eef6ff","#f0fdf4","#1c1c1e","#0f172a"])}
      <ha-form
        class="bg-image"
        .hass=${this.hass}
        .data=${{background_image:this._config.background_image??"",background_dim:this._config.background_dim??70}}
        .schema=${[{name:"background_image",selector:{text:{}}},...this._config.background_image?[{name:"background_dim",selector:{number:{min:0,max:95,step:5,mode:"slider",unit_of_measurement:"%"}}}]:[]]}
        .computeLabel=${this._label}
        .computeHelper=${this._helper}
        @value-changed=${e=>{const t=e.detail.value,a={...this._config,persons:this._persons},i=t.background_image?.trim();i?(a.background_image=i,a.background_dim=t.background_dim):(delete a.background_image,delete a.background_dim),this._emit(a)}}
      ></ha-form>
      <div class="hint">${this._t("look_hint")}</div>
    `}_swatches(e,t){return H`
      <div class="swatches">
        ${Jt(this._config).map(a=>H`
            <button
              class="swatch ${e?.toLowerCase()===a?"on":""}"
              style="background:${a}"
              title=${a}
              @click=${()=>t(a)}
            ></button>
          `)}
        <button
          class="swatch none ${e?"":"on"}"
          title=${this._t("b_auto")}
          @click=${()=>t()}
        >
          A
        </button>
      </div>
    `}render(){if(!this._config)return K;if(this._isFresh)return H`
        <div class="wizard">
          <div class="wtitle">${this._t("w_title")}</div>
          <div class="wtext">${this._t("w_text")}</div>
          <button class="wbtn primary" @click=${this._autoDetect}>${this._t("w_detect")}</button>
          <div class="wtext small">${this._t("w_hint")}</div>
          <button class="wbtn" @click=${this._addPerson}>${this._t("w_empty")}</button>
        </div>
      `;const e=this._persons,t=this._calsUsed();return H`
      <div class="presets">
        <button title=${this._t("p_tablet_title")} @click=${()=>this._applyPreset("tablet")}>
          ${this._t("p_tablet")}
        </button>
        <button title=${this._t("p_phone_title")} @click=${()=>this._applyPreset("phone")}>
          ${this._t("p_phone")}
        </button>
        <button title=${this._t("p_reset_title")} @click=${()=>this._applyPreset("reset")}>
          ${this._t("p_reset")}
        </button>
      </div>

      ${this._renderLook()}

      <div class="section-title">${this._t("s_persons")}</div>
      <div class="persons">
        ${e.map((t,a)=>H`
            <div class="person">
              <div class="person-head">
                <span
                  class="pdot"
                  style="background:${t.color||Jt(this._config)[a%Jt(this._config).length]}"
                ></span>
                <span class="pidx">${t.name||`${this._t("person_n")} ${a+1}`}</span>
                <div class="ptools">
                  <button
                    class="icon"
                    title=${this._t("b_up")}
                    ?disabled=${0===a}
                    @click=${()=>this._movePerson(a,-1)}
                  >
                    ↑
                  </button>
                  <button
                    class="icon"
                    title=${this._t("b_down")}
                    ?disabled=${a===e.length-1}
                    @click=${()=>this._movePerson(a,1)}
                  >
                    ↓
                  </button>
                  <button
                    class="icon danger"
                    title=${this._t("b_remove")}
                    @click=${()=>this._removePerson(a)}
                  >
                    ✕
                  </button>
                </div>
              </div>
              ${this._swatches(t.color,e=>this._setPersonColor(a,e))}
              <ha-form
                .hass=${this.hass}
                .data=${this._personData(t)}
                .schema=${this._personSchema()}
                .computeLabel=${this._label}
                .computeHelper=${this._helper}
                @value-changed=${e=>this._personChanged(a,e)}
              ></ha-form>
              ${this._makeRow(a)}
            </div>
          `)}
        <div class="addrow">
          <button class="add" @click=${this._addPerson}>${this._t("b_add_person")}</button>
          <button class="add detect" @click=${this._autoDetect}>${this._t("b_detect")}</button>
        </div>
      </div>

      ${t.length>1||this._config.calendars?H`
              <div class="section-title">${this._t("s_calendars")}</div>
              <div class="cals">
                ${t.map(e=>{const t=this._config.calendars?.[e]??{};return H`
                    <div class="cal">
                      <div class="cal-head">
                        <span
                          class="pdot"
                          style="background:${t.color||"var(--divider-color)"}"
                        ></span>
                        <span class="cal-name" title=${e}>${this._calName(e)}</span>
                        <input
                          class="cal-label"
                          type="text"
                          placeholder=${this._t("ph_label")}
                          .value=${t.label??""}
                          @change=${t=>this._setCalMeta(e,{label:t.target.value||null})}
                        />
                      </div>
                      ${this._swatches(t.color,t=>this._setCalMeta(e,{color:t??null}))}
                      <div class="cal-extra">
                        <input
                          type="text"
                          placeholder=${this._t("ph_icon")}
                          .value=${t.icon??""}
                          @change=${t=>this._setCalMeta(e,{icon:t.target.value||null})}
                        />
                        <input
                          type="text"
                          placeholder=${this._t("ph_title_field")}
                          .value=${t.title_field??""}
                          @change=${t=>this._setCalMeta(e,{title_field:t.target.value||null})}
                        />
                      </div>
                      <label class="cal-private">
                        <input
                          type="checkbox"
                          .checked=${!0===t.private}
                          @change=${t=>this._setCalMeta(e,{private:t.target.checked})}
                        />
                        ${this._t("cal_private")}
                      </label>
                      <label class="cal-private cal-route">
                        <input
                          type="checkbox"
                          .checked=${!0===t.route_by_prefix}
                          @change=${t=>this._setCalMeta(e,{route_by_prefix:t.target.checked})}
                        />
                        ${this._t("cal_route")}
                      </label>
                      ${t.route_by_prefix?H`<label class="cal-private cal-route">
                                <input
                                  type="checkbox"
                                  .checked=${!0===t.strip_prefix}
                                  @change=${t=>this._setCalMeta(e,{strip_prefix:t.target.checked})}
                                />
                                ${this._t("cal_strip")}
                              </label>
                              <label class="cal-private cal-route">
                                <input
                                  type="checkbox"
                                  .checked=${!1!==t.name_flags}
                                  @change=${t=>this._setCalMeta(e,{name_flags:t.target.checked})}
                                />
                                ${this._t("cal_names")}
                              </label>`:K}
                    </div>
                  `})}
                <div class="hint">
                  ${this._t("cal_hint_1")} <code>description</code> ${this._t("cal_hint_2")}
                  <code>summary</code> ${this._t("cal_hint_3")}
                </div>
              </div>
            `:K}

      <div class="section-title">${this._t("s_settings")}</div>
      <ha-form
        .hass=${this.hass}
        .data=${this._settingsData}
        .schema=${this._schema()}
        .computeLabel=${this._label}
        .computeHelper=${this._helper}
        @value-changed=${this._settingsChanged}
      ></ha-form>
    `}}ba.styles=r`
    .wizard {
      border: 1px dashed var(--divider-color);
      border-radius: 12px;
      padding: 20px 16px;
      display: flex;
      flex-direction: column;
      gap: 12px;
      text-align: center;
    }
    .wtitle {
      font-size: 17px;
      font-weight: 700;
    }
    .wtext {
      font-size: 13px;
      color: var(--secondary-text-color);
      line-height: 1.5;
    }
    .wtext.small {
      font-size: 12px;
    }
    .wbtn {
      border: 1px solid var(--divider-color);
      background: var(--secondary-background-color);
      color: var(--primary-text-color);
      border-radius: 10px;
      padding: 12px;
      cursor: pointer;
      font: inherit;
      font-size: 14px;
      font-weight: 600;
    }
    .wbtn.primary {
      background: var(--primary-color);
      color: var(--text-primary-color, #fff);
      border: none;
    }
    .presets {
      display: flex;
      gap: 8px;
      margin-bottom: 4px;
    }
    .presets button {
      flex: 1;
      border: 1px solid var(--divider-color);
      background: var(--secondary-background-color);
      color: var(--primary-text-color);
      border-radius: 999px;
      padding: 8px 10px;
      cursor: pointer;
      font: inherit;
      font-size: 12.5px;
      font-weight: 600;
    }
    .presets button:hover {
      border-color: var(--primary-color);
    }
    .looks {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(92px, 1fr));
      gap: 8px;
    }
    .look {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
      padding: 6px;
      border: 2px solid var(--divider-color);
      border-radius: 10px;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
      cursor: pointer;
      font: inherit;
      font-size: 12px;
    }
    .look.on,
    .pal.on {
      border-color: var(--primary-color);
    }
    .mini {
      position: relative;
      width: 100%;
      height: 42px;
      border-radius: 6px;
      background: var(--secondary-background-color, #f5f5f5);
      overflow: hidden;
    }
    .mini-top {
      position: absolute;
      inset: 0 0 auto 0;
      height: 7px;
      background: var(--divider-color);
    }
    .mini-ev {
      position: absolute;
      left: 8%;
      width: 40%;
      border-left: 3px solid var(--c);
      border-radius: 3px;
      background: color-mix(in srgb, var(--c) 32%, transparent);
    }
    .mini-ev.r {
      left: 54%;
    }
    .mini-planner {
      background: #fbf8f1 radial-gradient(circle, #d6ccb6 1px, transparent 1.4px) 0 0 / 7px 7px;
    }
    .mini-planner .mini-ev {
      background: #fff;
      border-top: 2px solid var(--c);
      box-shadow: 0 1px 2px rgba(70, 50, 20, 0.25);
    }
    .mini-blueprint {
      background: #123a63 linear-gradient(rgba(198, 222, 255, 0.2) 1px, transparent 1px) 0 0 / 8px
        8px;
    }
    .mini-blueprint .mini-top {
      background: rgba(198, 222, 255, 0.35);
    }
    .mini-blueprint .mini-ev {
      background: transparent;
      outline: 1.5px solid var(--c);
      outline-offset: -1.5px;
      border-left: none;
    }
    .mini-aurora {
      background:
        radial-gradient(at 15% 10%, #c4b5fd 0, transparent 55%),
        radial-gradient(at 85% 90%, #fbcfe8 0, transparent 55%),
        radial-gradient(at 90% 5%, #99f6e4 0, transparent 50%), #f3f1fb;
    }
    .mini-aurora .mini-ev {
      border-radius: 6px;
      border-left: none;
      background: rgba(255, 255, 255, 0.7);
      box-shadow: inset 3px 0 0 var(--c);
    }
    .mini-concrete {
      background: #d9d6d0;
    }
    .mini-concrete .mini-top {
      height: 9px;
      background: linear-gradient(180deg, #a06a42, #7e4f2e);
    }
    .mini-concrete .mini-ev {
      border-radius: 0;
      background: #fbfaf7;
      box-shadow: 0 1px 0 rgba(0, 0, 0, 0.15);
    }
    .mini-night {
      background:
        radial-gradient(1px 1px at 10px 30px, #fff 50%, transparent 51%),
        radial-gradient(1px 1px at 70% 12px, #fff 50%, transparent 51%),
        linear-gradient(160deg, #0b1026, #1b1446);
    }
    .mini-night .mini-top {
      background: rgba(255, 255, 255, 0.12);
    }
    .mini-night .mini-ev {
      background: color-mix(in srgb, var(--c) 25%, #14183a);
      box-shadow: 0 0 6px color-mix(in srgb, var(--c) 60%, transparent);
    }
    .mini-clear {
      background: #f2f2f7;
    }
    .mini-clear .mini-top {
      background: rgba(118, 118, 128, 0.14);
      border-radius: 4px;
    }
    .mini-clear .mini-ev {
      background: color-mix(in srgb, var(--c) 16%, #fff);
      border-left: 2px solid var(--c);
      border-radius: 3px;
    }
    .mini-contrast .mini-ev {
      background: transparent;
      outline: 2px solid var(--c);
      outline-offset: -2px;
      border-left: none;
    }
    .palettes {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-top: 10px;
    }
    .pal {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 4px 10px 4px 6px;
      border: 2px solid var(--divider-color);
      border-radius: 999px;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
      cursor: pointer;
      font: inherit;
      font-size: 12px;
    }
    .pal-dots {
      display: inline-flex;
    }
    .pal-dots i {
      width: 12px;
      height: 12px;
      border-radius: 50%;
      margin-left: -3px;
      border: 1.5px solid var(--card-background-color, #fff);
    }
    .color-row {
      display: flex;
      flex-direction: column;
      gap: 4px;
      margin-top: 10px;
    }
    .color-label {
      font-size: 12.5px;
      color: var(--secondary-text-color);
    }
    .section-title {
      font-weight: 600;
      font-size: 14px;
      margin: 14px 2px 8px;
    }
    .hint {
      font-size: 12px;
      color: var(--secondary-text-color);
      line-height: 1.4;
      padding: 2px 2px 0;
    }
    .persons,
    .cals {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .person,
    .cal {
      border: 1px solid var(--divider-color);
      border-radius: 10px;
      padding: 8px 10px 6px;
    }
    .person-head,
    .cal-head {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 4px;
    }
    .pdot {
      width: 12px;
      height: 12px;
      border-radius: 50%;
      flex: 0 0 12px;
    }
    .pidx {
      font-weight: 600;
      font-size: 13px;
      flex: 1;
    }
    .cal-name {
      font-weight: 600;
      font-size: 12.5px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .cal-private {
      display: flex;
      align-items: center;
      gap: 6px;
      margin-top: 4px;
      font-size: 13px;
    }
    .cal-extra {
      display: flex;
      gap: 6px;
      margin-top: 2px;
    }
    .cal-extra input {
      flex: 1;
      min-width: 0;
      border: 1px solid var(--divider-color);
      border-radius: 6px;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
      font: inherit;
      font-size: 12px;
      padding: 4px 8px;
    }
    .cal-label {
      margin-left: auto;
      border: 1px solid var(--divider-color);
      border-radius: 6px;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
      font: inherit;
      font-size: 12px;
      padding: 4px 8px;
      width: 130px;
    }
    .ptools {
      display: inline-flex;
      gap: 2px;
    }
    .icon {
      border: none;
      background: var(--secondary-background-color);
      color: var(--primary-text-color);
      border-radius: 6px;
      width: 26px;
      height: 26px;
      cursor: pointer;
      font-size: 14px;
      line-height: 1;
    }
    .icon:disabled {
      opacity: 0.4;
      cursor: default;
    }
    .icon.danger:hover {
      background: var(--error-color, #ff5252);
      color: #fff;
    }
    .swatches {
      display: flex;
      flex-wrap: wrap;
      gap: 5px;
      margin: 2px 0 6px;
    }
    .swatch {
      width: 22px;
      height: 22px;
      border-radius: 50%;
      border: 2px solid transparent;
      cursor: pointer;
      padding: 0;
    }
    .swatch.on {
      border-color: var(--primary-text-color);
      box-shadow: 0 0 0 2px var(--card-background-color, #fff) inset;
    }
    .swatch.none {
      background: var(--secondary-background-color);
      color: var(--secondary-text-color);
      font-size: 11px;
      font-weight: 700;
      line-height: 1;
    }
    .mkrow,
    .mkform {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-end;
      gap: 8px;
      margin-top: 8px;
    }
    .mkform label {
      display: flex;
      flex-direction: column;
      gap: 2px;
      flex: 1 1 180px;
      font-size: 12px;
      color: var(--secondary-text-color);
    }
    .mkform input {
      font: inherit;
      font-size: 14px;
      padding: 6px 8px;
      border-radius: 6px;
      border: 1px solid var(--divider-color);
      background: var(--card-background-color);
      color: var(--primary-text-color);
    }
    .mk {
      font: inherit;
      font-size: 13px;
      padding: 6px 12px;
      border-radius: 999px;
      border: 1px dashed var(--divider-color);
      background: transparent;
      color: var(--primary-text-color);
      cursor: pointer;
    }
    .mk.primary {
      border-style: solid;
      background: var(--primary-color);
      color: var(--text-primary-color, #fff);
    }
    .mkerr {
      flex-basis: 100%;
      color: var(--error-color, #db4437);
      font-size: 12.5px;
    }
    .mkhint {
      flex-basis: 100%;
      font-size: 12px;
      color: var(--secondary-text-color);
    }
    .addrow {
      display: flex;
      gap: 8px;
    }
    .addrow .add {
      flex: 1;
    }
    .add.detect {
      border-style: solid;
    }
    .add {
      border: 1px dashed var(--divider-color);
      background: transparent;
      color: var(--primary-color);
      border-radius: 10px;
      padding: 10px;
      cursor: pointer;
      font: inherit;
      font-size: 13px;
      font-weight: 600;
    }
  `,e([pe({attribute:!1})],ba.prototype,"hass",void 0),e([_e()],ba.prototype,"_config",void 0),e([_e()],ba.prototype,"_make",void 0),customElements.define("ha-family-board-card-editor",ba);var va=Object.freeze({__proto__:null,FamilyBoardCardEditor:ba});export{Kt as FALLBACK_COLORS,la as FamilyBoardCard,Vt as PALETTES,Ut as STYLES,oa as autoDetectPersons,Yt as initialsInk,Gt as luminance,Jt as paletteOf};
