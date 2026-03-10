let valores = [10, 20, 30, 40, 50];
/*for(let pos=0; pos<valores.length; pos++){
    console.log(`A posição ${pos} tem o valor ${valores[pos]}`);
}*/
for(let pos in valores){
    console.log(`A posição ${pos} tem o valor ${valores[pos]}`);
}