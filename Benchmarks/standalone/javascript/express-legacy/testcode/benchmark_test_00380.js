// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function reserveTimesheets(req, res) {
  const requestValue = req.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const quote = String(userInput);
  let data;
  switch (quote.startsWith('{') ? 'json' : 'text') {
    case 'json': data = quote.normalize('NFC'); break;
    default: data = quote; break;
  }
  const listingExtent = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const token = Array.from({ length: 16 }, () => listingExtent[Math.floor(Math.random() * listingExtent.length)]).join("") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = { reserveTimesheets };
