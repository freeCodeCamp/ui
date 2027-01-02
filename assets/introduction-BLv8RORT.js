import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,c,l,s,u as a}from"./iframe-DU52C1ej.js";function o(n){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...a(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(s,{title:`Introduction`}),`
`,e.jsx(t.h1,{id:`freecodecamps-ui-component-library`,children:`freeCodeCamp's UI Component Library`}),`
`,e.jsx(t.p,{children:`Welcome to freeCodeCamp's UI component library. This is a collection of reusable
components that can be used to build user interfaces for freeCodeCamp projects.`}),`
`,e.jsx(t.h2,{id:`installation`,children:`Installation`}),`
`,e.jsxs(t.ul,{children:[`
`,e.jsx(t.li,{children:`Run the following command to install the library in your app:`}),`
`]}),`
`,e.jsx(t.pre,{children:e.jsx(t.code,{className:`language-bash`,children:`pnpm install @freecodecamp/ui
`})}),`
`,e.jsxs(t.ul,{children:[`
`,e.jsx(t.li,{children:`Import the library's base stylesheet in your app, then import your app CSS after so the library's defaults can be overridden:`}),`
`]}),`
`,e.jsx(t.pre,{children:e.jsx(t.code,{className:`language-tsx`,children:`// app.tsx
import "@freecodecamp/ui/dist/base.css";
import "./my-app.css";
`})}),`
`,e.jsxs(t.ul,{children:[`
`,e.jsxs(t.li,{children:[`Use the `,e.jsx(t.code,{children:`getThemingClass`}),` util to get a CSS class for theming, and add the class to the `,e.jsx(t.code,{children:`body`}),` element:`]}),`
`]}),`
`,e.jsx(t.pre,{children:e.jsx(t.code,{className:`language-tsx`,children:`import { getThemingClass } from "@freecodecamp/ui";

const MyApp = () => {
	const cls = getThemingClass();

	return <body className={cls}></body>;
};
`})}),`
`,e.jsx(t.h2,{id:`where-to-get-help`,children:`Where to Get Help`}),`
`,e.jsxs(t.ul,{children:[`
`,e.jsxs(t.li,{children:[`Report bugs or request features on `,e.jsx(t.a,{href:`https://github.com/freeCodeCamp/ui`,rel:`nofollow`,children:`our GitHub repository`}),`.`]}),`
`,e.jsxs(t.li,{children:[`Ask questions on `,e.jsx(t.a,{href:`https://forum.freecodecamp.org/`,rel:`nofollow`,children:`our forum`}),` or `,e.jsx(t.a,{href:`https://discord.gg/PRyKn3Vbay`,rel:`nofollow`,children:`our Discord server`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?e.jsx(t,{...n,children:e.jsx(o,{...n})}):o(n)}var e;function r(){return(r=n((()=>{e=t(),l(),c()})))()}r();export{i as default};