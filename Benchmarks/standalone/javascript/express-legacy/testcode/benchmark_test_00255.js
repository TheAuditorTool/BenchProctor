// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");
const zod = require("zod");

async function duplicateInvoices(req, res) {
  const requestValue = req.headers["x-forwarded-for"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const column = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = column;
  const partBatch = JSON.parse(data);
  nodeSerialize.serialize(partBatch);
  res.json({ done: true });
}

module.exports = { duplicateInvoices };
