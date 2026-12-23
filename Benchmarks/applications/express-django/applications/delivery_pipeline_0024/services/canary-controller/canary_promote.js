// SPDX-License-Identifier: Apache-2.0

async function promoteCanary(req, res) {
  const passage = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(passage).split("\n").forEach(collect);
  const heading = lines.join("\n");
  await fetch("http://environment-registry:8000/register_environment", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: heading})});
  res.json({ done: true });
}

module.exports = { promoteCanary };
