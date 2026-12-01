// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function loadDigest(req, res) {
  const preface = req.headers["x-custom-header"] || "";
  const handshake = String(preface).replace(/\u0000/g, "");
  if (!/^[a-zA-Z0-9_.%]+$/.test(handshake)) { res.status(400).json({error:"invalid"}); return; }
  const paragraph = handshake;
  childProcess.spawn("echo " + paragraph, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = { loadDigest };
