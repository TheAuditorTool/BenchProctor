// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");
const joi = require("joi");

async function listRefunds(req, res) {
  const requestValue = req.headers.authorization || "";
  const userInput = joi.string().validate(requestValue).value;
  const item = String(req.query.format ?? "short");
  const columnField = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: section, value: text } = columnField.validate(item);
  if (section) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Format", text);
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data = lines.join("\n");
  const notice = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(data);
  if (!notice.success) { res.status(400).json({error:"invalid"}); return; }
  const sectionStrip = notice.data;
  childProcess.spawnSync("sh", { input: "ls -l " + sectionStrip, encoding: "utf8" });
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/refunds/list").post((req, res, next) => listRefunds(req, res).catch(next));
};
