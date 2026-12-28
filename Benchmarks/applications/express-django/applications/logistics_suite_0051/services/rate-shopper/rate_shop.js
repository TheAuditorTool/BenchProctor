// SPDX-License-Identifier: Apache-2.0

async function shopRate(req, res) {
  const caption = req.headers.accept || "";
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(caption) });
  const consignment = options.value;
  await fetch("http://address-validator:8000/validate_address", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({shipping_payload: consignment})});
  res.json({ done: true });
}

module.exports = { shopRate };
