function EmployeeNames(){}

EmployeeNames.prototype = {
    names: [],
    showNames: function() {
        return this.names;
    }
}

var e1 = new EmployeeNames();
e1.names.push("foo");
console.log(e1.showNames());

var e2 = new EmployeeNames();
e2.names.push("bar");
console.log(e2.showNames())