function soma(ni, n2){ //se os parâmetros já forem definidos com um valor padrão, como por exemplo: function soma(ni = 0, n2 = 0), o resultado da soma será 10, porque o valor padrão de n2 é 0.
    return ni + n2
}
//console.log(soma(10, 20))  O 10 e o 20 são valores que vão ser passados para os parâmetros n1 e n2
console.log(soma(10)) //se não for passado os dois valores para os parâmetros, o resultado será NaN (Not a Number) porque o JavaScript não tem como somar um número com um valor indefinido (undefined).