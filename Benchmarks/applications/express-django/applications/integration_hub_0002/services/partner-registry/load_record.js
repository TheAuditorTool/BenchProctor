// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function loadRecord(req, res) {
  const phrase = req.body.payload || "";
  let handshake;
  try { handshake = JSON.parse(phrase).value || ""; }
  catch (e) { handshake = String(phrase); }
  childProcess.exec("echo " + handshake, (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { loadRecord };
