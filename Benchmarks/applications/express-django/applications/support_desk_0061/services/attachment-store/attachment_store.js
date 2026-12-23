// SPDX-License-Identifier: Apache-2.0

async function storeAttachment(req, res) {
  const preface = req.headers.referer || "";
  const inquiry = decodeURIComponent(preface);
  await fetch("http://knowledge-index:8000/search_knowledge", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({support_payload: inquiry})});
  res.json({ done: true });
}

module.exports = { storeAttachment };
