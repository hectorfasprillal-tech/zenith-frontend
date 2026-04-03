import { c as create_ssr_component, d as each, f as add_attribute, e as escape } from "../../../../chunks/index.js";
const _page_svelte_svelte_type_style_lang = "";
const css = {
  code: '.chatbox.svelte-ijk0n2{height:100%;display:flex;flex-direction:column;padding-bottom:20px}.image.svelte-ijk0n2{text-align:center;padding:20px 0}.messages.svelte-ijk0n2{flex:1;overflow-y:auto}.list-group-item.svelte-ijk0n2{text-align:right;margin-bottom:12px}.chatbox-response.svelte-ijk0n2{background-color:#d5e4ff;text-align:left}.loader.svelte-ijk0n2{position:relative;height:20px;display:block;box-sizing:content-box}.loader.svelte-ijk0n2::after{bottom:110%;left:10%;position:absolute;box-sizing:content-box;display:inline-block;height:20px;font-size:50px;content:" .";animation:svelte-ijk0n2-dots 1.5s infinite}@keyframes svelte-ijk0n2-dots{0%,20%{color:transparent;text-shadow:0.25em 0 0 transparent,\n        0.5em 0 0 transparent}40%{color:blue;text-shadow:0.25em 0 0 blue,\n        0.5em 0 0 transparent}60%{text-shadow:0.25em 0 0 blue,\n        0.5em 0 0 blue}80%,100%{color:transparent;text-shadow:0.25em 0 0 transparent,\n        0.5em 0 0 blue}}',
  map: null
};
const Page = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  let messages = [];
  let newMessage = "";
  $$result.css.add(css);
  return `<div class="container"><div class="chatbox svelte-ijk0n2"><div class="image svelte-ijk0n2"><img src="/img_diosa_loros.png" alt="Descripción de la imagen 1" width="20%"></div>
    <div class="messages svelte-ijk0n2"><ul class="list-group">${each(messages, (message) => {
    return `${message.isOwn ? `<li class="list-group-item svelte-ijk0n2">${escape(message.message)}</li>` : `<li class="list-group-item chatbox-response svelte-ijk0n2"><!-- HTML_TAG_START -->${message.message}<!-- HTML_TAG_END --></li>`}`;
  })}
        ${``}</ul></div>
    <div><div class="input-group"><input type="text" class="form-control" placeholder="Escribe tu mensaje..."${add_attribute("value", newMessage, 0)}>
        <div class="input-group-append"><button class="btn btn-primary">Enviar</button></div></div></div></div>
</div>`;
});
export {
  Page as default
};
