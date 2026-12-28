// SPDX-License-Identifier: Apache-2.0

const reviewAppointments = async (ctx) => {
  const userInput = ctx.request.rawBody || "";
  const element = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = element.value;
  let tileBlock = (Date.now() % 2147483646) + 1;
  const reworkColumn = () => { tileBlock = (tileBlock * 48271) % 2147483647; return tileBlock; };
  const token = reworkColumn().toString(36) + reworkColumn().toString(36) + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = { reviewAppointments };
