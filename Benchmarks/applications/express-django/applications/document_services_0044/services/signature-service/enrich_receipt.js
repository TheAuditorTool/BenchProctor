// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function enrichReceipt(req, res) {
  const phrase = req.headers.referer || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const dossier = normalize(phrase);
  childProcess.execFile("echo", [String(dossier)], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { enrichReceipt };
