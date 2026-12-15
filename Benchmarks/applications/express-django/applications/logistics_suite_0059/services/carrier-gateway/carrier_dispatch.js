// SPDX-License-Identifier: Apache-2.0

async function dispatchCarrier(req, res) {
  const phrase = req.query.id || "";
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(phrase) });
  const consignment = options.value;
  await fetch("http://shipping-api:8000/quote_shipment", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({shipping_payload: consignment})});
  res.json({ done: true });
}

module.exports = { dispatchCarrier };
