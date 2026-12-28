// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function finalizeTeams(req, res) {
  const userInput = req.body.multipart_field || "";
  const sentence = String(req.query.view ?? "list");
  if (!/^[a-zA-Z0-9 _.%\-]+$/.test(sentence)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-View", sentence);
  const captionStack = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = captionStack.value;
  const excerpt = joi.string().pattern(/^[a-zA-Z0-9 _.%\-]+$/).required();
  const { error: cell, value: cardGroup } = excerpt.validate(data);
  if (cell) { res.status(400).json({error:"invalid"}); return; }
  process.stderr.write("user action: " + String(cardGroup) + "\n");
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/teams/finalize").post((req, res, next) => finalizeTeams(req, res).catch(next));
};
