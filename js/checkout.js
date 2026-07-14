console.log("Checkout JS Loaded");



const orderSummary =
document.getElementById("orderSummary");


const checkoutTotal =
document.getElementById("checkoutTotal");



const checkoutForm =
document.getElementById("checkoutForm");





async function loadCheckout(){


    let cart =
    JSON.parse(localStorage.getItem("cart")) || [];



    if(cart.length === 0){


        orderSummary.innerHTML =
        "<h3>Your cart is empty</h3>";


        checkoutTotal.innerHTML =
        "Total Amount : ₹0";


        return;

    }





    let response =
    await fetch("../data/products.json");



    let products =
    await response.json();




    let total = 0;



    orderSummary.innerHTML = "";




    cart.forEach(function(item){



        let product =
        products.find(function(p){


            return p.id == item.id;


        });




        if(product){


            let itemTotal =
            product.price * item.quantity;



            total += itemTotal;



            orderSummary.innerHTML += `


            <div class="order-item">


            <h3>
            ${product.name}
            </h3>


            <p>
            Quantity : ${item.quantity}
            </p>


            <p>
            Price : ₹${itemTotal}
            </p>


            </div>


            `;


        }


    });




    checkoutTotal.innerHTML =

    "Total Amount : ₹" + total;



}




loadCheckout();






checkoutForm.addEventListener(
"submit",
function(event){


event.preventDefault();



let name =
document.getElementById("name").value;



let email =
document.getElementById("email").value;



let address =
document.getElementById("address").value;



let phone =
document.getElementById("phone").value;





if(name && email && address && phone){



alert(

"Thank you "
+ name +
"! Your order has been placed successfully."

);




localStorage.removeItem("cart");



window.location.href =
"../index.html";



}


});