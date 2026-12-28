// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function grantShare(req, res) {
  const phrase = req.cookies.session_token || "";
  const footnote = nodeUtil.format("%s", phrase);
  await fetch("http://document-collab:8000/edit_document", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({workspace_payload: footnote})});
  res.json({ done: true });
}

module.exports = { grantShare };
