document.getElementById('log-btn').addEventListener('click',function(){
    const inputNumber=document.getElementById('inpu-number');
    const mobail = inputNumber.value;

    const inpuPin =document.getElementById('input-pin');
    const password = inpuPin.value;
    if(mobail=== "01311141989" && password=== '1234'){
        alert("login Done");
        // window.location.replace("home.html")
        window.location.assign("home.html");
    }
    else{
        alert("login failed");
        return;
    }

})