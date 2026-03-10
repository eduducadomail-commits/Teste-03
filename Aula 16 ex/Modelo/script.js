
let numeros = document.getElementById("numeros");
let res = document.getElementById("res");
let valores = [];
let finalizado = false;

function adicionar() {

    if (finalizado) {
        valores = [];
        numeros.innerHTML = "";
        res.innerHTML = "";
        finalizado = false;
    }
    let coponumero = document.getElementById("numero");
    let numero = Number(coponumero.value);

    if (numero >= 1 && numero <= 100 && !valores.includes(numero)) {
        valores.push(numero);
        let option = document.createElement("option");
        option.text = `Valor ${numero} adicionado.`;
        numeros.add(option);
    } else {
        alert("Número inválido ou já adicionado");
    }
    coponumero.value = " "
    coponumero.focus();
}

function finalizar() {
    if (valores.length === 0) {
        alert("Adicione valores antes de finalizar!");
        return;
    } else {
        let total = valores.length;
        let maior = Math.max(...valores);
        let menor = Math.min(...valores);
        let soma = valores.reduce((a, b) => a + b, 0);
        let media = soma / total;
        res.innerHTML = `
            <p>Total de valores: ${total}</p>
            <p>Maior valor: ${maior}</p>
            <p>Menor valor: ${menor}</p>
            <p>Soma dos valores: ${soma}</p>
            <p>Média dos valores: ${media}</p>
        `;
        finalizado = true;
    }
}