
const sections = document.querySelectorAll(".menu-section");
const categories = document.querySelectorAll(".category");


// Click on category -> smooth scroll

categories.forEach(category => {

    category.addEventListener("click", function(e){

        e.preventDefault();

        const target = document.getElementById(
            this.dataset.section
        );

        target.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

});




// Change active category while scrolling

const observer = new IntersectionObserver((entries)=>{


    entries.forEach(entry=>{


        if(entry.isIntersecting){


            const id = entry.target.getAttribute("id");


            categories.forEach(category=>{


                category.classList.remove("active");


                if(category.dataset.section === id){

                    category.classList.add("active");

                }


            });


        }


    });


},
{

    rootMargin: "-35% 0px -50% 0px",

    threshold: 0

});





sections.forEach(section=>{

    observer.observe(section);

});
