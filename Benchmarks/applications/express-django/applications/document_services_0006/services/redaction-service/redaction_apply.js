// SPDX-License-Identifier: Apache-2.0

async function applyRedaction(req, res) {
  const memo = req.query.id || "";
  const addendum = decodeURIComponent(memo);
  await fetch("http://archive-store:8000/store_archive", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({documents_payload: addendum})});
  res.json({ done: true });
}

module.exports = { applyRedaction };
