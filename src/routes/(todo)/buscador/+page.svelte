<script>
  import { env } from "$env/dynamic/public";

  var requestSearch = {
    text: "",
    tipo: "",
    anio: "",
    fecha_inicio: "",
    fecha_fin: "",
    top_k: 20,
  };

  //nuevo código
  let responseData = null;
  const host = typeof window !== "undefined" ? window.location.hostname : "localhost";
  const isLocalhost = host === "localhost" || host === "127.0.0.1";
  const defaultBackend = isLocalhost ? "http://127.0.0.1:3000" : `http://${host}:3000`;
  const backendBase = env?.PUBLIC_BACKEND_URL ?? defaultBackend;

  // Limpieza y selección de resumen
  function normalizeText(text) {
    if (!text) return "";
    let t = String(text);
    t = t.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g, " "); // controla
    t = t.replace(/(bjbj\s*)+/gi, " "); // ruido recurrente
    t = t.replace(/\s+/g, " ").trim();
    return t;
  }

  function looksGibberish(text) {
    if (!text) return true;
    const t = String(text);
    if (/(bjbj\s*){2,}/i.test(t)) return true;
    if (/^(?:\b[A-Za-zÁÉÍÓÚÜÑ]\b\s*){6,}/.test(t)) return true; // muchas letras sueltas
    const letters = [...t].filter((c) => /[A-Za-zÁÉÍÓÚÜÑ]/.test(c)).length;
    const spaces = (t.match(/\s/g) || []).length;
    const ratio = (letters + spaces) / Math.max(t.length, 1);
    const longWords = (t.match(/\b\w{5,}\b/g) || []).length;
    return ratio < 0.6 || longWords < 2 || t.length < 40;
  }

  function cleanSummary(raw) {
    let t = normalizeText(raw);
    // primeras dos frases cuando existan
    const sentences = t.split(/(?<=[.!?])\s+/);
    let t2 = sentences.slice(0, 2).join(" ").trim();
    if (t2.length < 80) {
      const cutoff = 300;
      if (t.length > cutoff) {
        const lastPeriod = t.lastIndexOf(".", cutoff);
        t2 = lastPeriod >= 150 ? t.slice(0, lastPeriod + 1) : t.slice(0, cutoff);
      } else {
        t2 = t;
      }
    }
    return t2;
  }

  function chooseSummary(metadata) {
    const preferred = metadata?.summary_extract;
    const fallback = metadata?.Resumen;
    const c1 = cleanSummary(preferred);
    if (c1 && !looksGibberish(c1)) return c1;
    const c2 = cleanSummary(fallback);
    if (c2 && !looksGibberish(c2)) return c2;
    const tema = normalizeText(metadata?.["Tema - subtema"] ?? metadata?.Tema ?? "");
    if (tema) return `Tema principal: ${tema}`;
    const prov = normalizeText(metadata?.Providencia ?? "");
    const tipo = normalizeText(metadata?.Tipo ?? "");
    return `Sentencia ${prov} (${tipo})`;
  }

  // Utilidades para leer metadatos con variaciones de nombre
  function firstDefined(obj, keys) {
    for (const k of keys) {
      const v = obj?.[k];
      if (v !== undefined && v !== null && String(v).trim() !== "") return String(v);
    }
    return null;
  }

  function metaFechaSentencia(m) {
    return (
      firstDefined(m, ["Fecha Sentencia", "Fecha sentencia", "Fecha", "fecha"]) ?? "No disponible"
    );
  }

  function metaDemandante(m) {
    return firstDefined(m, ["Demandante", "demandante", "Actor", "actor"]) ?? "No disponible";
  }

  function metaTipoProceso(m) {
    return (
      firstDefined(m, ["Tipo de proceso", "Tipo proceso", "tipo_proceso", "Tipo_proceso"]) ??
      "No disponible"
    );
  }

  const handleSubmit = async () => {
    try {
      if (!requestSearch.text) {
        alert("Debes escribir un texto");
        return;
      }
      const response = await fetch(`${backendBase}/search`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestSearch),
      });
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`HTTP ${response.status} ${response.statusText}: ${errorText.slice(0, 200)}`);
      }
      const data = await response.json();
      responseData = data;
    } catch (error) {
      console.error("Error al obtener los datos:", error);
      responseData = null;
      alert("Error al obtener los datos. Ver consola para más detalles.");
    }
  };
