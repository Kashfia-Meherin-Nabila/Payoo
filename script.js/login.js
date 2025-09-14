document.getElementById("log-in").addEventListener("click", function(){
    event.preventDefault();
    const accountNumber =document.getElementById("account").value;
    console.log(accountNumber)
    const pin =document.getElementById("pin").value;
    const convertedPin = parseInt (pin);
    
    if(accountNumber.length===3) {
        if(convertedPin===1234){
        window.location.href="./main.html"
        }
        else{
            alert("pin is incorrect")
        }
    }
    else{
        alert("enter valid number")
    }
    
})