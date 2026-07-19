


const sections = document.querySelectorAll(".sekce");

const callback = (entries,observer)=>{
    entries.forEach((entry)=>{
        if(entry.isIntersecting){
            entry.target.classList.add("animation");
            observer.unobserve(entry.target);
        }
    })
};

const observer = new IntersectionObserver(callback);

sections.forEach((sekce)=>{
    observer.observe(sekce)
});