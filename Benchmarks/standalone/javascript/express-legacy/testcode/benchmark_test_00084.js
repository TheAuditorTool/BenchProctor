// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");

async function trackPeriods(req, res) {
  const requestValue = req.headers.host || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  const fingerprint = crypto.createHash("sha3-256").update(String(data)).digest("hex");
  res.json({ fingerprint }); return;
}

module.exports = (app) => {
  app.route("/periods/track").post((req, res, next) => trackPeriods(req, res).catch(next));
};
