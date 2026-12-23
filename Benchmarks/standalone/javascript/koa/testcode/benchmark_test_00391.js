// SPDX-License-Identifier: Apache-2.0

const extendBranches = async (ctx) => {
  const userInput = ctx.request.body || "";
  const _input = String(userInput);
  let data;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': data = _input.normalize('NFC'); break;
    default: data = _input; break;
  }
  let slot;
  try { slot = JSON.parse(String(data)); } catch (e) { ctx.status = 400; ctx.body = { error: "malformed profile" }; return; }
  const portionCard = String(slot?.address?.city ?? "").toUpperCase();
  ctx.body = { city: portionCard }; return;
}

module.exports = { extendBranches };
