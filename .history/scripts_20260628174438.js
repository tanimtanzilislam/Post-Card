


function loadData(){

    const result =fetch('https://jsonplaceholder.typicode.com/todos/1')
    // promise of response
.then((response)=>response.json())

// promise of Json data
.then((data)=>console.log(data))
 

}



// const loadPost=()=>{
//     const url='https://jsonplaceholder.typicode.com/posts'

//     fetch(url).then(res=>res.json())
//     .then((json)=>{
//         console.log(json);
//     }
// }



// const displayPost=(posts)=>{
   
//     posts.forEach((post)=>{
//         console.log(post)
//     })

// }


// console.log("Explore API")


// const person={
//     name:"tanim",
//     food:'Pizza',
//     dish:"halim",
//     friends:["Tsc","qwded","wewc","wwecwc"],
//     isRich:false,
//     money:34000,

// }

// console.log(person)

// const personJson= JSON.stringify(person)
// console.log(personJson, typeof personJson);

// const parseJson=JSON.parse(personJson)
// console.log(parseJson);