"use strict";(Array.isArray(globalThis.webpackChunkpure)?globalThis.webpackChunkpure:globalThis.webpackChunkpure=[]).push([[94],{3828(e,s,r){r.r(s);var i=r(584),n=r(3454),t=r(2992),o=r(5353),c=r(708),l=r(4848);const d="Tools",a="Write, manipulate, and do more with CSS.";const h=function(){return l.jsxs(i.A,{description:a,title:d,children:[l.jsx(n.A,{description:a,title:d}),l.jsxs("div",{className:"content",children:[l.jsx(o.A,{heading:"Installing Pure with npm"}),l.jsxs("p",{children:["You can add Pure to your project through ",l.jsx("a",{href:"https://www.npmjs.com/",children:"npm"}),". This is our recommended way to to integrate Pure into your project's build process and tool chain."]}),l.jsx(t.A,{children:"$ npm install purecss --save"}),l.jsxs("p",{children:[l.jsx("code",{children:"require('purecss')"})," will load an object with the following methods:"]}),l.jsxs("ul",{children:[l.jsxs("li",{children:[l.jsx("code",{children:"getFile(name)"})," \u2013 Retrieve contents of a Pure module file."]}),l.jsxs("li",{children:[l.jsx("code",{children:"getFilePath(name)"})," \u2013 Return full path to a Pure file."]})]}),l.jsx(o.A,{heading:"Installing Pure with Composer"}),l.jsxs("p",{children:["You can also install Pure with ",l.jsx("a",{href:"https://getcomposer.org/",children:"Composer"}),"."]}),l.jsx(t.A,{children:"$ composer require yahoo/purecss"}),l.jsx(o.A,{heading:"Generating Custom Responsive Grids"}),l.jsx("p",{children:"Pure was created to help developers build mobile-first responsive web projects. However, since CSS Media Queries cannot be over-written via CSS, you can use Pure's tooling to customize Pure's Responsive Grids for your project."}),l.jsxs("p",{children:["The ",l.jsx("code",{children:"purecss"})," npm package includes ",l.jsx("code",{children:"generateGrids()"}),", the same generator Pure uses to build its own grid files. It has no dependencies and returns the CSS as a string."]}),l.jsx(t.A,{children:"$ npm install purecss --save-dev"}),l.jsx(t.A,{children:c.w`
                    import { generateGrids } from 'purecss';

                    const css = generateGrids({
                        mediaQueries: {
                            sm: 'screen and (min-width: 35.5em)', // 568px
                            md: 'screen and (min-width: 48em)',   // 768px
                            lg: 'screen and (min-width: 64em)',   // 1024px
                            xl: 'screen and (min-width: 80em)',   // 1280px
                            xxl: 'screen and (min-width: 120em)',  // 1920px
                            xxxl: 'screen and (min-width: 160em)', // 2560px
                            x4k: 'screen and (min-width: 240em)'  // 3840px
                        }
                    });

                    // This will log-out the grid CSS.
                    console.log(css);
                `}),l.jsxs("p",{children:["To use your own unit sizes, pass them first. For example, ",l.jsx("code",{children:"generateGrids([12], options)"})," creates a 12-column grid, including rules outside of any media query. Other options are ",l.jsx("code",{children:"selectorPrefix"})," (default ",l.jsx("code",{children:".pure-u-"}),"), ",l.jsx("code",{children:"decimals"})," (default ",l.jsx("code",{children:"4"}),"), ",l.jsx("code",{children:"includeReducedFractions"}),", ",l.jsx("code",{children:"includeWholeNumbers"}),", ",l.jsx("code",{children:"indent"})," and ",l.jsx("code",{children:"gapProperty"}),", which names a custom property that holds the grid's ",l.jsx("code",{children:"gap"})," so that unit widths leave room for it."]}),l.jsx("aside",{children:l.jsxs("p",{children:[l.jsx("code",{children:"generateGrids()"})," replaces the ",l.jsx("a",{href:"https://www.npmjs.org/package/rework-pure-grids",children:"Pure Grids Rework Plugin"}),". It takes the same arguments as ",l.jsx("code",{children:"pureGrids.units()"})," and produces the same CSS, so you can drop Rework: ",l.jsx("code",{children:"rework('').use(pureGrids.units(units, options)).toString()"})," becomes ",l.jsx("code",{children:"generateGrids(units, options)"}),"."]})}),l.jsx(o.A,{heading:"Mutating Selectors"}),l.jsxs("p",{children:["All selectors defined in Pure's source code begin with the ",l.jsx("code",{children:".pure-"})," prefix. However, you may want to change this, or scope Pure to part of your page."]}),l.jsxs("p",{children:["To scope Pure's base styles, use the prebuilt ",l.jsx("code",{children:"base-context.css"}),". It applies them only inside an element with the ",l.jsx("code",{children:"pure"})," class."]}),l.jsxs("p",{children:["For anything else, a few lines of ",l.jsx("a",{href:"https://postcss.org/",children:"PostCSS"})," will rewrite Pure's selectors:"]}),l.jsx(t.A,{children:"$ npm install postcss --save-dev"}),l.jsx(t.A,{children:c.w`
                    import postcss from 'postcss';

                    const mutateSelectors = {
                        postcssPlugin: 'mutate-selectors',
                        Once(root) {
                            root.walkRules((rule) => {
                                // Skip keyframe steps such as \`from\` and \`50%\`.
                                if (rule.parent.type === 'atrule' && /keyframes$/.test(rule.parent.name)) {
                                    return;
                                }

                                rule.selectors = rule.selectors.map((selector) =>
                                    // Rename Pure's classes, then scope them under \`.foo\`.
                                    '.foo ' + selector.replace(/\\.pure-/g, '.bar-'),
                                );
                            });
                        },
                    };

                    const { css } = await postcss([mutateSelectors]).process(inputCSS, { from: undefined });

                    // This will log-out the resulting CSS.
                    console.log(css);
                `})]})]})};r.d(s,["default",0,h])}}]);