
const WHATSAPP_NUMBER = "212779583670";

const squads = [
  { name: "SQUAD 1", code: "ZAIO-2714", link: "https://chat.whatsapp.com/InvE7weLLzo1OboUqHaYXJ" },
  { name: "SQUAD 2", code: "ZAIO-3826", link: "https://chat.whatsapp.com/KtAtGiRNqRP2SywYOTZiNM" },
  { name: "SQUAD 3", code: "ZAIO-4937", link: "https://chat.whatsapp.com/LcHd9sSfdZCFsdvf22wzW4" },
  { name: "SQUAD 4", code: "ZAIO-5841", link: "https://chat.whatsapp.com/CJfwVzMaRvHC614iQdKcHS" },
  { name: "SQUAD 5", code: "ZAIO-6259", link: "https://chat.whatsapp.com/LqOKc23e3QMCZsqqQYZcJZ" },
  { name: "SQUAD 6", code: "ZAIO-7362", link: "https://chat.whatsapp.com/F9d5186sB5uEkbXYvmtYNO" },
  { name: "SQUAD 7", code: "ZAIO-8473", link: "https://chat.whatsapp.com/FnS5Kp8hBxyKFlyyzc6l7v" },
  { name: "SQUAD 8", code: "ZAIO-9584", link: "https://chat.whatsapp.com/LjbEsB4KEoQLprlbsGumfc" },
  { name: "SQUAD 9", code: "ZAIO-1648", link: "https://chat.whatsapp.com/Chv2VWZRbWc2s3Yon6pcwU" },
  { name: "SQUAD 10", code: "ZAIO-2759", link: "https://chat.whatsapp.com/HnqWthDYe1uKhNMudqWoF6" }
];

const container = document.getElementById("squadsContainer");

squads.forEach((squad, index) => {
  const card = document.createElement("div");
  card.className = "squad-card";

  card.innerHTML = `
    <h3>${squad.name}</h3>
    <p>4 لاعبين • التسجيل مفتوح بلا كود</p>

    <div class="squad-actions">
      <button class="register-small" onclick="chooseSquad('${squad.name}')">
        سجل بلا كود
      </button>

      <button class="group-small" onclick="showCodeArea(${index})">
        دخول مجموعة WhatsApp بالكود
      </button>
    </div>

    <div class="code-area" id="code-area-${index}">
      <input type="text" id="code-input-${index}" placeholder="دخل كود المجموعة">
      <button onclick="unlockSquad(${index})">دخول</button>
    </div>

    <div class="code-message" id="message-${index}"></div>
  `;

  container.appendChild(card);
});

function chooseSquad(squadName) {
  document.getElementById("squadSelect").value = squadName;
  document.getElementById("register").scrollIntoView({ behavior: "smooth" });
}

function showCodeArea(index) {
  const area = document.getElementById(`code-area-${index}`);
  area.classList.toggle("show");
  document.getElementById(`message-${index}`).textContent = "";
}

function unlockSquad(index) {
  const input = document.getElementById(`code-input-${index}`);
  const message = document.getElementById(`message-${index}`);
  const enteredCode = input.value.trim().toUpperCase();
  const squad = squads[index];

  if (enteredCode === squad.code) {
    message.style.color = "#66e6a5";
    message.textContent = "الكود صحيح! جاري فتح المجموعة...";

    window.open(squad.link, "_blank");
  } else {
    message.style.color = "#ff8585";
    message.textContent = "الكود غير صحيح، حاول مرة أخرى.";
  }
}

document.getElementById("registrationForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const leader = document.getElementById("leader").value.trim();
  const teamName = document.getElementById("teamName").value.trim();
  const squad = document.getElementById("squadSelect").value;
  const phone = document.getElementById("phone").value.trim();
  const payment = document.getElementById("payment").value;

  const players = [
    [document.getElementById("player1").value.trim(), document.getElementById("id1").value.trim()],
    [document.getElementById("player2").value.trim(), document.getElementById("id2").value.trim()],
    [document.getElementById("player3").value.trim(), document.getElementById("id3").value.trim()],
    [document.getElementById("player4").value.trim(), document.getElementById("id4").value.trim()]
  ];

  let message = `🏆 طلب تسجيل جديد - CUP ZAIO FREE FIRE\n\n`;
  message += `👑 قائد الفريق: ${leader}\n`;
  message += `🎮 اسم الفريق: ${teamName}\n`;
  message += `📌 المجموعة: ${squad}\n`;
  message += `📞 الهاتف: ${phone || "غير متوفر"}\n`;
  message += `💳 طريقة الدفع: ${payment}\n\n`;
  message += `👥 اللاعبين:\n`;

  players.forEach((player, index) => {
    message += `${index + 1}. ${player[0]} - ID: ${player[1]}\n`;
  });

  message += `\n💰 ثمن التسجيل: 60 DH للفريق`;
  message += `\nأريد تأكيد التسجيل في البطولة.`;

  const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(whatsappURL, "_blank");
});
