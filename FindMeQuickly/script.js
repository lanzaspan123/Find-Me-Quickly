let map = L.map('map')
.setView([46.1512,14.9955],8);



L.tileLayer(
'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
{
    maxZoom:19,
    attribution:'© OpenStreetMap'
}
).addTo(map);




let markers=[];





async function searchPlace(){


let query =
document
.getElementById("searchInput")
.value
.trim();



let info =
document.getElementById("description");



if(query===""){


info.innerHTML="Please enter a Slovenian place.";

info.style.color="red";

return;


}




// odstrani stare markerje

markers.forEach(marker=>{

map.removeLayer(marker);

});


markers=[];



info.innerHTML="Searching...";

info.style.color="black";





let url =

"https://nominatim.openstreetmap.org/search?" +

"format=json" +

"&limit=10" +

"&countrycodes=si" +

"&addressdetails=1" +

"&q=" +

encodeURIComponent(query);





let response =
await fetch(url);



let data =
await response.json();





// boljši izbor krajev

let place =
data.find(p =>

p.type==="city" ||

p.type==="town" ||

p.type==="village" ||

p.type==="hamlet" ||

p.type==="suburb"

)

|| data[0];





if(!place){


info.innerHTML="NOT FOUND";

info.style.color="red";

return;


}






let lat =
Number(place.lat);



let lon =
Number(place.lon);





// premik zemljevida

map.setView(
[lat,lon],
14
);






let marker =
L.marker(
[lat,lon]
)
.addTo(map);





marker.bindPopup(

"<b>"+
place.display_name+
"</b>"

)
.openPopup();




markers.push(marker);






document
.getElementById("cityName")
.innerText=query;






info.innerHTML =
"Location found";

info.style.color="green";






// pošlji pravo ime kraja

let placeName =
place.display_name
.split(",")[0]
.trim();




getWikipediaInfo(placeName);





}









async function getWikipediaInfo(placeName){



let text =
document.getElementById("placeInfo");



let image =
document.getElementById("placeImage");




text.innerHTML="Loading information...";





let url =

"https://sl.wikipedia.org/api/rest_v1/page/summary/" +

encodeURIComponent(placeName);





try{


let response =
await fetch(url);



let data =
await response.json();





if(data.extract){



text.innerHTML =

"<h3>"+
placeName+
"</h3><br>" +

data.extract;



}

else{


text.innerHTML =
"No description found.";


}





if(data.thumbnail){



image.src =
data.thumbnail.source;



image.style.display="block";


}

else{


image.style.display="none";


}



}

catch(error){



text.innerHTML =
"No information available.";



image.style.display="none";


}



}