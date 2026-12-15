// SPDX-License-Identifier: Apache-2.0

async function submitInvoice(req, res) {
  const citation = req.body?.item?.value || "";
  const formText = String(citation);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const dunning = formData.payload;
  await fetch("http://dunning-service:8000/send_dunning_notice", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({billing_payload: dunning})});
  res.json({ done: true });
}

module.exports = { submitInvoice };
