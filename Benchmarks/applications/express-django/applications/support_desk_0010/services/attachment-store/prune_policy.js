// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function prunePolicy(req, res) {
  const snippet = req.body?.item?.value || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const inquiry = normalize(snippet);
  if (!["ls", "cat", "date", "whoami"].includes(inquiry)) { res.status(403).json({error:'forbidden'}); return; }
  const grievance = inquiry;
  childProcess.exec("echo " + grievance, (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { prunePolicy };
