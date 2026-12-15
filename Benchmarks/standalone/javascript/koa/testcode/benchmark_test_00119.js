// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const path = require("path");
const joi = require("joi");

const publishOrders = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const userInput = joi.string().validate(requestValue).value;
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { ca: fs.readdirSync("/etc/app/tls/certs").map((name) => fs.readFileSync(path.join("/etc/app/tls/certs", name))) });
  ctx.body = { ack: true };
}

module.exports = { publishOrders };
