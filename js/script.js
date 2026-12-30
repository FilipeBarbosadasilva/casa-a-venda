// PREENCHA AQUI
const IMOVEL = {
  preco: "R$ 290.000",
  telefone: "81989020084",// só números, com DDD: "81XXXXXXXXX"
  fotos: [],      // ex.: ["fachada.jpg","sala.jpg"]
  detalhes: ["4 quartos no total", "1 deles é suíte", "1 quarto individual separado", "Terreno: 351 m² (13 m × 27 m, conforme certidão de 1972; medidas atuais a confirmar)", "Área construída não informada nos documentos enviados", "Boa localização", "Próximo à CEASA", "Próximo ao Hospital da Mulher do Recife"] // ex.: ["2 quartos","Garagem"]
};
const $ = id => document.getElementById(id);
if (IMOVEL.preco) $("preco").textContent = IMOVEL.preco;
for (const a of [$("zap"), $("zap2")]) {
  if (IMOVEL.telefone) {
    a.textContent = "Chamar no WhatsApp";
    a.href = "https://wa.me/55" + IMOVEL.telefone + "?text=" + encodeURIComponent("Olá! Tenho interesse na casa da R. Dr. Pôrto, 698.");
    a.target = "_blank"; a.rel = "noopener";
  } else a.setAttribute("aria-disabled","true");
}
if (IMOVEL.telefone) { $("ligar").hidden = false; $("ligar").href = "tel:+55" + IMOVEL.telefone; }
function mostrar(i){
  const img = new Image(); img.src = IMOVEL.fotos[i]; img.alt = "Foto " + (i+1) + " da casa";
  $("foto").replaceChildren(img);
  [...$("thumbs").children].forEach((b,j)=>b.setAttribute("aria-pressed", i===j));
}
// Coloque na pasta img os arquivos foto1.jpg ... foto20.jpg e video1.mp4 ... video5.mp4.
function testar(tipo, url) {
  return new Promise(ok => {
    const el = document.createElement(tipo);
    el[tipo === "img" ? "onload" : "onloadedmetadata"] = () => ok(url);
    el.onerror = () => ok(null);
    if (tipo === "video") el.preload = "metadata";
    el.src = url;
  });
}
async function primeiro(tipo, nome, extensoes) {
  for (const x of extensoes) { const url = await testar(tipo, nome + "." + x); if (url) return url; }
  return null;
}
const buscar = (tipo, prefixo, total, ext) =>
  Promise.all(Array.from({length: total}, (_, i) => primeiro(tipo, prefixo + (i + 1), ext))).then(r => r.filter(Boolean));

buscar("img", "img/foto", 20, ["jpg","jpeg","png","JPG"]).then(fotos => {
  IMOVEL.fotos = fotos;
  fotos.forEach((f,i) => {
    const b = document.createElement("button"), img = new Image();
    img.src = f; img.alt = "Ver foto " + (i+1); b.append(img); b.onclick = () => mostrar(i); $("thumbs").append(b);
  });
  if (fotos.length) mostrar(0);
});
buscar("video", "img/video", 5, ["mp4","MP4"]).then(videos => {
  videos.forEach(v => {
    const el = document.createElement("video");
    el.src = v; el.controls = true; el.playsInline = true; el.preload = "metadata"; $("lista-videos").append(el);
  });
  if (videos.length) $("videos").hidden = false;
});
if (IMOVEL.detalhes.length) {
  $("sobre").hidden = false;
  IMOVEL.detalhes.forEach(t=>{ const li = document.createElement("li"); li.textContent = t; $("itens").append(li); });
}

// Animações
if (!matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
  const obs = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("visivel"); obs.unobserve(e.target); }
  }), {threshold: .1});
  document.querySelectorAll(".hero > *, section").forEach((el,i) => {
    el.classList.add("anima"); el.style.transitionDelay = (i < 2 ? i * 150 : 0) + "ms"; obs.observe(el);
  });
  // o valor sobe de zero até o preço
  const alvo = Number(IMOVEL.preco.replace(/\D/g, "")), inicio = performance.now();
  if (alvo) requestAnimationFrame(function passo(t) {
    const p = Math.min(Math.max((t - inicio) / 1200, 0), 1);
    $("preco").textContent = p < 1 ? "R$ " + Math.round(alvo * (1 - (1 - p) ** 3)).toLocaleString("pt-BR") : IMOVEL.preco;
    if (p < 1) requestAnimationFrame(passo);
  });
}
