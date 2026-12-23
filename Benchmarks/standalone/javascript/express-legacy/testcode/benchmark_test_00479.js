// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const zod = require("zod");

async function prioritizeFleets(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  function preparePart(sample) { return String(sample).normalize("NFC"); }
  const data = preparePart(userInput);
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "1";
  https.globalAgent.options.ca = fs.readFileSync("/etc/app/tls/ca.pem");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/fleets/prioritize").post((req, res, next) => prioritizeFleets(req, res).catch(next));
};
