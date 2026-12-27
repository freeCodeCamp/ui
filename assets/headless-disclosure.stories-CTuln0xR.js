import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{U as n,n as r,r as i}from"./iframe-BPzTU_Gy.js";import{a,g as o,h as s,i as c,m as l}from"./free-solid-svg-icons-B84QICAx.js";import{E as u,S as d,T as f,_ as p,a as m,b as h,c as g,g as _,h as v,i as y,l as b,m as x,n as S,o as C,s as w,t as ee,v as te,x as T}from"./keyboard-DVzAaIA6.js";import{n as ne,t as re}from"./use-resolve-button-type-BNtNfYwV.js";import{i as ie,n as ae,r as oe,t as E}from"./open-closed-DPba_FCo.js";var D,O;function k(){return(k=t((()=>{D=e(n(),1),O=D.startTransition??function(e){e()}})))()}function A(e){let t=M.useContext(I);if(t===null){let t=Error(`<${e} /> is missing a parent <Disclosure /> component.`);throw Error.captureStackTrace&&Error.captureStackTrace(t,A),t}return t}function j(e){let t=M.useContext(L);if(t===null){let t=Error(`<${e} /> is missing a parent <Disclosure /> component.`);throw Error.captureStackTrace&&Error.captureStackTrace(t,j),t}return t}function se(e,t){return h(t.type,F,e,t)}function ce(e,t){let{defaultOpen:n=!1,...r}=e,i=M.useRef(null),a=_(t,x(e=>{i.current=e},e.as===void 0||e.as===M.Fragment)),o=M.useRef(null),s=M.useRef(null),c=M.useReducer(se,{disclosureState:+!n,linkedPanel:!1,buttonRef:s,panelRef:o,buttonId:null,panelId:null}),[{disclosureState:l,buttonId:d},f]=c,p=u(e=>{f({type:1});let t=te(i);t&&d&&(e?e instanceof HTMLElement?e:e.current instanceof HTMLElement?e.current:t.getElementById(d):t.getElementById(d))?.focus()}),g=M.useMemo(()=>({close:p}),[p]),v=M.useMemo(()=>({open:l===0,close:p}),[l,p]),y={ref:a};return M.createElement(I.Provider,{value:c},M.createElement(L.Provider,{value:g},M.createElement(oe,{value:h(l,{0:E.Open,1:E.Closed})},m({ourProps:y,theirProps:r,slot:v,defaultTag:z,name:`Disclosure`}))))}function le(e,t){let n=T(),{id:r=`headlessui-disclosure-button-${n}`,...i}=e,[a,o]=A(`Disclosure.Button`),s=M.useContext(R),c=s!==null&&s===a.panelId,l=M.useRef(null),d=_(l,t,c?null:a.buttonRef),f=C();M.useEffect(()=>{if(!c)return o({type:2,buttonId:r}),()=>{o({type:2,buttonId:null})}},[r,o,c]);let p=u(e=>{var t;if(c){if(a.disclosureState===1)return;switch(e.key){case S.Space:case S.Enter:e.preventDefault(),e.stopPropagation(),o({type:0}),(t=a.buttonRef.current)==null||t.focus()}}else switch(e.key){case S.Space:case S.Enter:e.preventDefault(),e.stopPropagation(),o({type:0})}}),h=u(e=>{switch(e.key){case S.Space:e.preventDefault()}}),g=u(t=>{var n;y(t.currentTarget)||e.disabled||(c?(o({type:0}),(n=a.buttonRef.current)==null||n.focus()):o({type:0}))}),v=M.useMemo(()=>({open:a.disclosureState===0}),[a]),b=re(e,l),x=c?{ref:d,type:b,onKeyDown:p,onClick:g}:{ref:d,id:r,type:b,"aria-expanded":a.disclosureState===0,"aria-controls":a.linkedPanel?a.panelId:void 0,onKeyDown:p,onKeyUp:h,onClick:g};return m({mergeRefs:f,ourProps:x,theirProps:i,slot:v,defaultTag:B,name:`Disclosure.Button`})}function ue(e,t){let n=T(),{id:r=`headlessui-disclosure-panel-${n}`,...i}=e,[a,o]=A(`Disclosure.Panel`),{close:s}=j(`Disclosure.Panel`),c=C(),l=_(t,a.panelRef,e=>{O(()=>o({type:e?4:5}))});M.useEffect(()=>(o({type:3,panelId:r}),()=>{o({type:3,panelId:null})}),[r,o]);let u=ie(),d=u===null?a.disclosureState===0:(u&E.Open)===E.Open,f=M.useMemo(()=>({open:a.disclosureState===0,close:s}),[a,s]),p={ref:l,id:r};return M.createElement(R.Provider,{value:a.panelId},m({mergeRefs:c,ourProps:p,theirProps:i,slot:f,defaultTag:V,features:H,visible:d,name:`Disclosure.Panel`}))}var M,N,P,F,I,L,R,z,B,V,H,U,W,G,K;function q(){return(q=t((()=>{M=e(n(),1),f(),d(),ne(),v(),ae(),p(),b(),k(),ee(),N=(e=>(e[e.Open=0]=`Open`,e[e.Closed=1]=`Closed`,e))(N||{}),P=(e=>(e[e.ToggleDisclosure=0]=`ToggleDisclosure`,e[e.CloseDisclosure=1]=`CloseDisclosure`,e[e.SetButtonId=2]=`SetButtonId`,e[e.SetPanelId=3]=`SetPanelId`,e[e.LinkPanel=4]=`LinkPanel`,e[e.UnlinkPanel=5]=`UnlinkPanel`,e))(P||{}),F={0:e=>({...e,disclosureState:h(e.disclosureState,{0:1,1:0})}),1:e=>e.disclosureState===1?e:{...e,disclosureState:1},4(e){return e.linkedPanel===!0?e:{...e,linkedPanel:!0}},5(e){return e.linkedPanel===!1?e:{...e,linkedPanel:!1}},2(e,t){return e.buttonId===t.buttonId?e:{...e,buttonId:t.buttonId}},3(e,t){return e.panelId===t.panelId?e:{...e,panelId:t.panelId}}},I=M.createContext(null),I.displayName=`DisclosureContext`,L=M.createContext(null),L.displayName=`DisclosureAPIContext`,R=M.createContext(null),R.displayName=`DisclosurePanelContext`,z=M.Fragment,B=`button`,V=`div`,H=w.RenderStrategy|w.Static,U=g(ce),W=g(le),G=g(ue),K=Object.assign(U,{Button:W,Panel:G})})))()}var J,Y,X,Z,Q,$,de;function et(){return(et=t((()=>{J=e(n()),r(),o(),l(),q(),Y=i.meta({title:`Components/HeadlessDisclosure`,component:K,tags:[`autodocs`]}),X=e=>J.createElement(K,e,({open:e})=>J.createElement(J.Fragment,null,J.createElement(K.Button,{className:`text-foreground-primary`},e?`Collapse`:`Expand`,J.createElement(s,{icon:e?a:c,className:`ml-2`,"aria-hidden":`true`})),J.createElement(K.Panel,{className:`text-foreground-primary`},J.createElement(`p`,null,`This is the disclosure panel content.`)))),Z=e=>`<HeadlessDisclosure${e?` defaultOpen`:``}>
  {({ open }) => (
    <>
      <HeadlessDisclosure.Button>
        {open ? "Collapse" : "Expand"}
        <FontAwesomeIcon
          icon={open ? faChevronUp : faChevronDown}
          className="ml-2"
          aria-hidden="true"
        />
      </HeadlessDisclosure.Button>
      <HeadlessDisclosure.Panel>
        <p>This is the disclosure panel content.</p>
      </HeadlessDisclosure.Panel>
    </>
  )}
</HeadlessDisclosure>`,Q=Y.story({args:{defaultOpen:!1},render:e=>X(e),parameters:{docs:{source:{code:Z(!1),language:`tsx`}}}}),$=Y.story({args:{defaultOpen:!0},render:e=>X(e),parameters:{docs:{source:{code:Z(!0),language:`tsx`}}}}),de=[`Default`,`DefaultOpen`],Q.input.parameters={...Q.input.parameters,docs:{...Q.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    defaultOpen: false
  },
  render: args => renderDisclosure(args),
  parameters: {
    docs: {
      source: {
        code: sourceCode(false),
        language: "tsx"
      }
    }
  }
})`,...Q.input.parameters?.docs?.source}}},$.input.parameters={...$.input.parameters,docs:{...$.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    defaultOpen: true
  },
  render: args => renderDisclosure(args),
  parameters: {
    docs: {
      source: {
        code: sourceCode(true),
        language: "tsx"
      }
    }
  }
})`,...$.input.parameters?.docs?.source}}}})))()}et();export{Q as Default,$ as DefaultOpen,de as __namedExportsOrder,Y as default};