let currentLang = "en";

/* ================= LANGUAGE ================= */
const langData = {
    en: {
        header: "🤖 Employee Assistant",
        welcome: "Hello! How can I help you?",
        placeholder: "Ask me anything...",
        yes: "Yes",
        no: "No",
        redirect: "Shall I redirect you?",
        redirecting: "Redirecting...",
        okay: "Okay 👍",

        responses: {
            attendance: "You can access the Attendance module.",
            leave: "You can go to the Leave Request module.",
            documents: "Open Documents section.",
            notifications: "Check Notifications.",
            feedback: "Submit your feedback here.",
            help: "Open Help & Support."
        },

        buttons: {
    attendance: "Attendance",
    checkin: "Check-In",
    help: "Help"
},   // ✅ comma

opening: {
    attendance: "Opening Attendance...",
    leave: "Opening Leave Request...",
    documents: "Opening Documents...",
    notifications: "Opening Notifications...",
    feedback: "Opening Feedback...",
    help: "Opening Help..."
},   // ✅ comma

unknown: "Try: attendance, leave, documents..."
    },

    ta: {
        header: "🤖 உதவியாளர்",
        welcome: "வணக்கம்! எப்படி உதவலாம்?",
        placeholder: "ஏதேனும் கேளுங்கள்...",
        yes: "ஆம்",
        no: "இல்லை",
        redirect: "அங்கே செல்லவா?",
        redirecting: "மாற்றப்படுகிறது...",
        okay: "சரி 👍",

        responses: {
            attendance: "வருகை பகுதியை திறக்கலாம்.",
            leave: "Leave விண்ணப்பிக்கலாம்.",
            documents: "ஆவணங்களை பார்க்கலாம்.",
            notifications: "அறிவிப்புகளை பார்க்கலாம்.",
            feedback: "கருத்து அளிக்கலாம்.",
            help: "உதவி பகுதி திறக்கலாம்."
        },

        buttons: {
            attendance: "வருகை",
            checkin: "செக்-இன்",
            help: "உதவி"
        },
        opening: {
    attendance: "வருகை திறக்கப்படுகிறது...",
    leave: "Leave திறக்கப்படுகிறது...",
    documents: "ஆவணங்கள் திறக்கப்படுகிறது...",
    notifications: "அறிவிப்புகள் திறக்கப்படுகிறது...",
    feedback: "கருத்து திறக்கப்படுகிறது...",
    help: "உதவி திறக்கப்படுகிறது..."
},
     unknown: "வருகை, leave, documents முயற்சிக்கவும்..."
    },

    hi: {
        header: "🤖 सहायक",
        welcome: "नमस्ते! मैं आपकी मदद कर सकता हूँ।",
        placeholder: "कुछ भी पूछें...",
        yes: "हाँ",
        no: "नहीं",
        redirect: "क्या मैं आपको वहाँ ले जाऊँ?",
        redirecting: "ले जाया जा रहा है...",
        okay: "ठीक है 👍",

        responses: {
            attendance: "आप उपस्थिति दर्ज कर सकते हैं।",
            leave: "आप लीव रिक्वेस्ट कर सकते हैं।",
            documents: "दस्तावेज़ देख सकते हैं।",
            notifications: "नोटिफिकेशन देख सकते हैं।",
            feedback: "फीडबैक दे सकते हैं।",
            help: "सहायता खोल सकते हैं।"
        },

        buttons: {
            attendance: "उपस्थिति",
            checkin: "चेक-इन",
            help: "मदद"
        },
        opening: {
    attendance: "उपस्थिति खोली जा रही है...",
    leave: "लीव खोली जा रही है...",
    documents: "दस्तावेज़ खोले जा रहे हैं...",
    notifications: "नोटिफिकेशन खोले जा रहे हैं...",
    feedback: "फीडबैक खोला जा रहा है...",
    help: "सहायता खोली जा रही है..."
},
unknown: "उपस्थिति, लीव, दस्तावेज़ ट्राय करें..."
    }
};

/* ================= PAGE MAP ================= */
const pageMap = {
    attendance: "emp-attendence",
    checkin: "emp-attendence",
    leave: "leave",
    documents: "documents",
    notifications: "notifications-emp",
    feedback: "feedback",
    help: "help"
};

/* ================= UI ================= */
function updateUI(){
    document.getElementById("chat-title").innerText = langData[currentLang].header;
    document.getElementById("user-input").placeholder = langData[currentLang].placeholder;

    document.getElementById("btn-attendance").innerText = langData[currentLang].buttons.attendance;
    document.getElementById("btn-checkin").innerText = langData[currentLang].buttons.checkin;
    document.getElementById("btn-help").innerText = langData[currentLang].buttons.help;
}

function changeLanguage(){
    currentLang = document.getElementById("language").value;
    updateUI();
}

