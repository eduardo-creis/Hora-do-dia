function carregar(){
    var msg = document.getElementById('msg')
    var img = document.querySelector('.ft-dia')
    var body = document.body
    var date = new Date()
    var hora = date.getHours()

    msg.innerHTML = `Agora são <strong>${hora}h</strong>`

    if (hora >= 0 && hora < 12){
        img.src = 'certo.manha.jpg'
        body.style.background = "linear-gradient(135deg, #FFDEE9, #B5FFFC)"
    } else if (hora < 18){
        img.src = 'certo.tarde.jpg'
        body.style.background = "linear-gradient(135deg, #f6d365, #fda085)"
    } else {
        img.src = 'certo.noite.jpg'
        body.style.background = "linear-gradient(135deg, #2c3e50, #4ca1af)"
    }
}
