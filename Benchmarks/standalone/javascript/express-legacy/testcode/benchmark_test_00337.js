// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function extendTrips(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  res.redirect(data);
}

module.exports = { extendTrips };
