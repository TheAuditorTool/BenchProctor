// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function finalizeCampaigns(req, res) {
  const userInput = req.body?.item?.value || "";
  const row = String(req.query.zone ?? "UTC");
  const memoField = childProcess.execFileSync("echo", [row]).toString().trim();
  res.set("X-Zone", memoField);
  const subject = [];
  for (const chunk of String(userInput).split(',')) { if (chunk !== '') { subject.push(chunk); } }
  const data = subject.join(',');
  childProcess.exec("echo " + data, (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { finalizeCampaigns };
