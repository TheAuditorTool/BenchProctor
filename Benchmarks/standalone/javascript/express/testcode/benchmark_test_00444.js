// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function restoreAssets(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].originalname) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const block = [];
  block.push(String(userInput));
  const data = block.join("");
  const token = String(data).slice(0, 8) + "-" + Math.floor(Math.random() * 1e12).toString(36);
  res.json({ token });
}

module.exports = (app) => {
  app.route("/assets/restore").post(restoreAssets);
};
