// ─── Variáveis do jogo ───────────────────────
var numeroSecreto;
var tentativasMaximas = 10;
var tentativasRestantes;
var jogoAtivo;

// ─── Inicializa o jogo ao carregar a página ──
window.onload = function () {
  iniciarJogo();
};

function iniciarJogo() {
  // Gera número aleatório entre 1 e 100
  numeroSecreto     = Math.floor(Math.random() * 100) + 1;
  tentativasRestantes = tentativasMaximas;
  jogoAtivo         = true;

  // Reseta a interface
  document.getElementById("mensagem").textContent      = "";
  document.getElementById("mensagem").className        = "mensagem";
  document.getElementById("historico").innerHTML       = "";
  document.getElementById("historicoWrap").style.display = "none";
  document.getElementById("gameOver").style.display   = "none";
  document.getElementById("palpite").value             = "";
  document.getElementById("palpite").disabled          = false;
  document.getElementById("btnChutar").disabled        = false;
  document.getElementById("palpite").focus();

  atualizarBarraTentativas();
}

// ─── Ação do botão Chutar ────────────────────
function chutar() {
  if (!jogoAtivo) return;

  var input   = document.getElementById("palpite");
  var palpite = parseInt(input.value);

  // Validação
  if (isNaN(palpite) || palpite < 1 || palpite > 100) {
    exibirMensagem("⚠️ Digite um número válido entre 1 e 100.", "aviso");
    input.value = "";
    input.focus();
    return;
  }

  // Decrementa tentativas
  tentativasRestantes--;

  // Adiciona ao histórico
  adicionarHistorico(palpite);

  // Compara palpite com número secreto
  if (palpite === numeroSecreto) {
    jogoAtivo = false;
    mostrarGameOver(true);
    return;
  }

  if (tentativasRestantes === 0) {
    jogoAtivo = false;
    mostrarGameOver(false);
    return;
  }

  // Dica: maior ou menor
  if (palpite < numeroSecreto) {
    exibirMensagem("📈 O número secreto é MAIOR que " + palpite + ".", "maior");
  } else {
    exibirMensagem("📉 O número secreto é MENOR que " + palpite + ".", "menor");
  }

  atualizarBarraTentativas();

  input.value = "";
  input.focus();
}

// ─── Atualiza a barra de tentativas ─────────
function atualizarBarraTentativas() {
  var fill       = document.getElementById("tentativasFill");
  var texto      = document.getElementById("tentativasTexto");
  var porcentagem = (tentativasRestantes / tentativasMaximas) * 100;

  fill.style.width = porcentagem + "%";

  // Muda cor conforme urgência
  if (tentativasRestantes > 6) {
    fill.style.backgroundColor = "#4ade80";
  } else if (tentativasRestantes > 3) {
    fill.style.backgroundColor = "#facc15";
  } else {
    fill.style.backgroundColor = "#f87171";
  }

  // Texto de tentativas restantes
  var plural = tentativasRestantes === 1 ? "tentativa restante" : "tentativas restantes";
  texto.textContent = tentativasRestantes + " " + plural;
}

// ─── Exibe mensagem de dica ──────────────────
function exibirMensagem(texto, tipo) {
  var el = document.getElementById("mensagem");
  el.textContent = texto;
  el.className   = "mensagem " + tipo;
}

// ─── Adiciona palpite ao histórico ───────────
function adicionarHistorico(palpite) {
  var wrap     = document.getElementById("historicoWrap");
  var historico = document.getElementById("historico");

  wrap.style.display = "block";

  var chip = document.createElement("span");
  chip.className = "chip";

  // Cor do chip: verde se acertou, azul se menor, laranja se maior
  if (palpite === numeroSecreto) {
    chip.classList.add("chip-acerto");
  } else if (palpite < numeroSecreto) {
    chip.classList.add("chip-maior");
  } else {
    chip.classList.add("chip-menor");
  }

  chip.textContent = palpite;
  historico.appendChild(chip);
}

// ─── Tela de game over ───────────────────────
function mostrarGameOver(venceu) {
  var gameOver = document.getElementById("gameOver");
  var icon     = document.getElementById("gameOverIcon");
  var titulo   = document.getElementById("gameOverTitulo");
  var sub      = document.getElementById("gameOverSub");

  // Bloqueia inputs
  document.getElementById("palpite").disabled    = true;
  document.getElementById("btnChutar").disabled  = true;

  if (venceu) {
    var usadas = tentativasMaximas - tentativasRestantes;
    var plural = usadas === 1 ? "tentativa" : "tentativas";
    icon.textContent   = "🏆";
    titulo.textContent = "Você acertou!";
    sub.textContent    = "O número era " + numeroSecreto + ". Você usou " + usadas + " " + plural + ".";
    gameOver.className = "game-over vitoria";
  } else {
    icon.textContent   = "💀";
    titulo.textContent = "Você perdeu!";
    sub.textContent    = "O número secreto era " + numeroSecreto + ". Tente novamente!";
    gameOver.className = "game-over derrota";
  }

  gameOver.style.display = "flex";
}

// ─── Reinicia o jogo ─────────────────────────
function reiniciar() {
  iniciarJogo();
}

// ─── Enter no input dispara o chute ──────────
document.addEventListener("DOMContentLoaded", function () {
  document.getElementById("palpite").addEventListener("keydown", function (e) {
    if (e.key === "Enter") chutar();
  });
});
