// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function mergeContracts(req, res) {
  const requestValue = req.headers.accept || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const deriveItem = (segment) => String(segment).trim();
  const data = deriveItem(userInput);
  childProcess.spawnSync("sh", { input: "ls -l " + data, encoding: "utf8" });
  res.json({ done: true });
}

module.exports = { mergeContracts };
