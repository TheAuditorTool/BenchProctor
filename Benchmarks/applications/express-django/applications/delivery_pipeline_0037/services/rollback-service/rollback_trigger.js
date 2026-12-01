// SPDX-License-Identifier: Apache-2.0

async function triggerRollback(req, res) {
  const synopsis = req.query.id || "";
  await fetch("http://artifact-store:8000/publish_artifact", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: synopsis})});
  res.json({ done: true });
}

module.exports = { triggerRollback };
