import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{U,n,r}from"./iframe-DU52C1ej.js";import{a,g,h,i,m}from"./free-solid-svg-icons-BUsHrpwc.js";import{E,S,T,_,a as w,b,c,g as p,h as v,i as y,l,m as f,n as d,o,s,t as ee,v as te,x}from"./keyboard-Djo96VOz.js";import{n as ne,t as re}from"./use-resolve-button-type-BHOsWn23.js";import{i as ie,n as ae,r as oe,t as u}from"./open-closed-HpBhEA7a.js";var D,O;function k(){return(k=t((()=>{D=e(U(),1),O=D.startTransition??function(e){e()}})))()}function A(e){let t=M.useContext(I);if(t===null){let t=Error(`<${e} /> is missing a parent <Disclosure /> component.`);throw Error.captureStackTrace&&Error.captureStackTrace(t,A),t}return t}function j(e){let t=M.useContext(L);if(t===null){let t=Error(`<${e} /> is missing a parent <Disclosure /> component.`);throw Error.captureStackTrace&&Error.captureStackTrace(t,j),t}return t}function se(e,t){return b(t.type,F,e,t)}function ce(e,t){let{defaultOpen:U=!1,...n}=e,r=M.useRef(null),a=p(t,f(e=>{r.current=e},e.as===void 0||e.as===M.Fragment)),g=M.useRef(null),h=M.useRef(null),i=M.useReducer(se,{disclosureState:+!U,linkedPanel:!1,buttonRef:h,panelRef:g,buttonId:null,panelId:null}),[{disclosureState:m,buttonId:S},T]=i,_=E(e=>{T({type:1});let t=te(r);t&&S&&(e?e instanceof HTMLElement?e:e.current instanceof HTMLElement?e.current:t.getElementById(S):t.getElementById(S))?.focus()}),c=M.useMemo(()=>({close:_}),[_]),v=M.useMemo(()=>({open:m===0,close:_}),[m,_]),y={ref:a};return M.createElement(I.Provider,{value:i},M.createElement(L.Provider,{value:c},M.createElement(oe,{value:b(m,{0:u.Open,1:u.Closed})},w({ourProps:y,theirProps:n,slot:v,defaultTag:z,name:`Disclosure`}))))}function le(e,t){let U=x(),{id:n=`headlessui-disclosure-button-${U}`,...r}=e,[a,g]=A(`Disclosure.Button`),h=M.useContext(R),i=h!==null&&h===a.panelId,m=M.useRef(null),S=p(m,t,i?null:a.buttonRef),T=o();M.useEffect(()=>{if(!i)return g({type:2,buttonId:n}),()=>{g({type:2,buttonId:null})}},[n,g,i]);let _=E(e=>{var t;if(i){if(a.disclosureState===1)return;switch(e.key){case d.Space:case d.Enter:e.preventDefault(),e.stopPropagation(),g({type:0}),(t=a.buttonRef.current)==null||t.focus()}}else switch(e.key){case d.Space:case d.Enter:e.preventDefault(),e.stopPropagation(),g({type:0})}}),b=E(e=>{e.key===d.Space&&e.preventDefault()}),c=E(t=>{var U;y(t.currentTarget)||e.disabled||(i?(g({type:0}),(U=a.buttonRef.current)==null||U.focus()):g({type:0}))}),v=M.useMemo(()=>({open:a.disclosureState===0}),[a]),l=re(e,m),f=i?{ref:S,type:l,onKeyDown:_,onClick:c}:{ref:S,id:n,type:l,"aria-expanded":a.disclosureState===0,"aria-controls":a.linkedPanel?a.panelId:void 0,onKeyDown:_,onKeyUp:b,onClick:c};return w({mergeRefs:T,ourProps:f,theirProps:r,slot:v,defaultTag:B,name:`Disclosure.Button`})}function ue(e,t){let U=x(),{id:n=`headlessui-disclosure-panel-${U}`,...r}=e,[a,g]=A(`Disclosure.Panel`),{close:h}=j(`Disclosure.Panel`),i=o(),m=p(t,a.panelRef,e=>{O(()=>g({type:e?4:5}))});M.useEffect(()=>(g({type:3,panelId:n}),()=>{g({type:3,panelId:null})}),[n,g]);let E=ie(),S=E===null?a.disclosureState===0:(E&u.Open)===u.Open,T=M.useMemo(()=>({open:a.disclosureState===0,close:h}),[a,h]),_={ref:m,id:n};return M.createElement(R.Provider,{value:a.panelId},w({mergeRefs:i,ourProps:_,theirProps:r,slot:T,defaultTag:V,features:H,visible:S,name:`Disclosure.Panel`}))}var M,N,P,F,I,L,R,z,B,V,H,C,W,G,K;function q(){return(q=t((()=>{M=e(U(),1),T(),S(),ne(),v(),ae(),_(),l(),k(),ee(),N=(e=>(e[e.Open=0]=`Open`,e[e.Closed=1]=`Closed`,e))(N||{}),P=(e=>(e[e.ToggleDisclosure=0]=`ToggleDisclosure`,e[e.CloseDisclosure=1]=`CloseDisclosure`,e[e.SetButtonId=2]=`SetButtonId`,e[e.SetPanelId=3]=`SetPanelId`,e[e.LinkPanel=4]=`LinkPanel`,e[e.UnlinkPanel=5]=`UnlinkPanel`,e))(P||{}),F={0:e=>({...e,disclosureState:b(e.disclosureState,{0:1,1:0})}),1:e=>e.disclosureState===1?e:{...e,disclosureState:1},4(e){return e.linkedPanel===!0?e:{...e,linkedPanel:!0}},5(e){return e.linkedPanel===!1?e:{...e,linkedPanel:!1}},2(e,t){return e.buttonId===t.buttonId?e:{...e,buttonId:t.buttonId}},3(e,t){return e.panelId===t.panelId?e:{...e,panelId:t.panelId}}},I=M.createContext(null),I.displayName=`DisclosureContext`,L=M.createContext(null),L.displayName=`DisclosureAPIContext`,R=M.createContext(null),R.displayName=`DisclosurePanelContext`,z=M.Fragment,B=`button`,V=`div`,H=s.RenderStrategy|s.Static,C=c(ce),W=c(le),G=c(ue),K=Object.assign(C,{Button:W,Panel:G})})))()}var J,Y,X,Z,Q,$,de;function et(){return(et=t((()=>{J=e(U()),n(),g(),m(),q(),Y=r.meta({title:`Components/HeadlessDisclosure`,component:K,tags:[`autodocs`]}),X=e=>J.createElement(K,e,({open:e})=>J.createElement(J.Fragment,null,J.createElement(K.Button,{className:`text-foreground-primary`},e?`Collapse`:`Expand`,J.createElement(h,{icon:e?a:i,className:`ml-2`,"aria-hidden":`true`})),J.createElement(K.Panel,{className:`text-foreground-primary`},J.createElement(`p`,null,`This is the disclosure panel content.`)))),Z=e=>`<HeadlessDisclosure${e?` defaultOpen`:``}>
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