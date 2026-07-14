let cartItems =
document.getElementById("cartItems");


async function loadCart(){


let cart =
JSON.parse(localStorage.getItem("cart")) || [];



let response =
await fetch("../data/products.json");



let products =
await response.json();



cartItems.innerHTML="";


let total = 0;



cart.forEach(function(item){



let product =
products.find(function(product){


return product.id === item.id;


});



let price =
product.price * item.quantity;



total += price;



cartItems.innerHTML += `


<div class="cart-card">


<img src="../${product.image}">



<h3>
${product.name}
</h3>



<p>
Price: ₹${product.price}
</p>



<p>
Quantity: ${item.quantity}
</p>



<button onclick="removeItem(${product.id})">

Remove

</button>


</div>


`;



});



document.getElementById("cartTotal").innerHTML =

"Total : ₹" + total;


}



function removeItem(id){


let cart =
JSON.parse(localStorage.getItem("cart"));



cart =
cart.filter(function(item){


return item.id !== id;


});



localStorage.setItem(

"cart",

JSON.stringify(cart)

);



loadCart();


}



loadCart();