function check() {
    let input = document.getElementById("textfield1").value;

    if (input.includes("@") && input.includes(".com")) {
        document.getElementById("txtresult").innerHTML = "Valid";
    } 
    else {
        document.getElementById("txtresult").innerHTML = "Invalid";
    }
}
