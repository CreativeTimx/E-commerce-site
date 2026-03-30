const container = document.getElementById('container');
const drawerContainer = document.getElementById('drawerContainer');
const drawer = document.getElementById('drawer');
const cart = document.getElementById('cart');
const close = document.getElementById('close');

cart.addEventListener('click', () => {
    container.classList.remove('hidden');
    setTimeout(()=>{
        drawerContainer.classList.remove('opacity-0');
        drawer.classList.remove('translate-x-full');
    }, 10)
})

close.addEventListener('click', () => {
    drawerContainer.classList.add('opacity-0');
    drawer.classList.add('translate-x-full');

    setTimeout(()=>{
        container.classList.add('hidden');
    }, 500)
})