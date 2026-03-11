Dynamic this Binding

In normal functions, the value of this is determined at runtime based on how the function is called, not where it is written.

So this is dynamic.

Example
const person = {
  name: "Pavan",
  greet: function () {
    console.log(this.name);
  }
};

person.greet();

Output

Pavan

Here:

this → person object

because the function is called using:

person.greet()
Another Example
function show() {
  console.log(this);
}

show();

In browser:

this → window

In strict mode:

this → undefined
Important Rule

For normal functions, this depends on:

Who calls the function

Example:

const obj1 = {
  name: "A",
  show: function () {
    console.log(this.name);
  }
};

const obj2 = {
  name: "B"
};

obj2.show = obj1.show;

obj2.show();

Output

B

Because:

this → obj2
Lexical this Binding

Arrow functions do not have their own this.

They inherit this from the surrounding (lexical) scope.

This is called lexical binding.

Example
const person = {
  name: "Pavan",
  greet: function () {
    const arrow = () => {
      console.log(this.name);
    };

    arrow();
  }
};

person.greet();

Output

Pavan

Here:

arrow function this → taken from greet()

Important Difference
Dynamic this
function test(){
 console.log(this);
}

this depends on how the function is called.

Lexical this
const test = () => {
 console.log(this);
}

this depends on where the function is written.

const obj = {
  name: "JS",
  normal: function () {
    console.log(this.name);
  },
  arrow: () => {
    console.log(this.name);
  }
};

obj.normal();
obj.arrow();

Output

JS
undefined

Why?

normal() → this = obj
arrow() → this = global scope

Because arrow functions inherit this from outer scope.