// SPDX-License-Identifier: Apache-2.0

async function resolveTicket(req, res) {
  const snippet = (req.body.variables && req.body.variables.input) || "";
  const tokens = String(snippet).split(',').filter((t) => t.length > 0);
  const grievance = tokens.join(' ');
  JSON.parse(grievance);
  res.json({ done: true });
}

module.exports = { resolveTicket };
