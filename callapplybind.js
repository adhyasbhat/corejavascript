let name = {
    firstName: "Adhya",
    lastName: "Bhat"
}
let printFullName = function (homeTown, state) {
    console.log(this.firstName + " " + this.lastName + " " + homeTown + " " + state);
}
printFullName.call(name, "Bangalore", "Karnataka"); // call method
printFullName.apply(name, ["Bangalore", "Karnataka"]);
let printMyName = printFullName.bind(name, "Bangalore", ); // bind method
console.log(printMyName);
printMyName("Karnataka");