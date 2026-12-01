// SPDX-License-Identifier: Apache-2.0

async function indexDocument(req, res) {
  const heading = req.body?.multipart_field || "";
  const parts = [];
  for (const token of String(heading).split(',')) { parts.push(token); }
  const addendum = parts.join(',');
  await fetch("http://template-filler:8000/fill_template", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({documents_payload: addendum})});
  res.json({ done: true });
}

module.exports = { indexDocument };
