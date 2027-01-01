import{a,n}from"./rolldown-runtime-Dxh6kD9_.js";import{U as o,n as i,r}from"./iframe-CRWsJdvf.js";import{n as e,t}from"./col-CqHL7Vhg.js";import{n as s,t as c}from"./row-Dv8kNnUq.js";var l,u;function d(){return(d=n((()=>{l=a(o()),u=({children:a,className:n,fluid:o})=>{let i=o?``:`my-0 md:w-[750px] min-[992px]:w-[970px] min-[1200px]:w-[1170px]`;return l.createElement(`div`,{className:`mx-auto px-[15px] ${i} ${n??``}`},a)},u.__docgenInfo={description:``,methods:[],displayName:`Container`,props:{children:{required:!1,tsType:{name:`ReactReactNode`,raw:`React.ReactNode`},description:``},className:{required:!1,tsType:{name:`string`},description:``},fluid:{required:!1,tsType:{name:`boolean`},description:``}}}})))()}function f(){return(f=n((()=>{d()})))()}var p,m,h,g,_,v;function y(){return(y=n((()=>{p=a(o()),i(),f(),c(),t(),m=r.meta({title:`Components/Container`,component:u,tags:[`autodocs`],argTypes:{fluid:{control:{type:`boolean`}}}}),h=a=>p.createElement(u,a,p.createElement(s,null,p.createElement(e,{xs:12,className:`bg-blue-700 px-3 py-2 text-white text-center`},`Column`))),g=m.story({render:h,args:{},parameters:{docs:{description:{story:`Default container: centers content with horizontal padding and applies fixed max-widths.
- For medium screens (768px and up), the max width is 750px.
- For screens around 992px and wider, the max width is 970px.
- For large screens (1200px and wider), the max width is 1170px.
`}}}}),_=m.story({render:h,args:{fluid:!0},parameters:{docs:{description:{story:`Fluid container: centers content with horizontal padding and stretches to full viewport width.`}}}}),v=[`Default`,`Fluid`],g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  render: ContainerTemplate,
  args: {},
  parameters: {
    docs: {
      description: {
        story: \`Default container: centers content with horizontal padding and applies fixed max-widths.
- For medium screens (768px and up), the max width is 750px.
- For screens around 992px and wider, the max width is 970px.
- For large screens (1200px and wider), the max width is 1170px.
\`
      }
    }
  }
})`,...g.input.parameters?.docs?.source}}},_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
  render: ContainerTemplate,
  args: {
    fluid: true
  },
  parameters: {
    docs: {
      description: {
        story: "Fluid container: centers content with horizontal padding and stretches to full viewport width."
      }
    }
  }
})`,..._.input.parameters?.docs?.source}}}})))()}y();export{g as Default,_ as Fluid,v as __namedExportsOrder,m as default};