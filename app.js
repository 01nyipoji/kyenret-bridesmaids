(() => {
  const settings = window.WEDDING_SETTINGS;
  const bridesmaids = window.BRIDESMAIDS;
  const params = new URLSearchParams(window.location.search);
  const requestedId = (params.get("to") || "").toLowerCase().trim();
  const guest = bridesmaids[requestedId];

  const $ = (id) => document.getElementById(id);
  const invitation = $("invitation");
  const successCard = $("successCard");

  if (!guest) {
    $("recipientLabel").textContent = "SPECIAL PERSON";
    $("personalMessage").textContent =
      "This invitation link needs a little update. Please check the link the bride sent you.";
    $("friendPhoto").classList.add("hidden");
    $("photoCaption").textContent = "A little surprise is being prepared for you";
    $("yesButton").disabled = true;
    $("noButton").classList.add("hidden");
    $("tinyNote").textContent = "Ask the bride for your personal invitation link.";
  } else {
    document.title = `A question for ${guest.name}`;
    $("recipientLabel").textContent = guest.name.toUpperCase();
    $("friendPhoto").src = guest.photo;
    $("friendPhoto").alt = `A photo of the bride and ${guest.name}`;
    $("photoCaption").textContent = guest.caption || "A favourite memory with you";
    $("personalMessage").textContent = guest.message;
    $("successName").textContent = guest.name + "!";
  }

  $("brideName").textContent = settings.brideName;
  if (settings.musicFile) $("backgroundMusic").src = settings.musicFile;
  $("groupLink").href = settings.whatsappGroupLink;
  const date = settings.weddingDate ? new Date(settings.weddingDate) : null;
  const validWeddingDate = date && !Number.isNaN(date.getTime());
  $("weddingDateLabel").textContent = validWeddingDate
    ? date.toLocaleDateString(undefined, { day: "numeric", month: "long", year: "numeric" })
    : "Wedding date to be confirmed";

  if (validWeddingDate) startCountdown();

  // Music starts only after a visitor chooses to play it (browser autoplay restrictions).
  const audio = $("backgroundMusic");
  $("musicToggle").addEventListener("click", async () => {
    try {
      if (audio.paused) {
        await audio.play();
        $("musicLabel").textContent = "Pause music";
        $("musicToggle").setAttribute("aria-label", "Pause background music");
      } else {
        audio.pause();
        $("musicLabel").textContent = "Play our song";
        $("musicToggle").setAttribute("aria-label", "Play background music");
      }
    } catch {
      $("musicLabel").textContent = "Add music file";
    }
  });

  // The NO button dodges the pointer/finger; it never blocks the YES button.
  const noButton = $("noButton");
  let noCount = 0;
  function dodgeNoButton() {
    if (!guest) return;
    noCount++;
    const area = $("invitation").getBoundingClientRect();
    const button = noButton.getBoundingClientRect();
    const maxX = Math.max(0, area.width - button.width - 24);
    const maxY = Math.max(0, area.height - button.height - 24);
    const x = Math.random() * maxX;
    const y = Math.random() * maxY;
    noButton.style.position = "absolute";
    noButton.style.left = `${x}px`;
    noButton.style.top = `${Math.min(y + 360, maxY)}px`;
    noButton.textContent = ["No 🙈", "Are you sure?", "Think again!", "You can't escape!", "Just say YES!"][Math.min(noCount, 4)];
    $("tinyNote").textContent = "That button seems to have other plans...";
  }
  noButton.addEventListener("pointerenter", dodgeNoButton);
  noButton.addEventListener("click", (event) => {
    event.preventDefault();
    dodgeNoButton();
  });
  noButton.addEventListener("touchstart", (event) => {
    event.preventDefault();
    dodgeNoButton();
  }, { passive: false });

  $("yesButton").addEventListener("click", () => {
    if (!guest) return;
    invitation.classList.add("hidden");
    successCard.classList.remove("hidden");
    launchConfetti();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  function startCountdown() {
    const update = () => {
      const now = new Date();
      const diff = date - now;
      if (!validWeddingDate || Number.isNaN(diff)) return;
      if (diff <= 0) {
        $("countdown").innerHTML = "<p class='countdown-ended'>The big day is here! ♡</p>";
        return;
      }
      const days = Math.floor(diff / 86400000);
      const hours = Math.floor((diff % 86400000) / 3600000);
      const minutes = Math.floor((diff % 3600000) / 60000);
      const seconds = Math.floor((diff % 60000) / 1000);
      $("days").textContent = days;
      $("hours").textContent = hours;
      $("minutes").textContent = minutes;
      $("seconds").textContent = seconds;
    };
    update();
    window.setInterval(update, 1000);
  }

  function launchConfetti() {
    const canvas = $("confetti");
    const ctx = canvas.getContext("2d");
    const resize = () => {
      canvas.width = window.innerWidth * devicePixelRatio;
      canvas.height = window.innerHeight * devicePixelRatio;
      ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize, { once: true });
    const pieces = Array.from({ length: 150 }, () => ({
      x: Math.random() * window.innerWidth,
      y: -20 - Math.random() * window.innerHeight,
      size: 4 + Math.random() * 7,
      speed: 2 + Math.random() * 4,
      drift: (Math.random() - 0.5) * 2,
      rotation: Math.random() * 6,
      spin: (Math.random() - 0.5) * 0.15,
      color: ["#c77c83", "#e7b7ae", "#d9c5a1", "#9d7c83", "#f3d9d3"][Math.floor(Math.random() * 5)]
    }));
    let frame = 0;
    function draw() {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      pieces.forEach(p => {
        p.y += p.speed;
        p.x += p.drift;
        p.rotation += p.spin;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 1.5);
        ctx.restore();
      });
      frame++;
      if (frame < 240) requestAnimationFrame(draw);
      else ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
    draw();
  }
})();
