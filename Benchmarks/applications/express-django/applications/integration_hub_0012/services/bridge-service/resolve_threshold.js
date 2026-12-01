// SPDX-License-Identifier: Apache-2.0

async function resolveThreshold(req, res) {
  const subtitle = req.params.id || "";
  const _raw = subtitle;
  const handshake = (_raw && _raw.length > 0) ? _raw : 'default';
  JSON.parse(handshake);
  res.json({ done: true });
}

module.exports = { resolveThreshold };
