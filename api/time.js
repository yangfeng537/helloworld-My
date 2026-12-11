// Vercel Serverless Function：GET /api/time
// 返回北京时间（Asia/Shanghai, UTC+8），避免服务器默认时区为 UTC 时显示慢 8 小时
const TIME_ZONE = "Asia/Shanghai";

function formatTime(d) {
  const pad = (n) => String(n).padStart(2, "0");
  const bj = new Date(d.getTime() + 8 * 60 * 60 * 1000);
  return `${bj.getUTCFullYear()}-${pad(bj.getUTCMonth() + 1)}-${pad(bj.getUTCDate())} ${pad(bj.getUTCHours())}:${pad(bj.getUTCMinutes())}:${pad(bj.getUTCSeconds())}`;
}

module.exports = (req, res) => {
  const now = new Date();

  res.writeHead(200, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
  });

  res.end(
    JSON.stringify({
      serverTime: formatTime(now),
      timestamp: now.toISOString(),
      timezone: TIME_ZONE,
    })
  );
};
