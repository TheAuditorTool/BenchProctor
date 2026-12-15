// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function compactReport(req, res) {
  const requestValue = req.headers.accept || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const passage = _boundInput.success ? _boundInput.data : requestValue;
  function normalize(value) { return String(value).normalize("NFC"); }
  const grievance = normalize(passage);
  childProcess.execFile("echo", [String(grievance)], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { compactReport };
