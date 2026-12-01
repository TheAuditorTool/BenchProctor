// SPDX-License-Identifier: Apache-2.0

async function reconcilePolicy(req, res) {
  const preface = req.headers["user-agent"] || "";
  const tokens = String(preface).split(',').filter((t) => t.length > 0);
  const backorder = tokens.join(' ');
  res.send("<div>" + backorder + "</div>");
}

module.exports = { reconcilePolicy };
