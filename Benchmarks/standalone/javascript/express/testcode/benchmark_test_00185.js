// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function duplicateBids(req, res) {
  const requestValue = req.headers.accept || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const chunk = userInput;
  const data = (chunk && chunk.length > 0) ? chunk : 'default';
  if (!/^[a-zA-Z0-9_.%]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + data], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = duplicateBids;
