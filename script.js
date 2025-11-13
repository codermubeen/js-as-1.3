






// 1





var age = "12 years old";

alert("I am " + age);











// 2





let visits = localStorage.getItem("visitCount");

if (visits === null) {
visits = 1;
} else {
visits = Number(visits) + 1;
}
localStorage.setItem("visitCount", visits);
alert("You have visited this site " + visits + " times.");

















// 3








var birthYear = 1990;

document.getElementById("birthYear").innerHTML = "My birth year is " + birthYear + "<br>" + "Data type of my declared variable is ";








// 4



var visitorName = "John Doe";
var productTitle = "T-shirt";
var quantity = 5;



document.getElementById("customer").innerHTML = visitorName + " ordered " + quantity + " " + productTitle + "(s) on XYZ Clothing store.";








