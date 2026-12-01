
let pokemon = [
    { name: "Emberfox", type: "fire" },
    { name: "Blazehorn", type: "fire" },
    { name: "Tidepup", type: "water" },
    { name: "Coralynx", type: "water" },
    { name: "Sproutle", type: "grass" },
    { name: "Thornback", type: "grass" },
    { name: "Voltmouse", type: "electric" },
    { name: "Stormwing", type: "electric" }
];

let binder = [];
let selectedType = "all";

function showBinder() {

    let html = "";

    for (let i = 0; i < pokemon.length; i++) {

        for (let j = 0; j < binder.length; j++) {

            if (pokemon[i].name == binder[j].name) {

                if (pokemon[i].type == selectedType || selectedType == "all") {

                    html += `
                        <div class="pokemon-box ${pokemon[i].type}">
                            ${pokemon[i].name}
                        </div>
                    `;

                }

            }

        }

    }

    document.getElementById("binder").innerHTML = html;

}

document.getElementById("show-type").addEventListener("click", function() {

    selectedType = document.getElementById("pokemon-type").value;

    showBinder();

});

document.getElementById("open-pack").addEventListener("click", function() {

    if (binder.length < 8) {

        let availablePokemon = [];

        for (let i = 0; i < pokemon.length; i++) {

            let alreadyHave = false;

            for (let j = 0; j < binder.length; j++) {

                if (pokemon[i].name == binder[j].name) {

                    alreadyHave = true;

                }

            }

            if (alreadyHave == false) {

                availablePokemon.push(pokemon[i]);

            }

        }

        let randomNumber = Math.floor(Math.random() * availablePokemon.length);

        binder.push(availablePokemon[randomNumber]);

        selectedType = "all";
        document.getElementById("pokemon-type").value = "all";

        showBinder();

    }

});

document.getElementById("clear-binder").addEventListener("click", function() {

    binder = [];

    selectedType = "all";
    document.getElementById("pokemon-type").value = "all";

    showBinder();

});

showBinder();

