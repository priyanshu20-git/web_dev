


const btn =document.getElementById("genPass")
const newPass =document.getElementById("newPass")
const slider = document.getElementById("range")
const rangeVal = document.getElementById("rangeVal")
const uppercase = document.getElementById("capLet");
const lowercase = document.getElementById("smalLet");
const numbers = document.getElementById("number");
const symbols = document.getElementById("symbol");
const copyBtn = document.getElementById("copyBtn")

slider.addEventListener('input' , () =>{
    rangeVal.innerText =slider.value
})


// Here we used this to increase and decrease the value on screen with the movement of slider but 
// what if we are asked to do this wtithout using slider,value

// slider.addEventListener('input' , (e) =>{
//     rangeVal.innerText =e.target.value
// })

btn.addEventListener('click', ()=>{

   let capitalLetter= 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
   let smallLetter= 'abcdefghijklmnoprstuvwxyz'
   let numberStr= '0123456789'
   let symbolStr = "!@#$%^&*()_+{}|:<>?-=[]\\";


   let finalStr=''
   let latestStr=''

   if(uppercase.checked){
    finalStr+=capitalLetter
   }
   if(lowercase.checked){
    finalStr+=smallLetter
   }
   if(number.checked){
    finalStr+=numberStr
   }
   if(symbol.checked){
    finalStr+=symbolStr
   }

   for(let i=0;i<slider.value;i++){
    latestStr += finalStr[ Math.floor(Math.random()*finalStr.length)]
    
   }

   if(!uppercase.checked&&!lowercase.checked&&!number.checked&&!symbol.checked){
    newPass.innerText ="Please select a valid combination"
   }
   else{
      newPass.innerText =latestStr
   }
})

copyBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(newPass.innerText);
});