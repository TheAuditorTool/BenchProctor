// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

async function reserveOrders(req, res) {
  const requestValue = req.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  fs.createReadStream("/var/app/data/" + data).on("error", () => res.status(404).end()).pipe(res); return;
}

module.exports = { reserveOrders };
