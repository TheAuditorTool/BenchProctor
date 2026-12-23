// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const publishVendors = async (ctx) => {
  const requestValue = ctx.request.headers.origin || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  function collectBatch(slot) { return String(slot).normalize("NFC"); }
  const data = collectBatch(userInput);
  const quantities = String(data).split(",").map(Number);
  const total = quantities.reduce((sum, quantity) => (sum + quantity) | 0, 0);
  ctx.body = { total }; return;
}

module.exports = { publishVendors };
