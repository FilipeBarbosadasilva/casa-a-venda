// PREENCHA AQUI
const IMOVEL = {
  preco: "R$ 290.000",
  telefone: "81989020084",// só números, com DDD: "81XXXXXXXXX"
  fotos: [
    "img/WhatsApp Image 2026-12-30 at 12.16.56.jpeg",
    "img/WhatsApp Image 2026-12-30 at 12.16.56 (1).jpeg",
    "img/WhatsApp Image 2026-12-30 at 12.16.55.jpeg",
    "img/WhatsApp Image 2026-12-30 at 12.16.55 (1).jpeg",
    "img/WhatsApp Image 2026-12-30 at 12.16.55 (2).jpeg",
    "img/WhatsApp Image 2026-12-30 at 12.16.55 (3).jpeg",
    "img/WhatsApp Image 2026-12-30 at 12.16.54.jpeg",
    "img/WhatsApp Image 2026-12-30 at 12.16.54 (1).jpeg",
    "img/WhatsApp Image 2026-12-30 at 12.16.53.jpeg",
    "img/WhatsApp Image 2026-12-30 at 12.16.53 (1).jpeg",
    "img/WhatsApp Image 2026-12-30 at 12.16.53 (2).jpeg",
    "img/WhatsApp Image 2026-12-30 at 12.16.53 (3).jpeg",
    "img/WhatsApp Image 2026-12-30 at 12.16.52.jpeg",
    "img/WhatsApp Image 2026-12-30 at 12.16.52 (1).jpeg",
    "img/WhatsApp Image 2026-12-30 at 12.16.52 (2).jpeg",
    "img/WhatsApp Image 2026-12-30 at 12.16.51.jpeg",
    "img/WhatsApp Image 2026-12-30 at 12.16.50.jpeg",
    "img/WhatsApp Image 2026-12-30 at 12.16.50 (1).jpeg",
    "img/WhatsApp Image 2026-12-30 at 12.16.47.jpeg",
    "img/WhatsApp Image 2026-12-30 at 12.16.47 (1).jpeg",
    "img/WhatsApp Image 2026-12-30 at 12.16.46.jpeg"
  ],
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
let fotoAtual = 0;
let carrosselTimer = null;
const galeriaModal = $("galeria-modal");
const botaoCarrossel = $("galeria-toggle");
function mostrar(i){
  if (!IMOVEL.fotos.length) return;
  fotoAtual = (i + IMOVEL.fotos.length) % IMOVEL.fotos.length;
  const img = new Image();
  $("foto").replaceChildren(img);
  img.src = IMOVEL.fotos[fotoAtual];
  img.alt = "Foto " + (fotoAtual + 1) + " da casa";
  $("foto").setAttribute("aria-label", "Ampliar foto " + (fotoAtual + 1) + " da casa");
  [...$("thumbs").children].forEach((b,j)=>b.setAttribute("aria-pressed", fotoAtual===j));
  $("foto-ampliada").src = IMOVEL.fotos[fotoAtual];
  $("foto-ampliada").alt = "Foto " + (fotoAtual + 1) + " da casa";
  $("galeria-contador").textContent = (fotoAtual + 1) + " / " + IMOVEL.fotos.length;
  const bloquearNavegacao = IMOVEL.fotos.length < 2;
  $("galeria-anterior").disabled = bloquearNavegacao;
  $("galeria-proxima").disabled = bloquearNavegacao;
  botaoCarrossel.disabled = bloquearNavegacao;
}
function definirCarrossel(ativo) {
  if (carrosselTimer !== null) clearInterval(carrosselTimer);
  carrosselTimer = null;
  if (ativo && IMOVEL.fotos.length > 1) {
    carrosselTimer = setInterval(() => mostrar(fotoAtual + 1), 4000);
  }
  botaoCarrossel.textContent = carrosselTimer ? "Pausar" : "Reproduzir";
  botaoCarrossel.setAttribute("aria-label", carrosselTimer ? "Pausar apresentação automática" : "Reproduzir apresentação automática");
}
function abrirGaleria(i = fotoAtual) {
  if (!IMOVEL.fotos.length) return;
  mostrar(i);
  if (!galeriaModal.open) {
    galeriaModal.showModal();
    definirCarrossel(!matchMedia("(prefers-reduced-motion: reduce)").matches);
  }
}
$("foto").addEventListener("click", () => abrirGaleria());
$("foto").addEventListener("keydown", event => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    abrirGaleria();
  }
});
$("galeria-fechar").addEventListener("click", () => galeriaModal.close());
$("galeria-toggle").addEventListener("click", () => definirCarrossel(carrosselTimer === null));
$("galeria-anterior").addEventListener("click", () => mostrar(fotoAtual - 1));
$("galeria-proxima").addEventListener("click", () => mostrar(fotoAtual + 1));
galeriaModal.addEventListener("close", () => definirCarrossel(false));
galeriaModal.addEventListener("click", event => {
  if (event.target === galeriaModal) galeriaModal.close();
});
galeriaModal.addEventListener("keydown", event => {
  if (event.key === "ArrowLeft") {
    event.preventDefault();
    mostrar(fotoAtual - 1);
  } else if (event.key === "ArrowRight") {
    event.preventDefault();
    mostrar(fotoAtual + 1);
  }
});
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

Promise.all(IMOVEL.fotos.map(foto => testar("img", foto))).then(resultados => {
  IMOVEL.fotos = resultados.filter(Boolean);
  const fotos = IMOVEL.fotos;
  fotos.forEach((f,i) => {
    const b = document.createElement("button"), img = new Image();
    b.type = "button";
    b.setAttribute("aria-label", "Ver foto " + (i + 1));
    b.setAttribute("aria-pressed", "false");
    img.src = f; img.alt = ""; b.append(img); b.onclick = () => mostrar(i); $("thumbs").append(b);
  });
  if (fotos.length) {
    $("foto").setAttribute("tabindex", "0");
    $("foto").setAttribute("aria-disabled", "false");
    mostrar(0);
  }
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
