/* ==========================================
   HAPPY NEW YEAR 2027
   SAHIL ❤️ SAMIKSHA

   WEBSITE SCRIPT
========================================== */



// ===============================
// SMOOTH SCROLL
// ===============================


function scrollToStory(){

    document
    .getElementById("story")
    .scrollIntoView({

        behavior:"smooth"

    });

}







// ===============================
// COUNTDOWN
// ===============================


const newYearDate =
new Date("January 1, 2027 00:00:00")
.getTime();




function updateCountdown(){


const now =
new Date().getTime();



const distance =
newYearDate-now;



if(distance<=0){

document.querySelector(".countdown-section")
.innerHTML=`

<h1>
🎆 नवीन वर्ष २०२७ च्या हार्दिक शुभेच्छा 🎆
</h1>

<h2>
माझ्या प्रिय समिक्षा ❤️
</h2>

`;

return;

}




document.getElementById("days").innerHTML =
Math.floor(distance/(1000*60*60*24));



document.getElementById("hours").innerHTML =
Math.floor(
(distance%(1000*60*60*24))
/
(1000*60*60)
);



document.getElementById("minutes").innerHTML =
Math.floor(
(distance%(1000*60*60))
/
(1000*60)
);



document.getElementById("seconds").innerHTML =
Math.floor(
(distance%(1000*60))
/
1000
);



}



setInterval(updateCountdown,1000);

updateCountdown();









// ===============================
// FLOATING HEARTS
// ===============================


function createHeart(){


const heart =
document.createElement("div");


heart.className="heart";


heart.innerHTML="❤️";



heart.style.left =
Math.random()*100+"%";



heart.style.fontSize =
(Math.random()*25+15)+"px";



heart.style.animationDuration =
(Math.random()*5+5)+"s";



document
.getElementById("hearts-container")
.appendChild(heart);




setTimeout(()=>{

heart.remove();

},8000);


}



setInterval(createHeart,600);









// ===============================
// SECRET MESSAGE
// ===============================


function showSecret(){


const message =
document.getElementById("secretMessage");



if(message.style.display==="block"){

message.style.display="none";

}

else{

message.style.display="block";

}


}








// ===============================
// BACKGROUND MUSIC
// ===============================


const music =
document.getElementById("bgMusic");



if(music){


music.volume=0.5;



window.addEventListener("load",()=>{


music.play()
.catch(()=>{


console.log(
"Autoplay blocked. Waiting for interaction."
);


});

});




// First touch/click fallback

document.addEventListener(
"click",
()=>{


if(music.paused){

music.play();

}


},
{
once:true
});


}