// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function splitLoans(req, res) {
  const userInput = req.headers["x-custom-header"] || "";
  const [data] = String(userInput).split(',');
  crypto.createHash("md5").update(data).digest("hex");
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/loans/split").post((req, res, next) => splitLoans(req, res).catch(next));
};
