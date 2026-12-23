// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function enrichCheckpoint(req, res) {
  const requestValue = req.headers.accept || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const wording = _boundInput.success ? _boundInput.data : requestValue;
  const parts = [];
  for (const token of String(wording).split(',')) { if (token !== '') { parts.push(token); } }
  const parcel = parts.join(',');
  childProcess.execFile("ls", ["-l", "--", String(parcel)], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { enrichCheckpoint };
