const ACCESS_TOKEN = "zjRsI6328tzGSRFWpKZjA6Gps2m5FrTmleJX9hbmTuQ";
let keyword = document.getElementById("keyword");
let val;
let page = 1;

document.getElementById("btn").addEventListener("click", (e) => {
    e.preventDefault()
    page = 1;
    document.getElementById("allImg").innerHTML = "";
    val = keyword.value;
    keyword.value = "";
    fetchImg(val);
});
async function fetchImg(val) {
    let response = await fetch(
        `https://api.unsplash.com/search/photos?query=${val}&client_id=${ACCESS_TOKEN}&page=${page}`
    );
    let result = await response.json();
    if (result.results.length < 1) {
        document.getElementById("allImg").innerHTML = `<h2>Not Found</h2>`;
    } else {
        displayImg(result);
    }
}

function displayImg(res) {
    res.results.map((data) => {
        let div = document.createElement("div");
        div.setAttribute("class", "singleImg");
        div.innerHTML = `
         <div class="firstDiv">
            <img src=${data.user.profile_image.large} alt="" class="userImg">
             <p class="userName">${data.user.name}</p>
         </div>
        <div class="secondDiv">
           <a href="${data.links.html}" target="_blank">
              <img class="mainImg" src="${data.urls.regular}" alt="">
           </a>
           <p class="imgDes">${data.alt_description}</p>

           <button class="likeBtn">♡</button>
        </div>
         `;
        document.getElementById("allImg").appendChild(div);
    });

    document.getElementById("loadMoreBtn").classList.add("visible");
}


document.getElementById("loadMoreBtn").addEventListener("click", () => {
    page++;
    fetchImg(val);
});