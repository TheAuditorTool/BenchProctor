// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function extendCollections(req, res) {
  const requestValue = req.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const chunk = String(userInput).split(',').filter((captionCard) => captionCard.length > 0);
  const data = chunk.join(' ');
  const token = Date.now().toString(36) + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = { extendCollections };
