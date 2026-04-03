import { c as create_ssr_component, v as validate_component } from "../../../chunks/index.js";
import { H as Header, F as Footer } from "../../../chunks/Header.js";
const _layout_svelte_svelte_type_style_lang = "";
const css = {
  code: ".content.svelte-1hjiikl{display:flex;align-items:stretch;min-height:calc(var(--html-height, 100hv) - var(--header-height, 0px) - var(--footer-height, 0px))}",
  map: null
};
const Layout = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  $$result.css.add(css);
  return `<div id="app"><div class="header">${validate_component(Header, "Header").$$render($$result, {}, {}, {})}</div>
  <div class="content svelte-1hjiikl">${slots.default ? slots.default({}) : ``}</div>
  <div class="footer">${validate_component(Footer, "Footer").$$render($$result, {}, {}, {})}</div>
</div>`;
});
export {
  Layout as default
};
