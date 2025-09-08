/*Practice exercise 3.5
1. Create an object named people that contains an empty array that is
called friends .
2. Create three variables, each containing an object, that contain one of
your friend's first names, last names, and an ID value.
3. Add the three friends to the friend array.
4. Output it to the console. */
var people = {
    friends: [

    ]
}
let variable1 ={
    firstName: "Onyeke",
    lastName: "Izuchukwu",
    id: 25
}
let variable2 ={
    firstName: "Odo",
    lastName: "James",
    id: 20
}
let variable3 ={
    firstName: "Ugwu",
    lastName: "Emeka",
    id: 29
}
people.friends.push(variable1,variable2,variable3)
console.log("Three variable names inserted: ", people);
