const $ = s => document.querySelector(s);

const mainPage = $("#mainPage");
const celebration = $("#celebration");
const letterPage = $("#letterPage");

const yes = $("#yes");
const no = $("#no");
const envelope = $("#envelope");
const reasons = $("#reasons");
const music = $("#music");

let noCount = 0;

const msgs = [
  "I love your smile",
  "I love your laugh",
  "I love your beautiful eyes",
  "I love how kind you are",
  "I love how caring you are",
  "I love how you always make me smile",
  "I love how you make my day better",
  "I love how you listen to me",
  "I love how you understand me",
  "I love how you support me",
  "I love your honesty",
  "I love your loyalty",
  "I love your heart", 
  "I love your personality", 
  "I love how thoughtful you are", 
  "I love how patient you are", 
  "I love how you make me laugh", 
  "I love talking to you",
  "I love spending time with you", 
  "I love making memories with you", 
  "I love how you believe in me", 
  "I love how you encourage me",
  "I love your bf", 
  "I love your strength", 
  "I love your intelligence",
  "I love your sense of humor", 
  "I love how genuine you are",
  "I love how respectful you are",
  "I love how sweet you are",
  "I love how you brighten my day",
  "I love how you remember the little things",
  "I love how you make me feel special",
  "I love your hugs", "I love your voice",
  "I love your excitement", 
  "I love your positivity", 
  "I love how you always try your best", 
  "I love your determination",
  "I love your compassion", 
  "I love your generosity",
  "I love how comfortable I feel with you", 
  "I love that I can be myself around you", 
  "I love how safe you make me feel", 
  "I love your silly side",
  "I love your serious side", 
  "I love how you cheer me up", 
  "I love your little habits", 
  "I love how unique you are", 
  "I love how you inspire me", 
  "I love our good morning messages", 
  "I love our late-night conversations", 
  "I love our inside jokes", 
  "I love how we understand each other", 
  "I love every memory we've made", 
  "I love every moment with you", 
  "I love your smile when you're happy", 
  "I love seeing you excited", 
  "I love your beautiful soul", 
  "I love your beautiful heart", 
  "I love your optimism", 
  "I love your honesty with me", 
  "I love your trust in me", 
  "I love how you make ordinary moments special", 
  "I love how you notice the little things", 
  "I love how you care about others", 
  "I love your respect for everyone", 
  "I love how you motivate me", 
  "I love how you never stop being yourself", 
  "I love your confidence in us", 
  "I love dreaming about our future", 
  "I love laughing with you", 
  "I love learning from you", 
  "I love every conversation we have", 
  "I love how you make life more exciting", 
  "I love how you make me want to be better", 
  "I love your smile when you see me", 
  "I love how happy you make me", 
  "I love how peaceful I feel with you", 
  "I love how lucky you make me feel", 
  "I love your caring words", 
  "I love your warm heart", 
  "I love how you never fail to amaze me", 
  "I love your beautiful mind", 
  "I love how you respect me", 
  "I love how you appreciate me", 
  "I love how you make me feel loved", 
  "I love your confidence in my dreams", 
  "I love how we grow together", 
  "I love every little thing about you", 
  "I love that you're my favorite person", 
  "I love the happiness you bring into my life", 
  "I love that I found you", 
  "I love how you're always on my mind", 
  "I love how every day is better because of you", 
  "I love the way you make me feel", 
  "I love everything we've shared together", 
  "I love everything we're going to experience together", 
  "I love you for every reason I can name",
  "I love you for a million more reasons that words could never explain"

];

// ---------- 100 Reasons ----------
function makeReasons() {
  if (!reasons) return;
  let html = "";
  for (let i = 1; i <= 100; i++) {
    html += `<p>${i}. ${msgs[(i - 1) % msgs.length]}</p>`;
  }
  reasons.innerHTML = html;
}

// ---------- Floating Hearts ----------
function heart() {
  const h = document.createElement("div");
  h.innerHTML = "❤";
  h.style.position = "fixed";
  h.style.left = Math.random() * innerWidth + "px";
  h.style.bottom = "-30px";
  h.style.fontSize = 15 + Math.random() * 18 + "px";
  h.style.color = `hsl(${330 + Math.random() * 25},90%,65%)`;
  h.style.pointerEvents = "none";
  h.style.zIndex = "999";

  document.body.appendChild(h);

  h.animate(
    [
      {
        transform: "translateY(0) scale(1)",
        opacity: 1
      },
      {
        transform: `translate(${(Math.random() - .5) * 150}px,-${innerHeight + 100}px) scale(.3)`,
        opacity: 0
      }
    ],
    {
      duration: 4000,
      easing: "linear"
    }
  );

  setTimeout(() => h.remove(), 4000);
}

setInterval(heart, 300);

// ---------- Confetti ----------
function boom() {
  if (typeof confetti === "function") {
    confetti({
      particleCount: 180,
      spread: 90,
      origin: { y: 0.6 }
    });

    setTimeout(() => {
      confetti({
        particleCount: 120,
        spread: 120,
        origin: { y: 0.4 }
      });
    }, 250);

    return;
  }

  for (let i = 0; i < 150; i++) {
    const c = document.createElement("div");
    c.style.position = "fixed";
    c.style.left = Math.random() * innerWidth + "px";
    c.style.top = "-20px";
    c.style.width = c.style.height = 8 + "px";
    c.style.background = `hsl(${Math.random() * 360},90%,60%)`;
    c.style.pointerEvents = "none";
    c.style.zIndex = "9999";

    document.body.appendChild(c);

    c.animate(
      [
        { transform: "translateY(0)", opacity: 1 },
        {
          transform: `translate(${(Math.random() - .5) * 250}px,${innerHeight + 80}px) rotate(${Math.random() * 720}deg)`,
          opacity: 0
        }
      ],
      {
        duration: 2500 + Math.random() * 1500,
        easing: "ease-out"
      }
    );

    setTimeout(() => c.remove(), 4000);
  }
}

// ---------- Moving No Button ----------
function moveNo() {
  noCount++;

  no.style.position = "fixed";
  no.style.left =
    Math.random() * (window.innerWidth - no.offsetWidth - 20) + "px";
  no.style.top =
    Math.random() * (window.innerHeight - no.offsetHeight - 20) + "px";

  yes.style.transform = `scale(${Math.min(1 + noCount * 0.12, 2.5)})`;
}

no.addEventListener("mouseenter", moveNo);
no.addEventListener("click", moveNo);

// ---------- YES ----------
yes.addEventListener("click", () => {
  boom();

  mainPage.classList.add("hidden");
  celebration.classList.remove("hidden");

  if (music) {
    music.play().catch(() => {});
  }
});

// ---------- Envelope ----------
envelope.addEventListener("click", () => {
  envelope.style.transform = "scale(1.2) rotate(8deg)";

  setTimeout(() => {
    celebration.classList.add("hidden");
    letterPage.classList.remove("hidden");
    window.scrollTo(0, 0);
  }, 500);
});

makeReasons();