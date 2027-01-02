import{a,n}from"./rolldown-runtime-Dxh6kD9_.js";import{U as t,n as i,r}from"./iframe-DU52C1ej.js";var e,o,s,c,l,u,d,f;function p(){return(p=n((()=>{e=a(t()),o=e.createContext({}),s={primary:`border-foreground-primary`,danger:`border-foreground-danger`,info:`border-foreground-info`},c={primary:`outline-[1px] outline outline-foreground-primary text-foreground-primary`,danger:`bg-foreground-danger text-background-danger`,info:`bg-foreground-info text-background-info`},l=({children:a,className:n,...t})=>{let i=[n,`p-3.5`].join(` `);return e.createElement(`div`,{className:i,...t},a)},u=({children:a,className:n,...t})=>{let{variant:i}=e.useContext(o),r=[n,i?c[i]:`outline outline-[1px] outline-background-tertiary`,`px-3.5 py-2.5`].join(` `);return e.createElement(`div`,{className:r,...t},a)},d=({children:a,...n})=>e.createElement(`h3`,{className:`text-inherit mb-0 text-xl`,...n},a),f=({children:a,className:n,variant:t,...i})=>{let r=[`border-1 border-solid shadow-sm mb-6`,t?s[t]:`border-background-tertiary`,n].join(` `);return e.createElement(o.Provider,{value:{variant:t}},e.createElement(`div`,{className:r,...i},a))},f.Body=l,f.Heading=u,f.Title=d,u.__docgenInfo={description:``,methods:[],displayName:`Heading`},d.__docgenInfo={description:``,methods:[],displayName:`Title`},f.__docgenInfo={description:``,methods:[{name:`Body`,docblock:null,modifiers:[`static`],params:[{name:`{
	children,
	className,
	...props
}: ComponentProps<"div">`,optional:!1,type:{name:`ComponentProps`,elements:[{name:`literal`,value:`"div"`}],raw:`ComponentProps<"div">`,alias:`ComponentProps`}}],returns:{type:{name:`JSX.Element`}}},{name:`Heading`,docblock:null,modifiers:[`static`],params:[{name:`{
	children,
	className,
	...props
}: ComponentProps<"div">`,optional:!1,type:{name:`ComponentProps`,elements:[{name:`literal`,value:`"div"`}],raw:`ComponentProps<"div">`,alias:`ComponentProps`}}],returns:{type:{name:`JSX.Element`}}},{name:`Title`,docblock:null,modifiers:[`static`],params:[{name:`{
	children,
	...props
}: ComponentProps<"h3">`,optional:!1,type:{name:`ComponentProps`,elements:[{name:`literal`,value:`"h3"`}],raw:`ComponentProps<"h3">`,alias:`ComponentProps`}}],returns:{type:{name:`JSX.Element`}}}],displayName:`Panel`,props:{variant:{required:!1,tsType:{name:`union`,raw:`"primary" | "info" | "danger"`,elements:[{name:`literal`,value:`"primary"`},{name:`literal`,value:`"info"`},{name:`literal`,value:`"danger"`}]},description:``}}}})))()}function m(){return(m=n((()=>{p()})))()}var h,g,_,v,y,b,x,S;function C(){return(C=n((()=>{h=a(t()),i(),m(),g=r.meta({title:`Components/Panel`,component:f,tags:[`autodocs`],parameters:{controls:{include:[`className`,`variant`]}},argTypes:{className:{control:{type:`text`}},variant:{option:[`primary`,`danger`,`info`,void 0]}}}),_=()=>h.createElement(h.Fragment,null,h.createElement(f.Heading,null,h.createElement(f.Title,null,`Here is panel Heading`)),h.createElement(f.Body,null,`Here is Panel body`)),v=g.story({args:{children:h.createElement(_,null)}}),y=g.story({args:{children:h.createElement(_,null),variant:`primary`}}),b=g.story({args:{children:h.createElement(_,null),variant:`info`}}),x=g.story({args:{children:h.createElement(_,null),variant:`danger`}}),S=[`Default`,`Primary`,`Info`,`Danger`],v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    children: <Child />
  }
})`,...v.input.parameters?.docs?.source}}},y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    children: <Child />,
    variant: "primary"
  }
})`,...y.input.parameters?.docs?.source}}},b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    children: <Child />,
    variant: "info"
  }
})`,...b.input.parameters?.docs?.source}}},x.input.parameters={...x.input.parameters,docs:{...x.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    children: <Child />,
    variant: "danger"
  }
})`,...x.input.parameters?.docs?.source}}}})))()}C();export{x as Danger,v as Default,b as Info,y as Primary,S as __namedExportsOrder,g as default};