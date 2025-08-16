gsap.registerPlugin(ScrollTrigger);

function page1Animation() {
  let tl = gsap.timeline();
  tl.from("nav h1, .part2 h4, .part2 button", {
    y: -80,
    duration: 0.6,
    delay: 0.2,
    stagger: 0.1,
  });
  tl.from(".center-part1 h1", {
    x: -400,
    duration: 0.4,
    opacity: 0,
  });
  tl.from(".center-part1 p", {
    x: -200,
    opacity: 0,
    duration: 0.2,
  });
  tl.from(".center-part1 button", {
    opacity: 0,
    duration: 0.2,
    scale: 0,
  });
  tl.from(".center-part2 img",{
    x:300,
    opacity:0
  })


  tl.from(".section1btm img", {
    y: 30,
    opacity: 0,
    stagger: 0.1,
  });
}

function page2Animation() {
  let tl2 = gsap.timeline({
    scrollTrigger: {
      // markers: true,
      start: "top 60%",
      end: "top 0%",
      scroller: "body",
      trigger: ".section2",
      scrub: 2,
    },
  });
  tl2.from(
    ".services",
    {
      opacity: 0,
      y: -10,
    },
    "anim1"
  );
  tl2.from(
    ".elem.line1.left",
    {
      x: -300,
      opacity: 0,
    },
    "anim1"
  );
  tl2.from(
    ".elem.line1.right",
    {
      x: 300,
      opacity: 0,
    },
    "anim1"
  );
  // anim1 deny sy dono aik saath chlien gy
  tl2.from(
    ".elem.line2.left",
    {
      x: -300,
      opacity: 0,
    },
    "anim2"
  );
  tl2.from(
    ".elem.line2.right",
    {
      x: 300,
      opacity: 0,
    },
    "anim2"
  );
}

function page3Animation(){
  let tl3 = gsap.timeline({
    scrollTrigger:{
        scroller:"body", 
        trigger: ".section3",
        start: "top 50%",
        end: "top 0%",
        scrub:2
    }
})
tl3.from(".things",{
    x:-100,
    opacity: 0
})
tl3.from(".things-left h3", {
    x:-100,
    opacity:0,
})
tl3.from(".things-left p", {
    x:100,
    opacity:0,
})
tl3.from(".things-left button", {
    y:100,
    opacity:0,
    scale:0
})
tl3.from(".things-right img", {
    scale:0,
    opacity:0,
})
tl3.from(".case-study .top", {
    opacity:0,
    x:-100
})
tl3.from(".case-study .btm",{
    opacity:0,
    scale:0,
    duration: 0.8
})
tl3.from(".case-study .btm .elem", {
  opacity:0,
  y:20,
  stagger:0.15
})
}
page1Animation();
page2Animation();
page3Animation()
