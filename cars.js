 let cars=[
];

let black_cars=[]
for(let i=0;i<=cars.length-1;i++){
    if(cars[i].color==="black"){
        black_cars.push(cars[i])
    }
}
console.log(black_cars.length)
console.log(black_cars)