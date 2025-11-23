const display = document.getElementById("display");

function adicionarCaracter(caracter) {
  if (display.value === "Erro" || display.value === "Infinity") {
    display.value = "";
  }
  display.value += caracter;
}

// Adiciona funções científicas
function adicionarFuncao(funcao) {
  if (display.value === "Erro" || display.value === "Infinity") {
    display.value = "";
  }
  display.value += funcao + "(";
}

function limparDisplay() {
  display.value = "";
}

function apagarUltimo() {
  display.value = display.value.slice(0, -1);
}

function calcular() {
  let expressao = display.value;

  // Correção Automática de Parênteses
  // Conta quantos '(' e ')' existem
  const abreParenteses = (expressao.match(/\(/g) || []).length;
  const fechaParenteses = (expressao.match(/\)/g) || []).length;

  // Adiciona os parênteses que faltam no final
  if (abreParenteses > fechaParenteses) {
    expressao += ")".repeat(abreParenteses - fechaParenteses);
  }

  try {
    expressao = expressao.replace(/sin/g, "Math.sin");
    expressao = expressao.replace(/cos/g, "Math.cos");
    expressao = expressao.replace(/tan/g, "Math.tan");
    expressao = expressao.replace(/log/g, "Math.log10");
    expressao = expressao.replace(/sqrt/g, "Math.sqrt");
    expressao = expressao.replace(/π/g, "Math.PI");
    expressao = expressao.replace(/\^/g, "**");

    let resultado = eval(expressao);

    if (isNaN(resultado) || !isFinite(resultado)) {
      display.value = "Erro";
    } else {
      display.value = resultado;
    }
  } catch (erro) {
    display.value = "Erro";
    console.error(erro);
  }
}

document.addEventListener("keydown", function (event) {
  const key = event.key;
  const permitidos = "0123456789.+-*/()^";

  if (permitidos.includes(key)) {
    adicionarCaracter(key);
  }
  if (key === "Enter") {
    calcular();
  }
  if (key === "Backspace") {
    apagarUltimo();
  }
  if (key === "Escape") {
    limparDisplay();
  }
});
