//Part 1
// console.log("First message");

// setTimeout(()=> {
//     console.log("Second message(after 2 seconds)");
// },2000);


//Part 2
console.log("Third message");

fetch("https://dog.ceo/api/breeds/image/random")
.then(response=> response.json())
.then(data => {
    console.log("Here's your advice:",data.slip.message);
 
})
.catch(error => console.error("Error",error));

//Part 3
// async function getAdvice(){
//     try {
//         let responswe = await fetch("https://dog.ceo/api/breeds/image/random");
//         let data = await response.json();
//         console.log("Here's your advice:", data.slip.message);
//     } catch(error){
//         console.error("Error",error);
//     }
// }
// getAdvice();