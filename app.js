let listaDeNumerosSorteados = [];
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1;

function exibirTextoNaTela(tag, texto) {
  let campo = document.querySelector(tag);
  campo.textContent = texto; 
  falar(texto);              
}

exibirTextoNaTela('h1', 'Jogo do Número Secreto');
exibirTextoNaTela('p', 'Escolha um número entre 1 e 10');

function verificarChute() {
  let chute = Number(document.querySelector('input').value);

  
  if (!Number.isFinite(chute) || chute < 1 || chute > 10) {
    exibirTextoNaTela('p', 'Digite um número válido entre 1 e 10');
    limparCampo();
    return;
  }

  if (chute == numeroSecreto) {
    exibirTextoNaTela('h1', 'Acertou!');
    let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
    let mensagemTentativas = `Você acertou o número secreto com ${tentativas} ${palavraTentativa}`;
    exibirTextoNaTela('p', mensagemTentativas);

    // habilita o botão "Novo jogo"
    let botao = document.getElementById('reiniciar');
    botao.disabled = false;
    botao.removeAttribute('disabled');

    limparCampo();
  } else {
    if (chute > numeroSecreto) {
      exibirTextoNaTela('p', 'Número secreto é menor');
    } else {
      exibirTextoNaTela('p', 'Número secreto é maior');
    }
    tentativas++;
    limparCampo();
  }
}

function gerarNumeroAleatorio() {
  let numeroEscolhido = Math.floor(Math.random() * 10) + 1; // 1..10
  let quantidadeDeElementosNaLista = listaDeNumerosSorteados.length;

  if (quantidadeDeElementosNaLista == 10) {
    listaDeNumerosSorteados = [];
  }

  if (listaDeNumerosSorteados.includes(numeroEscolhido)) {
    return gerarNumeroAleatorio();
  } else {
    listaDeNumerosSorteados.push(numeroEscolhido);
    return numeroEscolhido;
  }
}

function limparCampo() {
  let input = document.querySelector('input');
  input.value = '';
  input.focus();
}

function reiniciarJogo() {
  numeroSecreto = gerarNumeroAleatorio();
  tentativas = 1;

  exibirTextoNaTela('h1', 'Jogo do Número Secreto');
  exibirTextoNaTela('p', 'Escolha um número entre 1 e 10');

  // desabilita novamente o botão
  let botao = document.getElementById('reiniciar');
  botao.disabled = true;
  botao.setAttribute('disabled', 'disabled');

  limparCampo();
}

function falar(texto) {
  
  if (window.responsiveVoice && typeof responsiveVoice.speak === 'function') {
    responsiveVoice.speak(texto, "Brazilian Portuguese Female", { rate: 1.2 });
  }
}
