// 11
function getvalue(id){
    const input = document.getElementById(id);
    const value = input.value;
    return value;
        console.log(value);
}
// 222
function getamount(){
    const amountinput = document.getElementById('currentBalance');
    const amout=amountinput.innerText;
    console.log(amout);
    return Number(amout);}

// 333
function setmoney(value){
  const amountinput = document.getElementById('currentBalance');
  amountinput.innerText=value;

}
// ////444444///
function showOnly(id){
    const addmoney = document.getElementById('Amoneydd');
    const cashout = document.getElementById('Cash');

    addmoney.classList.add('hidden');
    cashout.classList.add('hidden');

    const show = document.getElementById(id);
    show.classList.remove('hidden');
}