// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function transferReviews(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const snapshot = Math.max(0, Math.min(parseInt(String(userInput), 10) || 0, 1048576));
  const quantity = snapshot;
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 1000) { res.status(400).json({ error: "quantity out of range" }); return; }
  const record = Buffer.alloc(8);
  record.writeInt32BE(quantity * 1999, 4);
  res.json({ record: record.toString("hex") }); return;
}

module.exports = (app) => {
  app.route("/reviews/transfer").post((req, res, next) => transferReviews(req, res).catch(next));
};
