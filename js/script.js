/* Carvalho Web Studio — JavaScript tradicional, sem instalação. */
'use strict';
const modelos = [
 ['Salões e beleza','cabelereira1','cabelereira2','manicure1','manicure2'],
 ['Barbearias','barbeiroclaro1','barbeiroescuro1'],
 ['Clínicas e consultórios','medica1','medica2'],
 ['Clínicas veterinárias','animais1','animais2'],
 ['Obras e remodelações','obra1','obra2'],
 ['Serviços de limpeza','faxina2'],
 ['Cuidados a idosos','idosos1','idosos2']
];
let modeloEscolhido = '';
function abrirOrcamento(servico = '') {
 const janela = document.getElementById('orcamento');
 const campo = janela.querySelector('[name=service]');
 campo.value = servico;
 janela.showModal();
}
function abrirGaleria(indice) {
 const grupo = modelos[indice];
 const janela = document.getElementById('galeria');
 janela.querySelector('h2').textContent = grupo[0];
 const lista = janela.querySelector('.modelos-grid');
 lista.replaceChildren();
 grupo.slice(1).forEach((nome, i) => {
  const item = document.createElement('article');
  const imagem = document.createElement('img');
  imagem.src = 'imagens/modelo-' + nome + '.webp';
  imagem.alt = grupo[0] + ' — exemplo ' + (i + 1);
  const botao = document.createElement('button');
  botao.type = 'button'; botao.className = 'modelo-escolher';
  botao.textContent = 'Quero um site como este';
  botao.addEventListener('click', () => {
   modeloEscolhido = grupo[0] + ', modelo ' + (i + 1);
   janela.close(); abrirOrcamento('Ainda não sei');
   document.querySelector('#orcamento [name=description]').value = 'Gostaria de um site inspirado em ' + modeloEscolhido + '.';
  });
  item.append(imagem, botao); lista.append(item);
 });
 janela.showModal();
}
document.querySelectorAll('[data-orcamento]').forEach(botao => {
 botao.addEventListener('click', () => abrirOrcamento(botao.dataset.orcamento));
});
document.querySelectorAll('[data-galeria]').forEach(botao => {
 botao.addEventListener('click', () => abrirGaleria(Number(botao.dataset.galeria)));
});
const menuBotao = document.querySelector('[data-menu]');
menuBotao.addEventListener('click', () => {
 document.getElementById('menu').showModal(); menuBotao.setAttribute('aria-expanded', 'true');
});
document.getElementById('menu').addEventListener('close', () => menuBotao.setAttribute('aria-expanded','false'));
document.querySelectorAll('dialog').forEach(janela => {
 janela.querySelector('[data-fechar]').addEventListener('click', () => janela.close());
 janela.addEventListener('click', evento => {
  const r = janela.getBoundingClientRect();
  if (evento.target === janela && (evento.clientX < r.left || evento.clientX > r.right || evento.clientY < r.top || evento.clientY > r.bottom)) janela.close();
 });
});
document.querySelectorAll('#menu a').forEach(link => link.addEventListener('click', () => document.getElementById('menu').close()));
document.querySelectorAll('[data-faq]').forEach(botao => {
 botao.addEventListener('click', () => {
  const aberto = botao.getAttribute('aria-expanded') === 'true';
  document.querySelectorAll('[data-faq]').forEach(outro => {
   outro.setAttribute('aria-expanded', 'false'); outro.dataset.state = 'closed';
   document.getElementById(outro.getAttribute('aria-controls')).hidden = true;
  });
  if (!aberto) {
   botao.setAttribute('aria-expanded', 'true'); botao.dataset.state = 'open';
   document.getElementById(botao.getAttribute('aria-controls')).hidden = false;
  }
 });
});
// O envio definitivo acontece apenas quando o visitante confirma no WhatsApp.
document.querySelectorAll('form').forEach(formulario => {
 formulario.addEventListener('submit', evento => {
  evento.preventDefault();
  formulario.querySelectorAll('[name]').forEach(campo => campo.setCustomValidity(campo.value.trim() ? '' : 'Preencha este campo.'));
  if (!formulario.reportValidity()) return;
  const dados = new FormData(formulario);
  const mensagem = ['Olá, Priscilla! Gostaria de pedir um orçamento.','Nome: ' + dados.get('name'),'Negócio: ' + dados.get('business'),'Serviço: ' + dados.get('service'),'Descrição: ' + dados.get('description')].join('\n');
  const url = 'https://wa.me/351937052221?text=' + encodeURIComponent(mensagem);
  const estado = formulario.querySelector('[role=status]');
  const link = document.createElement('a'); link.href = url; link.target = '_blank'; link.rel = 'noopener noreferrer';
  link.textContent = 'Abrir mensagem no WhatsApp'; link.style.textDecoration = 'underline';
  estado.replaceChildren('A mensagem está preparada. ', link);
  window.open(url, '_blank', 'noopener,noreferrer');
 });
 formulario.querySelectorAll('[name]').forEach(campo => campo.addEventListener('input', () => campo.setCustomValidity('')));
});
