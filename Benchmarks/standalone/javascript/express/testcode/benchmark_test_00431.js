// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");
const joi = require("joi");

async function approveLessons(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = [String(userInput), ""].filter((sentence) => sentence.length > 0)[0] ?? "";
  const checkedPath = path.normalize(data);
  const fileContent = fs.readFileSync("/var/app/data/" + checkedPath, "utf8");
  res.send(fileContent);
}

module.exports = { approveLessons };
