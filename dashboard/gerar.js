// Gera as imagens do README e do relatório, nas versões clara e escura:
// - dashboard-claro.svg / dashboard-escuro.svg (README)
// - cabecalho-relatorio-claro.svg / cabecalho-relatorio-escuro.svg (docs/relatorio.md)
// Para atualizar: edite os DADOS abaixo e rode `node dashboard/gerar.js`.

const fs = require('fs')
const path = require('path')

const DADOS = {
  bugs: 7,
  horas: 1,
  paginas: 9,
  casos: 7,
  naRegressao: 6,
  automatizados: 6,
  data: '03/12/2026',
  testadora: 'Ana Júlia de Lima Braghim',
  severidade: [
    { nome: 'Alta', valor: 1 },
    { nome: 'Média', valor: 3 },
    { nome: 'Baixa', valor: 3 },
  ],
  porPagina: [
    { nome: 'Contato', valor: 3 },
    { nome: 'Encontrar loja', valor: 2 },
    { nome: 'Cardápio', valor: 2 },
    { nome: 'Outras 6 páginas', valor: 0 },
  ],
  suites: [
    { nome: 'Smoke', valor: 2 },
    { nome: 'Regressão', valor: 4 },
    { nome: 'Só reteste', valor: 1 },
  ],
}

// Cores inspiradas no site (rosa #E993A7, rosa claro #F2CEDC, preto).
// A rampa ordinal (rosa, do mais forte ao mais claro) passou no validador de paleta nos dois modos.
const TEMAS = {
  claro: {
    plano: '#fdf0f3', cartao: '#ffffff', bordaCartao: '#191919',
    faixa: '#191919', textoFaixa: '#e993a7', textoFaixaSec: '#f2cedc', manchas: '#ffffff',
    texto: '#191919', textoSecundario: '#666666', base: '#c2c2c2',
    ordinal: ['#8f1d45', '#d4537c', '#eb9ab3'], textoNoOrdinal: ['#ffffff', '#ffffff', '#0b0b0b'],
    barra: '#d4537c',
    critico: '#dc3c3d', bom: '#006c10',
  },
  escuro: {
    plano: '#0b0b0b', cartao: '#191919', bordaCartao: '#e993a7',
    faixa: '#e993a7', textoFaixa: '#191919', textoFaixaSec: '#3a1a24', manchas: '#191919',
    texto: '#efefef', textoSecundario: '#9c9c9c', base: '#474747',
    ordinal: ['#f4b8cb', '#e0668e', '#a8325a'], textoNoOrdinal: ['#0b0b0b', '#0b0b0b', '#ffffff'],
    barra: '#e0668e',
    critico: '#eb6263', bom: '#53c556',
  },
}

const FONTE = `system-ui, -apple-system, 'Segoe UI', Helvetica, Arial, sans-serif`
const L = 960
const M = 16

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')

const texto = (x, y, conteudo, { tam = 13, cor, peso = 400, ancora = 'start', espaco = 0 } = {}) =>
  `<text x="${x}" y="${y}" font-size="${tam}" font-weight="${peso}" fill="${cor}" text-anchor="${ancora}"${espaco ? ` letter-spacing="${espaco}"` : ''}>${esc(conteudo)}</text>`

const cartao = (t, x, y, w, h) =>
  `<rect x="${x + 1}" y="${y + 1}" width="${w - 2}" height="${h - 2}" rx="10" fill="${t.cartao}" stroke="${t.bordaCartao}" stroke-width="2"/>`

// Manchas de vaquinha discretas, no canto direito da faixa do título.
const manchas = (t, xFim, yTopo, altura) => {
  const cx = xFim - 340
  return `<g fill="${t.manchas}" opacity="0.14">
  <path d="M${cx} ${yTopo + 8} q26 -6 40 10 q10 18 -12 26 q-24 6 -34 -10 q-8 -16 6 -26 z"/>
  <path d="M${cx + 70} ${yTopo + altura - 14} q18 -16 38 -6 q16 12 2 24 q-20 10 -36 2 q-12 -8 -4 -20 z"/>
  <path d="M${cx + 110} ${yTopo + 4} q14 -2 20 8 q4 12 -10 14 q-14 0 -16 -10 q0 -8 6 -12 z"/>
</g>`
}

const faixa = (t, x, y, w, h, titulo, subtitulo) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${t.faixa}"/>` +
  `<clipPath id="corteFaixa"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10"/></clipPath>` +
  `<g clip-path="url(#corteFaixa)">${manchas(t, x + w, y, h)}</g>` +
  texto(x + 20, y + h / 2 + 6, titulo, { tam: 17, peso: 800, cor: t.textoFaixa, espaco: 1 }) +
  texto(x + w - 20, y + h / 2 + 5, subtitulo, { tam: 12, cor: t.textoFaixaSec, ancora: 'end' })

