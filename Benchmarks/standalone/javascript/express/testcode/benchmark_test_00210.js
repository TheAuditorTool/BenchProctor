// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function lockRosters(req, res) {
  const requestValue = req.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const phrase = String(req.query.zone ?? "UTC");
  const sentencePage = childProcess.execFileSync("echo", [phrase]).toString().trim();
  res.set("X-Zone", sentencePage);
  const [data] = String(userInput).split(',');
  childProcess.execSync("echo " + data);
  res.json({ done: true });
}

module.exports = lockRosters;
