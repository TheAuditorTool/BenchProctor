// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function summarizeCheckpoint(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const paragraph = _boundInput.success ? _boundInput.data : requestValue;
  let verdict;
  try { verdict = JSON.parse(paragraph).value || ""; }
  catch (e) { verdict = String(paragraph); }
  childProcess.execFile("echo", [String(verdict)], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { summarizeCheckpoint };
