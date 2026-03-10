function fatorial(n){
    if (n == 1) {
        return 1
    }  if (n == ' ') {
        return 'Valor inválido'
    }   else{
        return n * fatorial(n - 1)
    }

}
var res = fatorial(0)
console.log(res)




/*

5! = 5 x 4 x 3 x 2 x 1
5! = 5 x 4!

n1= n x (n-1)!
1! = 1

*/