import{a,n}from"./rolldown-runtime-Dxh6kD9_.js";import{U as t,n as i,r}from"./iframe-DU52C1ej.js";var e,o,s,c;function l(){return(l=n((()=>{e=a(t()),o=[`relative`,`border-3`,`text-center`,`inline-block`,`cursor-pointer`,`border-foreground-secondary`,`focus-within:ring`,`focus-within:ring-focus-outline-color`,`aria-disabled:cursor-not-allowed`,`aria-disabled:opacity-50`,`ml-[-3px]`,`first:ml-0`],s=({bsSize:a,checked:n,disabled:t})=>{let i=[...o,...n?[`cursor-default`,`bg-foreground-primary`,`text-background-primary`]:[`bg-background-quaternary`,`text-foreground-secondary`],...t?[`active:before:hidden`]:[`active:before:w-full`,`active:before:h-full`,`active:before:absolute`,`active:before:inset-0`,`active:before:border-3`,`active:before:border-transparent`,`active:before:bg-gray-900`,`active:before:opacity-20`,`dark:hover:bg-background-primary`,`dark:hover:text-foreground-primary`,...n?[`hover:bg-background-quaternary`,`hover:text-foreground-secondary`]:[`hover:bg-foreground-primary`,`hover:text-background-primary`]]];switch(a){case`large`:i.push(`px-8 py-2.5 text-lg`);break;case`medium`:i.push(`px-6 py-1.5 text-md`);break;default:i.push(`px-5 py-1 text-sm`)}return i.join(` `)},c=({bsSize:a=`small`,type:n=`button`,disabled:t,children:i,checked:r,onChange:o,value:c,name:l})=>{let u=s({bsSize:a,disabled:t,checked:r}),d=()=>{!t&&o&&o(!0)};return n===`radio`?e.createElement(`label`,{htmlFor:`toggle-btn-radio`,className:u},e.createElement(`input`,{type:`radio`,id:`toggle-btn-radio`,name:l,value:c,onChange:d,checked:r,"aria-disabled":t,className:`absolute h-0 w-0 opacity-0`}),i):e.createElement(`button`,{"aria-pressed":r,"aria-disabled":t,className:u,onClick:d},i)},c.__docgenInfo={description:``,methods:[],displayName:`ToggleButton`,props:{children:{required:!0,tsType:{name:`ReactReactNode`,raw:`React.ReactNode`},description:``},bsSize:{required:!1,tsType:{name:`union`,raw:`"small" | "medium" | "large"`,elements:[{name:`literal`,value:`"small"`},{name:`literal`,value:`"medium"`},{name:`literal`,value:`"large"`}]},description:``,defaultValue:{value:`"small"`,computed:!1}},bsStyle:{required:!1,tsType:{name:`union`,raw:`"primary" | "danger"`,elements:[{name:`literal`,value:`"primary"`},{name:`literal`,value:`"danger"`}]},description:``},disabled:{required:!1,tsType:{name:`boolean`},description:``},checked:{required:!1,tsType:{name:`boolean`},description:``},onChange:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(value: boolean) => void`,signature:{arguments:[{type:{name:`boolean`},name:`value`}],return:{name:`void`}}},description:``},className:{required:!1,tsType:{name:`string`},description:``},value:{required:!1,tsType:{name:`string`},description:``},name:{required:!1,tsType:{name:`string`},description:``},type:{required:!1,tsType:{name:`union`,raw:`"button" | "radio"`,elements:[{name:`literal`,value:`"button"`},{name:`literal`,value:`"radio"`}]},description:``,defaultValue:{value:`"button"`,computed:!1}}}}})))()}function u(){return(u=n((()=>{l()})))()}var d,f,p,m,h,g,_,v,y,b,x,S,C;function w(){return(w=n((()=>{d=a(t()),i(),u(),{fn:f}=__STORYBOOK_MODULE_TEST__,p=r.meta({title:`WIP/ToggleButton`,component:c,tags:[`autodocs`],parameters:{controls:{include:[`children`,`bsStyle`,`bsSize`,`disabled`,`checked`,`onChange`,`value`,`name`]}},args:{onChange:f()},argTypes:{bsStyle:{options:[`primary`]},bsSize:{options:[`small`,`medium`,`large`]},disabled:{options:[!0,!1],control:{type:`radio`}},checked:{options:[!0,!1],control:{type:`radio`}},value:{type:{name:`string`}},name:{type:{name:`string`}}}}),m=p.story({args:{children:`Off`}}),h=p.story({args:{checked:!0,children:`On`,value:`Value`}}),g=p.story({args:{bsSize:`large`,children:`Off`}}),_=p.story({args:{bsSize:`medium`,children:`Off`}}),v=p.story({args:{children:`Off`,disabled:!0}}),y=p.story({args:{type:`radio`,children:`On`,value:`radio`,name:`radio`,checked:!0}}),b=p.story({args:{type:`radio`,children:`Off`,value:`radio`,name:`radio`}}),x=()=>{let[a,n]=d.useState(!0);return d.createElement(d.Fragment,null,d.createElement(c,{checked:a,onChange:a=>{n(a)}},`On`),d.createElement(c,{checked:!a,onChange:a=>{n(!a)}},`Off`))},S=p.story({render:x}),C=[`Default`,`Checked`,`Large`,`Medium`,`Disabled`,`RadioChecked`,`RadioUnchecked`,`InsideToggleGroup`],m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    children: "Off"
  }
})`,...m.input.parameters?.docs?.source}}},h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    checked: true,
    children: "On",
    value: "Value"
  }
})`,...h.input.parameters?.docs?.source}}},g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    bsSize: "large",
    children: "Off"
  }
})`,...g.input.parameters?.docs?.source}}},_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    bsSize: "medium",
    children: "Off"
  }
})`,..._.input.parameters?.docs?.source}}},v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    children: "Off",
    disabled: true
  }
})`,...v.input.parameters?.docs?.source}}},y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    type: "radio",
    children: "On",
    value: "radio",
    name: "radio",
    checked: true
  }
})`,...y.input.parameters?.docs?.source}}},b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    type: "radio",
    children: "Off",
    value: "radio",
    name: "radio"
  }
})`,...b.input.parameters?.docs?.source}}},S.input.parameters={...S.input.parameters,docs:{...S.input.parameters?.docs,source:{originalSource:`meta.story({
  render: InsideToggleGroupRender
})`,...S.input.parameters?.docs?.source}}}})))()}w();export{h as Checked,m as Default,v as Disabled,S as InsideToggleGroup,g as Large,_ as Medium,y as RadioChecked,b as RadioUnchecked,C as __namedExportsOrder,p as default};