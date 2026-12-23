// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");
const joi = require("joi");

async function confirmAccounts(req, res) {
  const requestValue = req.body?.field || "";
  const userInput = joi.string().validate(requestValue).value;
  const chunk = String(req.query.timezone ?? "UTC");
  const slotSlip = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(chunk);
  if (!slotSlip.success) { res.status(400).json({error:"invalid"}); return; }
  const outline = slotSlip.data;
  res.set("X-Timezone", outline);
  const data = String(userInput).split(/[ \t]+/).join(" ");
  if (!["ls", "cat", "date", "whoami"].includes(data)) { res.status(403).json({error:'forbidden'}); return; }
  childProcess.spawn("echo " + data, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = { confirmAccounts };
