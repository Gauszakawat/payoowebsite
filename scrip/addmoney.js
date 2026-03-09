document.getElementById('AddmoneyBtn').addEventListener('click',function(){
console.log('buttopn clicked');

const bank = getvalue('AddmoneyBank');
// console.log(bank);
if(bank === 'Select Bank'){alert('pls Select Bank'); return;}
// 2
const acno = getvalue('Addmoneyacountnumber');
// console.log(acno);
// 3 get amount
const inoutmoney = getvalue("Addmoneyamount");
const newmoney = getamount() + Number(inoutmoney);
// 4
const pinnumber = getvalue("Addmoneypinnumber");
if(pinnumber === '1234'){
    alert(`add money success ${bank} at ${new Date()} `);
    setmoney(newmoney);

}
else{alert('Invalid PIn');return;}


})