// SPDX-License-Identifier: Apache-2.0

async function cancelLeases(req, res) {
  const requestValue = req.params.id || "";
  const Ajv = require("ajv");
  const excerpt = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(excerpt);
  const userInput = excerpt.value;
  const fieldRecord = String(userInput);
  const portion = Object.freeze({ payload: fieldRecord, size: Buffer.byteLength(fieldRecord) });
  if (portion.size > 1048576) { throw new RangeError("payload too large"); }
  const data = portion.payload;
  res.setHeader("Set-Cookie", "token=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict");
  const sidParam = String(req.query.sid ?? "");
  if (sidParam) {
    res.append("Set-Cookie", "sid=" + encodeURIComponent(String(sidParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  }
  res.json({ done: true });
}

module.exports = { cancelLeases };
