function signalChecker(){
    let color = document.getElementById("signalInput").value.toLowerCase();


     document.getElementById("circle1").style.backgroundColor = "rgba(239, 68, 68, 0.5)";
    document.getElementById("circle2").style.backgroundColor = "rgba(245, 158, 11, 0.5)";
    document.getElementById("circle3").style.backgroundColor = "rgba(16, 185, 129, 0.5)";


    if (color === "red"){
        document.getElementById("message").innerHTML = "Must Stop";
        document.getElementById("circle1").style.backgroundColor = "red";
    } else if (color === "yellow"){
        document.getElementById("message").innerHTML = "Ready To Move";
         document.getElementById("circle2").style.backgroundColor = "yellow";
    } else if (color === "green"){
        document.getElementById("message").innerHTML = "Move Now";
         document.getElementById("circle3").style.backgroundColor = "green";
    }else {
         document.getElementById("message").innerHTML = "Invalid Input. Please select red, yellow or green";
    }
}