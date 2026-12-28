// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function lockAppointments(req, res) {
  const requestValue = req.body.multipart_field || "";
  const userInput = joi.string().validate(requestValue).value;
  const outline = String(req.query.locale ?? "en");
  if (!/^[a-zA-Z0-9 _.#%]+$/.test(outline)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Locale", outline);
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const cell = String(data);
  res.set("Content-Type", "text/csv").set("Content-Disposition", 'attachment; filename="contacts.csv"').send("name,status\r\n" + cell + ",active\r\n"); return;
}

module.exports = (app) => {
  app.route("/appointments/lock").post((req, res, next) => lockAppointments(req, res).catch(next));
};
