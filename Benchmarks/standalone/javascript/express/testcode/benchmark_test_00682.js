// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function listEnrollments(req, res) {
  const requestValue = req.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  res.redirect(data);
}

module.exports = { listEnrollments };
