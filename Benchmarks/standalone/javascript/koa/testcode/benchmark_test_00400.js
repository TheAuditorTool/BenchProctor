// SPDX-License-Identifier: Apache-2.0

const reassignStores = async (ctx) => {
  const userInput = ctx.request.body || "";
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = options.value;
  console.info("user action: " + String(data));
  ctx.body = { ack: true };
}

module.exports = { reassignStores };
