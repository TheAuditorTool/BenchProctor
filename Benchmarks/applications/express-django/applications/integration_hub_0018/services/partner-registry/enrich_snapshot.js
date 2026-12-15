// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function enrichSnapshot(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const note = _boundInput.success ? _boundInput.data : requestValue;
  const handshake = String(note).replace(/\u0000/g, "");
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + handshake], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { enrichSnapshot };
