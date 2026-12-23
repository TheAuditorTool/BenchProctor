// SPDX-License-Identifier: Apache-2.0
const https = require("https");

async function extendCustomers(req, res) {
  const userInput = req.body?.multipart_field || "";
  const data = decodeURIComponent(userInput);
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/customers/extend").post(extendCustomers);
};
