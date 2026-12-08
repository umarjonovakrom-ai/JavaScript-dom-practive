
// let ism = prompt("ismingizni kiriting")
// let familiya = prompt("familangizni kiriting")

// console.log(ism)
// console.log(familiya)


// let full = document.createElement("full")

// full.textContent = "Bos MENI BAJA"

// full.style.backgroundColor = "blue"
// full.style.color = ("white")
// document.body.appendChild(full)





let darkBtn = document.getElementById("QORA.TUGMAA");
let lightBtn = document.getElementById("OQ.TUGMA");
let modeIcon = document.getElementById("modeIcon");

darkBtn.onclick = () => {
    document.body.style.backgroundColor = "#0f172a";
    document.body.style.color = "white";
    modeIcon.textContent = "☀️";
};

lightBtn.onclick = () => {
    document.body.style.backgroundColor = "#f1f5f9";
    document.body.style.color = "#0f172a";
    modeIcon.textContent = "🌙";
};




let likeBtn = document.getElementById("likeBtn");
let likeNum = document.getElementById("likeNum");
let likeHeart = document.getElementById("likeHeart");

likeBtn.onclick = () => {
    if (likeNum.textContent === "0") {
        likeNum.textContent = "1";
        likeHeart.textContent = "❤️";
    } else {
        likeNum.textContent = "0";
        likeHeart.textContent = "🤍";
    }
};





let toggleBtn = document.getElementById("toggleBUTTON");
let infoBox = document.getElementById("infoBox");

toggleBtn.onclick = () => {
    if (infoBox.style.display === "none") {
        infoBox.style.display = "block";
        toggleBtn.textContent = "Yashirish";
    } else {
        infoBox.style.display = "none";
        toggleBtn.textContent = "Ko'rsatish";
    }
};




let picView = document.getElementById("picView");
let picLabel = document.getElementById("picLabel");

let RASIMCHAA = document.getElementById("RASIMCHAA");
let IKKINCHI_RASIMCHA = document.getElementById("IKKINCHI.RASIMCHA");
let UCHINCHI_RASIMCHA = document.getElementById("UCHINCHI.RASIMCHA");

RASIMCHAA.onclick = () => {
    picView.src = "https://picsum.photos/id/1020/400/250";
    picLabel.textContent = "1-rasm";
};

IKKINCHI_RASIMCHA.onclick = () => {
    picView.src = "https://picsum.photos/id/1024/400/250";
    picLabel.textContent = "2-rasm";
};

UCHINCHI_RASIMCHA.onclick = () => {
    picView.src = "https://picsum.photos/id/1025/400/250";
    picLabel.textContent = "3-rasm";
};
