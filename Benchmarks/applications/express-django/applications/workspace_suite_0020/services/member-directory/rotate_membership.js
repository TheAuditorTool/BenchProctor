// SPDX-License-Identifier: Apache-2.0

async function rotateMembership(req, res) {
  const heading = req.headers["x-custom-header"] || "";
  const tokens = String(heading).split(',').filter((t) => t.length > 0);
  const excerpt = tokens.join(' ');
  JSON.parse(excerpt);
  res.json({ done: true });
}

module.exports = { rotateMembership };
