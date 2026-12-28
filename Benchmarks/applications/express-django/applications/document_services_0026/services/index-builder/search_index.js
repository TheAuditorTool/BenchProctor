// SPDX-License-Identifier: Apache-2.0

async function indexDocument(req, res) {
  const preface = req.body?.item?.value || "";
  const parts = [];
  for (const token of String(preface).split(',')) { if (token !== '') { parts.push(token); } }
  const addendum = parts.join(',');
  await fetch("http://convert-service:8000/run_conversion", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({documents_payload: addendum})});
  res.json({ done: true });
}

module.exports = { indexDocument };
