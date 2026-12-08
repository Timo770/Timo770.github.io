let pokemans = [];
let playerPokemon;
let opponentPokemon;
let wins = Number(localStorage.getItem("pokemonWins")) || 0;
let battleOver = false;

const typeChart = {
    electric: {
        water: 2
    },
    water: {
        fire: 2,
        electric: 0.5
    },
    fire: {
        water: 0.5
    },
    normal: {}
};



fetch("data/pokedex.json")
    .then(response => response.json())
    .then(data => {
        pokemans = data;
        showSelectScreen();
    });



function showSelectScreen() {
    let html = `
        <h2>Choose your Pokemon</h2>
        <p>Wins: ${wins}</p>

        <div id="pokemon-list">
    `;

    for (let i = 0; i < pokemans.length; i++) {
        let p = pokemans[i];

        html += `
            <div class="pokemon-card" data-id="${p.id}">
                <img src="${p.sprite}">
                <h3>${p.name}</h3>
                <p>Type: ${p.type}</p>
                <p>HP: ${p.hp}</p>
            </div>
        `;
    }

    html += "</div>";

    document.getElementById("display").innerHTML = html;

    let cards = document.querySelectorAll(".pokemon-card");

    for (let i = 0; i < cards.length; i++) {
        cards[i].addEventListener("click", function() {
            let id = Number(this.getAttribute("data-id"));
            startBattle(id);
        });
    }
}



function startBattle(id) {
    for (let i = 0; i < pokemans.length; i++) {
        if (pokemans[i].id === id) {
            playerPokemon = pokemans[i];
        }
    }

    let opponents = [];

    for (let i = 0; i < pokemans.length; i++) {
        if (pokemans[i].id !== id) {
            opponents.push(pokemans[i]);
        }
    }

    let randomNumber = Math.floor(Math.random() * opponents.length);

    opponentPokemon = opponents[randomNumber];

    playerPokemon.currentHP = playerPokemon.hp;
    opponentPokemon.currentHP = opponentPokemon.hp;

    battleOver = false;

    showBattleScreen("The battle starts!");
}



function getDamage(move, defender) {
    let multiplier = 1;

    if (typeChart[move.type] &&
        typeChart[move.type][defender.type] !== undefined) {

        multiplier = typeChart[move.type][defender.type];
    }

    let damage = move.power * multiplier;

    return Math.round(damage);
}



function showBattleScreen(message) {
    let html = `
        <h2>Pokemon Battle</h2>

        <div id="battle-area">

            <div class="battle-card">
                <h3>${playerPokemon.name}</h3>

                <img src="${playerPokemon.sprite}">

                <p>HP: ${playerPokemon.currentHP} / ${playerPokemon.hp}</p>

                <div class="hp-bar">
                    <div class="hp-fill" style="width: ${playerPokemon.currentHP / playerPokemon.hp * 100}%"></div>
                </div>
            </div>

            <div class="battle-card">
                <h3>${opponentPokemon.name}</h3>

                <img src="${opponentPokemon.sprite}">

                <p>HP: ${opponentPokemon.currentHP} / ${opponentPokemon.hp}</p>

                <div class="hp-bar">
                    <div class="hp-fill" style="width: ${opponentPokemon.currentHP / opponentPokemon.hp * 100}%"></div>
                </div>
            </div>

        </div>

        <p id="battle-message">${message}</p>
    `;

    if (!battleOver) {
        html += createMoveButtons();
    } else {
        html += `<button id="play-again">Play Again</button>`;
    }

    document.getElementById("display").innerHTML = html;

    if (!battleOver) {
        let buttons = document.querySelectorAll(".move-button");

        for (let i = 0; i < buttons.length; i++) {
            buttons[i].addEventListener("click", function() {
                let moveIndex = Number(this.getAttribute("data-index"));
                playerAttack(moveIndex);
            });
        }
    } else {
        document.getElementById("play-again").addEventListener("click", function() {
            showSelectScreen();
        });
    }
}



function createMoveButtons() {
    let html = "<h3>Choose your move</h3>";

    for (let i = 0; i < playerPokemon.moves.length; i++) {
        html += `
            <button class="move-button" data-index="${i}">
                ${playerPokemon.moves[i].name}
            </button>
        `;
    }

    return html;
}



function playerAttack(moveIndex) {
    if (battleOver) {
        return;
    }

    let move = playerPokemon.moves[moveIndex];
    let message = "";


    let accuracyRoll = Math.random() * 100;

    if (accuracyRoll < move.accuracy) {
        let damage = getDamage(move, opponentPokemon);

        opponentPokemon.currentHP -= damage;

        if (opponentPokemon.currentHP < 0) {
            opponentPokemon.currentHP = 0;
        }

        message = playerPokemon.name + " used " + move.name +
            " and dealt " + damage + " damage!";

        if (opponentPokemon.currentHP === 0) {
            endBattle(true, message + " " + opponentPokemon.name + " fainted!");
            return;
        }
    } else {
        message = playerPokemon.name + " missed the attack!";
    }



    let randomMove = Math.floor(Math.random() * opponentPokemon.moves.length);

    let opponentMove = opponentPokemon.moves[randomMove];

    let opponentAccuracy = Math.random() * 100;

    if (opponentAccuracy < opponentMove.accuracy) {
        let damage = getDamage(opponentMove, playerPokemon);

        playerPokemon.currentHP -= damage;

        if (playerPokemon.currentHP < 0) {
            playerPokemon.currentHP = 0;
        }

        message += " " + opponentPokemon.name + " used " +
            opponentMove.name + " and dealt " + damage + " damage!";

        if (playerPokemon.currentHP === 0) {
            endBattle(false, message + " Your Pokemon fainted!");
            return;
        }
    } else {
        message += " " + opponentPokemon.name + " missed the attack!";
    }

    showBattleScreen(message);
}



function endBattle(playerWon, message) {
    battleOver = true;

    if (playerWon) {
        wins++;

        localStorage.setItem("pokemonWins", wins);

        message += " You won the battle!";
    } else {
        message += " You lost the battle!";
    }

    showBattleScreen(message);
}
