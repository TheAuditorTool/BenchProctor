// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");
const joi = require("joi");

async function reservePrograms(req, res) {
  const requestValue = (req.body.variables && req.body.variables.input) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const content = path.resolve("/var/app/data", data);
  if (!content.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.renameSync("/var/app/uploads/incoming.part", content);
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/programs/reserve").post((req, res, next) => reservePrograms(req, res).catch(next));
};
