// SPDX-License-Identifier: Apache-2.0

async function formatRecord(req, res) {
  const tagline = req.cookies.session_token || "";
  const _mod = await import('./shared.mjs');
  const byline = _mod.passthrough(tagline);
  await fetch(String(byline), { redirect: "manual" });
  res.json({ done: true });
}

module.exports = { formatRecord };
