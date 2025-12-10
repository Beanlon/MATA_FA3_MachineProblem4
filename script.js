function check() {
    let input = document.getElementById("textfield1").value;

    if (input.includes("@") && input.includes(".com")) {
        document.getElementById("txtresult").innerHTML = "Valid email address";
    } 
    else {
        document.getElementById("txtresult").innerHTML = "Invalid email address";
    }
}