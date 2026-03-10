function verificar() {
    var dada = new Date()
    var ano = dada.getFullYear()
    var fano = document.getElementById('txtano')
    var res = document.getElementById('res')
    if (fano.value.length == 0 || Number(fano.value) > ano) {
        window.alert('[ERRO] Verifique os dados e tente novamente!')
    } else{
        var fsex = document.getElementsByName('radsex')
        var idade = ano - Number(fano.value)
        var gênero = ''
        var img = document.createElement('img')
        img.setAttribute('id','foto')
        if (fsex[0].checked) {
            gênero = 'Homem'
            if(idade >=0 && idade < 10) {
                //criança
                img.setAttribute('src', 'homemcriança.png')
            } else if (idade >=10 && idade < 21) {
                //jovem
                img.setAttribute('src', 'homemadolecente.png')
            } else if (idade <50){
                //adulto
                img.setAttribute('src','homemadulto.png')
            } else {
                //idoso
                img.setAttribute('src','homemidoso.png')
            }
        } else if (fsex[1].checked) {
            gênero = 'Mulher'
             if(idade >=0 && idade < 10) {
                //criança
                img.setAttribute('src', 'mulhercriança.png')
            } else if (idade >=10 && idade < 21) {
                //jovem
                img.setAttribute('src', 'mulheradolecente.png')
            } else if (idade <50){
                //adulto
                img.setAttribute('src', 'mulheradulta.png')
            } else {
                //idoso
                img.setAttribute('src', 'mulheridosa.png')
            }
        }
        res.style.textAlign = 'center'
        res.innerHTML = `Detectamos ${gênero} com ${idade} anos`
        res.appendChild(img)
    }
}