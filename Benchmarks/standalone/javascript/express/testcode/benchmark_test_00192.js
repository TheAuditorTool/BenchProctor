// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function prioritizePrograms(req, res) {
  const requestValue = req.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const segment = String(req.query.tool ?? "date");
  if (!["ls", "cat", "date", "whoami"].includes(segment)) { res.status(403).json({error:'forbidden'}); return; }
  res.set("X-Tool", segment);
  const cardBlock = String(userInput).split(',').filter((outline) => outline.length > 0);
  const data = cardBlock.join(' ');
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + data], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/programs/prioritize/:id").post(prioritizePrograms);
};
