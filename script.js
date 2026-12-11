
const WHATSAPP_NUMBER = "212779583670";

// إنشاء 10 سكوادات للعرض
const squadGrid = document.getElementById("squadGrid");
const squadSelect = document.getElementById("squad");
const rankingBody = document.getElementById("rankingBody");

for (let i = 1; i <= 10; i++) {
  const number = String(i).padStart(2, "0");

  const card = document.createElement("article");
  card.className = "squad-card";
  card.innerHTML = `
    <div class="squad-icon">🛡️</div>
    <h3>SQUAD ${number}</h3>
    <p>4 لاعبين كحد أقصى</p>
    <span class="squad-status">التسجيل متاح</span>
  `;
  squadGrid.appendChild(card);

  const option = document.createElement("option");
  option.value = `SQUAD ${number}`;
  option.textContent = `SQUAD ${number}`;
  squadSelect.appendChild(option);

  const row = document.createElement("tr");
  row.innerHTML = `
    <td>${i}</td>
    <td>SQUAD ${number}</td>
    <td>0</td>
  `;
  rankingBody.appendChild(row);
}

// إرسال معلومات التسجيل إلى واتساب
document.getElementById("registrationForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const getValue = (id) => document.getElementById(id).value.trim();

  const data = {
    leader: getValue("leader"),
    team: getValue("teamName"),
    player1: getValue("player1"),
    id1: getValue("id1"),
    player2: getValue("player2"),
    id2: getValue("id2"),
    player3: getValue("player3"),
    id3: getValue("id3"),
    player4: getValue("player4"),
    id4: getValue("id4"),
    squad: getValue("squad"),
    payment: getValue("payment")
  };

  if (Object.values(data).some(value => !value)) {
    alert("عافاك عمر جميع الخانات قبل إرسال التسجيل.");
    return;
  }

  const message = `
🏆 *طلب تسجيل جديد - CUP ZAIO FREE FIRE*

👑 قائد الفريق: ${data.leader}
🔥 اسم الفريق: ${data.team}
🛡️ السكواد المختار: ${data.squad}

👤 اللاعب 1: ${data.player1}
🆔 ID: ${data.id1}

👤 اللاعب 2: ${data.player2}
🆔 ID: ${data.id2}

👤 اللاعب 3: ${data.player3}
🆔 ID: ${data.id3}

👤 اللاعب 4: ${data.player4}
🆔 ID: ${data.id4}

💳 طريقة الأداء: ${data.payment}
💰 ثمن الفريق: 60 DH

📌 المرجو تأكيد التسجيل من طرف المنظم.
  `.trim();

  const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(whatsappURL, "_blank");
});
