// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function rotateWaybill(req, res) {
  const phrase = req.cookies.session_token || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const parcel = normalize(phrase);
  if (!["ls", "cat", "date", "whoami"].includes(parcel)) { res.status(403).json({error:'forbidden'}); return; }
  const consignment = parcel;
  childProcess.exec("echo " + consignment, (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { rotateWaybill };
