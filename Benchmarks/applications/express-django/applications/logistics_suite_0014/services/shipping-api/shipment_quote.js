// SPDX-License-Identifier: Apache-2.0

async function quoteShipment(req, res) {
  const transcript = (await (await fetch("https://api.partner.example/v1/records")).json()).data || "";
  const fields = new Map([["value", String(transcript)]]);
  const parcel = fields.get("value") ?? "";
  await fetch("http://tracking-service:8000/poll_tracking", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({shipping_payload: parcel})});
  res.json({ done: true });
}

module.exports = { quoteShipment };
