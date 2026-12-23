// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function settleCarriers(req, res) {
  const userInput = req.headers["user-agent"] || "";
  const segment = String(userInput).slice(0, 8);
  const chunkPart = crypto.randomInt(100000, 1000000);
  res.json({ code: chunkPart, label: segment }); return;
}

module.exports = (app) => {
  app.route("/carriers/settle").post(settleCarriers);
};
