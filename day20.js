//call apply and bind in JS
//call invokes the func and allow to pass arg one by one
var p1={ firstname:"Aman", lastname:"Sinha"}
function tes(greeting,year)
{
    console.log(greeting+" "+ this.firstname+" "+this.lastname+" "+year);
}
tes.call(p1,"Hello",2021)
//Apply invokes

let obj={
    name:"Aman",
    age: 22,
    email: "aman2516@gmail.com"
}
function f(greet,gender)
{
    console.log(greet+" "+this.name+""+this.age+" "+"years old"+" "+ this.email+" "+gender);
    
}
f.apply(obj,["Hey","Male",2025])

//Bind return new function allowing to pass in a this array and any no. of arg
var p2={ firstname:"Aman", lastname:"Sinha"}
function test(greeting,year)
{
    console.log(greeting+" "+ this.firstname+" "+this.lastname+" "+year);
}
var user=test.bind(p2)
user("Hello",2021)

async function t()
{
    let myPromise=new Promise(function(resolve,reject)
    {
        resolve("Hello World");
    })
    const res=await myPromise;
    return res
}
var tr=t();
console.log(tr);
