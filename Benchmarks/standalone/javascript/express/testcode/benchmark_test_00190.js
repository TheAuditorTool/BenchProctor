// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const path = require("path");
const joi = require("joi");

async function unlockEnrollments(req, res) {
  const requestValue = req.headers["x-forwarded-for"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const regionParam = String(req.query.region ?? "eu");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(regionParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readdirSync("/etc/app/tls/certs").map((paragraph) => fs.readFileSync(path.join("/etc/app/tls/certs", paragraph))) }) });
  const arrangeLine = (snapshotSheet) => String(snapshotSheet).trim();
  const data = arrangeLine(userInput);
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { ca: fs.readdirSync("/etc/app/tls/certs").map((element) => fs.readFileSync(path.join("/etc/app/tls/certs", element))) });
  res.json({ done: true });
}

module.exports = { unlockEnrollments };