/* ================= CHAT ================= */
function toggleChatbot(){
    let box = document.getElementById("chatbot-box");

    if(!box) return;

    let isVisible = window.getComputedStyle(box).display !== "none";

    if(isVisible){
        box.style.display = "none";
    } else {
        box.style.display = "flex";

        let chat = document.getElementById("chat-content");
        chat.innerHTML = "";

        // ✅ ONLY ONE MESSAGE
        botReply(getGreeting() + " " + langData[currentLang].welcome);
    }
}
function sendMessage(){
    let input = document.getElementById("user-input");
    let text = input.value.trim().toLowerCase();

    if(!text) return;

    addMessage(input.value, "user");
    input.value = "";

    processQuery(text);
}

function quickAsk(type){
    processQuery(type);
}

/* ================= AI INTENT ================= */
function detectIntent(text){
    if(text.includes("attendance")) return "attendance";
    if(text.includes("check")) return "checkin";
    if(text.includes("leave")) return "leave";
    if(text.includes("document")) return "documents";
    if(text.includes("notification")) return "notifications";
    if(text.includes("feedback")) return "feedback";
    if(text.includes("help")) return "help";
    return "unknown";
}

/* ================= MAIN ================= */
function processQuery(text){
    let intent = detectIntent(text);

    if(intent === "unknown"){
        botReply(langData[currentLang].unknown);
        return;
    }

    botReply(langData[currentLang].opening[intent]);

    setTimeout(()=>{
        botReply(langData[currentLang].responses[intent]);
    },500);

    setTimeout(()=>{
    askRedirect(intent);

  showSmartCards();

    changeMood();
},1000);
}
/* ================= REDIRECT ================= */
function askRedirect(intent){
    let chat = document.getElementById("chat-content");

    let box = document.createElement("div");

    let yes = document.createElement("button");
    let no = document.createElement("button");

    yes.innerText = langData[currentLang].yes;
    no.innerText = langData[currentLang].no;

    yes.onclick = () => {
        botReply(langData[currentLang].redirecting);

        setTimeout(()=>{
            let page = pageMap[intent];
            if(typeof redirectTo === "function"){
                redirectTo(page);
            } else {
                window.location.href = page + ".html";
            }
        },500);
    };

    no.onclick = () => botReply(langData[currentLang].okay);

    setTimeout(()=>{
        botReply(langData[currentLang].redirect);
        box.appendChild(yes);
        box.appendChild(no);
        chat.appendChild(box);
    },500);
}

/* ================= UI ================= */
function botReply(text){
    let chat = document.getElementById("chat-content");

    let msg = document.createElement("div");
    msg.className = "bot-msg";

    chat.appendChild(msg);

    let i = 0;

    function type(){
        if(i < text.length){
            msg.innerHTML = "🤖 " + text.substring(0, i + 1);
            i++;
            setTimeout(type, 18); // smoother
        }
    }

    type();

    chat.scrollTop = chat.scrollHeight;
}

function addMessage(text, sender){
    let chat = document.getElementById("chat-content");

    let msg = document.createElement("div");
    msg.className = sender === "user" ? "user-msg" : "bot-msg";

    msg.innerText = (sender==="user"?"👤 ":"🤖 ") + text;

    chat.appendChild(msg);
    chat.scrollTop = chat.scrollHeight;
}

/* ================= INIT ================= */
window.onload = updateUI;

// function showSuggestions(){
//     let chat = document.getElementById("chat-content");

//     let box = document.createElement("div");
//     box.style.marginTop = "10px";

//     box.innerHTML = `
//         <button onclick="quickAsk('attendance')">📅</button>
//         <button onclick="quickAsk('leave')">🏖️</button>
//         <button onclick="quickAsk('documents')">📄</button>
//     `;

//     chat.appendChild(box);
// }

function changeMood(){
    let moods = [
        "linear-gradient(135deg,#2dd4bf,#0f766e)",
        "linear-gradient(135deg,#6366f1,#312e81)",
        "linear-gradient(135deg,#f59e0b,#b45309)",
        "linear-gradient(135deg,#ef4444,#7f1d1d)"
    ];

    document.querySelector(".chat-header").style.background =
        moods[Math.floor(Math.random()*moods.length)];
}
function getGreeting(){
    let h = new Date().getHours();
    if(h < 12) return "Good Morning ☀️";
    if(h < 18) return "Good Afternoon 🌤️";
    return "Good Evening 🌙";
}

document.addEventListener("keydown", (e)=>{
    if(e.key === "/"){
        document.getElementById("user-input").focus();
    }
});
function showSmartCards(){
    let bar = document.getElementById("suggestion-bar");

    bar.innerHTML = `
        <span onclick="quickAsk('attendance')" class="chip">📅 Attendance</span>
        <span onclick="quickAsk('leave')" class="chip">🏖️ Leave</span>
        <span onclick="quickAsk('documents')" class="chip">📄 Docs</span>
    `;
}