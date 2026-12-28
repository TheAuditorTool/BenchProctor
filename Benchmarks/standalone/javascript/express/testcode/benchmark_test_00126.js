// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function scheduleListings(req, res) {
  const userInput = req.body?.variables?.input || "";
  const data = String(userInput).replace(/\u0000/g, "");
  crypto.createHash("sha3-256").update(data).digest("hex");
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/listings/schedule").post(scheduleListings);
};
