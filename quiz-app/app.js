const q = [

{
    q:"Quelle est la capitale de la France ?",
    a:["Paris","Rome","Madrid","Berlin"],
    c:0
},

{
    q:"2 + 2 = ?",
    a:["3","4","5","6"],
    c:1
},

{
    q:"Quelle est la capitale de la RDC ?",
    a:["Lubumbashi","Kinshasa","Goma","Matadi"],
    c:1
},

{
    q:"Quel langage est utilisé pour créer des pages web ?",
    a:["Python","HTML","Java","C++"],
    c:1
},

{
    q:"Quel langage permet de rendre une page web interactive ?",
    a:["CSS","HTML","JavaScript","PHP"],
    c:2
},

{
    q:"Quelle planète est appelée la planète rouge ?",
    a:["Mars","Jupiter","Saturne","Mercure"],
    c:0
},

{
    q:"Combien y a-t-il de continents ?",
    a:["5","6","7","8"],
    c:2
},

{
    q:"Quel est le plus grand océan ?",
    a:["Atlantique","Pacifique","Indien","Arctique"],
    c:1
},

{
    q:"Qui a créé Facebook ?",
    a:["Bill Gates","Steve Jobs","Mark Zuckerberg","Elon Musk"],
    c:2
},

{
    q:"Quelle est la capitale du Japon ?",
    a:["Tokyo","Séoul","Pékin","Bangkok"],
    c:0
},

{
    q:"Combien font 12 × 8 ?",
    a:["96","92","88","104"],
    c:0
},

{
    q:"Qui a peint la Joconde ?",
    a:["Picasso","Van Gogh","Léonard de Vinci","Monet"],
    c:2
},

{
    q:"Quelle est la devise de la RDC ?",
    a:["Franc Congolais","Dollar","Euro","Rand"],
    c:0
},

{
    q:"Quelle est la plus grande planète ?",
    a:["Mars","Jupiter","Neptune","Terre"],
    c:1
},

{
    q:"Quelle balise HTML crée un lien ?",
    a:["<img>","<a>","<link>","<div>"],
    c:1
},

{
    q:"Que signifie CSS ?",
    a:[
        "Creative Style Sheet",
        "Cascading Style Sheets",
        "Computer Style Sheet",
        "Color Style System"
    ],
    c:1
},

{
    q:"Combien de jours compte une année normale ?",
    a:["364","365","366","360"],
    c:1
},

{
    q:"Quel est le plus long fleuve d'Afrique ?",
    a:["Congo","Nil","Niger","Zambèze"],
    c:1
},

{
    q:"Quel est le symbole chimique de l'eau ?",
    a:["CO₂","O₂","H₂O","NaCl"],
    c:2
},

{
    q:"Quel navigateur est développé par Google ?",
    a:["Firefox","Safari","Chrome","Edge"],
    c:2
},

{
    q:"Qui a inventé l'ampoule électrique ?",
    a:["Tesla","Thomas Edison","Newton","Einstein"],
    c:1
},

{
    q:"Quel est le résultat de 100 ÷ 4 ?",
    a:["20","25","30","40"],
    c:1
},

{
    q:"Quel est le plus petit pays du monde ?",
    a:["Monaco","Malte","Vatican","Luxembourg"],
    c:2
},

{
    q:"Quel est l'animal le plus rapide sur terre ?",
    a:["Lion","Guépard","Tigre","Antilope"],
    c:1
},

{
    q:"Quel est le plus grand désert du monde ?",
    a:["Sahara","Kalahari","Antarctique","Gobi"],
    c:2
},

{
    q:"Quelle est la langue officielle du Brésil ?",
    a:["Espagnol","Portugais","Français","Anglais"],
    c:1
},

{
    q:"Quel est le plus grand mammifère ?",
    a:["Éléphant","Baleine bleue","Girafe","Requin"],
    c:1
},

{
    q:"Combien de couleurs possède un arc-en-ciel ?",
    a:["5","6","7","8"],
    c:2
},

{
    q:"Quel est le premier mois de l'année ?",
    a:["Mars","Janvier","Décembre","Février"],
    c:1
},

{
    q:"Quel est le langage utilisé par Vite avec Vanilla ?",
    a:["JavaScript","Python","Java","PHP"],
    c:0
}

];

let i = 0;
let s = 0;

const quiz = document.getElementById("quiz");
const btn = document.getElementById("next");

function render(){

    if(i >= q.length){

        quiz.innerHTML = `
            <div class="score">
                <h2>🎉 Quiz terminé !</h2>
                <p>Votre score est de <strong>${s}/${q.length}</strong></p>
                <button onclick="location.reload()">🔄 Rejouer</button>
            </div>
        `;

        btn.style.display = "none";
        return;
    }

    let x = q[i];

    quiz.innerHTML = `
        <h2>${i+1}. ${x.q}</h2>

        ${
            x.a.map((t,n)=>`
                <label>
                    <input type="radio" name="r" value="${n}">
                    ${t}
                </label>
            `).join("")
        }
    `;
}

btn.onclick = ()=>{

    let choix = document.querySelector("input[name=r]:checked");

    if(!choix){

        alert("Choisissez une réponse !");
        return;
    }

    if(Number(choix.value) === q[i].c){

        s++;
    }

    i++;

    render();

}

render();