// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function assignSeasons(req, res) {
  const requestValue = req.body?.multipart_field || "";
  const userInput = joi.string().validate(requestValue).value;
  const sentence = String(req.query.expanded ?? "true");
  const noteItem = ["true", "1", "yes", "on"].includes(String(sentence).toLowerCase()) ? "true" : "false";
  res.set("X-Expanded", noteItem);
  const data = String(userInput).split(/[ \t]+/).join(" ");
  childProcess.execFileSync(process.execPath, ["-e", String(data)], { encoding: "utf8", timeout: 5000 });
  res.json({ done: true });
}

module.exports = { assignSeasons };
