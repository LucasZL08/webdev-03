let peso = prompt('Qual e o peso em gramas?')

preco = (peso * 5) / 100;

alert(`O preco e R$ ${preco.toFixed(2)}`)


// === ENTRADA ===
let n1 = prompt("Digite o primeiro número");
let n2 = prompt("Digite o segundo número");
let op = prompt("Operação: +, -, * ou /");

// === VALIDAÇÃO DE CANCELAMENTO ===
if (n1 === null || n2 === null || op === null) {
  alert("Operação cancelada pelo usuário!");
}

// === VALIDAÇÃO DE CAMPOS VAZIOS ===
else if (n1 === "" || n2 === "" || op === "") {
  alert("Preencha todos os campos!");
}

// === VALIDAÇÃO DE TIPO ===
else if (isNaN(n1) || isNaN(n2)) {
  alert("Digite apenas números!");
}

// === VALIDAÇÃO DA OPERAÇÃO ===
else if (op !== "+" && op !== "-" && op !== "*" && op !== "/") {
  alert("Operação inválida! Use +, -, * ou /");
}

// === PROCESSAMENTO E SAÍDA ===
else {
  n1 = Number(n1);
  n2 = Number(n2);

  let resultado;

  if (op === "+") {
    resultado = n1 + n2;
  } else if (op === "-") {
    resultado = n1 - n2;
  } else if (op === "*") {
    resultado = n1 * n2;
  } else if (op === "/") {
    if (n2 === 0) {
      alert("Não é possível dividir por zero!");
    } else {
      resultado = n1 / n2;
    }
  }
}