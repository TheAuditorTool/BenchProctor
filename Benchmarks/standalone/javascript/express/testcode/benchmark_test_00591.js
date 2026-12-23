// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function reopenDrivers(req, res) {
  const requestValue = req.query.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const tidyPart = (tile) => String(tile).trim();
  const data = tidyPart(userInput);
  if (!/^[a-zA-Z0-9_.%]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  childProcess.spawn("echo " + data, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/drivers/reopen").post(reopenDrivers);
};
