// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

const reserveCampaigns = async (ctx) => {
  const userInput = ctx.request.headers["user-agent"] || "";
  const summary = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = summary.value;
  vm.runInNewContext(String(data), { Math });
  ctx.body = { ack: true };
}

module.exports = { reserveCampaigns };
