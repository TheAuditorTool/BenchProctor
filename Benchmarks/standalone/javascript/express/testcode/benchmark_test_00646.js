// SPDX-License-Identifier: Apache-2.0
const http = require("http");

async function estimateAccounts(req, res) {
  const userInput = req.body?.field || "";
  const data = String(userInput).replace(/\u0000/g, "");
  http.get(data);
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/accounts/estimate").post(estimateAccounts);
};
