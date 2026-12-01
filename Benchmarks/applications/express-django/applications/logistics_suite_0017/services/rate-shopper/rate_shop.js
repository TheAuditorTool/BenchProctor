// SPDX-License-Identifier: Apache-2.0

async function shopRate(req, res) {
  const heading = (await (await fetch("https://api.partner.example/v1/records")).json()).data || "";
  let parcel;
  try { parcel = JSON.parse(heading).value || ""; }
  catch (e) { parcel = String(heading); }
  await fetch("http://manifest-builder:8000/build_manifest", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({shipping_payload: parcel})});
  res.json({ done: true });
}

module.exports = { shopRate };
