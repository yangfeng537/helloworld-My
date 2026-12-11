/**
 * Hello World 网站 - 本地 Express 服务器入口
 *
 * 功能：
 * 1. 托管 public 目录下的静态页面（index.html / style.css / app.js）
 * 2. 提供 /api/time 接口，返回北京时间（Asia/Shanghai）JSON
 *
 * 说明：部署到 Vercel 时，请求由 api/index.js 与 api/time.js 两个
 * Serverless Function 承接；本文件用于本地 `npm start` 调试。
 */
const express = require("express");
const path = require("path");

const PORT = process.env.PORT || 3000;

// 以北京时间（UTC+8）格式化，避免服务器时区为 UTC 时慢 8 小时
function formatTime(d) {
  const pad = (n) => String(n).padStart(2, "0");
  const bj = new Date(d.getTime() + 8 * 60 * 60 * 1000);
  return `${bj.getUTCFullYear()}-${pad(bj.getUTCMonth() + 1)}-${pad(bj.getUTCDate())} ${pad(bj.getUTCHours())}:${pad(bj.getUTCMinutes())}:${pad(bj.getUTCSeconds())}`;
}

const app = express();

// 将 public 目录托管为静态资源目录
app.use(express.static(path.join(__dirname, "public")));

// 接口：返回当前北京时间
app.get("/api/time", (req, res) => {
  const now = new Date();
  res.json({
    serverTime: formatTime(now),
    timestamp: now.toISOString(),
    timezone: "Asia/Shanghai",
  });
});

// 启动本地服务器并监听端口
app.listen(PORT, () => {
  console.log(`✅ 服务器已启动：http://localhost:${PORT}`);
  console.log(`   按 Ctrl + C 可以停止服务器`);
});
