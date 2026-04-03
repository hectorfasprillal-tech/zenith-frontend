import { c as create_ssr_component, e as escape } from "./index.js";
const Footer_svelte_svelte_type_style_lang = "";
const css$1 = {
  code: "footer.svelte-3s8n9k{background-color:#2c3e50;color:#ecf0f1;padding:20px 0;text-align:center;width:100%}",
  map: null
};
const Footer = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  let year = (/* @__PURE__ */ new Date()).getFullYear();
  $$result.css.add(css$1);
  return `<footer class="svelte-3s8n9k"><div class="social-icons"><a href="https://www.facebook.com/CorteConstitucionalColombia" target="_blank" rel="noopener noreferrer" title="Facebook"><i class="fab fa-facebook"></i></a>
    <a href="https://twitter.com/CConstitucional" target="_blank" rel="noopener noreferrer" title="Twitter"><i class="fab fa-twitter"></i></a>
    <a href="https://www.instagram.com/CorteConstitucionalCol" target="_blank" rel="noopener noreferrer" title="Instagram"><i class="fab fa-instagram"></i></a></div>
  <div class="sites-interest"><a href="https://www.ramajudicial.gov.co" target="_blank" rel="noopener noreferrer">Rama Judicial</a>
    <a href="https://www.presidencia.gov.co" target="_blank" rel="noopener noreferrer">Presidencia de Colombia</a>
    </div>
  <p>© ${escape(year)} Corte Constitucional de Colombia. Todos los derechos reservados.</p>
</footer>`;
});
const Header_svelte_svelte_type_style_lang = "";
const css = {
  code: "a.svelte-mkh7pp{color:white}",
  map: null
};
const Header = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  $$result.css.add(css);
  return `<nav><a href="/" class="svelte-mkh7pp">Inicio</a>
  <a href="/info" class="svelte-mkh7pp">Información de la Corte Constitucional</a>
  <a href="/buscador" class="svelte-mkh7pp">Buscador de Relatoría Judicial</a>
  <a href="/estadisticas" class="svelte-mkh7pp">Estadísticas</a>
  <a href="/chatbot" class="svelte-mkh7pp">Chatbot jurídico</a>
  <a href="/contacto" class="svelte-mkh7pp">Contacto</a>
</nav>`;
});
export {
  Footer as F,
  Header as H
};
