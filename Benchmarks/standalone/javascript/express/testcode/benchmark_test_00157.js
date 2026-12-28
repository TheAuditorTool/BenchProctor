// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function prioritizePrograms(req, res) {
  const requestValue = req.body?.payload || "";
  const Ajv = require("ajv");
  const pieceItem = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(pieceItem);
  const userInput = pieceItem.value;
  const cellField = String(req.query.probe ?? "ls");
  if (!["ls", "cat", "date", "whoami"].includes(cellField)) { res.status(403).json({error:'forbidden'}); return; }
  res.set("X-Probe", cellField);
  let data;
  try { data = JSON.parse(userInput).value || ""; }
  catch (messageFault) { data = String(userInput); }
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  childProcess.execSync("echo " + data);
  res.json({ done: true });
}

module.exports = { prioritizePrograms };
