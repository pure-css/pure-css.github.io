"use strict";(Array.isArray(globalThis.webpackChunkpure)?globalThis.webpackChunkpure:globalThis.webpackChunkpure=[]).push([[928],{8505(e,s,t){t.r(s);var o=t(8774),a=t(584),r=t(3454),i=t(2992),l=t(5353),n=t(708),d=t(4848);const c="Extend",u="Build on top of Pure.";const h=function(){return d.jsxs(a.A,{description:u,title:c,children:[d.jsx(r.A,{description:u,title:c}),d.jsxs("div",{className:"content",children:[d.jsx("p",{children:"One of our goals when developing Pure was to make it extremely extensible. By including Pure and writing some CSS on top of it, you can ensure that your site or app works across browsers, while looking truly unique. Best of all, your CSS file size will remain tiny, which is a great thing for mobile users and others with slow connections."}),d.jsx("aside",{children:d.jsxs("p",{children:["Want a quick start? Take a look at some ",d.jsx(o.A,{href:"/layouts/",children:"layouts"})," that we've built on top of Pure."]})}),d.jsx(l.A,{heading:"Style Guide"}),d.jsx("h3",{children:"Based on SMACSS"}),d.jsxs("p",{children:["Pure is broken up into a set of responsive modules. From the beginning, we adopted ",d.jsx("a",{href:"http://smacss.com/",children:"SMACSS"})," as a convention for writing our CSS. For those who are new to SMACSS, you should give it a quick read, especially the section on ",d.jsx("a",{href:"http://smacss.com/book/type-module",children:"module rules"}),"."]}),d.jsx("h3",{children:"Class Name Conventions"}),d.jsxs("p",{children:["One of the conventions in Pure is for every module to have a standard class name for common rules across a module, and then have additional class names for specific presentational rules for a specific sub-module. All classes start with a ",d.jsx("code",{children:"pure-"})," prefix to prevent collisions. In addition, we try not to have presentational class names. Instead of calling something ",d.jsx("code",{children:"pure-form-horizontal"}),", we prefer to call it ",d.jsx("code",{children:"pure-form-aligned"}),". This prevents a tight coupling between class names and styles, which is good for maintainability."]}),d.jsxs("p",{children:["For example, let's consider the HTML and CSS for a ",d.jsx(o.A,{href:"/forms/",children:"Stacked Form"}),":"]}),d.jsx("h4",{children:"Stacked Form: HTML"}),d.jsxs("p",{children:["A stacked form is created by adding two class names, ",d.jsx("code",{children:"pure-form"})," and ",d.jsx("code",{children:"pure-form-stacked"}),"."]}),d.jsx(i.A,{children:'<form class="pure-form pure-form-stacked"></form>'}),d.jsx("h4",{children:"Stacked Form: CSS"}),d.jsx("p",{children:"The two class names serve different purposes. One is used as a general selector to group common rules for all forms, while the other defines specific rules for a stacked form."}),d.jsx(i.A,{children:n.w`
                        /*
                            Standard rules that all Pure Forms have. This includes rules for
                            styling .pure-form &lt;inputs&gt;, &lt;fieldsets&gt;, and &lt;legends&gt;, as well as layout
                            rules such as vertical alignments.
                        */
                        .pure-form { ... }

                        /*
                            Specific rules that apply to stacked forms. This includes rules
                            such as taking child &lt;input&gt; elements and making them display: block
                            for the stacked effect.
                        */
                        .pure-form-stacked  { ... }
                    `}),d.jsx(l.A,{heading:"Extending Pure"}),d.jsx("p",{children:"When you're extending Pure, we recommend that you follow this convention. For instance, if you wanted to create a new type of form, your HTML and CSS should look something like this:"}),d.jsx(i.A,{children:'<form class="form-custom pure-form"></form>'}),d.jsx(i.A,{className:"test",children:n.w`
                        /* add your custom styles in this selector */
                        .form-custom { ... }
                    `}),d.jsxs("p",{children:["One common task that you may wish to do is to style buttons so they look different. The ",d.jsx("a",{href:"/buttons/",children:"Pure Button Documentation"})," has some examples on how you can create buttons with custom sizes and styles by adopting this modular architecture."]}),d.jsx(l.A,{heading:"Pure + Bootstrap + JavaScript"}),d.jsxs("p",{children:["Pure plays well with other libraries, including Bootstrap. You can use Pure as your foundation for layout, forms and buttons, and add Bootstrap for interactive components such as modals. All of Pure's class names start with ",d.jsx("code",{children:"pure-"}),", so they don't collide with Bootstrap's."]}),d.jsxs("p",{children:["For example, here's a Bootstrap ",d.jsx("a",{href:"https://getbootstrap.com/docs/5.3/components/modal/",children:"Modal"})," with a Pure form and Pure buttons inside. Add it to a page that already includes Pure:"]}),d.jsx(i.A,{children:n.w`
                    <!-- Button to trigger modal -->
                    <button type="button" class="pure-button-primary pure-button" data-bs-toggle="modal" data-bs-target="#exampleModal">
                        Launch Pure + Bootstrap Modal
                    </button>

                    <!-- Modal -->
                    <div class="modal fade" id="exampleModal" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
                        <div class="modal-dialog">
                            <div class="modal-content">
                                <div class="modal-header">
                                    <h5 class="modal-title" id="exampleModalLabel">Modal title</h5>
                                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                                </div>
                                <div class="modal-body">
                                    <p>
                                        Bootstrap provides this modal. Pure styles the form and the buttons.
                                    </p>
                                    <form class="pure-form pure-form-stacked">
                                        <legend>A Stacked Form</legend>
                                        <label for="email">Email</label>
                                        <input id="email" type="text" placeholder="Email">
                                        <label for="password">Password</label>
                                        <input id="password" type="password" placeholder="Password">
                                        <label for="state">State</label>
                                        <select id="state">
                                            <option>AL</option>
                                            <option>CA</option>
                                            <option>IL</option>
                                        </select>
                                        <label class="pure-checkbox">
                                        <input type="checkbox"> Remember me
                                        </label>
                                    </form>
                                </div>
                                <div class="modal-footer">
                                    <button type="button" class="pure-button" data-bs-dismiss="modal">Close</button>
                                    <button type="button" class="pure-button pure-button-primary">Save changes</button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.9/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-yEPZ7jP9S0QKiUQ0m3jjsO4ProIW7wvR9gXkI7JOGa2XVsw53Yke2bsdkBbjmmiX" crossorigin="anonymous">
                    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.9/dist/js/bootstrap.bundle.min.js" integrity="sha384-WyOxWvTyr1QaMPfiPJSv76iReVthorl5uWlFtZPyK0IEB0hGzo9y5Bp9mYanr8Bu" crossorigin="anonymous"></script>
                    `}),d.jsxs("p",{children:["This loads all of Bootstrap's CSS and JavaScript, which is the easiest way to get started. To keep your CSS small, use Bootstrap's Sass files to ",d.jsx("a",{href:"https://getbootstrap.com/docs/5.3/customize/sass/#importing",children:"import only the parts you need"}),"."]})]})]})};t.d(s,["default",0,h])}}]);