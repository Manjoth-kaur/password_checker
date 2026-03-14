function checkPassword(){
    let password = document.getElementById("passwordInput").value;
    let output = document.getElementById("strengthOutput");
    let suggestionsList = document.getElementById("suggestions");
    suggestionsList.innerHTML = "";

    let strength = 0;
    let suggestions = [];

    // Regex checks
    if(password.length >= 8) strength++;
    else suggestions.push("Use at least 8 characters");

    if(/[A-Z]/.test(password)) strength++;
    else suggestions.push("Add uppercase letters");

    if(/[a-z]/.test(password)) strength++;
    else suggestions.push("Add lowercase letters");

    if(/[0-9]/.test(password)) strength++;
    else suggestions.push("Add numbers");

    if(/[\W_]/.test(password)) strength++;
    else suggestions.push("Add special characters (!@#$...)");

    // Strength output
    if(strength <= 2){
        output.innerText = "Weak Password";
        output.style.color = "red";
    } else if(strength === 3 || strength === 4){
        output.innerText = "Medium Password";
        output.style.color = "orange";
    } else if(strength === 5){
        output.innerText = "Strong Password";
        output.style.color = "green";
    }

    // Display suggestions
    suggestions.forEach(s=>{
        let li=document.createElement("li");
        li.innerText=s;
        suggestionsList.appendChild(li);
    });
}