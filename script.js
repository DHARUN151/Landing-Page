// Scroll to Subscribe Section

function scrollToForm(){

    document.getElementById("subscribe").scrollIntoView({
        behavior:"smooth"
    });

}

// Form Submission

document.getElementById("subscribeForm").addEventListener("submit",function(event){

    event.preventDefault();

    let name=document.getElementById("name").value;
    let email=document.getElementById("email").value;

    document.getElementById("message").innerHTML=
        "🎉 Thank you <b>"+name+"</b>! You have successfully subscribed with <b>"+email+"</b>.";

    document.getElementById("subscribeForm").reset();

});