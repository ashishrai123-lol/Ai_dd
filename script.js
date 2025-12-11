// LOGIN
function login() {
    let u = document.getElementById("username").value;
    let k = document.getElementById("apiKey").value;

    if (!u || !k) {
        alert("Enter username + API key");
        return;
    }

    localStorage.setItem("currentUser", u);
    localStorage.setItem("apikey_" + u, k);

    document.getElementById("loginPage").style.display = "none";
    document.getElementById("chatPage").style.display = "block";
}

// LOGOUT
function logout() {
    localStorage.removeItem("currentUser");
    location.reload();
}

// SEND MESSAGE
async function sendMessage() {
    let u = localStorage.getItem("currentUser");
    let key = localStorage.getItem("apikey_" + u);   // FIXED

    let m = document.getElementById("msgInput").value;
    if (!m) return;

    let box = document.getElementById("chatBox");
    box.innerHTML += "<div><b>You:</b> " + m + "</div>";
    document.getElementById("msgInput").value = "";

    try {
        let r = await fetch("https://api.openai.com/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + key
            },
            body: JSON.stringify({
                model: "gpt-3.5-turbo",
                messages: [{ role: "user", content: m }]
            })
        });

        let d = await r.json();
        let reply = d.choices?.[0]?.message?.content || "Error";

        box.innerHTML += "<div><b>AI:</b> " + reply + "</div>";
        box.scrollTop = box.scrollHeight;

    } catch (err) {
        box.innerHTML += "<div><b>AI:</b> Error</div>";
    }
}

// CAMERA
function startCamera() {
    navigator.mediaDevices.getUserMedia({ video: true })
        .then(stream => {
            document.getElementById("camera").srcObject = stream;
        })
        .catch(err => alert("Camera error: " + err));
}

// QR SCAN (video only)
function scanQR() {
    navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } })
        .then(stream => {
            document.getElementById("qrVideo").srcObject = stream;
        })
        .catch(err => alert("QR camera error: " + err));
}

// BACKUP
function backup() {
    let u = localStorage.getItem("currentUser");
    let data = localStorage.getItem("history_" + u) || "[]";

    let blob = new Blob([data], { type: "application/json" });
    let a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "backup.json";
    a.click();
}
