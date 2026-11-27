let allProducts = [];

fetch('Assist/Java Script/home.json')
.then(response => response.json())
.then(json => {
    allProducts = json;
    displayProducts(allProducts);
});

function displayProducts(products) {
    let html = "";

    for (let data of products) {
        html += `
        <div class="card">
            <div class="card-img">
                <img src="${data.p_image}" alt="Card Image">
            </div>

            <div class="card-content">
                <p>${data.p_name}</p>
                <p>${data.p_price}</p>
                <p>${data.p_category}</p>

                <a href="card.info/product.html"
                style="padding:10px 15px; background:black; color:white; text-decoration:none; border-radius:5px; display:inline-block;">
                View More
                </a>
            </div>
        </div>`;
    }

    document.getElementById("product-container").innerHTML = html;
}

function filterProducts(p_category) {
    if (p_category === "all") {
        displayProducts(allProducts);
        return;
    }

    let filtered = allProducts.filter(function(product) {
        return product.p_category.toLowerCase() === p_category.toLowerCase();
    });

    displayProducts(filtered);
}
