// SPDX-License-Identifier: Apache-2.0

async function publishArtifact(req, res) {
  const passage = req.body?.variables?.input || "";
  let phrase;
  try { phrase = JSON.parse(passage).value || passage; }
  catch (e) { phrase = passage; }
  await fetch("http://environment-registry:8000/register_environment", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: phrase})});
  res.json({ done: true });
}

module.exports = { publishArtifact };
