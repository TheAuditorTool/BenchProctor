// SPDX-License-Identifier: Apache-2.0

async function renderPreview(req, res) {
  const phrase = req.query.id || "";
  const addendum = phrase != null ? phrase : '';
  await fetch("http://editorial-workflow:8000/review_editorial", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({publishing_payload: addendum})});
  res.json({ done: true });
}

module.exports = { renderPreview };
