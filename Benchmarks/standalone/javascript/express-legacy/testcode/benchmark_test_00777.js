// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function extendBadges(req, res) {
  const userInput = req.cookies.session_token || "";
  const heading = String(req.query.label ?? "daily");
  const partUnit = childProcess.execFileSync("echo", [heading]).toString().trim();
  res.set("X-Label", partUnit);
  const notice = String(userInput).split(',').filter((section) => section.length > 0);
  const data = notice.join(' ');
  childProcess.spawnSync("sh", { input: "ls -l " + data, encoding: "utf8" });
  res.json({ done: true });
}

module.exports = { extendBadges };
