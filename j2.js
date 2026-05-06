let days=document.querySelectorAll(".day");
let ranges=document.querySelectorAll(".range1");
let energy=document.querySelectorAll(".e");
let moods=document.querySelectorAll(".mood");
let foods=document.querySelectorAll(".food2");
let stars=document.querySelectorAll(".star");
let stimes=document.querySelectorAll(".screen");
let resetbtn=document.querySelector(".reset");


days.forEach(day=>{
    day.addEventListener("click",function(){
        days.forEach(d=>{
            d.style.backgroundColor="";
            d.style.color="";
            d.style.height="25px"
            d.style.width=""
        });
       
    this.style.backgroundColor="black";
    this.style.color="white";
     this.style.height="45px";
     this.style.width="50px";
     this.style.borderStyle="ridge";
});
});

ranges.forEach(range=>{
    range.addEventListener("click",function(){
        ranges.forEach(r=>{
            r.style.backgroundColor="";
            r.style.color=""
            r.style.height="25px"
        });
       this.style.backgroundColor="rgb(0, 0, 0)";
       this.style.color="white";
       this.style.height="38px";
     
    });
});

energy.forEach(eg=>{
    eg.addEventListener("click",function(){
        energy.forEach(e=>{
            e.style.borderBottom="";
           e.style.height="60px";
        });
        this.style.borderBottom="5px solid black";
        this.style.height="100px"
    });
});

moods.forEach(mood=>{
    mood.addEventListener("click",function(){
        moods.forEach(m1=>{
            m1.style.backgroundColor="";
            m1.style.color=""
            m1.style.height="25px";
        });
            this.style.backgroundColor="black";
            this.style.color="white";
            this.style.height="45px";
           
    });
});

foods.forEach(food=>{
    food.addEventListener("click",()=>{
        food.style.backgroundColor="black";
            food.style.color="white"; 
            
    });
});


stars.forEach((star,index)=>{
    star.addEventListener("click",function(){
        stars.forEach(s=>{
            s.classList.remove("active")});
        for (let i=0 ;i<=index;i++)
        {
            stars[i].classList.add("active");

        }
    
    });
});

stimes.forEach(screen=>{
    screen.addEventListener("click",function(){
        stimes.forEach(s=>{
            s.style.backgroundColor="";
            s.style.color="";
            s.style.height="25px";
        });
        this.style.backgroundColor="black";
        this.style.color="white";
        this.style.height="45px";
    });
});
 
resetbtn.addEventListener("click",()=>{
    resetbtn.style.backgroundColor="rgb(223, 44, 44)";
});


 
let colours1=document.querySelector(".colours1")
colours1.addEventListener("input",function(event){
  event.preventDefault();
  let body=document.querySelector(".page");
  let body1=document.querySelector(".page1");
  let selected=colours1.value;
  body.style.backgroundColor=selected;
  body1.style.backgroundColor=selected;
});


let colours2=document.querySelector(".colours2")
colours2.addEventListener("input",function(event){
    event.preventDefault();
    let b2=document.querySelector(".b2"); 
    let selected=colours2.value;
    b2.style.backgroundColor=selected;
  });

  let colours3=document.querySelector(".colours3")
  let labels=document.querySelectorAll(".label");
  labels.forEach(label=>{
    colours3.addEventListener("input",function(event){
        event.preventDefault();
        
        let selected=colours3.value;
        label.style.color=selected;
      });
  }) 

let reset=document.querySelector(".reset");
reset.addEventListener("click",function(event){
    event.preventDefault();
    location.reload();
}
)
let save1=document.querySelector(".save1");
save1.addEventListener("click",function(event){
    event.preventDefault();
    location.reload();
}
)
let userEmail=localStorage.getItem("userEmail");
if(userEmail){
   let name= document.querySelector(".name");
   name.innerText=userEmail;
}
