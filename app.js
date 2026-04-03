const searchBar=document.querySelector(".search");
searchBar.addEventListener("click",()=>{
    let inputbox=document.createElement("input");
    inputbox.placeholder="Search Here ..";
    inputbox.classList.add("SerchBarinput");    
})

const nextButton = document.querySelector(".next");
const prevButton = document.querySelector(".prev");
const AllReview = document.querySelectorAll(".review");
let Index = 0;
const slide = () => {
    AllReview.forEach((currentReview, i) => {
        currentReview.style.transform = `translateX(${(i-Index) * 35}rem)`;
        currentReview.style.transition = '0.3s ease';
    });

};

// Initialize the slider positions
slide();
nextButton.addEventListener("click", () => {
    if (Index < AllReview.length - 1) {
        Index++;
        slide();
    }
});
prevButton.addEventListener("click", () => {
    if (Index > 0) {
        Index--;
        slide();
    }
});
