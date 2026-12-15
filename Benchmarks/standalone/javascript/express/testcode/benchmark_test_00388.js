// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function updateBids(req, res) {
  const userInput = req.cookies.session_token || "";
  const parts = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data = parts.join(',');
  childProcess.execFile("echo", [String(data)], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { updateBids };
