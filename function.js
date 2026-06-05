// function greeting(name){
//    console.log('good morning '+name)
// }
// function addtwonumber (a,b){
// console.log(a+b)
// }
// addtwonumber(5,9)
// addtwonumber(4,2)
// function substracttwonumber(a,c){
//    console.log(a-c)
// }

// substract wonumber(12,4)
//    function multiplethreenumber(a,b,c){
//       console.log(a*b*c)
//    }
//    multiplethreenumber(5,2,3)
//    const dividetwonumber=(a,b)=>{console.log(a/b)
      
//    }
//    dividetwonumber(3,6)
// function addition (a,b){
//    return a+b
// }

// function age (dob){
//    return 2026 - dob
// }
// function si(p,r,t){
//    return p*r*t/100
// }
// console.log(si((1000,5,10)))



let age = function (dob){
let date = new Date()
let year = date.getFullYear()
return year-dob
}
console.log(age(1990))
console.log(new Date())