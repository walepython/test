function palindrome(num){
    let reverse = parseInt(num.toString().split('').reverse().join(''))


    if(num === reverse){
        return true 
    } 
    else{
        return false
    }
}
// console.log(palindrome(1000))

arr = []

for(let i = 999; i >= 100;i--){
    for(let j = 999; j >= 100; i--){
        let prod = i * j
        if (palindrome(prod)){
           arr.push(prod)
        
        }
    }
   
}
console.log(Math.max(...arr))


let date = new Date()
let seconds = new Date().getSeconds()

console.log(date)
console.log(seconds)