// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");
const joi = require("joi");

async function showProjects(req, res) {
  const requestValue = req.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const templateParam = String(req.query.template ?? "readme.md");
  const sample = "/var/app/data/" + path.basename(templateParam);
  res.set("X-Template", fs.existsSync(sample) ? "custom" : "standard");
  const remarkRow = String(userInput);
  const record = Object.freeze({ payload: remarkRow, size: Buffer.byteLength(remarkRow) });
  if (record.size > 1048576) { throw new RangeError("payload too large"); }
  const data = record.payload;
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const fileContent = fs.readFileSync("/var/app/data/" + data, "utf8");
  res.send(fileContent);
}

module.exports = (app) => {
  app.route("/projects/show").post((req, res, next) => showProjects(req, res).catch(next));
};
