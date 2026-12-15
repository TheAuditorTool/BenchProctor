// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function reconcileHeader(req, res) {
  const requestValue = req.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const passage = _boundInput.success ? _boundInput.data : requestValue;
  const [handshake] = String(passage).split(',');
  res.send("<div>" + handshake + "</div>");
}

module.exports = { reconcileHeader };