// Barra segmentada alta: um todo dividido em partes, 2px de espaço entre blocos.
function barraSegmentada(t, x, y, w, itens) {
  const total = itens.reduce((s, i) => s + i.valor, 0)
  const gap = 2
  const util = w - gap * (itens.length - 1)
  let cx = x
  let svg = ''
  itens.forEach((item, i) => {
    if (item.valor === 0) return
    const bw = (item.valor / total) * util
    svg += `<rect x="${cx}" y="${y}" width="${bw}" height="28" rx="4" fill="${t.ordinal[i]}"/>`
    if (bw >= 22) svg += texto(cx + 8, y + 19, item.valor, { tam: 13, peso: 700, cor: t.textoNoOrdinal[i] })
    cx += bw + gap
  })
  let lx = x
  itens.forEach((item, i) => {
    svg += `<rect x="${lx}" y="${y + 44}" width="10" height="10" rx="2" fill="${t.ordinal[i]}"/>`
    svg += texto(lx + 16, y + 53, item.nome, { tam: 12, cor: t.textoSecundario })
    lx += 16 + item.nome.length * 7 + 18
  })
  return svg
}

// Nota de status: ícone colorido + texto na cor normal (a cor nunca aparece sozinha).
// Usada só onde há um sinal claro de problema (critico) ou de algo garantido (bom).
const statusNota = (t, x, y, tipo, conteudo) => {
  const cor = t[tipo]
  const icone =
    tipo === 'bom'
      ? `<circle cx="${x + 6}" cy="${y - 4}" r="6" fill="${cor}"/><path d="M${x + 3} ${y - 4} l2 2.2 l4 -4.4" stroke="${t.cartao}" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
      : `<path d="M${x + 6} ${y - 10.5} l6.5 11.5 h-13 z" fill="${cor}" stroke-linejoin="round"/><rect x="${x + 5.25}" y="${y - 7}" width="1.5" height="4" fill="${t.cartao}"/><rect x="${x + 5.25}" y="${y - 2}" width="1.5" height="1.5" fill="${t.cartao}"/>`
  return icone + texto(x + 18, y, conteudo, { tam: 12, cor: t.textoSecundario })
}

const tituloPainel = (t, x, y, conteudo) => texto(x, y, conteudo.toUpperCase(), { tam: 12, peso: 800, cor: t.texto, espaco: 0.8 })

const svg = (largura, altura, titulo, desc, corpo) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${largura}" height="${altura}" viewBox="0 0 ${largura} ${altura}" role="img" aria-labelledby="titulo desc" font-family="${FONTE}">
<title id="titulo">${esc(titulo)}</title>
<desc id="desc">${esc(desc)}</desc>
${corpo}
</svg>
`

function dashboard(t) {
  const A = 404
  let s = `<rect width="${L}" height="${A}" rx="12" fill="${t.plano}"/>`
  s += faixa(t, M, M, L - 2 * M, 48, 'TESTE EXPLORATÓRIO · MILKYMOO.COM.BR', `Sessão de ${DADOS.data}`)

  // Linha 1: número principal + 3 indicadores
  const y1 = M + 48 + M
  const h1 = 124
  const wHero = 300
  const wTile = (L - 2 * M - wHero - 3 * M) / 3

  s += cartao(t, M, y1, wHero, h1)
  s += texto(M + 20, y1 + 30, 'Bugs encontrados', { tam: 13, cor: t.textoSecundario })
  s += texto(M + 20, y1 + 92, DADOS.bugs, { tam: 64, peso: 800, cor: t.texto })
  s += texto(M + 72, y1 + 92, `em ${DADOS.horas} hora de teste`, { tam: 14, cor: t.textoSecundario })

  const tiles = [
    { rotulo: 'Páginas exploradas', valor: DADOS.paginas, nota: 'desktop e mobile' },
    { rotulo: 'Casos de teste', valor: DADOS.casos, nota: `${DADOS.naRegressao} na suíte de regressão` },
    { rotulo: 'Casos automatizados', valor: DADOS.automatizados, nota: 'em Cypress', status: ['bom', 'sem envio de dados'] },
  ]
  tiles.forEach((tile, i) => {
    const x = M + wHero + M + i * (wTile + M)
    s += cartao(t, x, y1, wTile, h1)
    s += texto(x + 20, y1 + 30, tile.rotulo, { tam: 13, cor: t.textoSecundario })
    s += texto(x + 20, y1 + 78, tile.valor, { tam: 40, peso: 800, cor: t.texto })
    if (tile.status) {
      s += texto(x + 54, y1 + 78, tile.nota, { tam: 12, cor: t.textoSecundario })
      s += statusNota(t, x + 20, y1 + 104, ...tile.status)
    } else {
      s += texto(x + 20, y1 + 104, tile.nota, { tam: 12, cor: t.textoSecundario })
    }
  })

  // Linha 2: três painéis
  const y2 = y1 + h1 + M
  const h2 = A - y2 - M
  const wP = (L - 4 * M) / 3

  let x = M
  s += cartao(t, x, y2, wP, h2)
  s += tituloPainel(t, x + 20, y2 + 32, 'Bugs por severidade')
  s += barraSegmentada(t, x + 20, y2 + 56, wP - 40, DADOS.severidade)
  s += statusNota(t, x + 20, y2 + h2 - 20, 'critico', '1 alta: mapa de lojas fora do ar')

  x = M + wP + M
  s += cartao(t, x, y2, wP, h2)
  s += tituloPainel(t, x + 20, y2 + 32, 'Bugs por página')
  const max = Math.max(...DADOS.porPagina.map((p) => p.valor))
  const xBarra = x + 128
  const wBarraMax = wP - 128 - 44
  s += `<line x1="${xBarra}" y1="${y2 + 44}" x2="${xBarra}" y2="${y2 + 44 + DADOS.porPagina.length * 28 - 6}" stroke="${t.base}"/>`
  DADOS.porPagina.forEach((p, i) => {
    const yb = y2 + 48 + i * 28
    s += texto(xBarra - 10, yb + 13, p.nome, { tam: 12, cor: t.textoSecundario, ancora: 'end' })
    const bw = (p.valor / max) * wBarraMax
    if (bw > 0) {
      s += `<path d="M${xBarra} ${yb} h${bw - 4} a4 4 0 0 1 4 4 v10 a4 4 0 0 1 -4 4 h${-(bw - 4)} z" fill="${t.barra}"/>`
    }
    s += texto(xBarra + bw + 8, yb + 13, p.valor, { tam: 12, peso: 700, cor: t.texto })
  })

  x = M + 2 * (wP + M)
  s += cartao(t, x, y2, wP, h2)
  s += tituloPainel(t, x + 20, y2 + 32, 'Casos de teste por suíte')
  s += barraSegmentada(t, x + 20, y2 + 56, wP - 40, DADOS.suites)
  s += texto(x + 20, y2 + h2 - 20, 'Escolhidos por impacto e risco', { tam: 12, cor: t.textoSecundario })

  const desc =
    `${DADOS.bugs} bugs encontrados em ${DADOS.horas} hora de teste em ${DADOS.paginas} páginas. ` +
    `Severidade: ${DADOS.severidade.map((i) => `${i.nome} ${i.valor}`).join(', ')}. ` +
    `Por página: ${DADOS.porPagina.map((i) => `${i.nome} ${i.valor}`).join(', ')}. ` +
    `${DADOS.casos} casos de teste: ${DADOS.suites.map((i) => `${i.nome} ${i.valor}`).join(', ')}. ` +
    `${DADOS.automatizados} casos automatizados em Cypress.`

  return svg(L, A, 'Resumo do teste do site milkymoo.com.br', desc, s)
}

function cabecalhoRelatorio(t) {
  const A = 214
  let s = `<rect width="${L}" height="${A}" rx="12" fill="${t.plano}"/>`
  s += faixa(t, M, M, L - 2 * M, 48, 'RELATÓRIO DE TESTE EXPLORATÓRIO', 'milkymoo.com.br')

  const y = M + 48 + M
  const h = A - y - M
  const wInfo = 420
  s += cartao(t, M, y, wInfo, h)
  const info = [
    ['Data', DADOS.data],
    ['Testadora', DADOS.testadora],
    ['Duração', `${DADOS.horas} hora · ${DADOS.paginas} páginas`],
    ['Ambiente', 'Edge 158 · Windows 11 · desktop e mobile'],
  ]
  info.forEach(([rotulo, valor], i) => {
    s += texto(M + 20, y + 32 + i * 24, rotulo, { tam: 12, cor: t.textoSecundario })
    s += texto(M + 110, y + 32 + i * 24, valor, { tam: 13, peso: 600, cor: t.texto })
  })

  const x = M + wInfo + M
  const w = L - x - M
  s += cartao(t, x, y, w, h)
  s += tituloPainel(t, x + 20, y + 32, `${DADOS.bugs} bugs encontrados, por severidade`)
  s += barraSegmentada(t, x + 20, y + 50, w - 40, DADOS.severidade)

  const desc =
    `Relatório de teste exploratório de milkymoo.com.br, ${DADOS.data}, por ${DADOS.testadora}. ` +
    `${DADOS.bugs} bugs: ${DADOS.severidade.map((i) => `${i.nome} ${i.valor}`).join(', ')}.`
  return svg(L, A, 'Relatório de teste exploratório: milkymoo.com.br', desc, s)
}

for (const [nome, tema] of Object.entries(TEMAS)) {
  fs.writeFileSync(path.join(__dirname, `dashboard-${nome}.svg`), dashboard(tema))
  fs.writeFileSync(path.join(__dirname, `cabecalho-relatorio-${nome}.svg`), cabecalhoRelatorio(tema))
  console.log(`imagens do tema ${nome} geradas`)
}
