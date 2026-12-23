// SPDX-License-Identifier: Apache-2.0

const reserveCampaigns = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.field) || "";
  const remark = ["true", "1", "yes", "on"].includes(String(userInput).toLowerCase()) ? "true" : "false";
  Object.assign(ctx.session, { data: String(remark), expiresAt: Date.now() + 900000 });
  ctx.body = { ack: true };
}

module.exports = { reserveCampaigns };
