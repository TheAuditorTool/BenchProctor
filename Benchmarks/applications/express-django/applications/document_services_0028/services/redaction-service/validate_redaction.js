// SPDX-License-Identifier: Apache-2.0
const net = require("net");
const zod = require("zod");

async function validateRedaction(req, res) {
  const requestValue = req.cookies.session_token || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const note = _boundInput.success ? _boundInput.data : requestValue;
  const fields = new Map([["value", String(note)]]);
  const addendum = fields.get("value") ?? "";
  net.connect(80, new URL(String(addendum)).hostname);
  res.json({ done: true });
}

module.exports = { validateRedaction };
