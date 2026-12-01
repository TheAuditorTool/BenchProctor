// SPDX-License-Identifier: Apache-2.0

async function reconcileSnapshot(req, res) {
  const subtitle = (req.files && req.files[0] && req.files[0].originalname) || "";
  const trim = (v) => String(v).trim();
  const persona = trim(subtitle);
  JSON.parse(persona);
  res.json({ done: true });
}

module.exports = { reconcileSnapshot };
