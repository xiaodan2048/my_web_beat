// ===== 根据时间显示问候语 =====
function showGreeting() {
  const hour = new Date().getHours();
  let text = "祝你有个愉快的一天！";
  if (hour < 6) text = "夜深了，注意休息～";
  else if (hour < 12) text = "早上好，新的一天加油！";
  else if (hour < 14) text = "中午好，记得吃午饭哦～";
  else if (hour < 18) text = "下午好，继续努力！";
  else text = "晚上好，今天辛苦啦！";
  document.getElementById("greeting").textContent = text;
}

// ===== 夜间模式切换 =====
function initTheme() {
  const btn = document.getElementById("themeBtn");

  // 记住用户上次的选择
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    btn.textContent = "☀️ 切换白天模式";
  }

  btn.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark");
    btn.textContent = isDark ? "☀️ 切换白天模式" : "🌙 切换夜间模式";
    localStorage.setItem("theme", isDark ? "dark" : "light");
  });
}

// 页面加载后执行
showGreeting();
initTheme();
