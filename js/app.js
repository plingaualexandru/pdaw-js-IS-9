var aria = document.getElementById("aria");
var price = document.getElementById("price");
var ariaError = document.getElementById("ariaError");
var priceError = document.getElementById("priceError");
var ariaInput = document.getElementById("ariaInput");
var priceInput = document.getElementById("priceInput");
var result = document.getElementById("result");

document.getElementById("calcBtn").addEventListener("click", function(){
    var a = parseFloat(aria.value);
    var p = parseFloat(price.value);
    var greseli = 0;

    if (a >= 20 && a <= 300) {
        aria.classList.remove("invalid");
        ariaError.style.display = "none";
    } else {
        aria.classList.add("invalid");
        ariaError.style.display = "block";
        greseli = greseli + 1;
    }

    if (p >= 300 && p <= 3000) {
        price.classList.remove("invalid");
        priceError.style.display = "none";
    } else {
        price.classList.add("invalid");
        priceError.style.display = "block";
        greseli = greseli + 1;
    }

    if (greseli > 0) {
        result.style.display = "none";
    }

});