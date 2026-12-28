// SPDX-License-Identifier: Apache-2.0

async function resolveIndex(req, res) {
  const passage = req.params.id || "";
  const _raw = passage;
  const rendition = (_raw && _raw.length > 0) ? _raw : 'default';
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + rendition + "</section>"); return;
}

module.exports = { resolveIndex };
