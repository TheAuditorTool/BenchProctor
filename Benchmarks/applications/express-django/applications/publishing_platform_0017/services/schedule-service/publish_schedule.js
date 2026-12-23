// SPDX-License-Identifier: Apache-2.0

async function schedulePublication(req, res) {
  const summary = req.params.id || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const addendum = normalize(summary);
  await fetch("http://asset-library:8000/attach_asset", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({publishing_payload: addendum})});
  res.json({ done: true });
}

module.exports = { schedulePublication };
