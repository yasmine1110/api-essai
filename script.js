let info = document.querySelector("section")
// creation des valeurs

var capitaldiv= document.createElement('div');
var flagdiv= document.createElement('div');
var countrydiv= document.createElement('div');
var continentdiv= document.createElement('div');
// recuperation des donnee dans l'url (api)
function search(){
   let textcountry = document.querySelector(".txt") .value
   countrydiv.innerHTML= `<span>pays</span><br><p> ${textcountry}</p>`
   let url="https://restcountries.com/v3.1/name/"+ textcountry ;

   fetch(url).then(reponse=>reponse.json().then(data=> {
    const country=data[0];
    const capital= country.capital;
     const continent= country.continents;
const flag = country.flags.svg;

capitaldiv.innerHTML=`<span>capital</span><br><p> ${capital}</p>`
continentdiv.innerHTML=`<span>continent</span><br><p> ${continent}</p>`
flagdiv.innerHTML=`<span>drapeau</span><br> <img src="${flag}">`;
// affichage des donnee
info.appendChild (countrydiv)
info.appendChild (continentdiv)
info.appendChild (capitaldiv)
info.appendChild (flagdiv)
   })
)



   
}