/**
 * 前端脚本：
 * 1. 每 1 秒请求 /api/time 接口，刷新北京时间显示
 * 2. 根据当前时间显示问候语、计算今年第几天
 * 3. 提供“打招呼”和“复制网址”两个小工具
 */

const WEEK = ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"];

function pad(n) {
  return String(n).padStart(2, "0");
}

// 由 ISO 时间戳换算出北京时间（UTC+8）
function toBeijing(iso) {
  return new Date(new Date(iso).getTime() + 8 * 60 * 60 * 1000);
}

function greetingByHour(h) {
  if (h < 6) return "夜深了，注意休息 🌙";
  if (h < 9) return "早上好，元气满满 ☀️";
  if (h < 12) return "上午好，专注学习 💪";
  if (h < 14) return "中午好，记得吃饭 🍚";
  if (h < 18) return "下午好，继续加油 🌿";
  return "晚上好，辛苦啦 🌆";
}

function dayOfYear(bj) {
  const start = new Date(bj.getUTCFullYear(), 0, 1);
  const diff = bj - start;
  return Math.floor(diff / (24 * 60 * 60 * 1000)) + 1;
}

async function refreshTime() {
  try {
    const res = await fetch("/api/time", { cache: "no-store" });
    const data = await res.json();
    const bj = toBeijing(data.timestamp);

    const timeStr = `${bj.getUTCFullYear()}-${pad(bj.getUTCMonth() + 1)}-${pad(bj.getUTCDate())} ${pad(bj.getUTCHours())}:${pad(bj.getUTCMinutes())}:${pad(bj.getUTCSeconds())}`;
    document.getElementById("serverTime").textContent = timeStr;
    document.getElementById("dateLine").textContent =
      `${bj.getUTCFullYear()} 年 ${bj.getUTCMonth() + 1} 月 ${bj.getUTCDate()} 日 · ${WEEK[bj.getUTCDay()]}`;
    document.getElementById("greeting").textContent = greetingByHour(bj.getUTCHours());
    document.getElementById("dayCount").textContent =
      `${bj.getUTCFullYear()} 年第 ${dayOfYear(bj)} 天`;
  } catch (e) {
    // 接口暂时不可用时保留原显示，不报错
  }
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 1800);
}

// 打招呼
document.getElementById("greetBtn").addEventListener("click", () => {
  showToast("你好，我是马杨，欢迎来到我的网站 👋");
});

// 复制当前网址
document.getElementById("copyBtn").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(location.href);
    showToast("网址已复制 📋");
  } catch (e) {
    showToast("复制失败，请手动复制地址栏网址");
  }
});

// 页面加载后立即获取一次，之后每 1 秒刷新
refreshTime();
setInterval(refreshTime, 1000);
