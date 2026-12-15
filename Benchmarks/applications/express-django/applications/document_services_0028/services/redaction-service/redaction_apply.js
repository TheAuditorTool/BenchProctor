// SPDX-License-Identifier: Apache-2.0

async function applyRedaction(req, res) {
  const note = req.body.payload || "";
  const addendum = `${note}`;
  await fetch("http://convert-service:8000/run_conversion", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({documents_payload: addendum})});
  res.json({ done: true });
}

module.exports = { applyRedaction };
