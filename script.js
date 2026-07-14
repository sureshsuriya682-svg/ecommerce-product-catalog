const productGrid = document.getElementById("productGrid");


async function loadProducts(){

    try{

        const response =
        await fetch("data/products.json");


        const products =
        await response.json();


        displayProducts(products);


    }
    catch(error){

        console.log(error);

    }

}



function displayProducts(products){

    productGrid.innerHTML = "";


    products.forEach(function(product){


        const card =
        document.createElement("div");


        card.className =
        "product-card";


        card.innerHTML = `

        <img src="${product.image}"
        alt="${product.name}">


        <h3>${product.name}</h3>


        <p>${product.category}</p>


        <p>
        ₹${product.price}
        </p>


        <button onclick="viewProduct(${product.id})">

        View Product

        </button>

        `;


        productGrid.appendChild(card);


    });


}



function viewProduct(id){

    window.location.href =
    `pages/product.html?id=${id}`;

}



if(productGrid){

    loadProducts();

}

function filterProducts(){


let searchText =
document.getElementById("searchInput").value.toLowerCase();



let category =
document.getElementById("categoryFilter").value;



let filteredProducts =
allProducts.filter(function(product){


let nameMatch =
product.name.toLowerCase()
.includes(searchText);



let categoryMatch =
category === "all" ||
product.category === category;



return nameMatch && categoryMatch;


});



displayProducts(filteredProducts);


}

if(document.getElementById("searchInput")){


document.getElementById("searchInput")
.addEventListener(
"input",
filterProducts
);



document.getElementById("categoryFilter")
.addEventListener(
"change",
filterProducts
);


}