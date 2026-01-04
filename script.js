const form = document.getElementById("calcForm");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const num1 = Number(document.getElementById("num1").value);
    const num2 = Number(document.getElementById("num2").value);
    const erreurs = document.getElementById("erreur");

    // Zones résultats
    const somme = document.getElementById("somme");
    const difference = document.getElementById("difference");
    const produit = document.getElementById("produit");
    const quotient = document.getElementById("quotient");

    // Reset affichage
    somme.textContent = "";
    difference.textContent = "";
    produit.textContent = "";
    quotient.textContent = "";
    erreurs.textContent = "";

    const operations = document.querySelectorAll("input[type=checkbox]:checked");

    if (operations.length === 0) {
        erreurs.textContent = "Veuillez choisir au moins une opération.";
        return;
    }

    operations.forEach(op => {
        if (op.value === "add") {
            somme.textContent = "Somme : " + (num1 + num2);
        }

        if (op.value === "sub") {
            difference.textContent = "Différence : " + (num1 - num2);
        }

        if (op.value === "mul") {
            produit.textContent = "Produit : " + (num1 * num2);
        }

        if (op.value === "div") {
            if (num2 === 0) {
                erreurs.textContent = "Erreur : division par zéro impossible.";
            } else {
                quotient.textContent = "Quotient : " + (num1 / num2);
            }
        }
    });
});