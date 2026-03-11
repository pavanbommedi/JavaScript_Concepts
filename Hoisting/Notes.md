Memory Creation Phase (Hoisting Phase)

Before execution, JS scans the code and allocates memory.

Variables & functions in memory
Identifier	Hoisted Value
a	undefined
b	TDZ (Temporal Dead Zone)
x	Entire function stored
y	undefined
z	undefined

Internal memory representation:

a = undefined
b = <TDZ>
x = function(){ console.log("JS function") }
y = undefined
z = undefined

Execution Phase (Line by Line)
Line 1
console.log(a)

a exists (hoisted with undefined)

Output

undefined
Line 2
console.log(b)

b is declared using let but not initialized yet.
It is inside the Temporal Dead Zone (TDZ).

Result:

ReferenceError: Cannot access 'b' before initialization

Execution stops here.

Remaining Code (Never Runs)

Because of the error above, these lines will not execute:

x()
y()
z()

If b Was var

If it were:

var b = 2;

Then execution would continue.

Outputs would be:

undefined
undefined
JS function
TypeError: y is not a function

Explanation:

x() works → function declaration is fully hoisted

y() fails → var y is hoisted but value is undefined

z() would also fail for the same reason

Important Hoisting Rules

Function Declaration

Fully hoisted.

x()
function x(){}

Works.

Function Expression
y()
var y = function(){}

TypeError: y is not a function

Because only the variable is hoisted.

Arrow Function
z()
var z = ()=>{}

 Same reason.

var

Hoisted with value:

undefined
let / const

Hoisted but placed in TDZ until initialization line.

Accessing before initialization → ReferenceError

Final Output of Code
undefined
ReferenceError: Cannot access 'b' before initialization

Execution stops.


Order of hoisting priority:

1. Function declarations
2. var variables (undefined)
3. let/const (TDZ)