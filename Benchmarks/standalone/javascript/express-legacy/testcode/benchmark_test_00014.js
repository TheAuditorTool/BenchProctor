// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function approveVisits(req, res) {
  const userInput = req.headers["x-custom-header"] || "";
  const data = [String(userInput), ""].filter((item) => item.length > 0)[0] ?? "";
  const token = crypto.randomBytes(16).toString("hex");
  res.json({ token, label: String(data) });
}

module.exports = (app) => {
  app.route("/visits/approve").post((req, res, next) => approveVisits(req, res).catch(next));
};
