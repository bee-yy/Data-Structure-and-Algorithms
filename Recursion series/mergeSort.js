function mergeSort(arr){
//base case 
if (arr.length <= 1) return arr


//recursive case
let mid = Math.floor(arr.length/2);

let leftHalf = arr.slice(0, mid)
let rightHalf = arr.slice(mid)

// console.log(leftHalf, rightHalf)

//breaks array to the smallest bits before merge
let sortedLeft = mergeSort(leftHalf);
let sortedRight = mergeSort(rightHalf);


//merge
return merge(sortedLeft, sortedRight);
}


function merge(left, right){
let result = []
let i = 0;
let j = 0;


while( i < left.length && j < right.length){
    if(left[i] < right[j]){
        result.push(left[i])
        i++;
    }
    else{
        result.push(right[j])
        j++;

    }  
}
 //fill the result array with elements from the either of the 2 array that has values left in it
    result.push(...left.slice(i));
    result.push(...right.slice(j));

    return result
}

let sortedArray = mergeSort([3,1,2,0])
console.log(sortedArray);