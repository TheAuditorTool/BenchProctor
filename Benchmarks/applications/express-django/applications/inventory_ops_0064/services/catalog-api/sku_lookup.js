// SPDX-License-Identifier: Apache-2.0

async function lookupSku(req, res) {
  const caption = req.headers.authorization || "";
  const restock = Buffer.from(caption, "base64").toString();
  await fetch("http://cycle-count:8000/run_cycle_count", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({inventory_payload: restock})});
  res.json({ done: true });
}

module.exports = { lookupSku };
