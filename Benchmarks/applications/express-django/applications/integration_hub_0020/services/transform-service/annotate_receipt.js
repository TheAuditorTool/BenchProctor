// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function annotateReceipt(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const note = _boundInput.success ? _boundInput.data : requestValue;
  function normalize(value) { return String(value).normalize("NFC"); }
  const handshake = normalize(note);
  if (!/^[a-zA-Z0-9_.%]+$/.test(handshake)) { res.status(400).json({error:"invalid"}); return; }
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + handshake], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { annotateReceipt };
