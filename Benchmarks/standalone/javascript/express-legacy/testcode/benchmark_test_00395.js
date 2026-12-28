// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function listAccounts(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = Buffer.from(userInput, "base64").toString();
  childProcess.execFile("echo", [String(data)], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { listAccounts };
