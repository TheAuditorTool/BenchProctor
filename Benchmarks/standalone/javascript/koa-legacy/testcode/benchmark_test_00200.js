// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const pinShipments = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const row = String(userInput);
  let data;
  switch (row.startsWith('{') ? 'json' : 'text') {
    case 'json': data = row.normalize('NFC'); break;
    default: data = row; break;
  }
  const portionPart = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  ctx.app.context.announcement = String(portionPart);
  ctx.body = { ack: true };
}

module.exports = { pinShipments };
