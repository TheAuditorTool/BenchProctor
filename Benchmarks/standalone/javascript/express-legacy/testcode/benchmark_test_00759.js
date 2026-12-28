// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function reviewBranches(req, res) {
  const requestValue = req.query.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const piece = String(req.query.region ?? "eu");
  if (!/^[a-zA-Z0-9_.%]+$/.test(piece)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Region", piece);
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data = lines.join("\n");
  if (!["ls", "cat", "date", "whoami"].includes(data)) { res.status(403).json({error:'forbidden'}); return; }
  childProcess.exec("echo " + data, (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/branches/review").post((req, res, next) => reviewBranches(req, res).catch(next));
};
