// function navAnimation() {
//     var nav=document.querySelector("nav");

// nav.addEventListener("mouseenter",function  () { 
//     let tl = gsap.timeline();
//     tl.to("#nav-bottom",{
//         height:"21vh"


//     })
//     tl.to(".nav-part2 h5",{
//         display:"block"
//     })
//     tl.to(".nav-part2 h5 span",{
//         y:0,
        
//         stagger:{
//             amount:0.6
//         }

//     })

// }) 
// nav.addEventListener("mouseleave",function  () { 
//     let tl = gsap.timeline();
   
//     tl.to(".nav-part2 h5 span",{
//         y:25,
        
//         stagger:{
//             amount:0.2
//         },
//         duration: 0.4,
//         ease: "power2.in"

//     })

//     tl.to(".nav-part2 h5",{
//         display:"none",
//         duration:0.1
//     })
     
//     tl.to('#nav-bottom',{
//         height:0,
//         duration:0.2

       
//     })

// })

// }
function navAnimation() {
    var nav = document.querySelector("nav");

    nav.addEventListener("mouseenter", function () {
        let tl = gsap.timeline();

        // Expand the bottom nav
        tl.to("#nav-bottom", {
            height: "21vh",
            duration: 0.5,
            ease: "power2.out"
        });

        // Instantly show the h5 elements
        tl.set(".nav-part2 h5", {
            display: "block"
        });

        // Animate the spans into view
        tl.to(".nav-part2 h5 span", {
            y: 0,
            stagger: {
                amount: 0.6
            },
            duration: 0.5,
            ease: "power2.out"
        });
    });

    nav.addEventListener("mouseleave", function () {
        let tl = gsap.timeline();

        // Animate the spans out (optional, but gives a nice feel)
        tl.to(".nav-part2 h5 span", {
            y: 25,
            stagger: {
                amount: 0.2
            },
            duration: 0.4,
            ease: "power2.in"
        });

        // Instantly hide the h5s (immediate)
        tl.set(".nav-part2 h5", {
            display: "none"
        });

        // Collapse the nav height
        tl.to("#nav-bottom", {
            height: 0,
            duration: 0.3,
            ease: "power2.inOut"
        });
    });
}

var rightelem = document.querySelectorAll(".right-elem");


rightelem.forEach(function(){
    

})

navAnimation();