
// Use of iteration to solve the fibonacci challenge
function fibonacciIterator(num){
    let arr = [0,1]

    let prev = 0
    let curr = 1
    let next;

let count = 2;

    while(count < num){
        next = prev + curr;
        arr.push(next)
        prev = curr;
        curr = next;

        count++

        
    }

    return [next, arr];



}

// Use of recursion to solve the fibonacci challenge
function fibonacciRecursion(num){

//base case
if (num<0) return;

if(num == 0 || num == 1)return num;


//recursive case

return fibonacciRecursion(num-1) + fibonacciRecursion(num-2)
}


function fibonacciRecursionArray(num){

    let arr = []

    for(let i = 0; i < num; i++){
        arr.push(fibonacciRecursion(i));
    }


    return arr;

}


let result = fibonacciIterator(8);
let result2 = fibonacciRecursionArray(8);
console.log(result);
console.log(result2);
