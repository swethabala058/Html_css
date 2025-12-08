obj={
    name:"Swetha",
    age:19,
    city:"Coimbatore",
}
console.log(obj);
for(i in obj){
    console.log(i,obj[i]);
}
for(i of Object.entries(obj)){
    console.log(i);
}
for(i of Object.entries(obj)){
    console.log(i);
}
let b=20; //Block Scope
b=10;
const c=10; //Block scope

var p=20;//number
var q="hello"//string
var bool=true;//boolean
var r;//undefined
var s=null;//null

arr=[1,2,3,4,5];//array
console.log(arr)

var object={
    name:"Swetha",
    age:20
}
var m=10
var n=20
console.log(m+n);
console.log(m-n);
console.log(m*n);
console.log(m/n);
console.log(m%n);

//Relational Operators
var x=10;
var y=20;
console.log(x>y);
console.log(x<y);
console.log(x>=y);
console.log(x<=y);
console.log(x==y);
console.log(x!=y);
//asign
    a=10
    console.log(a)
    a+=2
    console.log(a)
    a-=2
    console.log(a)
    a*=2
    console.log(a)
    a/=2
    console.log(a)
    a%=2
    console.log(a)
    a=0
    while(a==5){
        a++;
        console.log(a);
    }
    
    do{
        console.log(a);
    }while(a==5);

    a=10;
    if(a%2==0){
        console.log("even");
    }else{
        console.log("odd");
    }
    var mark=85;
    if(mark>=90){
        console.log("A grade");
    }else if(mark>=80){
        console.log("B grade");
    }else if(mark>=70){
        console.log("C grade");
    }else{
        console.log("D grade");
    }
    var day=3;
    switch(day){
        case 1:
            console.log("Monday");
            break;
        case 2:
            console.log("Tuesday");
            break;
        case 3:
            console.log("Wednesday");
            break;
        case 4:
            console.log("Thursday");
            break;
        case 5:
            console.log("Friday");
            break;
        case 6:
            console.log("Saturday");
            break;
        case 7:
            console.log("Sunday");
            break;
        default:
            console.log("Invalid day");
         
    }

    const res=(a%2==0) ? console.log("even") : console.log("odd");
    //console.log(res);
    mark=98;
    const result= (mark>=90) ? "A grade" : (mark>=80) ? "B grade" : (mark>=70) ? "C grade" : "D grade";
    console.log(result);

    //function
    function add(){
        console.log(10+20)
    }
    add();
    function addparam(a,b){
        console.log(a+b);
    }
    addparam(10,20)
    //
    var add=(a,b)=>{
        console.log(a+b)
    }
    //spread operator

    const w=[10,20,30];
    const v=[...w,40,50,60];
    console.log(w);
    console.log(v);

    //const[name,age,marks]={
     //   name:"Swetha",
      //  age:20,
      //  marks:85
    //}
    //console.log(name);
    //console.log(age);
    //console.log(marks);

    for(i in arr){
        console.log(i);
    }
    //it returns the values
    for(i of arr){
        console.log(i);
    }
    arr.forEach((value,index)=>{
        console.log(value,index);
    })

    class person{
        name;
        age;
        constructor(name,age){
            this.name=name;
            this.age=age;
        }
        display(){
            console.log(this.name,this.age);
        } 
    }
    var p1=new person("Swetha",20);
    p1.display();
    
    //hoisting possible in var
    console.log(a);
    var a=10;
     //hoisting not possible in let and var
    /*console.log(a);
    let a=10;

    console.log(a);
    const a=10;*/

    add();
    function add(){
      console.log(10+20);
    }  
    
    var obj={
        name:"Swetha",
        age:19,
        city:"Coimbatore"
    }
    for(let i in obj){
        console.log(i,obj[i]);
    }

    //callback
    var demo=()=>{
        console.log("demo function");
    }
    var main=(callback)=>{
        console.log("main function");
        callback();
    }
    main(demo);
    //anonymous function as callback
    main(()=>{
        console.log("demo function");
    });

    var add=(a,b,callback)=>{
        var result=a+b;
        callback(result);
    }
    add(10,20,(res)=>{
        console.log(res);
    });

    console.log("hello");
    var memo=()=>{
        setTimeout(()=>{
            console.log("memo function");
        },2000);
    }
    memo();