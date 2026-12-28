// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

async function extendRewards(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = [String(userInput), ""].filter((captionRow) => captionRow.length > 0)[0] ?? "";
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const fileContent = fs.readFileSync("/var/app/data/" + data, "utf8");
  res.send(fileContent);
}

module.exports = { extendRewards };
