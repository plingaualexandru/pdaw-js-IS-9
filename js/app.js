var aria = document.getElementById("aria");
var price = document.getElementById("price");
var ariaError = document.getElementById("ariaError");
var priceError = document.getElementById("priceError");
var result = document.getElementById("result");
var resultText = document.getElementById("resultText");
var verdictText = document.getElementById("verdictText");

document.getElementById("calcBtn").addEventListener("click", function () {
    var s = parseFloat(aria.value);
    var p = parseFloat(price.value);
    var greseli = 0;

    // suprafața
    if (s >= 20 && s <= 300) {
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
    } else {
        var total = s * p;

        if (total < 40000) {
            verdictText.textContent = "Se poate plăti în rate";
            result.className = "result green";
        } else if (total < 80000) {
            verdictText.textContent = "Recomandăm un credit ipotecar";
            result.className = "result orange";
        } else {
            verdictText.textContent = "Apartament premium";
            result.className = "result red";
        }

        resultText.textContent = "Apartamentul costă " + total + " euro";
        result.style.display = "block";
    }


}

);

document.getElementById("clearBtn").addEventListener("click", function () {
    aria.value = "";
    price.value = "";
    result.style.display = "none";
    aria.classList.remove("invalid");
    price.classList.remove("invalid");
    ariaError.style.display = "none";
    priceError.style.display = "none";
}); 