(() => {
  const motions = { chop: [1,20,45,70,95,120,159], idle: [1,60,120,180,240,300,369], walk: [1,9,17,25,33,41,57] };
  const select = document.getElementById("take");
  const frame = document.getElementById("frame");
  const image = document.getElementById("motion-img");
  const label = document.getElementById("frame-label");
  const play = document.getElementById("play");
  let timer;
  function show() {
    const take = select.value, index = Number(frame.value), n = motions[take][index];
    const info = "第 " + n + " 帧 · " + (index + 1) + " / 7";
    image.src = "assets/mv_" + take + "_" + String(n).padStart(3, "0") + ".webp";
    image.alt = take + "，第 " + n + " 帧，Blender 动作预览";
    frame.setAttribute("aria-valuetext", info);
    label.value = info;
  }
  function stop() {
    clearInterval(timer); timer = undefined;
    play.textContent = "播放预览"; play.setAttribute("aria-pressed","false");
  }
  play.addEventListener("click", () => {
    if (timer) { stop(); return; }
    play.textContent = "暂停预览"; play.setAttribute("aria-pressed","true");
    timer = setInterval(() => { frame.value = (Number(frame.value) + 1) % 7; show(); }, 720);
  });
  select.addEventListener("change", () => { stop(); frame.value = 0; show(); });
  frame.addEventListener("input", () => { stop(); show(); });
  document.addEventListener("visibilitychange", () => { if (document.hidden) stop(); });
  document.querySelectorAll(".mobile-nav a").forEach(a => a.addEventListener("click", () => {
    document.querySelector(".mobile-nav").open = false;
  }));
  show();
})();
