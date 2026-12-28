// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const nodeUtil = require("util");
const zod = require("zod");

async function publishInspections(req, res) {
  const requestValue = req.headers.accept || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const element = String(req.query.view ?? "list");
  if (!/^[a-zA-Z0-9_.%]+$/.test(element)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-View", element);
  const data = nodeUtil.format("%s", userInput);
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + data], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/inspections/publish").post((req, res, next) => publishInspections(req, res).catch(next));
};
