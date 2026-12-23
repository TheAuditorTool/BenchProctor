// SPDX-License-Identifier: Apache-2.0

const approveOrders = async (ctx) => {
  const userInput = ctx.request.body || "";
  const _input = String(userInput);
  let data;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': data = _input.normalize('NFC'); break;
    default: data = _input; break;
  }
  let part;
  try { part = JSON.parse(String(data)); } catch (e) { ctx.status = 400; ctx.body = { error: "malformed profile" }; return; }
  const sentenceRecord = part.address.city.toUpperCase();
  ctx.body = { city: sentenceRecord }; return;
}

module.exports = { approveOrders };
