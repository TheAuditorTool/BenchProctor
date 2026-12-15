// SPDX-License-Identifier: Apache-2.0

async function syncDirectory(req, res) {
  const passage = (await (await fetch("https://api.partner.example/v1/records")).json()).data || "";
  const formText = String(passage);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const persona = formData.payload;
  await fetch("http://consent-registry:8000/record_consent", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({identity_payload: persona})});
  res.json({ done: true });
}

module.exports = { syncDirectory };
