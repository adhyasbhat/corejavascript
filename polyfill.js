let name = {
    firstName: "Adhya",
    lastName: "Bhat"
}

let printFullName = function (city, state) {
    console.log(this.firstName + " " + this.lastName,'is from', city + "," + state);
}
Function.prototype.mybind = function (...args) {
    let obj = this;
    params = args.slice(1); // removes name and send rest
    return function ()
{
    obj.apply(args[0],[...params]);
}}
let printName = printFullName.mybind(name,"Bangalore","Karnataka");
printName();
Function.prototype.mybind2 = function (...args) {
    let obj = this;
    params = args.slice(1); // removes name and send rest
    return function (...args2)
{
    obj.apply(args[0],[...params,...args2]);
}}

let printName2 = printFullName.mybind2(name,"Hydrabad");

printName2("Telangana");