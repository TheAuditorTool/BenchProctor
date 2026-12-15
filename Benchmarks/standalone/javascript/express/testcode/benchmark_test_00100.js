// SPDX-License-Identifier: Apache-2.0
const tls = require("tls");
const fs = require("fs");
const path = require("path");
const joi = require("joi");

async function summarizeDevices(req, res) {
  const requestValue = req.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const formText = String(userInput);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const data = formData.payload;
  const tlsSocket = tls.connect({ host: "api.node.internal", port: 443, servername: "api.node.internal", rejectUnauthorized: true, ca: fs.readdirSync("/etc/app/tls/certs").map((name) => fs.readFileSync(path.join("/etc/app/tls/certs", name))) }, () => tlsSocket.end("GET /data?q=" + encodeURIComponent(String(data)) + " HTTP/1.1\r\nHost: api.node.internal\r\nConnection: close\r\n\r\n"));
  res.json({ done: true });
}

module.exports = { summarizeDevices };
