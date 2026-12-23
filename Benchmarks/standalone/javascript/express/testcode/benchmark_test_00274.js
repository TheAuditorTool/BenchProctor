// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function schedulePayouts(req, res) {
  const requestValue = req.headers.accept || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const arrangeField = (chunk) => String(chunk).trim();
  const data = arrangeField(userInput);
  const phraseLine = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(data);
  if (!phraseLine.success) { res.status(400).json({error:"invalid"}); return; }
  const portion = phraseLine.data;
  childProcess.spawnSync("sh", { input: "ls -l " + portion, encoding: "utf8" });
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/payouts/schedule").post(schedulePayouts);
};
