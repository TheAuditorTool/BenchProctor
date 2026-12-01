// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function collectThreshold(req, res) {
  const synopsis = req.cookies.session_token || "";
  const capture = (v) => () => String(v).trim();
  const readInput = capture(synopsis);
  const citation = readInput();
  childProcess.exec("echo " + citation, (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { collectThreshold };
