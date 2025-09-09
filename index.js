// let API = "https://65ab6a1efcd1c9dcffc659a4.mockapi.io/api/v1/list"
// let a2 = document.querySelector(".a2")

// async function getUsers(){
    
//     try {
//         const res = await fetch(API)
//         const data = await res.json()

//         console.log(data);
//         a2.innerHTML = data.map((item) => {
//             return `<div class="card">
//             <img src="${item.image}" alt=""/>
//             <div class="card-text">
//            <h5>${item.title}</h5>
//            </div>
//            <div class="card-text1">
//            <p>${item.price}</p>
//            </div>
//            <div class="card-btns">
           
//              <button class="update">Update</button>
//               <button class="delete">Delete</button>
//               </div>

//             </div>`
//         }).join("")
//     } catch (error1) {
//         console.log(error1);
        
//     }
// }
    
// getUsers()



let API1 = "https://dummyjson.com/products"
 let resault1 = document.querySelector(".resault1")
async function getusers2() {
    try {
        const res = await fetch(API1)
        const dada = await res.json()
        console.log(dada);
        resault1.innerHTML = dada.
products.map((item) => {
            return `
              <div class="fatima1">       
<img src="${item.thumbnail}" alt="">
<div class="card1  ">
             <h5>${item.title}</h5>
            <p>${item.price}</p>
             <div class="a1">
    <p>15%</p>
    </div>
</div>
<div class="card4">
            <button class="update">update</button>


    </div>     
    


          </div> `
        }).join("")
    } catch (error) {
        console.log(error);
    }
}
getusers2()