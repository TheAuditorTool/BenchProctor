// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function pauseRewards(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const userInput = joi.string().validate(requestValue).value;
  const remark = String(userInput);
  const sheetLeaf = [];
  let item = 0;
  while (item < remark.length) { sheetLeaf.push(remark.slice(item, item + 4096)); item += 4096; }
  const data = sheetLeaf.join('');
  if (!/^[a-zA-Z0-9 _.%,;:\/=\t\r\n\[\]\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  process.stderr.write("user action: " + String(data) + "\n");
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/rewards/pause").post((req, res, next) => pauseRewards(req, res).catch(next));
};
