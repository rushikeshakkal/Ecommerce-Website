const bar = document.getElementById('bar')
const link = document.getElementById('link')
const close = document.getElementById('close')


if (bar){
    bar.addEventListener('click', function(){
        link.classList.add('active')
    })
}

if(close){
    close.getElementById('click', function(){
        link.classList.remove('active')
    })
}





