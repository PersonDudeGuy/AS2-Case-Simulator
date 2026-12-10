const rolls = localStorage.getItem("rolls");
const blues = localStorage.getItem("darkblue");
const pinks = localStorage.getItem("pink");
const purples = localStorage.getItem("purple");
const reds = localStorage.getItem("red");
const yellows = localStorage.getItem("yellow");
const shinyblues = localStorage.getItem("darkblue shiny");
const shinypinks = localStorage.getItem("pink shiny");
const shinypurples = localStorage.getItem("purple shiny");
const shinyreds = localStorage.getItem("red shiny");
const shinyyellows = localStorage.getItem("yellow shiny");



console.log(rolls);

document.getElementById("rolls").innerHTML = "Rolls: " + rolls;

document.getElementById("blues").innerHTML = "Blues: " + blues;
document.getElementById("pinks").innerHTML = "Pinks: " + pinks;
document.getElementById("purples").innerHTML = "Purples: " + purples;
document.getElementById("reds").innerHTML = "Reds: " + reds;
document.getElementById("yellows").innerHTML = "Yellows: " + yellows;

document.getElementById("shiny blues").innerHTML = "Shiny Blues: " + shinyblues;
document.getElementById("shiny pinks").innerHTML = "Shiny Pinks: " + shinypinks;
document.getElementById("shiny purples").innerHTML = "Shiny Purples: " + shinypurples;
document.getElementById("shiny reds").innerHTML = "Shiny Reds: " + shinyreds;
document.getElementById("shiny yellows").innerHTML = "Shiny Yellows: " + shinyyellows;
