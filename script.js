
// sycnize fuction main step wise sunction execute hota hai examples 
console.log("hello world");
console.log("hello pakistan");
console.log("hello malaysia");


// Asycnize fuction main step wise Function execute nhi like jis ka time kam hota hai wo execute hojata hai hota hai examples
function helloWorld() {
    console.log("Habiba");
}
// settimeout function ko execute karnay ky liye hota hai ky kitna time lay fuction run honay main
setTimeout(helloWorld, 4000);


// settime out ko line of code sy bachnay ky liye one line code setitmeout ky andar hi fuction likhay gain
setTimeout(()=>{
    console.log("one line settime out");
}, 2000)