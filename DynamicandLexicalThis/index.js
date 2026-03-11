const obj1 = {
  name: "A",
  show: function () {
    console.log(this.name);
  },
  greet : function (){
     const fn = ()=>{
    console.log(this.name);
  }
  fn();
  }
}

const obj2 = {
  name: "B"
};

obj2.show = obj1.show;

obj2.show();

obj1.greet();