</script>
<div style="width: 100%">
  <div class="container">
    <main class="form-signin w-100 m-auto">
      <form>
        <img class="mb-4" src="/logo_corte.png" alt="" width="100" height="100" />
        <div class="title">
          <h1 class="h3 mb-3 fw-normal">Buscador de relatoría</h1>
        </div>
        <div class="form-group">
          <input
            type="text"
            class="form-control form-control-lg"
            placeholder="Buscar..."
            bind:value={requestSearch.text}
          />
        </div>
        <div class="flex-container">
          <div class="form-group">
            <label for="tipo">Tipo:</label>
            <select
              class="form-control"
              id="tipo"
              bind:value={requestSearch.tipo}
            >
              <option value=""></option>
              <option value="Constitucionalidad">Constitucionalidad</option>
              <option value="Auto">Auto</option>
              <option value="Tutela">Tutela</option>
            </select>
          </div>
          <div class="form-group">
            <label for="anio">Año:</label>
            <select
              class="form-control"
              id="anio"
              bind:value={requestSearch.anio}
            >
              <option value=""></option>
              {#each Array.from({ length: 2023 - 1991 }, (_, i) => 2023 - i) as year}
                <option value={year}>{year}</option>
              {/each}
            </select>
          </div>
          <div class="form-group">
            <label for="fecha_inicio">Fecha inicio:</label>
            <input
              type="date"
              class="form-control"
              id="fecha_inicio"
              bind:value={requestSearch.fecha_inicio}
            />
          </div>
          <div class="form-group">
            <label for="fecha_fin">Fecha fin:</label>
            <input
              type="date"
              class="form-control"
              id="fecha_fin"
              bind:value={requestSearch.fecha_fin}
            />
          </div>
          <div class="form-group">
            <label for="fecha_fin"># Resultados:</label>
            <input
              type="number"
              class="form-control"
              id="top_k"
              bind:value={requestSearch.top_k}
            />
          </div>
        </div>
        <div class="checkbox mb-3"></div>
        <button
          class="w-100 btn btn-lg btn-primary"
          type="button"
          on:click={handleSubmit}>Buscar</button
        >
        <p class="mt-5 mb-3 text-body-secondary">&copy; 2017–2023</p>
      </form>
    </main>
  </div>

  <div style="padding: 0 1rem">
    
    {#if responseData}
      <h2>Resultados</h2>
      <div class="table-responsive mt-4">
        <table class="table table-striped mb-0" role="grid">
          <thead>
            <tr>
              <th>Providencia</th>
              <th>Información</th>
              <th>Demandante</th>
              <th>Tema</th>
              <th>Resumen</th>
            </tr>
          </thead>
          <tbody>
            {#each responseData as row}
              <tr>
                <td>
                  {row.metadata.Providencia}<br>
                  <a href="https://www.corteconstitucional.gov.co/relatoria/{row.metadata.anio}/{row.metadata.Providencia}.htm">
                    Ver sentencia
                  </a>
                </td>
                <td>
                  <strong>Fecha: </strong>{row.metadata["Fecha Sentencia"]}<br>
                  <strong>Tipo: </strong>{row.metadata.Tipo}<br>
                  <strong>Tipo proceso: </strong>{metaTipoProceso(row.metadata)}
                </td>
                <td>{metaDemandante(row.metadata)}</td>
                <td>
                  <textarea name="" id="" cols="40" rows="5">
                    {row.metadata["Tema - subtema"]}
                  </textarea>
                </td>
                <td>
                  <textarea name="" id="" cols="40" rows="5">
                    {chooseSummary(row.metadata)}
                  </textarea>
                </td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>
    {/if}
  </div>
</div>

<style>
  .table-responsive{
    margin-top: 0px!important;
  }
  table {
    border-collapse: collapse;
    width: 100%;
  }
  th,
  td {
    border: 1px solid black;
    padding: 8px;
    text-align: left;
  }
  h2 {
    font-size: 20px;
    margin-top: 40px;
    color: white;
    background-color: #95c5d1;
    padding: 10px 10px;
    font-weight: bold;
    margin-bottom: 0;
    border-bottom: 1px solid black;
    text-align: center;
    text-shadow: 1px 1px 2px black;
  }
</style>