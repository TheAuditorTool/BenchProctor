// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function reserveTasks(req, res) {
  const userInput = req.cookies.session_token || "";
  const [data] = String(userInput).split(',');
  childProcess.exec("echo " + data, (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = reserveTasks;
