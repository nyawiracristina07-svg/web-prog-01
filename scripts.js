const images = [
    {
    src:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcThcrR4MRmLgEWqD8w3C6nOc4zSuKFdgphC9HvmiRX8lQ&s=10",
    title:"radiant yellow flower",
    tag:"✨"
    },
    {
    src:"https://images.pexels.com/photos/38571101/pexels-photo-38571101.jpeg?cs=srgb&dl=pexels-wyxina-tresse-311038210-38571101.jpg&fm=jpg",
    title:"blazing white flower",
    tag:"💋"
    },
    {
    src:"https://images.pexels.com/photos/25811335/pexels-photo-25811335.jpeg",
    title:"Delicate pink flower",
    tag:"🌸"
    },
    {
    src:"https://images.pexels.com/photos/37403498/pexels-photo-37403498.jpeg",
    title:"glazing red flower",
    tag:"❤️"
    },

];
console.log(images)
//document.querySelector(".filter").innerHTML = 
//`
//<article class="card">
//<img src="${images[1].src}"
 //alt="${images[1].title}" />
 //<div class="subtitle">
  //          <span class="title">${images[1].title}</span>
  //          <span class="tag">${images[1].tag}</span>

//</article>

//`
images.forEach((image) => 
    document.querySelector(".filter").innerHTML +=
`
<article class="card">
<img 
src="${image.src}"
 alt="${image.title}" />
 <div class="subtitle">
            <span class="title">${image.title}</span>
            <span class="tag">${image.tag}</span>

</article>


`


)

// const collectionOfImages = document.querySelectorAll("article").addEventListener("click",(event)=>(console.log(event.target)))
const collectionOfImages = document.querySelectorAll("article")

collectionOfImages.forEach((element)=> {
    element.addEventListener("click",(e)=>{
        //console.log(e.target)
        let selectedImage = e.target.querySelector("img");
        // select modal image

        let modalImg = document
        .querySelector(".modal-container")
        .querySelector("img");
        // change modal image by the selected image

        modalImg.src = selectedImage.src;
        // show the modal 

        document.querySelector('.modal').style.display = "block"
     
    })
    });