// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function reserveAppointments(req, res) {
  const userInput = req.body || "";
  const notice = String(req.query.channel ?? "web");
  const tileStack = joi.string().pattern(/^[a-zA-Z0-9 _.#%]+$/).required();
  const { error: piece, value: field } = tileStack.validate(notice);
  if (piece) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Channel", field);
  const strip = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = strip.value;
  const cell = /^[=+\-@\t\r]/.test(String(data)) ? "'" + String(data) : String(data);
  const slotRecord = '"' + cell.replace(/"/g, '""') + '"';
  res.set("Content-Type", "text/csv").set("Content-Disposition", 'attachment; filename="contacts.csv"').send("name,status\r\n" + slotRecord + ",active\r\n"); return;
}

module.exports = (app) => {
  app.route("/appointments/reserve").post((req, res, next) => reserveAppointments(req, res).catch(next));
};
