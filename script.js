/* ==========================================
   HAPPY NEW YEAR 2027
   SAHIL ❤️ SAMIKSHA

   Website JavaScript
========================================== */



// ===============================
// SMOOTH SCROLL TO STORY
// ===============================


function scrollToStory(){

    document
    .getElementById("story")
    .scrollIntoView({

        behavior:"smooth"

    });

}






// ===============================
// NEW YEAR COUNTDOWN
// ===============================


const newYearDate = new Date(
    "January 1, 2027 00:00:00"
).getTime();



function updateCountdown(){


    const now = new Date().getTime();


    const difference = newYearDate - now;



    if(difference <= 0){


        const countdownSection =
        document.querySelector(".countdown-section");


        if(countdownSection){

            countdownSection.innerHTML = `

            <h1>
            🎆 नवीन वर्ष २०२७ च्या हार्दिक शुभेच्छा 🎆
            </h1>

            <h2>
            माझ्या प्रिय समिक्षा ❤️
            </h2>

            `;

        }


        return;

    }




    const days = Math.floor(
        difference /
        (1000 * 60 * 60 * 24)
    );



    const hours = Math.floor(
        (difference %
        (1000 * 60 * 60 * 24))
        /
        (1000 * 60 * 60)
    );



    const minutes = Math.floor(
        (difference %
        (1000 * 60 * 60))
        /
        (1000 * 60)
    );



    const seconds = Math.floor(
        (difference %
        (1000 * 60))
        /
        1000
    );




    document.getElementById("days").innerHTML =
    days;



    document.getElementById("hours").innerHTML =
    hours;



    document.getElementById("minutes").innerHTML =
    minutes;



    document.getElementById("seconds").innerHTML =
    seconds;



}



setInterval(
    updateCountdown,
    1000
);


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
    Math.random()*100 + "%";



    heart.style.fontSize =
    Math.random()*25 + 15 + "px";



    heart.style.animationDuration =
    Math.random()*5 + 5 + "s";



    const container =
    document.getElementById("hearts-container");



    if(container){

        container.appendChild(heart);

    }




    setTimeout(()=>{


        heart.remove();


    },8000);



}



setInterval(
    createHeart,
    500
);








// ===============================
// SECRET MESSAGE
// ===============================


function showSecret(){


    const msg =
    document.getElementById("secretMessage");



    if(!msg)
    return;



    if(msg.style.display === "block"){


        msg.style.display="none";


    }
    else{


        msg.style.display="block";


    }


}









// ===============================
// BACKGROUND MUSIC
// ===============================



const music =
document.getElementById("bgMusic");



const musicBtn =
document.getElementById("musicBtn");





if(music && musicBtn){



    music.volume = 0.5;



    // Try autoplay

    window.addEventListener("load",()=>{


        music.play()

        .then(()=>{


            musicBtn.innerHTML="🔊";


        })


        .catch(()=>{


            console.log(
            "Autoplay blocked. Waiting for user interaction."
            );


        });



    });







    // First user interaction starts music

    document.addEventListener("click",function(){


        if(music.paused){


            music.play();


            musicBtn.innerHTML="🔊";


        }


    },
    {
        once:true
    });







    // Music toggle button

    musicBtn.onclick=function(event){



        event.stopPropagation();




        if(music.paused){


            music.play();


            musicBtn.innerHTML="🔊";


        }

        else{


            music.pause();


            musicBtn.innerHTML="🎵";


        }



    };



}








// ===============================
// PAGE LOAD MESSAGE
// ===============================


window.addEventListener("load",()=>{


    console.log(
    "❤️ Happy New Year 2027 Website Loaded ❤️"
    );


});