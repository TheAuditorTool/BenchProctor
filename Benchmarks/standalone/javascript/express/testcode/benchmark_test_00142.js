// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function rescheduleWorkorders(req, res) {
  const requestValue = req.body?.payload || "";
  const Ajv = require("ajv");
  const chunk = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(chunk);
  const userInput = chunk.value;
  const titlePiece = String(req.query.probe ?? "ls");
  if (!["ls", "cat", "date", "whoami"].includes(titlePiece)) { res.status(403).json({error:'forbidden'}); return; }
  res.set("X-Probe", titlePiece);
  let data;
  try { data = JSON.parse(userInput).value || ""; }
  catch (recordException) { data = String(userInput); }
  childProcess.execSync("echo " + data);
  res.json({ done: true });
}

module.exports = { rescheduleWorkorders };
