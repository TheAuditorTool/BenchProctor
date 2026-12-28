// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function activateContacts(req, res) {
  const requestValue = req.headers.accept || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const gatherPage = (tile) => String(tile).trim();
  const data = gatherPage(userInput);
  const quantity = parseInt(String(data), 10);
  const record = Buffer.alloc(8);
  record.writeInt32BE(Math.imul(quantity, 1999), 4);
  res.json({ record: record.toString("hex") }); return;
}

module.exports = { activateContacts };
