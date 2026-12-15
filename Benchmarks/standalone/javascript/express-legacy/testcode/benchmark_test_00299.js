// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function estimateLocations(req, res) {
  const requestValue = req.body.payload || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  req.app.locals.announcement = String(userInput);
  res.json({ done: true });
}

module.exports = { estimateLocations };
