document.getElementById("login").onclick = function (){
    window.location.href = 'form.html';
}


const checkbox = document.getElementById("check");
checkbox.addEventListener("click", function () {
    setTimeout(function() {
        checkbox.checked = false;
    }, 4000);
});



function alter(){
    alert('Message Send Sucessfully!!');
}



// Your existing JS code

function toggleForm() {
    var form = document.getElementById("talkForm");
    if(form.style.display = (form.style.display === "none" || form.style.display === "")){
        form.style.display = "block";
    }else{
        form.style.display = "none"
    }
}

function login() {
    alert("Message Sent");
}




$('.carousel').owlCarousel({
    margin: 20,
    loop: true,
    autoplay: true,
    autoplayTimeOut: 2000,
    autoplayHoverPause: true,
    responsive: {
        0: {
            items: 1,
            nav: false
        },
        600: {
            items: 2,
            nav: false
        },
        1000: {
            items: 3,
            nav: false
        }
    }
});