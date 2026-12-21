function check(num) {
    if (num % 2 == 0) {
        return "Even";
    } else {
        return "Odd";
    }
}

console.log(check(5));



function reverse(str) {
    return str.split("").reverse().join("");
}

console.log(reverse("hello"));