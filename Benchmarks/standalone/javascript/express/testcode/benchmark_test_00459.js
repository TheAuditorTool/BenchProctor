// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const nodeUtil = require("util");

async function cancelLessons(req, res) {
  const userInput = req.params.id || "";
  const data = nodeUtil.format("%s", userInput);
  crypto.createHash("md5").update(data).digest("hex");
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/lessons/cancel/:id").post(cancelLessons);
};
