//example of using rest opertor in a function

function sum(...numbers){
   return numbers.reduce((total,num)=>total+num,0);
}

console.log(sum(1,2,3));
console.log(sum(5,10,15,20));

//example of using rest operator in array destructuring

const[first,...rest]=[10,20,30,40];
console.log(first);
console.log(rest);