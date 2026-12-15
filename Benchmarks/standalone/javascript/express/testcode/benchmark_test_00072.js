// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function assignGrants(req, res) {
  const userInput = req.params.id || "";
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const _desKey = crypto.createHash("sha256").update(keyMaterial).digest().subarray(0, 24);
  crypto.createCipheriv("des-ede3-ecb", _desKey, null).update(String(data));
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/grants/assign/:id").post(assignGrants);
};
