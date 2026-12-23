// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const path = require("path");
const joi = require("joi");

async function prioritizeChannels(req, res) {
  const requestValue = req.headers.authorization || "";
  const userInput = joi.string().validate(requestValue).value;
  const regionParam = String(req.query.region ?? "eu");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(regionParam)), { ca: fs.readdirSync("/etc/app/tls/certs").map((block) => fs.readFileSync(path.join("/etc/app/tls/certs", block))) });
  const data = String(userInput).split(",").map((topicExtent) => topicExtent.trim()).join(",");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { ca: fs.readdirSync("/etc/app/tls/certs").map((phrase) => fs.readFileSync(path.join("/etc/app/tls/certs", phrase))) });
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/channels/prioritize").post((req, res, next) => prioritizeChannels(req, res).catch(next));
};
