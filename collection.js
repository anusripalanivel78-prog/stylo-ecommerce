var search = document.getElementById("search");
var products = document.getElementById("products");
var boxes = products.querySelectorAll(".product-box");

search.addEventListener("input", function() {
    var value = search.value.toUpperCase();

    boxes.forEach(function(box) {
        var name = box.querySelector("p").textContent.toUpperCase();

        if (name.includes(value)) {
            box.style.display = "";   // show
        } else {
            box.style.display = "none"; // hide
        }
    });
});
