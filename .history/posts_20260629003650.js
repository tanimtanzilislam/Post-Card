
const loadPost=()=>{
    const url ="https://jsonplaceholder.typicode.com/posts";

    fetch(url).then(res=>res.json()).then(data=>{
        //console.log(data);

        displayPost(data);
    })
}

// const displayPost=(posts)=>{
//    // console.log(posts)

// //    for(let i=0;i<posts.length;i++){
// //      console.log(posts[i]);
// //    }


// // for(let post of posts){
// //     console.log(post);
// // }
// // 1.get the container

// const postContainer=document.getElementById('post-container');
// postContainer.innerHTML= " "
// console.log(postContainer);
// posts.forEach(post=>{
//     //console.log(post.title)
//     // 2. create HTML element
//     const li= document.createElement("li");
//     li.innerText=post.title;
//   console.log(li);

//   //3. add li into container
//   postContainer.appendChild(li);
// })
// }


//{userId: 4, 
// id: 32, title: 'doloremque illum aliquid sunt',
//  body: 'deserunt eos nobis asperiores et hic\nest debitis r…ptates et aut adipisci ea maiores voluptas maxime'}


const displayPost = (posts) => {
    //1. get the container and empty the container
    const postContainer =document.getElementById('post-container');
    postContainer.innerHTML=""
    posts.forEach((post) => {
        const postCard=document.createElement("div");
        postCard.innerHTML=`<div class="post-card">
  <h2> ${post.title} </h2>
  <p> Lorem ipsum dolor sit amet consect
  etur adipisicing elit. Cum, minus saepe a
  liquam illum quod voluptate quibusdam laborum error 
  temporibus vitae quidem harum, consequatur adipisci esse commodi
   quam id! Aperiam ullam sequi ad hic nihil tempore doloremque,
    non, veniam sint iste molestiae distinctio eius. Quam autem 
    maiores quos molestiae inventore, necessitatibus aliquid blanditi
    is consequuntur excepturi eius minus ratione, ea dolorem elig
    endi illo impedit maxime soluta! Eaque, earum! Nihil accusamus su
    scipit enim quis saepe aperiam unde sequi nulla veritatis. Vero, debitis ne
    cessitatibus vitae sunt minus, esse reiciendis dicta recusandae,
     possimus fugit quidem quis. Tenetur distinctio modi quae, excep
     turi quisquam repellat cumque culpa.</p>
    </div>
        `

        //3.add to the container
        postContainer.append(postCard)
    });
};