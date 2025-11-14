document.addEventListener("btn").addEventListener("click", function() {
    let inUserReady = confirm("Are You Ready?");
    console.log(isUserReady);
    if (isUserReady){
        alert("User ready!");
        document.getElementById("given").style.display = "black"
    } 
    else {
        document.getElementById("given").style.display = "name"}
});
