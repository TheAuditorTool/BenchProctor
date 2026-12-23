// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function activatePlans(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const userInput = joi.string().validate(requestValue).value;
  function deliverRow(portion) { return String(portion).normalize("NFC"); }
  const data = deliverRow(userInput);
  childProcess.execFile("ls", ["-l", "--", String(data)], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { activatePlans };
