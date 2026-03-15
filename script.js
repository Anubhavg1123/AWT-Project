function registerUser(event){

event.preventDefault();

let name=document.getElementById("name").value;
let email=document.getElementById("email").value;
let password=document.getElementById("password").value;
let role=document.getElementById("role").value;

fetch("http://localhost:3000/register",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
name:name,
email:email,
password:password,
role:role
})

})

.then(res=>res.json())

.then(data=>{
alert(data.message);
});

}



function login(){

let email=document.getElementById("email").value;
let password=document.getElementById("password").value;

fetch("http://localhost:3000/login",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
email:email,
password:password
})

})

.then(res=>res.json())
.then(data=>{

if(data.message==="Login Successful"){

let role=data.user.role;

if(role==="employee"){
window.location="dashboard.html";
}

else if(role==="assistant"){
window.location="assistant_dashboard.html";
}

else{
window.location="manager_dashboard.html";
}

}

else{
alert("Invalid Login");
}

});

}