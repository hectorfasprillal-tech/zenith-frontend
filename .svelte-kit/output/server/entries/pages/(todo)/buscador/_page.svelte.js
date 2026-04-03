import { c as create_ssr_component, f as add_attribute, d as each, e as escape } from "../../../../chunks/index.js";
import { p as public_env } from "../../../../chunks/shared-server.js";
const _page_svelte_svelte_type_style_lang = "";
const css = {
  code: ".table-responsive.svelte-1ev8o0h{margin-top:0px!important}table.svelte-1ev8o0h{border-collapse:collapse;width:100%}th.svelte-1ev8o0h,td.svelte-1ev8o0h{border:1px solid black;padding:8px;text-align:left}h2.svelte-1ev8o0h{font-size:20px;margin-top:40px;color:white;background-color:#95c5d1;padding:10px 10px;font-weight:bold;margin-bottom:0;border-bottom:1px solid black;text-align:center;text-shadow:1px 1px 2px black}",
  map: null
};
const Page = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  var requestSearch = {
    text: "",
    tipo: "",
    anio: "",
    fecha_inicio: "",
    fecha_fin: "",
    top_k: 20
  };
  const host = typeof window !== "undefined" ? window.location.hostname : "localhost";
  const isLocalhost = host === "localhost" || host === "127.0.0.1";
  const defaultBackend = isLocalhost ? "http://127.0.0.1:3000" : `http://${host}:3000`;
  public_env?.PUBLIC_BACKEND_URL ?? defaultBackend;
  $$result.css.add(css);
  return `<div style="width: 100%"><div class="container"><main class="form-signin w-100 m-auto"><form><img class="mb-4" src="/logo_corte.png" alt="" width="100" height="100">
        <div class="title"><h1 class="h3 mb-3 fw-normal">Buscador de relatoría</h1></div>
        <div class="form-group"><input type="text" class="form-control form-control-lg" placeholder="Buscar..."${add_attribute("value", requestSearch.text, 0)}></div>
        <div class="flex-container"><div class="form-group"><label for="tipo">Tipo:</label>
            <select class="form-control" id="tipo"><option value=""></option><option value="Constitucionalidad">Constitucionalidad</option><option value="Auto">Auto</option><option value="Tutela">Tutela</option></select></div>
          <div class="form-group"><label for="anio">Año:</label>
            <select class="form-control" id="anio"><option value=""></option>${each(Array.from({ length: 2023 - 1991 }, (_, i) => 2023 - i), (year) => {
    return `<option${add_attribute("value", year, 0)}>${escape(year)}</option>`;
  })}</select></div>
          <div class="form-group"><label for="fecha_inicio">Fecha inicio:</label>
            <input type="date" class="form-control" id="fecha_inicio"${add_attribute("value", requestSearch.fecha_inicio, 0)}></div>
          <div class="form-group"><label for="fecha_fin">Fecha fin:</label>
            <input type="date" class="form-control" id="fecha_fin"${add_attribute("value", requestSearch.fecha_fin, 0)}></div>
          <div class="form-group"><label for="fecha_fin"># Resultados:</label>
            <input type="number" class="form-control" id="top_k"${add_attribute("value", requestSearch.top_k, 0)}></div></div>
        <div class="checkbox mb-3"></div>
        <button class="w-100 btn btn-lg btn-primary" type="button">Buscar</button>
        <p class="mt-5 mb-3 text-body-secondary">© 2017–2023</p></form></main></div>

  <div style="padding: 0 1rem">${``}</div>
</div>`;
});
export {
  Page as default
};
