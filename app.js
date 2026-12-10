const mailLink = document.querySelectorAll(".mail-link");
const githubLink = document.querySelectorAll(".github-link");
const instaLink = document.querySelectorAll(".instagram-link");
const projectLink = document.querySelectorAll(".project-link");
const aboutLink = document.querySelectorAll(".about-link");
const contactLink = document.querySelectorAll(".contact-link");

mailLink.forEach(function(e){
    e.addEventListener("click", function(){
       window.open("mailto:otavio.jourdant@mail.com");
    });
});
githubLink.forEach(function(e){
    e.addEventListener("click", function(){
       window.open("https://github.com/CodingSlayer284");
    });
});
instaLink.forEach(function(e){
    e.addEventListener("click", function(){
       window.open("https://instagram.com/otavio__kayak");
    });
});
projectLink.forEach(function(e){
    e.addEventListener("click", function(){
       window.location.href = "/projets";
    });
});
aboutLink.forEach(function(e){
    e.addEventListener("click", function(){
        window.location.href = "/a-propos";

    });
});
contactLink.forEach(function(e){
    e.addEventListener("click", function(){
        window.location.href = "/contact";

    });
});