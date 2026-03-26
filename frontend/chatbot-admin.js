let currentLang = "en";

/* ========= LANGUAGE ========= */
const langData = {
    en: {
        welcome: "Welcome Admin! How can I help you?",
        redirect: "Shall I open this page?",
        yes: "Yes",
        no: "No",
        redirecting: "Opening page...",
        placeholder: "Ask something..."
    },
    ta: {
        welcome: "வரவேற்கிறேன் Admin! எப்படி உதவலாம்?",
        redirect: "இந்தப் பக்கத்தை திறக்கவா?",
        yes: "ஆம்",
        no: "இல்லை",
        redirecting: "திறக்கப்படுகிறது...",
        placeholder: "எதையாவது கேளுங்கள்..."
    },
    hi: {
        welcome: "स्वागत है Admin! मैं कैसे मदद कर सकता हूँ?",
        redirect: "क्या इस पेज को खोलूं?",
        yes: "हाँ",
        no: "नहीं",
        redirecting: "पेज खुल रहा है...",
        placeholder: "कुछ पूछें..."
    }
};

/* ========= UI ========= */
function toggleChatbot(){
    let box = document.getElementById("chatbot-box");
    box.style.display = box.style.display === "flex" ? "none" : "flex";

    if(box.style.display === "flex"){
        document.getElementById("chat-content").innerHTML = "";
        addMessage(langData[currentLang].welcome);
    }
}

function changeLanguage(){
    currentLang = document.getElementById("language").value;
    document.getElementById("user-input").placeholder = langData[currentLang].placeholder;
}

/* ========= MESSAGE ========= */
function addMessage(text, sender="bot"){
    let chat = document.getElementById("chat-content");
    let msg = document.createElement("div");

    msg.className = sender === "user" ? "user-msg" : "bot-msg";
    msg.innerText = (sender==="user"?"👤 ":"🤖 ") + text;

    chat.appendChild(msg);
    chat.scrollTop = chat.scrollHeight;
}

/* ========= SEND ========= */
function sendMessage(){
    let input = document.getElementById("user-input");
    let text = input.value.toLowerCase();
    if(!text) return;

    addMessage(input.value,"user");
    input.value="";

    processQuery(text);
}

function quickAsk(type){
    processQuery(type);
}

/* ========= INTENT ========= */
function detectIntent(text){
    if(text.includes("employee")) return "employees";
    if(text.includes("attendance")) return "attendance";
    if(text.includes("shift")) return "shift";
    if(text.includes("payroll")) return "payroll";
    if(text.includes("notification")) return "notifications";
    if(text.includes("document")) return "documents";

    return "unknown";
}

/* ========= PAGE MAP ========= */
const pageMap = {
    employees: "add-emp",
    attendance: "attendence",
    shift: "shift-assignment",
    payroll: "payroll",
    notifications: "notifications-admin",
    documents: "admin-documents"
};

/* ========= CORE ========= */
function processQuery(text){
    let intent = detectIntent(text);

    if(intent === "unknown"){
        addMessage("I didn’t understand. Try 'employees', 'payroll', etc.");
        return;
    }

    addMessage("Opening " + intent + "...");

    askRedirect(intent);
}

/* ========= REDIRECT ========= */
function askRedirect(intent){
    let page = pageMap[intent];
    if(!page) return;

    setTimeout(()=>{
        addMessage(langData[currentLang].redirect);

        let chat = document.getElementById("chat-content");

        let box = document.createElement("div");

        let yes = document.createElement("button");
        let no = document.createElement("button");

        yes.innerText = langData[currentLang].yes;
        no.innerText = langData[currentLang].no;

        yes.onclick = () => {
            addMessage(langData[currentLang].redirecting);

            setTimeout(()=>{
                redirectTo(page); // ✅ SAME AS DASHBOARD
            },500);
        };

        no.onclick = () => {
            addMessage("Okay 👍");
        };

        box.appendChild(yes);
        box.appendChild(no);

        chat.appendChild(box);
    },800);
}

/* ========= INIT ========= */
setTimeout(()=>{
    document.body.classList.add("admin-mode"); // 🔵 blue theme
},100);
function updateAdminButtons(){

    const container = document.querySelector(".chat-options");

    if(!container) return;

    container.innerHTML = `
        <button onclick="quickAsk('employees')">Employees</button>
        <button onclick="quickAsk('attendance')">Attendance</button>
        <button onclick="quickAsk('payroll')">Payroll</button>
    `;
}

setTimeout(()=>{
    document.body.classList.add("admin-mode"); // blue theme
    updateAdminButtons(); // 🔥 replace employee buttons
},200);
function updateAdminUI(){

    // 🔹 Change buttons
    const options = document.querySelector(".chat-options");

    if(options){
        options.innerHTML = `
            <button onclick="quickAsk('employees')">Employees</button>
            <button onclick="quickAsk('attendance')">Attendance</button>
            <button onclick="quickAsk('payroll')">Payroll</button>
        `;
    }

    // 🔹 Change title
    const title = document.getElementById("chat-title");
    if(title){
        title.innerText = "🤖 Admin Assistant";
    }
}
setTimeout(()=>{
    document.body.classList.add("admin-mode"); // blue
    updateAdminUI(); // 🔥 THIS FIXES YOUR ISSUE
},300);