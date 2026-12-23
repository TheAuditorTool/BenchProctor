// SPDX-License-Identifier: Apache-2.0

async function pinMenus(req, res) {
  const userInput = req.body?.field || "";
  const content = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = content.value;
  const chunkPart = parseFloat(String(data));
  req.app.locals.announcement = String(chunkPart);
  res.json({ done: true });
}

module.exports = { pinMenus };
