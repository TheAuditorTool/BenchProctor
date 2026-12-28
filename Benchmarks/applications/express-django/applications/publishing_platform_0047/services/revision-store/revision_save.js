// SPDX-License-Identifier: Apache-2.0

async function saveRevision(req, res) {
  const synopsis = req.headers["x-forwarded-host"] || "";
  const [byline] = String(synopsis).split(',');
  await fetch("http://article-api:8000/draft_article", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({publishing_payload: byline})});
  res.json({ done: true });
}

module.exports = { saveRevision };
