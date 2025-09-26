// Create a function that takes two numbers as arguments and returns their sum.

// create a function that returns the string "burp" with the same amount of r's deteremnt by
// the input parameters of the function

/* function longBurp(num) {
    return "Bu" + "r".repeat(num) + "p";
}

console.log(longBurp(3));
console.log(longBurp(5));
console.log(longBurp(9)); */


function burp(num) {
    let message = "Bu"

    for (let i = 0; i < num; i++) {
        // add "r"s to the uotput string
        message += "r"
    }
    //
      console.log(message + "p")
}

burp(5)
burp(5)
burp(5)
