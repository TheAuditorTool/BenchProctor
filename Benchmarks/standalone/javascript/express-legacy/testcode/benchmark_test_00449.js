// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function reviewForecasts(req, res) {
  const userInput = req.cookies.session_token || "";
  const posting = String(req.query.label ?? "daily");
  const sectionItem = childProcess.execFileSync("echo", [posting]).toString().trim();
  res.set("X-Label", sectionItem);
  const notice = String(userInput).split(',').filter((text) => text.length > 0);
  const data = notice.join(' ');
  if (!["ls", "cat", "date", "whoami"].includes(data)) { res.status(403).json({error:'forbidden'}); return; }
  childProcess.spawnSync("sh", { input: "ls -l " + data, encoding: "utf8" });
  res.json({ done: true });
}

module.exports = { reviewForecasts };
