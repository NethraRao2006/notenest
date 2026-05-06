let register=document.querySelector(".register")
let login=document.querySelector(".login")
let signup=document.querySelector(".signup")
let email=document.querySelector(".email")
let password=document.querySelector(".password")
let button1=document.querySelector(".button1")
let button2=document.querySelector(".button2")
let h4=document.querySelector(".h4")



login.addEventListener("click",()=>{
   button1.classList.remove("hide1");
   button2.classList.add("hide");
   password.classList.add("hide");
   h4.innerText="Not a member? Sign up now";
});

signup.addEventListener("click",()=>{
    button2.classList.remove("hide");
    password.classList.remove("hide");
    button1.classList.add("hide1");
    h4.innerText="";
 });

 button1.addEventListener("click",function(event){
   event.preventDefault();
   let email=document.querySelector(".email").value;
 
   let password=document.querySelector(".password1").value;
   let emailpattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
   let username=email.split("@")[0];
 

   if (email==="" || password==="")
   {
   
      alert("please enter both email and password");
   }
   else if(!emailpattern.test(email))
   {
      alert("Please enter a valid email address!!!");
   }
 else {
   alert(`Login succesful!!! WELCOME,${username}!!`);
   window.location.href="H2.html"
 }
  localStorage.setItem("userEmail",username);
 });
 button2.addEventListener("click",function(event){
   event.preventDefault();
   let email=document.querySelector(".email").value;
   let password1=document.querySelector(".password1").value;
   let password=document.querySelector(".password").value;
   let emailpattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
   let username=email.split("@")[0];

   if (email==="" || password1==="")
   {
   
      alert("please enter both email and password");
   }
   else if(!emailpattern.test(email))
   {
      alert("Please enter a valid email address!!!");
   }
   else if(password1!==password){
      alert("Passwords do not match. Please try again!")
    }
 else {
   alert(`Sign up succesful!!! WELCOME,${username}`);
   window.location.href="H2.html"
 }
  localStorage.setItem("userEmail",username);
 });
 




 
