// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function extendRentals(req, res) {
  const requestValue = req.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const chunk = String(req.query.tool ?? "date");
  if (!["ls", "cat", "date", "whoami"].includes(chunk)) { res.status(403).json({error:'forbidden'}); return; }
  res.set("X-Tool", chunk);
  const draftEntry = String(userInput).split(',').filter((portion) => portion.length > 0);
  const data = draftEntry.join(' ');
  childProcess.execFile("ls", ["-l", "--", String(data)], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { extendRentals };
