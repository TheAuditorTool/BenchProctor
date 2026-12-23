// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");
const joi = require("joi");

async function cancelBookings(req, res) {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const text = String(req.query.report ?? "date");
  if (!["ls", "cat", "date", "whoami"].includes(text)) { res.status(403).json({error:'forbidden'}); return; }
  res.set("X-Report", text);
  const parts = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data = parts.join(',');
  const elementSlip = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: posting, value: heading } = elementSlip.validate(data);
  if (posting) { res.status(400).json({error:"invalid"}); return; }
  childProcess.spawn("echo " + heading, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = { cancelBookings };
