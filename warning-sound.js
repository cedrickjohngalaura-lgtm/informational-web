(function () {
  var SOUND_FILE = "faahhh.mp3";
  var done = false, hint = null;
  var EVENTS = ["pointerdown", "keydown", "touchstart"];

  function finish() {
    done = true;
    EVENTS.forEach(function (ev) { window.removeEventListener(ev, retry, true); });
    if (hint && hint.parentNode) hint.parentNode.removeChild(hint);
  }

  function waitForInteraction() {
    EVENTS.forEach(function (ev) { window.addEventListener(ev, retry, true); });
    if (!hint) {
      hint = document.createElement("p");
      hint.className = "small";
      hint.setAttribute("role", "status");
      hint.textContent = "Click anywhere to play the alert sound.";
      var box = document.querySelector(".warning-box");
      if (box) box.appendChild(hint);
    }
  }

  function retry() { if (!done) tryPlay(); }

  function playBeeps() {
    var Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    var ctx = new Ctx(), now = ctx.currentTime, beeps = 4, step = 0.22;
    for (var i = 0; i < beeps; i++) {
      var osc = ctx.createOscillator(), gain = ctx.createGain();
      osc.type = "square";
      osc.frequency.value = i % 2 === 0 ? 880 : 620;
      gain.gain.setValueAtTime(0.0001, now + i * step);
      gain.gain.exponentialRampToValueAtTime(0.15, now + i * step + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * step + step - 0.02);
      osc.connect(gain); gain.connect(ctx.destination);
      osc.start(now + i * step); osc.stop(now + i * step + step);
    }
    if (ctx.state === "suspended") {
      waitForInteraction();
      EVENTS.forEach(function (ev) {
        window.addEventListener(ev, function () { ctx.resume(); finish(); }, { once: true, capture: true });
      });
    } else {
      finish();
    }
  }

  function tryPlay() {
    var audio = new Audio(SOUND_FILE);
    var p = audio.play();
    if (p && p.then) {
      p.then(finish).catch(function (err) {
        if (err && err.name === "NotAllowedError") {
          waitForInteraction();           
        } else {
          done = true; playBeeps();        
        }
      });
    } else {
      finish();
    }
  }

  tryPlay();
})();

/* SECURITY POPUP */

(function () {

    var popup = document.getElementById("securityPopup");
    var close = document.getElementById("closePopup");
    var later = document.getElementById("laterPopup");

    if (!popup) return;

    // Show popup after 3 seconds
    setTimeout(function () {
        popup.classList.add("show");
    }, 3000);

    // Close popup using X button
    close.addEventListener("click", function () {
        popup.classList.remove("show");
    });

    // Close popup using Maybe Later
    later.addEventListener("click", function () {
        popup.classList.remove("show");
    });

    // Close popup when clicking outside
    popup.addEventListener("click", function (e) {
        if (e.target === popup) {
            popup.classList.remove("show");
        }
    });

})();
