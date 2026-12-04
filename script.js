(function () {
  var SOUND_FILE = "faahhh.mp3";
  var MAX_WAIT = 4000;  

  var link = document.getElementById("bait-link");
  if (!link) return;

  function playBeeps() {
    var Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return 0;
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
    return beeps * step * 1000;
  }

  link.addEventListener("click", function (e) {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();

    var done = false;
    function go() {
      if (done) return;
      done = true;
      window.location.href = link.href;
    }
    var cap = setTimeout(go, MAX_WAIT);

    var audio = new Audio(SOUND_FILE);
    audio.addEventListener("ended", function () { clearTimeout(cap); go(); });

    var started = audio.play();
    if (started && started.catch) {
      started.catch(function () {
        clearTimeout(cap);
        var wait = 0;
        try { wait = playBeeps(); } catch (err) { wait = 0; }
        setTimeout(go, wait + 50);
      });
    }
  });
})();
