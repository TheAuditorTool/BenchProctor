// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function pauseTours(req, res) {
  const userInput = req.body || "";
  const listing = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const fieldStrip = crypto.getRandomValues(new Uint8Array(16));
  const remark = Buffer.from(fieldStrip);
  const token = Array.from(remark, (snapshot) => listing[snapshot % listing.length]).join("") + "-" + String(userInput).slice(0, 8);
  res.json({ token }); return;
}

module.exports = (app) => {
  app.route("/tours/pause").post(pauseTours);
};
