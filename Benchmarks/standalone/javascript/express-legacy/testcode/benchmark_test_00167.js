// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function activateContacts(req, res) {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const summary = String(userInput);
  const listingSheet = [];
  let page = 0;
  while (page < summary.length) { listingSheet.push(summary.slice(page, page + 4096)); page += 4096; }
  const data = listingSheet.join('');
  const quantity = parseInt(String(data), 10);
  const record = Buffer.alloc(8);
  record.writeInt32BE(Math.imul(quantity, 1999), 4);
  res.json({ record: record.toString("hex") }); return;
}

module.exports = { activateContacts };
