document.getElementById("btn-calcular").addEventListener("click", function(){

let num1 = Number (document.getElementById("num1").value);
let num2 = Number (document.getElementById("num2").value);
let operadores = document.getElementById("operação").value;
let resultadoElemento = document.getElementById("resultado");

if (operadores === "+"){ resultado = num1 + num2;

} else if (operadores === "-"){ resultado = num1 - num2;

} else if (operadores === "*"){ resultado = num1 * num2;

} else if (operadores === "/"){ if (num2 === 0) {resultado.textContent = "Não pode dividir por zero.";
    }
    resultado = num1 / num2;

} else if (operadores === "%"){ resultado = num1 % num2;

} else if (operadores === "**"){ resultado = num1 ** num2;

} else { resultado.textContent = "Operação inválida";}

resultadoElemento.textContent = "Resultado: " + resultado;

});
