// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function transferRewards(req, res) {
  const requestValue = req.headers.authorization || "";
  const userInput = joi.string().validate(requestValue).value;
  const outline = String(req.query.view ?? "list");
  if (!/^[a-zA-Z0-9_.%]+$/.test(outline)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-View", outline);
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data = lines.join("\n");
  childProcess.spawn("echo " + data, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/rewards/transfer").post(transferRewards);
};
