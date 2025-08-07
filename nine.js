let sum=(a,b)=>{
    return a+b
}
let multi=(a,b)=>{
    return a*b;
}
let calc=(a,b,callback)=>{
    return callback(a,b)
}
let r1=calc(10,20,sum)
console.log(r1)
let r2=calc(30,40,multi)
console.log(r2)

let add=(e,f)=>{
    return e+f
}
let sub=(x,y)=>{
    return x-y;
}
let =(e,f,callback)=>{
    return callback(e,f)
}
let s1=calc(20,30,add)
console.log(s1)
let s2=calc(60,70,sub)
console.log(s2)