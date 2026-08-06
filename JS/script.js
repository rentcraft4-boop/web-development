console.log("Its working");

function sum(array){
    let sum=0;
    for(let num in array){
        sum+=array[num];
    }
    return sum;
}

