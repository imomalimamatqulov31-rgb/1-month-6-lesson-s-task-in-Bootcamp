// const { log } = require("console")

// var cars = ["Jentra", "Malibu", "Cobalt", "Matiz", "Spark"]

// console.log(cars.concat(["Onix"]));
// console.log(cars);
// var conCatArr = cars.concat(["Onix"])
// console.log(cars, conCatArr);

// console.log(cars.indexOf("Jentra"))//birinchi ko'rganini oladi

// console.log(cars.lastIndexOf("Malibu"))// oxirgi ko'rganini oladi

// console.log(cars.includes("Cobalt")) //true

// console.log(cars.slice(0, -2)) //[ 'Jentra', 'Malibu', 'Cobalt' ]

// var str = "Hello World"

// console.log(str.split(" ")) //[ 'Hello', 'World' ]
// console.log(str.split("")) //[
//   'H', 'e', 'l', 'l',
//   'o', ' ', 'W', 'o',
//   'r', 'l', 'd'
// ]

// console.log(cars.join(" "))//Jentra Malibu Cobalt Matiz Spark
// console.log(cars.join(" , " ))

// cars.push("Onix")
// // console.log(cars)
// cars.pop()
// console.log(cars)

// cars.unshift("Onix")
// console.log(cars)

// cars.shift()
// console.log(cars)

// var nestedArr = [1, 2, 3, 4, 5,  [6, [7] ] ]
// console.log(nestedArr[1])

// console.log(nestedArr.flat(Infinity))
// console.log(nestedArr)



// for(var i = 10; i<=1; i--){

//     console.log(i)
// }


// for(var i = 1; i<=20; i++){
//     if(i == 5) continue
//     console.log(i)
// }

// for(var i = 1; i <= 5; i++){
//     for(var si = 1; i<=5; si++){
//         console.log(i, si)
//     }
// }

var elForm = document.querySelector(".js-form")
var elCarList = document.querySelector(".js-car-list")
var elCarInp = elForm.querySelector(".js-car-inp")
var cars = ["Jentra", "Malibu", "Cobalt", "Matiz", "Spark", "Matiz"]


elForm.addEventListener("submit", function(evt){
    evt.preventDefault()
    var inpValue = elCarInp.value

 for(var i = 0; i<cars.length; i++){
    if(cars[i].toLocaleLowerCase() == inpValue.toLocaleLowerCase() ){
         elCarList.innerHTML = `<li>${cars[i]}</li>`
         return
    }else if(inpValue == "") {
         elCarList.innerHTML += `<li>${cars[i]}</li>`
    }  
}  
})




