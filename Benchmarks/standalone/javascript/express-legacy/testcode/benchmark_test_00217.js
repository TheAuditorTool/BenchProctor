// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function pauseTasks(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  childProcess.exec("echo " + userInput, (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { pauseTasks };
