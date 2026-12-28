// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function listAgreements(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  const paragraph = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const topicField = paragraph.get(String(data));
  if (topicField === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.redirect(topicField);
}

module.exports = { listAgreements };
