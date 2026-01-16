function trocaCor(cor) {
    document.body.style.backgroundColor = cor
    document.body.style.backgroundImage = '' // remove imagem se mudar cor
}

function corAleatoria() {
    const red = Math.floor(Math.random() * 256)
    const green = Math.floor(Math.random() * 256)
    const blue = Math.floor(Math.random() * 256)

    document.body.style.backgroundColor = `rgb(${red}, ${green}, ${blue})`
    document.body.style.backgroundImage = ''
}

function aplicaCorPersonalizada() {
    const corInput = document.querySelector('.input-cor').value
    trocaCor(corInput)
}

function escolherImagem(imagem) {
    const reader = new FileReader()

    reader.onload = function (evento) {
        const urlImagem = evento.target.result
        document.body.style.backgroundImage = `url(${urlImagem})`
        document.body.style.backgroundSize = 'cover'
        document.body.style.backgroundPosition = 'center'
        document.body.style.backgroundRepeat = 'no-repeat'
    }

    reader.readAsDataURL(imagem)
}


