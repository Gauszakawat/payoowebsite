
// document.getElementById('Cashout-btn').addEventListener('click',function(){

//   // 1111111
// const AgentNumInput = document.getElementById('Agent-number');
// const AgentNumber = AgentNumInput.value;
// // console.log(AgentNumber);
// // 2222
// const inpuamountinput = document.getElementById('inpu-Amount');
// const inpuAmount = inpuamountinput.value;
// // console.log(inpuAmount);
// // 33
// const currentbalenceinput = document.getElementById('currentBalance')
// const currentamout = currentbalenceinput.innerText;

// // 44
// const newamount = Number(currentamout) - Number(inpuAmount);
// console.log(newamount);
// // 55
// if(newamount < 0){
//     alert("not your account");
//         return;
//     }




// // 666
// const cachoutpininput = document.getElementById('pinNumber');
// const passwo = cachoutpininput.value;
// console.log(passwo);

// if(passwo === '1234'){
//     alert('suceccfully done');
//     currentbalenceinput.innerText = newamount;

// }
// else{
//     alert('rong pin');
//     // return;
        
// }
// })










document.getElementById('Cashout-btn').addEventListener('click',function(){

const Agentnumberinput= document.getElementById('Agent-number');
const AgentNumber = Agentnumberinput.value;
console.log(AgentNumber);

// 2
const inpuAmountinput= document.getElementById('inpu-Amount');
const inputAmount = inpuAmountinput.value;
console.log(inputAmount);


// 33
const currentamountinput= document.getElementById('currentBalance');
const balnce= currentamountinput.innerText;
const newamount = Number(balnce) - Number(inputAmount);
console.log(newamount);
if(newamount < 0){
    alert('you have no money');
    return;
}

// 4
const pinNumberinput= document.getElementById('pinNumber');
const pin = pinNumberinput.value;
if( pin === '1234'){
    alert('cache out done')
    currentamountinput.innerText = newamount;

}
else{
    alert('cacheout not done')
    return;
}









})