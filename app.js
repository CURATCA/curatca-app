const screen = document.getElementById("screen");
const tabs = document.querySelectorAll(".tabs button");

const ACCESS_CODE = "CURATCA2026"; // change this
let unlocked = localStorage.getItem("curatca_unlocked") === "1";

function render(tab) {
  if (!unlocked && tab !== "home") tab = "home";

  if (tab === "home") {
    screen.innerHTML = `
      <h2>Welcome to CURATCA</h2>
      <p>Union member hub for news, events, discounts and your digital membership card.</p>
      <div class="cardbox">
        <div class="badge">Member Access</div>
        <p class="small" style="text-align:left; opacity:1;">Enter access code to unlock member area:</p>
        <input id="code" placeholder="Access code" />
        <button class="btn btn-primary" id="unlockBtn">Unlock</button>
        <div class="small">© CURATCA. All Rights Reserved.</div>
      </div>
    `;
    document.getElementById("unlockBtn").onclick = () => {
      const code = document.getElementById("code").value.trim();
      if (code === ACCESS_CODE) {
        localStorage.setItem("curatca_unlocked", "1");
        unlocked = true;
        render("card");
      } else {
        alert("Wrong code. Contact CURATCA.");
      }
    };
  }

  if (tab === "card") {
    screen.innerHTML = `
      <h2>MY CURATCA</h2>
      <div class="cardbox">
        <p><b>FULL NAME</b> (placeholder)</p>
        <p>Member ID: <b>CUR-000123</b></p>
        <p>Status: <b>ACTIVE</b></p>
        <p>Valid Until: <b>2026-12-31</b></p>
        <div class="small">[QR code placeholder]</div>
      </div>
      <div class="small">© CURATCA. All Rights Reserved.</div>
    `;
  }

  if (tab === "news") {
    screen.innerHTML = `
      <h2>News</h2>
      <div class="list">
        <div class="item"><b>Negotiations Update</b><br><span class="small">2026-01-03</span><p>Short update text...</p></div>
        <div class="item"><b>Safety Notice</b><br><span class="small">2026-01-01</span><p>Short update text...</p></div>
      </div>
    `;
  }

  if (tab === "events") {
    screen.innerHTML = `
      <h2>Events</h2>
      <div class="list">
        <div class="item"><b>Member Meeting</b><br><span class="small">2026-01-15 19:00</span><p>Location + details...</p></div>
        <div class="item"><b>Training Session</b><br><span class="small">2026-02-01</span><p>Details...</p></div>
      </div>
    `;
  }
}

tabs.forEach(btn => btn.addEventListener("click", () => render(btn.dataset.tab)));
render("home");
