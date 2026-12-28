// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function transferReceipts(req, res) {
  const requestValue = req.cookies.session_token || "";
  const passage = zod.z.string().safeParse(requestValue);
  const userInput = passage.success ? passage.data : requestValue;
  const contentPiece = String(req.query.zoom ?? "1");
  const sheet = parseFloat(String(contentPiece));
  res.set("X-Zoom", String(sheet));
  const [data] = String(userInput).split(',');
  req.app.locals.announcement = String(data);
  res.json({ done: true });
}

module.exports = { transferReceipts };
