Debounce Function Definition
function debounce(func, delay)

A higher-order function (takes another function as input).

func → function we want to delay (API call).

delay → waiting time before executing.

Example here:

debounce(apiFunction, 2000)
-----------------------------------------------
Timer Variable

let timerId;

A variable to store the timeout ID returned by setTimeout().

Purpose:

It allows us to cancel the previous timer if a new event happens.

---------------------------------------------------
Log at Initialization

console.log("Starting the debounce "+timerId)

Since timerId is not assigned yet:

Output

Starting the debounce undefined

This runs only once when debounce is created.
-----------------------------------------------------------
Return Inner Function (Closure)

return function (...args) {

Debounce returns a new function.

This returned function:

will run every time the user types

has access to timerId because of closure

Closure memory:

timerId
func
delay

-----------------------------------------------------
Clear Previous Timer
clearTimeout(timerId)

Important step.

If the user types again before the delay:

previous timer is cancelled

This prevents multiple API calls.
-------------------------------------------
Log Clearing Timer

console.log("clear timer new time "+timerId)

Shows the previous timer ID being cleared.

Example:

clear timer new time 5
---------------------------------------------
Start New Timer
timerId = setTimeout(() => {

Creates a new timer.

Example internal behavior:

User types -> start 2s timer

But if the user types again:

previous timer cancelled
new timer started
----------------------------------------------
Execute Original Function
func.apply(this, args);

After the delay completes, the original function executes.

apply ensures:

correct "this"
correct arguments

Example:

func("hello")
----------------------------------------------
Close setTimeout
}, delay);

Delay = 2000ms.

Get Input Element
const input = document.getElementById("search");

This selects the input search field from the HTML page.

Example HTML:

<input id="search" />
------------------------------------------

Create Debounced Function
const debouncer = debounce((query) => {
  console.log("API Call:", query);
}, 2000);

Here we create a debounced version of the API function.

Now:

debouncer() = delayed function

The API call will run only after 2 seconds of inactivity.
------------------------------------------------------------
Add Event Listener
input.addEventListener("keyup", (e) => {

Every time a key is released in the input box:

keyup event triggers
------------------------------------------------
Call Debouncer
debouncer(e.target.value);

Pass the current input text.

Example:

User types "j"
User types "ja"
User types "jav"
User types "java"

Each key press:

clears previous timer
starts new timer
----------------------------------------
Real Execution Timeline

User types "java" quickly

t=0ms  -> j
t=200ms -> ja
t=350ms -> jav
t=500ms -> java

Timers:

j   -> timer started
ja  -> previous timer cleared
jav -> previous timer cleared
java -> previous timer cleared

Now user stops typing.

After 2 seconds

API Call: java

Only one API call happens.
----------------------------------------
Why Debounce is Used

Without debounce:

User typing "javascript"
→ 10 API calls

With debounce:

User typing "javascript"
→ 1 API call

-------------------------------------

Visual Flow
User Typing
     ↓
keyup event
     ↓
debouncer()
     ↓
clearTimeout(previousTimer)
     ↓
setTimeout(newTimer)
     ↓
user stops typing
     ↓
2 seconds later
     ↓
API Call executes