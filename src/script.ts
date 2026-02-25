//let a:number=20;;
// let a;//any
// a="test";

//add(int x, int y);

// function add(x:any,y:any):number
// {
//     let result=x+y;
//     console.log(result);
//     return result;


// }
// let x=add(3,4);
// console.log(x);
//number,string,boolean,object, undefined, null


//a=10;
//console.log(a);
//tsc --build --watch
// datatype variablename
// int a;

// let a:number=20;
// let b=20;
// let c;
// function data(a)
// {

//     console.log(a);
// }

// let arr:number[]=[1,2,3,2];
// arr.forEach((item)=>{

//         item.
// });

//tuple - kind of array of fixed length
// let user:[number,string]=[100,"test"];

// user[0]=200;
// user[1]="test2";

//user.push(300);
// const small=1;
// const medium=2;
// const large=3;

// enum Size{
//     small=6,
//     medium=20,
//     large
// }
// let mysize:Size=Size.large;
// console.log(mysize);
// function display(name:string|undefined):string
// {
//     //console.log(name);
//     if(name)
//     return name;
// else
//     return "Gues";


// }



// display();
//? optional argument
//Argument with default value

// function add (x:number,y:number=0):number
// {
//     //y=y||0;
//     // if(!y)
//     //     y=0;

//     let result=x+y;
//     console.log(result);
//     return result;
// }
// add(3,4);
// add(3)
// function display(name?:string):string
// {
//     if(name )
//     return name;
// else
//     return "Guest";

// }
// console.log(display());


//let obj={name:"Code"};
//obj.city="sdsd";

// let obj:{name:string,city?:string}
// ={name:"Code"};

// //obj.age=10;
// obj.name="Test";
// console.log(obj.name);

// let employee:{readonly id:number,name:string}={id:0,name:"Test"};
//inline type
// console.log(employee);
// employee.name="Test";
// //employee.id=10;
// console.log(employee);

// let employees:{readonly id:number,name:string}[]=[
//     {id:1,name:"Test1"},
//type alias
// type Employee={readonly id:number,name:string};
// let employee1:Employee={id:0,name:"Test"};
// let employee2:Employee={id:1,name:"Test 1"};
//Union
// function price(weight:number|string):number
// {
// //narrowing
//     if(typeof weight=="string")
//         return parseInt(weight)*100;
//     else
//     //let result=weight*100;
//     return weight*100;
// }
// console.log(price('1weight is 5Kg'));

// type Resizable={
//     resize:()=>void;
// }
// type Draggable={
//     drag:()=>void;

// }
// type UI=Resizable&Draggable;
// let data:UI={

//     resize:()=>{

//     },
//     drag:()=>{

//     }
// }
// type metric='cm'|'inch';
// type size=32|34|36;
// let shirtSize:size;
// shirtSize=32;

//HANDLING NULL
// function greet(name:string|null)
// {
//     // if(name)
//     // console.log( name.toUpperCase());
//     // else    
//     //     console.log("Value not defined");
//     console.log(name?.toUpperCase());
    

// }

// greet("test");
// greet(null);
//optional chaining

// type Customer={
//     birthDate:Date|null;
// }
// function getCustomer(id:number):Customer|null{
//     if(id==0)
//     {
//         return {birthDate:null}
       
//     }
//     else  if(id==-1)
//         return null;
//     else 
//          return {birthDate:new Date()}

        
    
// }

// let customer:Customer|null;
// customer=getCustomer(1);
// console.log(customer?.birthDate?.getDay());
// //let arr=[1,2,3];
// let arr=null;

// console.log(arr?.[3]);

// function drawPoint(px:number,y:number)
// {
//     console.log(x,y);
// }
// drawPoint(4,1);
// function getDistance(x:number,y:number,x1:number,x2:number)
// {

// }

// function drawPoint(point:{x:number,y:number})
// {
//     console.log(point.x,point.y)
// }
// drawPoint({x:10,y:20});

// function getDistance(point1:{x:number,y:number},point2:{x:number,y:number})
// {

// }


// interface Point{
//     x:number,
//     y:number
// }
// function drawPoint(point:Point)
// {

// }
// function getDistance(point1:Point,point2:Point)
// {

// }
class Point{
//    private  x:number=0;
//     private y:number=0;
    constructor(private _x:number,private _y:number)
    {
        // this.x=x;
        // this.y=y;

    }
    // setX(value:number)
    // {
    //     if(value<0)
    //         this.x=0;
    //     else
    //     this.x=value;

    // }
    // getX()
    // {
    //     return this.x;
    // }

     set x(value:number)
    {
        if(value<0)
            this._x=0;
        else
        this._x=value;

    }
    get x()
    {
        return this._x;
    }
    ini(x:number,y:number)
    {
        this._x=x;
        this._y=y;
    }
     drawPoint()//object
     {
        console.log(this._x,this._y);

     }
     getDistance(point:Point)
     {
        //caller-this, point
        console.log(this._x,this._y,point._x,point._y)

     }

}
let point=new Point(20,30);
point.ini(20,30);
///point.x=10;

//point.x=20;
//point.y=30;

point.drawPoint();

let point1=new Point(10,4);
//point1.ini(20,30);
//point1.setX(-1);
//console.log(point1.getX())
//point1.x=20;
//point1.y=30;
point1.x=20;//set
console.log(point1.x);//get

point.getDistance(point1);
//caller-point
//point1 arguments
