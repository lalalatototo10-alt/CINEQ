function goDetail(){

  document
    .querySelector("#detail")
    .scrollIntoView({
      behavior:"smooth"
    });

}

function bookNow(){

  window.open(
    "https://www.cineq.co.kr",
    "_blank"
  );

}

function goHomepage(){

  window.open(
    "https://www.cineq.co.kr",
    "_blank"
  );

}

const observer =
new IntersectionObserver(entries=>{

  entries.forEach(entry=>{

    if(entry.isIntersecting){

      entry.target.classList.add("show");

    }

  });

});

document
.querySelectorAll(".fade")
.forEach(el=>observer.observe(el));