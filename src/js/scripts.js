const div_autocompletion = document.getElementById('autocompletion');
const input_ville = document.getElementById('ville');
const gif_loading = document.getElementById('loading');
const meteo = document.getElementById('meteo');
div_autocompletion.style.borderWidth = '0px';

let minuteur = 0;

input_ville.addEventListener('keyup', function (e) {
    meteo.innerHTML = "";
    clearTimeout(minuteur);
    minuteur = setTimeout(function () {
        if (requete.readyState !== 4 && requete.readyState !== 0 ) {
            requete.abort();
            gif_loading.style.visibility = 'hidden';
        }
        if (input_ville.value.length >= 2)
            maRequeteAJAX(input_ville.value);
        else
            videVilles();
    }, 200);
});

div_autocompletion.addEventListener('click', function (e) {
    input_ville.value = e.target.textContent;
    requete_meteo(e.target.textContent);
    videVilles();
});


let selection = -1;
document.addEventListener('keydown', function (e) {
    switch (e.key) {
        case 'ArrowDown' :
            if (selection === -1) {
                input_ville.blur();
            }
            if (selection < div_autocompletion.children.length - 1) {
                if (selection > -1) {
                    div_autocompletion.children[selection].classList.remove("selected");
                }
                div_autocompletion.children[selection+1].classList.add("selected");
                selection++;
            }
            break;
        case 'ArrowUp' :
            if (selection >= 0) {
                div_autocompletion.children[selection].classList.remove("selected");
                if (selection > 0) {
                    div_autocompletion.children[selection - 1].classList.add("selected");
                } else input_ville.focus();
                selection--;
            }
            else {
                input_ville.blur();
            }
            break;
        case 'Enter' :
            if (selection >= 0) {
                input_ville.value = div_autocompletion.children[selection].textContent;
                requete_meteo(div_autocompletion.children[selection].textContent);
                videVilles();
                selection = -1;
            }
            break;
        default:
    }
})


function afficheVilles(tableau) {
    videVilles();
    for (let ville of tableau) {
        div_autocompletion.insertAdjacentHTML('beforeend', `<p>${ville}</p>`);
    }
    if (tableau.length > 0)
        div_autocompletion.style.borderWidth = '1px';
}

function videVilles() {
    div_autocompletion.textContent = '';
    div_autocompletion.style.borderWidth = '0px';
}

function videVillesBis() {
    while (div_autocompletion.firstChild) {
        div_autocompletion.removeChild(div_autocompletion.firstChild);
    }
}


// AJAX
let requete = new XMLHttpRequest();
function requeteAJAX(stringVille,callback,action_debut,action_fin) {
    action_debut();
    let url = "php/requeteVille.php?ville=" + encodeURIComponent(stringVille);
    requete.open("GET", url, true);
    requete.addEventListener("load", function () {
        action_fin();
        callback(requete);
    });
    requete.send(null);
}

function maRequeteAJAX(stringVille) {
    requeteAJAX(stringVille,callback_4,function () {
        gif_loading.style.visibility = 'visible';
    },function () {
        gif_loading.style.visibility = 'hidden';
    });
}

function callback_1(req) {
    console.log(req);
}

function callback_2(req) {
    console.log(JSON.parse(req.responseText));
}

function callback_3(req) {
    const villes = JSON.parse(req.responseText);
    let names = [];
    for (let ville of villes){
        names.push(ville.name);
    }
    console.log(names);
}

function callback_4(req) {
    const villes = JSON.parse(req.responseText);
    let names = [];
    for (let ville of villes){
        names.push(ville.name);
    }
    afficheVilles(names);
}

function requete_meteo(ville) {
    const url = "https://api.openweathermap.org/data/2.5/weather?q=" + ville + ",fr&APPID=fc113d399b4726fc26c683e209237ac9&lang=fr"
    let requeteMeteo = new XMLHttpRequest();
    requeteMeteo.open("GET", url, true);
    requeteMeteo.addEventListener("load", function () {
        const icon = JSON.parse(requeteMeteo.responseText).weather[0].icon;
        meteo.innerHTML = `<img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="icone meteo">`;
    });
    requeteMeteo.send(null);
}