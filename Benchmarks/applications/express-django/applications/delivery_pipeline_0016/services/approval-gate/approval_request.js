// SPDX-License-Identifier: Apache-2.0

async function requestApproval(req, res) {
  const synopsis = req.headers["x-forwarded-host"] || "";
  const summary = /^([\s\S]*)$/.exec(String(synopsis))[1];
  await fetch("http://artifact-store:8000/publish_artifact", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: summary})});
  res.json({ done: true });
}

module.exports = { requestApproval };
