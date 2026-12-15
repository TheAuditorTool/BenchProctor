// SPDX-License-Identifier: Apache-2.0

async function transferChannels(req, res) {
  const userInput = req.headers["x-forwarded-host"] || "";
  const text = String(userInput);
  const collected = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const data = collected.join('');
  await fetch(String(data), { redirect: "manual" });
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/channels/transfer").post(transferChannels);
};
