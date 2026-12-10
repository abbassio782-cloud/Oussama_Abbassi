
const WHATSAPP_NUMBER = "212779583670";

const squads = Array.from(
  { length: 10 },
  (_, i) => `SQUAD ${String(i + 1).padStart(2, "0")}`
);

const squadContainer = document.getElementById("squads");
const squadSelect = document.getElementById("squad");
const ranking = document.getElementById("ranking");

// إنشاء 10 سكوادات
squads.forEach((name, index) => {
  const card = document.createElement("div");
  card.className = "squad-card";

  const number = document.createElement("div");
  number.className = "squad-number";
  number.textContent = String(index + 1).padStart(2, "0");

  const details = document.createElement("div");
  const title = document.createElement("h3");
  title.textContent = name;

  const description = document.createElement("p");
  description.textContent = "4 PLAYERS • CUP ZAIO";

  details.append(title, description);
  card.append(number, details);
  squadContainer.appendChild(card);

  const option = document.createElement("option");
  option.value = name;
  option.textContent = name;
  squadSelect.appendChild(option);
});

// إنشاء جدول التصنيف
squads.forEach((name, index) => {
  const row = document.createElement("tr");

  [index + 1, name, "لم تحدد"].forEach(value => {
    const cell = document.createElement("td");
    cell.textContent = value;
    row.appendChild(cell);
  });

  ranking.appendChild(row);
});

// إرسال التسجيل إلى واتساب
document.getElementById("registerForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const get = id => document.getElementById(id).value.trim();

  const leader = get("leader");
  const gameName = get("gameName");
  const playerId = get("playerId");
  const phone = get("phone");
  const squad = get("squad");

  const member2 = get("member2");
  const member3 = get("member3");
  const member4 = get("member4");

  const payment = document.querySelector(
    'input[name="payment"]:checked'
  );

  const note = get("note");

  if (!payment) {
    alert("اختار طريقة الدفع!");
    return;
  }

  const members = [leader, member2, member3, member4];

  if (new Set(members.map(x => x.toLowerCase())).size !== 4) {
    alert("أسماء اللاعبين الأربعة خاصها تكون مختلفة.");
    return;
  }

  const message = `
🏆 CUP ZAIO FREE FIRE
🇲🇦 ZAIO - MOROCCO
━━━━━━━━━━━━━━━━

📝 طلب تسجيل جديد

👑 قائد السكواد: ${leader}
🎮 Game Name: ${gameName}
🆔 Player ID: ${playerId}
📱 الهاتف: ${phone}

⚔️ السكواد: ${squad}

👥 أعضاء السكواد:
1- ${leader}
2- ${member2}
3- ${member3}
4- ${member4}

━━━━━━━━━━━━━━━━
💰 ثمن اللاعب: 15 DH
👥 عدد اللاعبين: 4
💵 المجموع: 60 DH

💳 طريقة الدفع: ${payment.value}
📌 ملاحظة: ${note || "لا توجد"}

━━━━━━━━━━━━━━━━
👑 ORGANIZING TEAM

OUSSAMA ABBASSI
MOHAMED AMINE DAOUDI
RYAN DAOUDI

CUP ZAIO FREE FIRE 🇲🇦
المرجو تأكيد التسجيل.
`;

  const url =
    "https://wa.me/" + WHATSAPP_NUMBER +
    "?text=" + encodeURIComponent(message);

  window.open(url, "_blank");
});
