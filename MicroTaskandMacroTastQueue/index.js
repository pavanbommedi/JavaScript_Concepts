console.log("hi")

setTimeout(
    ()=> console.log("Time out function")
, 0)

fetch("")
.then(data => console.log("fetch done"))

Promise.resolve()
.then(()=> console.log("promise done"))

console.log("End")