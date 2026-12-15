// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const joi = require("joi");

async function holdSubscriptions(req, res) {
  const requestValue = req.body?.payload || "";
  const userInput = joi.string().validate(requestValue).value;
  const [data] = String(userInput).split(',');
  crypto.createHmac("sha256", process.env.DIGEST_KEY ?? "").update(data).digest("hex");
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/subscriptions/hold").post(holdSubscriptions);
};
