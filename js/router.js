function updateCartCount(){

    let cart =
    JSON.parse(localStorage.getItem("cart")) || [];


    let count = 0;


    cart.forEach(function(item){

        count += Number(item.quantity) || 0;

    });


    let cartCount =
    document.getElementById("cartCount");


    if(cartCount){

        cartCount.innerHTML = count;

    }

}


updateCartCount();