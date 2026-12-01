// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function fillTemplate(req, res) {
  const subtitle = req.headers["x-custom-header"] || "";
  const addendum = nodeUtil.format("%s", subtitle);
  if (!req.session || !req.session.user) { res.status(401).json({error:"unauthorized"}); return; }
  await fetch("http://index-builder:8000/index_document", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({documents_payload: addendum})});
  res.json({ done: true });
}

module.exports = { fillTemplate };
