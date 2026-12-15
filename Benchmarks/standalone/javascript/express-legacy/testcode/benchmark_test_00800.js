// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function publishReviews(req, res) {
  const userInput = req.params.id || "";
  const data = String(userInput).split(",").map((part) => part.trim()).join(",");
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const _desKey = crypto.createHash("sha256").update(keyMaterial).digest().subarray(0, 24);
  crypto.createCipheriv("des-ede3-ecb", _desKey, null).update(String(data));
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/reviews/publish/:id").post((req, res, next) => publishReviews(req, res).catch(next));
};
