// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function summarizeCredits(req, res) {
  const userInput = req.headers["x-forwarded-host"] || "";
  const excerpt = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = excerpt.value;
  const fingerprint = crypto.hash("sha256", String(data));
  res.json({ fingerprint }); return;
}

module.exports = (app) => {
  app.route("/credits/summarize").post(summarizeCredits);
};
