Global Variable
let actualClicked = 0;

This variable counts how many real button clicks happened.

Example output:

Actual clicked 1
Actual clicked 2
Actual clicked 3

Even if throttling blocks execution, this counter still increases.
------------------------------------------------
Throttle Function
function throttle(func,delay){

A higher-order function.

Parameters:

func → function we want to throttle

delay → minimum time between executions
---------------------------------------
Throttle State Variable
let isThrottled = false

This variable controls whether execution is allowed.

Meaning:

false → function allowed
true  → function blocked
---------------------------------------
Return the Wrapper Function
return function(...args){

The throttle function returns another function.

This returned function:

executes on every click

remembers isThrottled using closure

Closure memory:

isThrottled
func
delay
---------------------------------------
Block Execution If Throttled
if(isThrottled) return

If the function is already throttled:

exit immediately

No execution happens.

-----------------------------------------
Activate Throttling
isThrottled = true

Now the function becomes blocked for future calls.
---------------------------------------------------
Start Timer
setTimeout(()=>{

This timer represents the throttle window.

Example:

delay = 1000ms

Meaning:

function can run only once every 1 second
-------------------------------------------
 Execute Original Function
func.apply(this,args)

This calls the original function.

apply() ensures:

correct arguments
correct this context

Example execution:

execute event buttonValue
---------------------------------------------
Release Throttle
isThrottled=false

After the delay finishes:

function becomes available again

Now the next click can execute.
--------------------------------------------
 Create Throttled Function
const throttler = throttle((query)=>{
  console.log("exceute event "+query)
},1000)

This creates a throttled version of the function.

Important:

throttle() runs once
returned function stored in throttler
-------------------------------------------------
Get Button Element
const input = document.getElementById("button")

Selects the button from HTML.

Example:

<button id="button">Click</button>
---------------------------------------------------
Add Click Event
input.addEventListener('click',(e)=>{

Every button click triggers this event handler.
-----------------------------------------------
Increment Click Counter
actualClicked++
console.log("Actual clicked "+actualClicked)

This prints every real click.

Example:

Actual clicked 1
Actual clicked 2
Actual clicked 3
---------------------------------------
Call Throttled Function
throttler(e.target.value)

This runs the throttled wrapper function.

But execution depends on:

isThrottled

-----------------------------------------
 Example Execution Timeline

User clicks 5 times quickly

t = 0ms   click
t = 200ms click
t = 400ms click
t = 600ms click
t = 800ms click

Console:

Actual clicked 1
Actual clicked 2
Actual clicked 3
Actual clicked 4
Actual clicked 5

But throttle allows only one execution per second.

Output:

execute event ...

Only one time within that 1 second window.
--------------------------------
Flow Diagram

User Click
   ↓
Event Listener
   ↓
actualClicked++
   ↓
throttler()
   ↓
if(isThrottled) return
   ↓
execute function
   ↓
wait delay
   ↓
release throttle