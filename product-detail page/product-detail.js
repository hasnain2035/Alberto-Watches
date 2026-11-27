
async function openProductDetailModal(watchId) {

 const response = await fetch("../product-detail page/products.json");

  const watches = await response.json();

  
  const selectedWatch = watches.find(item => item.p_id == watchId);

  if (!selectedWatch) {
    alert("Watch details not found!");
    return;
  }

  
  document.getElementById("modalImg").src = selectedWatch.p_image;
  document.getElementById("modalCategory").innerText = selectedWatch.p_category;
  document.getElementById("modalTitle").innerText = selectedWatch.p_name;
  document.getElementById("modalPrice").innerText = selectedWatch.p_price;
  document.getElementById("modalSpecs").innerText = selectedWatch.p_specs;
  document.getElementById("modalDesc").innerText = selectedWatch.p_description;

  
  document.getElementById("productModal").style.display = "flex";
}


function closeProductDetailModal() {
  document.getElementById("productModal").style.display = "none";
}


function enquireWatch() {
  const watchName = document.getElementById("modalTitle").innerText;
  alert("Thank you! We received your enquiry for: " + watchName);
}
