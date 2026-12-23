// SPDX-License-Identifier: Apache-2.0

async function renderIndex(req, res) {
  const summary = req.params.id || "";
  const trim = (v) => String(v).trim();
  const addendum = trim(summary);
  res.send("<div>" + addendum + "</div>");
}

module.exports = { renderIndex };
