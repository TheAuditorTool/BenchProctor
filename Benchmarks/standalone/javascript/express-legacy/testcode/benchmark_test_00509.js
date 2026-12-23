// SPDX-License-Identifier: Apache-2.0
const https = require("https");

async function summarizeRegistrations(req, res) {
  const userInput = req.headers["x-forwarded-host"] || "";
  const page = [];
  page.push(String(userInput));
  const data = page.join("");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { rejectUnauthorized: false });
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/registrations/summarize").post((req, res, next) => summarizeRegistrations(req, res).catch(next));
};
