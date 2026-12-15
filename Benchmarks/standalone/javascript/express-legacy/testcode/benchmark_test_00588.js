// SPDX-License-Identifier: Apache-2.0
const https = require("https");

async function updateProposals(req, res) {
  const userInput = req.query.id || "";
  const _raw = userInput;
  const data = (_raw && _raw.length > 0) ? _raw : 'default';
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/proposals/update").post((req, res, next) => updateProposals(req, res).catch(next));
};
