
const WHATSAPP_NUMBER = "212779583670";

// أكواد الفرق الخاصة بك
const squads = [
  {
    number: 1,
    code: "ZAIO-2714",
    link: "https://chat.whatsapp.com/InvE7weLLzo1OboUqHaYXJ"
  },
  {
    number: 2,
    code: "ZAIO-3826",
    link: "https://chat.whatsapp.com/KtAtGiRNqRP2SywYOTZiNM"
  },
  {
    number: 3,
    code: "ZAIO-4937",
    link: "https://chat.whatsapp.com/LcHd9sSfdZCFsdvf22wzW4"
  },
  {
    number: 4,
    code: "ZAIO-5841",
    link: "https://chat.whatsapp.com/CJfwVzMaRvHC614iQdKcHS"
  },
  {
    number: 5,
    code: "ZAIO-6259",
    link: "https://chat.whatsapp.com/LqOKc23e3QMCZsqqQYZcJZ"
  },
  {
    number: 6,
    code: "ZAIO-7362",
    link: "https://chat.whatsapp.com/F9d5186sB5uEkbXYvmtYNO"
  },
  {
    number: 7,
    code: "ZAIO-8473",
    link: "https://chat.whatsapp.com/FnS5Kp8hBxyKFlyyzc6l7v"
  },
  {
    number: 8,
    code: "ZAIO-9584",
    link: "https://chat.whatsapp.com/LjbEsB4KEoQLprlbsGumfc"
  },
  {
    number: 9,
    code: "ZAIO-1648",
    link: "https://chat.whatsapp.com/Chv2VWZRbWc2s3Yon6pcwU"
  },
  {
    number: 10,
    code: "ZAIO-2759",
    link: "https://chat.whatsapp.com/HnqWthDYe1uKhNMudqWoF6"
  }
];

const container = document.getElementById("squadsContainer");
const squadSelect = document.getElementById("squadNumber");

// إنشاء بطاقات الفرق
squads.forEach(squad => {
  const card = document.createElement("article");
  card.className = "squad-card locked";
  card.id = `squad-card-${squad.number}`;

  card.innerHTML = `
    <div class="squad-number">S${String(squad.number).padStart(2, "0")}</div>
    <h3>SQUAD ${String(squad.number).padStart(2, "0")}</h3>
    <p>🏆 CUP ZAIO FREE FIRE</p>
    <p>👥 4 PLAYERS</p>

    <div class="locked-label">🔒 الفريق مغلوق - خاصك الكود</div>

    <input
      class="code-input"
      id="code-${squad.number}"
      type="password"
      placeholder="دخل كود الفريق"
      autocomplete="off"
      aria-label="كود الفريق ${squad.number}"
    >

    <button
      class="unlock-btn"
      type="button"
      onclick="unlockSquad(${squad.number})">
      🔓 فتح الفريق
    </button>

    <span id="error-${squad.number}" class="error-label"></span>

    <div id="actions-${squad.number}" class="unlocked-actions" hidden>
      <span class="success-label">✅ تم فتح الفريق بنجاح</span>

      <a
        class="squad-chat-btn"
        href="${squad.link}"
        target="_blank"
        rel="noopener noreferrer">
        🟢 دخول مجموعة WhatsApp
      </a>

      <button
        class="private-register-btn"
        type="button"
        onclick="registerSquad(${squad.number})">
        📝 التسجيل عند المنظم فالخاص
      </button>
    </div>
  `;

  container.appendChild(card);

  const option = document.createElement("option");
  option.value = squad.number;
  option.textContent = `SQUAD ${String(squad.number).padStart(2, "0")}`;
  squadSelect.appendChild(option);
});

// التحقق من كود الفريق
function unlockSquad(number) {
  const squad = squads.find(item => item.number === number);
  const input = document.getElementById(`code-${number}`);
  const error = document.getElementById(`error-${number}`);
  const actions = document.getElementById(`actions-${number}`);
  const card = document.getElementById(`squad-card-${number}`);

  if (!squad || !input) return;

  if (input.value.trim().toUpperCase() === squad.code) {
    actions.hidden = false;
    input.disabled = true;
    card.classList.remove("locked");
    error.textContent = "";

    const button = card.querySelector(".unlock-btn");
    button.disabled = true;
    button.textContent = "✅ الفريق مفتوح";
  } else {
    error.textContent = "❌ الكود غير صحيح، حاول مرة أخرى";
    input.value = "";
    input.focus();
  }
}

// التسجيل من بطاقة الفريق
function registerSquad(number) {
  document.getElementById("squadNumber").value = String(number);

  document.getElementById("register").scrollIntoView({
    behavior: "smooth"
  });
}

// إرسال طلب التسجيل إلى WhatsApp
document.getElementById("registrationForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const squadNumber = Number(document.getElementById("squadNumber").value);
  const squad = squads.find(item => item.number === squadNumber);

  if (!squad) {
    alert("اختار الفريق الصحيح");
    return;
  }

  const get = id => document.getElementById(id).value.trim();

  const message = `
🏆 CUP ZAIO FREE FIRE 2027

📝 طلب تسجيل جديد

👑 قائد الفريق: ${get("leader")}
🎮 اسم الفريق: ${get("teamName")}
🏅 SQUAD: ${squad.number}

PLAYER 01
Name: ${get("player1")}
ID: ${get("id1")}

PLAYER 02
Name: ${get("player2")}
ID: ${get("id2")}

PLAYER 03
Name: ${get("player3")}
ID: ${get("id3")}

PLAYER 04
Name: ${get("player4")}
ID: ${get("id4")}

📱 الهاتف: ${get("phone") || "غير محدد"}
💰 الدفع: ${get("payment")}

💵 المبلغ الإجمالي: 60 DH
`;

  const url =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank", "noopener,noreferrer");
});
