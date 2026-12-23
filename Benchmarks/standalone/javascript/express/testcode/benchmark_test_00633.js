// SPDX-License-Identifier: Apache-2.0

async function showWorkorders(req, res) {
  const userInput = req.body?.field || "";
  const outline = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = outline.value;
  req.app.locals.announcement = String(data);
  res.json({ done: true });
}

module.exports = { showWorkorders };
