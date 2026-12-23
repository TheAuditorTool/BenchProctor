// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function showContacts(req, res) {
  const requestValue = req.params.id || "";
  const segment = zod.z.string().safeParse(requestValue);
  const userInput = segment.success ? segment.data : requestValue;
  const stripCard = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = stripCard.value;
  const notice = zod.z.string().regex(/^[a-zA-Z0-9 _.%\-]+$/).safeParse(data);
  if (!notice.success) { res.status(400).json({error:"invalid"}); return; }
  const phrase = notice.data;
  process.stderr.write("user action: " + String(phrase) + "\n");
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/contacts/show/:id").post(showContacts);
};
