const startBtn = document.getElementById("startBtn");
const main = document.querySelector(".main");
const lyricsBox = document.getElementById("lyricsBox");
const music = document.getElementById("music");
const heartsCanvas = document.getElementById("hearts");
const ctx = heartsCanvas.getContext("2d");

heartsCanvas.width = window.innerWidth;
heartsCanvas.height = window.innerHeight;

let hearts = [];

// 🩷 Lời intro trước khi vào nhạc
const introLines = [
  { text: "Em có biết quý giá nhất đối với anh là gì không?", delay: 3000 },
  { text: "Là có em ", delay: 3500 },
  { text: "Anh yêu em 😘", delay: 3500 },
];

// 🎵 Lời bài hát và delay tùy chỉnh (theo nhịp)
const lyrics = [
  { text: "Chẳng một ai như anh", delay: 1500 },
  { text: "Biết rõ gu nhạc em thích", delay: 1600 },
  { text: "Tịch tình tang", delay: 900 },
  { text: "Một bài ca trên tông yêu đương", delay: 2100 },
  { text: "Nhưng buồn miên man", delay: 2200 },
  { text: "Ngày hôm ấy nếu em có nhớ", delay: 2200 },
  { text: "Hãy vặn volume thật vừa tai", delay: 2400 },
  { text: "Ngồi ngay ngắn lắng nghe", delay: 1900 },
  { text: "Anh hát cho em một bài", delay: 2000 },
  { text: "Dù cho anh trông hơi nghiêm trọng", delay: 2900 },
  { text: "Đừng cười anh, đừng có chê", delay: 2700 },
  { text: "Bình thường anh ngân nga rất mượt", delay: 2700 },
  { text: "Sao hôm nay lại run như thế", delay: 2200 },
  { text: "Vì khi anh đang đứng trước mặt", delay: 2200 },
  { text: "Người yêu thương đầy vấn vương", delay: 2200 },
  { text: "Anh vẫn sai vẫn quên", delay: 2000 },
  { text: "Vấn vấp váp như thường", delay: 2200 },
];

// 🩵 Hiệu ứng tim bay
function createHeart() {
  hearts.push({
    x: Math.random() * heartsCanvas.width,
    y: Math.random() * heartsCanvas.height,
    size: Math.random() * 8 + 4,
    alpha: Math.random(),
    speed: Math.random() * 1 + 0.4,
  });
}

function drawHearts() {
  ctx.clearRect(0, 0, heartsCanvas.width, heartsCanvas.height);
  hearts.forEach((h, i) => {
    ctx.globalAlpha = h.alpha;
    ctx.fillStyle = "#ff66b2";
    ctx.beginPath();
    ctx.moveTo(h.x, h.y);
    ctx.bezierCurveTo(h.x - h.size, h.y - h.size, h.x - h.size, h.y + h.size, h.x, h.y + h.size / 1.5);
    ctx.bezierCurveTo(h.x + h.size, h.y + h.size, h.x + h.size, h.y - h.size, h.x, h.y);
    ctx.fill();
    h.y -= h.speed;
    if (h.y < -10) hearts.splice(i, 1);
  });
  ctx.globalAlpha = 1;
}
setInterval(() => createHeart(), 120);
function animateHearts() {
  drawHearts();
  requestAnimationFrame(animateHearts);
}
animateHearts();

// 🩷 Hiện từng dòng chữ
async function showLine(line, delay) {
  lyricsBox.style.opacity = 0;
  lyricsBox.textContent = line;
  lyricsBox.style.animation = "fadeIn 1s ease forwards, bounce 1s ease infinite";
  await new Promise(r => setTimeout(r, delay));
  lyricsBox.style.animation = "none";
  lyricsBox.style.opacity = 0;
}

async function playSequence() {
  for (let item of introLines) {
    await showLine(item.text, item.delay);
  }

  // Sau khi intro xong -> phát nhạc
  music.play();

  for (let line of lyrics) {
    await showLine(line.text, line.delay);
  }
}

startBtn.addEventListener("click", () => {
  document.querySelector(".start-screen").style.display = "none";
  main.classList.remove("hidden");
  playSequence();
});