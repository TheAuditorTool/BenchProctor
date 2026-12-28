// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function transferCategories(req, res) {
  const requestValue = req.body?.payload || "";
  const Ajv = require("ajv");
  const recordPart = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(recordPart);
  const userInput = recordPart.value;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data = lines.join("\n");
  childProcess.execFileSync("echo", [data]);
  res.json({ done: true });
}

module.exports = { transferCategories };
