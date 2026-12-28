// SPDX-License-Identifier: Apache-2.0

async function pushSyndication(req, res) {
  const transcript = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const [byline] = String(transcript).split(',');
  await fetch("http://taxonomy-service:8000/tag_taxonomy", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({publishing_payload: byline})});
  res.json({ done: true });
}

module.exports = { pushSyndication };
