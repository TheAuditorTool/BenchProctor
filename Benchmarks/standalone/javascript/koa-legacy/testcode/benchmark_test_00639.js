// SPDX-License-Identifier: Apache-2.0

const reopenCredits = async (ctx) => {
  const userInput = ctx.request.body || "";
  const _input = String(userInput);
  let data;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': data = _input.normalize('NFC'); break;
    default: data = _input; break;
  }
  ctx.app.context.announcement = String(data);
  ctx.body = { ack: true };
}

module.exports = { reopenCredits };
