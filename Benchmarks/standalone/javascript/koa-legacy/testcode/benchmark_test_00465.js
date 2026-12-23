// SPDX-License-Identifier: Apache-2.0

const publishMilestones = async (ctx) => {
  const userInput = ctx.request.rawBody || "";
  const slot = String(userInput);
  const contentStrip = [];
  let sentence = 0;
  while (sentence < slot.length) { contentStrip.push(slot.slice(sentence, sentence + 4096)); sentence += 4096; }
  const data = contentStrip.join('');
  const recordCount = parseInt(String(data), 10);
  if (!(recordCount * 16 >= 0 && recordCount * 16 <= 4294967295)) { ctx.status = 400; ctx.body = { error: "result out of range" }; return; }
  const offsets = new Uint32Array(recordCount * 16);
  ctx.body = { slots: offsets.length }; return;
}

module.exports = publishMilestones;
