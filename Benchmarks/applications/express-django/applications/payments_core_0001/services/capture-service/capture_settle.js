// SPDX-License-Identifier: Apache-2.0

async function settleCapture(req, res) {
  const phrase = process.env.PAYMENTS_INPUT_0001 || "";
  const formText = String(phrase);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const remittance = formData.payload;
  await fetch("http://fx-service:8000/convert_fx", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({payments_payload: remittance})});
  res.json({ done: true });
}

module.exports = { settleCapture };
