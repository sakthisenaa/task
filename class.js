

//class
//object
//method

class room{
    ac(){
        console.log("i need a bluestar ac");
        
    }

    colour(){
    console.log("room fully coloured with yellow");
    
    }
    table(){
    console.log("i need wooden table");
    }
}
const output = new room(); 
output.ac();
output.colour();
output.table();
//class constructor
class car {
    constructor(brand,price,color){
        this.brand=brand;
        this.price=price;
        this.color=color;

    }
    output(){console.log(` i need ${this.brand} \n the minimum of car price is ${this.price} 
        \n the car is fully colored with  ${this.color}`);
   }   
}
const nam = new car("TATA",100000,"white");
nam.output();

// settimeout