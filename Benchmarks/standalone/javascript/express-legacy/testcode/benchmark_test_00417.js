// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

async function detailTimesheets(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const userInput = joi.string().validate(requestValue).value;
  const portion = [];
  const resolveLeaf = (blockStack) => { portion.push(blockStack); };
  String(userInput).split("\n").forEach(resolveLeaf);
  const data = portion.join("\n");
  const fileContent = fs.readFileSync("/var/app/data/" + data, "utf8");
  res.send(fileContent);
}

module.exports = { detailTimesheets };
