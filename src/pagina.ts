// Trilingual page (EN default, PT/ES selector, localStorage).
export const PAGINA = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Mexican Salsa and Tortilla Lab · ara1965</title>
<style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;background:radial-gradient(900px 500px at 85% -10%,#34d39933,transparent),#0b0f17;color:#e8edf5;min-height:100vh}
header{display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between;padding:22px clamp(16px,4vw,44px) 6px}
h1{font-size:clamp(26px,4.4vw,42px);margin:0;letter-spacing:-.02em}h1 .num{color:#34d399}
.sub{color:#9fb0c7;margin:6px 0 0;font-size:clamp(14px,2vw,17px)}
.langs{display:flex;gap:6px;background:#141d2d;border:1px solid #26344c;border-radius:999px;padding:5px}
.langs button{border:0;background:transparent;color:#9fb0c7;padding:7px 15px;border-radius:999px;cursor:pointer;font-weight:700}
.langs button.on{background:#34d399;color:#0b0f17}
main{padding:18px clamp(16px,4vw,44px) 34px;max-width:1180px;margin:0 auto}
.card{background:linear-gradient(160deg,#16202f,#101826);border:1px solid #26344c;border-radius:22px;padding:22px;box-shadow:0 18px 44px #0008;backdrop-filter:blur(6px)}
.hero{text-align:center}.hero svg{max-width:100%;height:auto}.hero p{color:#34d399;font-weight:700;margin:8px 0 0}
.form{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:4px}
label{display:flex;flex-direction:column;gap:7px;font-size:13px;font-weight:700;color:#9fb0c7;text-transform:uppercase;letter-spacing:.06em}
input,select{background:#0d1420;border:1px solid #2b3c58;color:#e8edf5;border-radius:13px;padding:12px 13px;font-size:16px;width:100%}
.actions{display:flex;flex-wrap:wrap;gap:11px;margin-top:18px}
button.go{background:#34d399;color:#0b0f17;border:0;border-radius:999px;padding:13px 26px;font-size:16px;font-weight:800;cursor:pointer}
button.ghost{background:transparent;color:#34d399;border:1.5px solid #34d399;border-radius:999px;padding:12px 22px;font-size:15px;font-weight:700;cursor:pointer}
.note{margin-top:16px;background:#34d39914;border:1px solid #34d39955;border-radius:14px;padding:12px 15px;color:#d7e1ef;font-size:14px}
h2{margin:0 0 14px;font-size:20px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(158px,1fr));gap:12px}
.stat{background:#0d1420;border:1px solid #26344c;border-radius:16px;padding:14px}.stat b{display:block;font-size:26px;color:#34d399;word-break:break-word}
.stat span{font-size:12px;color:#9fb0c7;text-transform:uppercase;letter-spacing:.06em;font-weight:700}
.warn{grid-column:1/-1;background:#2a1a12;border:1px solid #b4530955;border-radius:14px;padding:12px 15px;color:#fcd9b8}
footer{padding:0 clamp(16px,4vw,44px) 26px;color:#7286a0;font-size:13px;text-align:center}
.wrap{display:grid;grid-template-columns:minmax(300px,6fr) minmax(300px,6fr);gap:22px}@media(max-width:760px){.wrap{grid-template-columns:1fr}}.hero svg{width:100%;height:auto}
</style></head><body>
<header><div><h1><span class="num">ara1965</span> <span id="t-title"></span></h1><p class="sub" id="t-subtitle"></p></div>
<nav class="langs" aria-label="Language"><button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button></nav></header>
<main><div class="wrap">
<section class="card hero"><svg viewBox="0 0 320 200" width="320" height="200" role="img" aria-label="hero"><ellipse cx="128" cy="66" rx="86" ry="20" fill="#123528" stroke="#34d399" stroke-width="3"/><ellipse cx="128" cy="64" rx="72" ry="15" fill="#34d399" opacity="0.85"/><circle cx="96" cy="60" r="5" fill="#a7f3d0"/><circle cx="132" cy="68" r="4" fill="#065f46"/><circle cx="162" cy="59" r="5" fill="#a7f3d0"/><circle cx="116" cy="70" r="3.5" fill="#f8fafc"/><path d="M42 66 h172 l-22 62 a14 14 0 0 1 -14 10 h-100 a14 14 0 0 1 -14 -10 z" fill="#1b2637" stroke="#3a4a63" stroke-width="3"/><path d="M74 138 l-8 26 h22 l4 -26 z" fill="#1b2637" stroke="#3a4a63" stroke-width="3"/><path d="M118 138 l-4 26 h22 l2 -26 z" fill="#1b2637" stroke="#3a4a63" stroke-width="3"/><path d="M162 138 l4 26 h22 l-8 -26 z" fill="#1b2637" stroke="#3a4a63" stroke-width="3"/><rect x="176" y="6" width="20" height="74" rx="10" fill="#2b3c58" stroke="#34d399" stroke-width="3" transform="rotate(38 186 43)"/><path d="M238 150 q26 -6 34 12 q-18 12 -38 2 q-6 -8 4 -14z" fill="#dc2626"/><path d="M240 148 q-4 -10 6 -14" fill="none" stroke="#34d399" stroke-width="4" stroke-linecap="round"/><ellipse cx="272" cy="96" rx="36" ry="10" fill="#f5d9a8" opacity="0.9"/><ellipse cx="272" cy="86" rx="36" ry="10" fill="#fbe7bd"/><ellipse cx="272" cy="76" rx="36" ry="10" fill="#fff3d6"/><circle cx="262" cy="74" r="3" fill="#d9a45b"/><circle cx="284" cy="78" r="2.5" fill="#d9a45b"/><path d="M52 34 a20 20 0 0 1 28 12 l-28 4 z" fill="#a3e635"/></svg><p id="t-hero"></p><div class="note" id="t-note"></div></section>
<section class="card"><form class="form" id="form"></form>
<div class="actions"><button class="go" id="run"></button><button class="ghost" id="demo"></button></div></section>
</div>
<section class="card" style="margin-top:22px"><h2 id="t-result"></h2><div class="grid" id="out"></div></section>
</main><footer id="t-footer"></footer>
<script>
var I18N={"en": {"title": "Mexican Salsa and Tortilla Lab", "subtitle": "Salsas, tortillas and taco assembly, scaled in the molcajete", "hero": "The molcajete, salsa verde inside", "run": "Build salsa", "demo": "Load demo", "result": "Batch plan", "note": "Char tomatillos until blistered; salt at the end and taste before serving.", "footer": "Local and private · 127.0.0.1 only · zero dependencies", "f_salsa": "Salsa", "f_batch_g": "Batch (g)", "f_heat": "Heat (1-5)", "f_tacos": "Tacos", "opt_salsa_verde": "Salsa verde", "opt_salsa_roja": "Salsa roja", "opt_pico_de_gallo": "Pico de gallo", "opt_guacamole": "Guacamole", "opt_salsa_macha": "Salsa macha", "opt_habanero": "Habanero", "r_salsa": "Salsa", "r_batch_g": "Batch (g)", "r_tacos": "Tacos", "r_ingredients": "Ingredients (g)", "r_heat_score": "Heat score", "r_salsa_per_taco_g": "Salsa per taco (g)", "r_masa_g": "Masa for tortillas (g)", "r_storage_days": "Keeps (days)", "r_warnings": "Warnings", "v_salsa_verde": "Salsa verde", "v_salsa_roja": "Salsa roja", "v_pico_de_gallo": "Pico de gallo", "v_guacamole": "Guacamole", "v_salsa_macha": "Salsa macha", "v_habanero": "Habanero", "w_very_hot": "Very hot: warn guests and keep lime and salt nearby.", "w_rest_30": "Rest 30 minutes so flavors marry before serving.", "w_oxidizes": "Guacamole oxidizes fast: press film onto the surface, eat today.", "w_drain_pico": "Drain pico de gallo briefly so tacos do not go soggy."}, "pt": {"title": "Mexican Salsa and Tortilla Lab", "subtitle": "Salsas, tortillas e montagem de tacos, escaladas no molcajete", "hero": "O molcajete, com salsa verde dentro", "run": "Montar salsa", "demo": "Carregar demo", "result": "Plano do lote", "note": "Toste os tomatillos até bolhar; salgue no fim e prove antes de servir.", "footer": "Local e privado · só 127.0.0.1 · zero dependências", "f_salsa": "Salsa", "f_batch_g": "Lote (g)", "f_heat": "Picância (1–5)", "f_tacos": "Tacos", "opt_salsa_verde": "Salsa verde", "opt_salsa_roja": "Salsa roja", "opt_pico_de_gallo": "Pico de gallo", "opt_guacamole": "Guacamole", "opt_salsa_macha": "Salsa macha", "opt_habanero": "Habanero", "r_salsa": "Salsa", "r_batch_g": "Lote (g)", "r_tacos": "Tacos", "r_ingredients": "Ingredientes (g)", "r_heat_score": "Pontuação de picância", "r_salsa_per_taco_g": "Salsa por taco (g)", "r_masa_g": "Masa das tortillas (g)", "r_storage_days": "Conserva (dias)", "r_warnings": "Alertas", "v_salsa_verde": "Salsa verde", "v_salsa_roja": "Salsa roja", "v_pico_de_gallo": "Pico de gallo", "v_guacamole": "Guacamole", "v_salsa_macha": "Salsa macha", "v_habanero": "Habanero", "w_very_hot": "Muito picante: avise os convidados e deixe limão e sal por perto.", "w_rest_30": "Descanse 30 minutos para os sabores se casarem antes de servir.", "w_oxidizes": "Guacamole oxida rápido: filme encostado na superfície, coma hoje.", "w_drain_pico": "Escorra o pico de gallo rapidinho para o taco não encharcar."}, "es": {"title": "Mexican Salsa and Tortilla Lab", "subtitle": "Salsas, tortillas y armado de tacos, escalados en el molcajete", "hero": "El molcajete, con salsa verde dentro", "run": "Crear salsa", "demo": "Cargar demo", "result": "Plan del lote", "note": "Asa los tomatillos hasta que se ampollen; sala al final y prueba antes de servir.", "footer": "Local y privado · solo 127.0.0.1 · cero dependencias", "f_salsa": "Salsa", "f_batch_g": "Lote (g)", "f_heat": "Picante (1–5)", "f_tacos": "Tacos", "opt_salsa_verde": "Salsa verde", "opt_salsa_roja": "Salsa roja", "opt_pico_de_gallo": "Pico de gallo", "opt_guacamole": "Guacamole", "opt_salsa_macha": "Salsa macha", "opt_habanero": "Habanero", "r_salsa": "Salsa", "r_batch_g": "Lote (g)", "r_tacos": "Tacos", "r_ingredients": "Ingredientes (g)", "r_heat_score": "Puntuación de picante", "r_salsa_per_taco_g": "Salsa por taco (g)", "r_masa_g": "Masa para tortillas (g)", "r_storage_days": "Se conserva (días)", "r_warnings": "Avisos", "v_salsa_verde": "Salsa verde", "v_salsa_roja": "Salsa roja", "v_pico_de_gallo": "Pico de gallo", "v_guacamole": "Guacamole", "v_salsa_macha": "Salsa macha", "v_habanero": "Habanero", "w_very_hot": "Muy picante: avisa a los invitados y ten limón y sal cerca.", "w_rest_30": "Reposa 30 minutos para que los sabores se casen antes de servir.", "w_oxidizes": "El guacamole se oxida rápido: film pegado a la superficie, cómelo hoy.", "w_drain_pico": "Escurre el pico de gallo un momento para que el taco no se moje."}};
var FIELDS=[{"id": "salsa", "type": "select", "options": ["salsa_verde", "salsa_roja", "pico_de_gallo", "guacamole", "salsa_macha", "habanero"], "default": "salsa_verde"}, {"id": "batch_g", "type": "number", "options": null, "default": 500}, {"id": "heat", "type": "number", "options": null, "default": 3}, {"id": "tacos", "type": "number", "options": null, "default": 12}];
var lang=localStorage.getItem("ara1965-lang")||"en";
if(!I18N[lang])lang="en";
function t(k){return I18N[lang][k]||k;}
function buildForm(){
  var f=document.getElementById("form");f.innerHTML="";
  FIELDS.forEach(function(fd){
    var lab=document.createElement("label");lab.textContent=t("f_"+fd.id);
    var inp;
    if(fd.type==="select"){inp=document.createElement("select");
      fd.options.forEach(function(o){var op=document.createElement("option");op.value=o;op.textContent=t("opt_"+o);inp.appendChild(op);});
    }else{inp=document.createElement("input");inp.type="number";inp.step="any";}
    inp.id="in-"+fd.id;inp.value=fd.default;lab.appendChild(inp);f.appendChild(lab);
  });
}
function applyLang(){
  document.documentElement.lang=lang==="pt"?"pt-BR":lang;
  ["title","subtitle","hero","note","result","footer"].forEach(function(k){
    document.getElementById("t-"+k).textContent=t(k);});
  document.getElementById("run").textContent=t("run");
  document.getElementById("demo").textContent=t("demo");
  document.querySelectorAll(".langs button").forEach(function(b){
    b.classList.toggle("on",b.dataset.lang===lang);});
  var vals={};FIELDS.forEach(function(fd){var el=document.getElementById("in-"+fd.id);if(el)vals[fd.id]=el.value;});
  buildForm();
  FIELDS.forEach(function(fd){if(vals[fd.id]!==undefined)document.getElementById("in-"+fd.id).value=vals[fd.id];});
}
function fmt(v){
  if(Array.isArray(v))return v.map(function(x){var a=t("w_"+x);if(a!=="w_"+x)return a;
    var b=t("v_"+x);return b!=="v_"+x?b:x;}).join(" · ");
  if(v&&typeof v==="object")return Object.keys(v).map(function(k){return k.replace(/_/g," ")+": "+v[k];}).join(" · ");
  if(typeof v==="string"){var s=t("v_"+v);return s!=="v_"+v?s:v;}
  return String(v);
}
function render(data){
  var out=document.getElementById("out");out.innerHTML="";
  Object.keys(data).forEach(function(k){
    if(k==="warnings"&&(!data[k]||!data[k].length))return;
    var d=document.createElement("div");
    if(k==="warnings"){d.className="warn";d.textContent=t("r_warnings")+": "+fmt(data[k]);}
    else{d.className="stat";var b=document.createElement("b");b.textContent=fmt(data[k]);
      var s=document.createElement("span");s.textContent=t("r_"+k)!=="r_"+k?t("r_"+k):k.replace(/_/g," ");
      d.appendChild(b);d.appendChild(s);}
    out.appendChild(d);
  });
}
function payload(){
  var p={};FIELDS.forEach(function(fd){var v=document.getElementById("in-"+fd.id).value;
    p[fd.id]=fd.type==="select"?v:Number(v);});return p;
}
document.getElementById("run").addEventListener("click",function(){
  fetch("/api/salsa",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload())})
    .then(function(r){return r.json();}).then(render);
});
document.getElementById("demo").addEventListener("click",function(){
  fetch("/api/demo").then(function(r){return r.json();}).then(render);
});
document.querySelectorAll(".langs button").forEach(function(b){
  b.addEventListener("click",function(){lang=b.dataset.lang;
    localStorage.setItem("ara1965-lang",lang);applyLang();});
});
applyLang();
fetch("/api/demo").then(function(r){return r.json();}).then(render);
</script></body></html>
`;
