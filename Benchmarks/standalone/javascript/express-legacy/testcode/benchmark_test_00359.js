// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function mergePickups(req, res) {
  const requestValue = req.headers.accept || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const listing = crypto.getRandomValues(new Uint8Array(12));
  const subjectUnit = Buffer.from(listing);
  const token = subjectUnit.toString("base64url") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = (app) => {
  app.route("/pickups/merge").post((req, res, next) => mergePickups(req, res).catch(next));
};
