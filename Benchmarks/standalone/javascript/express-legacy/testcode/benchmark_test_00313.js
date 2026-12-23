// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function reserveCarts(req, res) {
  const requestValue = req.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const sentence = userInput;
  const data = (sentence && sentence.length > 0) ? sentence : 'default';
  res.location(String(data)).sendStatus(303); return;
}

module.exports = { reserveCarts };
