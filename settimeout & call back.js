//settimeout
//syntax
//setTimeout(() => {}, timeout);
 function box1(){
    setTimeout(() => {
        console.log("loading");
        
    }, 5000);
 }
 function box2() {
    setTimeout(() => {
        console.log("loading sucessful");
        
    }, 1000);
 }
 box1();
 box2();
  // call back
   function box3(callback){
    setTimeout(() => {
        console.log("loading");
        callback()
    }, 5000);
 }
 function box4(callback) {
    setTimeout(() => {
        console.log("loading sucessful");
        callback()
    }, 1000);
 }
  function box5(callback) {
    setTimeout(() => {
        console.log("finish");
        
    }, 500);
}
box3(()=>{
    box4(()=>{
        box5(()=>{})
    })
})