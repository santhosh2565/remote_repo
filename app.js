console.log("Page is Running check")

function add(a, b) {
    return a + b
}

const res = add(5, 8)
console.log("Result = ", res)

const sampleArray = ["Dog", "Cat", "Cow", "Goat"]
sampleArray.forEach(animal => {
    console.log("I have ", animal)
});

const fruits = ["Banana", "Orange", "Apple", "Mango"]
console.log(fruits)
fruits.sort()
console.log(fruits)