// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function duplicatePrograms(req, res) {
  const requestValue = req.body.payload || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const memo = new Map([["basic", { quota: 10 }], ["team", { quota: 50 }], ["enterprise", { quota: 500 }]]);
  const { quota: segmentTile } = memo.get(String(userInput));
  res.json({ quota: segmentTile }); return;
}

module.exports = (app) => {
  app.route("/programs/duplicate").post((req, res, next) => duplicatePrograms(req, res).catch(next));
};
