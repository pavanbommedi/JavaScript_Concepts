First: Synchronous Execution (Call Stack)

JavaScript runs synchronous code first.

console.log("hi")

console.log("End")

So the first outputs are:

hi
End

Asynchronous Tasks Registered
setTimeout
setTimeout(()=> console.log("Time out function"),0)

Goes to Web APIs

After delay → Callback Queue (Macrotask Queue)

fetch()
fetch("")
.then(data => console.log("fetch done"))

Network request handled by Web APIs

.then() callback goes to Microtask Queue

Promise.resolve()
Promise.resolve()
.then(()=> console.log("promise done"))

Directly goes to Microtask Queue

 Event Loop Priority

JavaScript processes queues in this order:

1️.Call Stack
2️.Microtask Queue (Promises)
3️.Macrotask Queue (setTimeout, setInterval)
4️.Microtask Queue Execution

Microtasks run before macrotasks.

Microtasks here:

Promise.resolve().then()
fetch().then()

But Promise.resolve finishes immediately, so it enters the queue first.

So order:

promise done
fetch done

Macrotask Queue

Now setTimeout runs.

Time out function

Final Output Order
hi
End
promise done
fetch done
Time out function

 Visual Flow (Event Loop)
Call Stack
---------
console.log("hi")
console.log("End")

↓

Microtask Queue
---------------
promise done
fetch done

↓

Macrotask Queue
---------------
Time out function