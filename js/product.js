async function loadProductDetails(){


const params =
new URLSearchParams(window.location.search);



const productId =
Number(params.get("id"));



if(!productId){

    return;

}



const response =
await fetch("../data/products.json");



const products =
await response.json();



const product =
products.find(function(item){

    return item.id === productId;

});



const container =
document.getElementById("productDetails");



container.innerHTML = `


<div class="product-detail">


<img src="../${product.image}"
alt="${product.name}">


<h2>${product.name}</h2>


<h3>
₹${product.price}
</h3>


<p>
Category :
${product.category}
</p>


<p>
${product.description}
</p>


<button>

<button onclick="addToCart(${product.id})">

Add To Cart

</button>

</button>


</div>


`;

}



if(document.getElementById("productDetails")){

    loadProductDetails();

}

function addToCart(id){


let cart =
JSON.parse(localStorage.getItem("cart")) || [];



let existing =
cart.find(function(item){

    return item.id === id;

});



if(existing){

    existing.quantity++;

}

else{

    cart.push({

        id:id,

        quantity:1

    });

}



localStorage.setItem(

"cart",

JSON.stringify(cart)

);



alert("Product added to cart");


}