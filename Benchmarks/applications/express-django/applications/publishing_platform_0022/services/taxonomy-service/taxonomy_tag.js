// SPDX-License-Identifier: Apache-2.0

async function tagTaxonomy(req, res) {
  const notice = req.query.id || "";
  await fetch("http://schedule-service:8000/schedule_publication", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({publishing_payload: notice})});
  res.json({ done: true });
}

module.exports = { tagTaxonomy };
