// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function reviewRegistrations(req, res) {
  const userInput = req.cookies.session_token || "";
  const [data] = String(userInput).split(',');
  childProcess.execFile("echo", [String(data)], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { reviewRegistrations };
