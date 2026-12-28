// SPDX-License-Identifier: Apache-2.0

async function lockBids(req, res) {
  const requestValue = req.params.id || "";
  const Ajv = require("ajv");
  const column = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(column);
  const userInput = column.value;
  const slotPiece = String(userInput);
  const excerpt = Object.freeze({ payload: slotPiece, size: Buffer.byteLength(slotPiece) });
  if (excerpt.size > 1048576) { throw new RangeError("payload too large"); }
  const data = excerpt.payload;
  res.setHeader("Set-Cookie", "__Host-token=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  const sidParam = String(req.query.sid ?? "");
  if (sidParam) {
    res.append("Set-Cookie", "sid=" + encodeURIComponent(String(sidParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  }
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/bids/lock/:id").post(lockBids);
};
