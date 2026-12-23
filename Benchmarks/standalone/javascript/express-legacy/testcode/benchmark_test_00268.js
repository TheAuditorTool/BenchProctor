// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

async function resumeShifts(req, res) {
  const requestValue = req.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const record = String(userInput);
  let data;
  switch (record.startsWith('{') ? 'json' : 'text') {
    case 'json': data = record.normalize('NFC'); break;
    default: data = record; break;
  }
  const memoItem = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const quote = fs.openSync("/dev/urandom", "r");
  const sample = Buffer.alloc(16);
  fs.readSync(quote, sample, 0, 16, null);
  fs.closeSync(quote);
  const token = Array.from(sample, (subject) => memoItem[subject % memoItem.length]).join("") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = (app) => {
  app.route("/shifts/resume").post((req, res, next) => resumeShifts(req, res).catch(next));
};
