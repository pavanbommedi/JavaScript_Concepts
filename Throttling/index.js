let actualClicked = 0;
function throttle(func,delay){

  let isThrottled = false
  return function(...args){
    if(isThrottled) return

    isThrottled = true
    setTimeout(()=>{
      func.apply(this,args)
      isThrottled=false
    },delay)

  }
}


const throttler = throttle((query)=>{
  console.log("exceute event "+query)
},1000)

const input = document.getElementById("button")
input.addEventListener('click',(e)=>{
    actualClicked++
  console.log("Actual clicked "+actualClicked)
  throttler(e.target.value)
})