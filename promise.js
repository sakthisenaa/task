//SYntax
// return new promise((resolve,reject)=>{})
    function paymentinitiate (){
        return new Promise((resolve,reject)=>{
            setTimeout(()=>{
                resolve("paying the amount")
        },3000);
        })
    }
      function paymentstatus (){
        return new Promise((resolve,reject)=>{
            setTimeout(()=>{
                resolve("paying successful")
        },5000);
        })
    }
      function finaloutput (){
        return new Promise((resolve,reject)=>{
            setTimeout(()=>{
                resolve("blue tick")
        },1000);
        })
    }
    paymentinitiate()
    .then(val =>{console.log(val);return paymentstatus()})
    .then(val =>{console.log(val);return finaloutput()})
    .then(val =>{console.log(val)})


    // PROMISES CATCH METHOD
function paymentinitiate() {
    return new Promise((resolve, reject)=>{
        setTimeout(() => {
            const start=true;
            if(start){
                resolve ("paying the amount")
            }
            else{
                reject("payment not done")
            }
            
        }, 5000);
    })
    
}
function paymentstatus() {
    return new Promise((resolve, reject)=>{
        setTimeout(() => {
            const mid=true;
            if(mid){
                resolve ("payment sucessfull")
            }
            else{
                reject("payment failed")
            }
            
        }, 3000);
    })
    
}
function finaloutput() {
    return new Promise((resolve, reject)=>{
        setTimeout(() => {
            const end=true;
            if(end){
                resolve ("blue tick")
            }
            else{
                reject("red tick")
            }
            
        }, 1000);
    })
    
}
// paymentinitiate()
  //  .then(val =>{console.log(val);return paymentstatus()})
    //.catch(val =>{console.log(val);return finaloutput()})
    //.then(val =>{console.log(val)})
    async function js() {
        try{
            const a=await paymentinitiate();
        console.log(a);
        const b=await paymentstatus();
        console.log(b);
        const c=await finaloutputt();
        console.log(c);
        }catch (e){
            console.log(e);
            
        }
    }    
js();        
        
        
        
    