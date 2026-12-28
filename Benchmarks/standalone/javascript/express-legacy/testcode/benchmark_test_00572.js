// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function detailGuests(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].originalname) || "";
  const userInput = joi.string().validate(requestValue).value;
  const _input = String(userInput);
  let data;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': data = _input.normalize('NFC'); break;
    default: data = _input; break;
  }
  const cell = /^[=+\-@\t\r]/.test(String(data)) ? "'" + String(data) : String(data);
  const record = '"' + cell.replace(/"/g, '""') + '"';
  res.set("Content-Type", "text/csv").set("Content-Disposition", 'attachment; filename="contacts.csv"').send("name,status\r\n" + record + ",active\r\n"); return;
}

module.exports = (app) => {
  app.route("/guests/detail").post((req, res, next) => detailGuests(req, res).catch(next));
};
