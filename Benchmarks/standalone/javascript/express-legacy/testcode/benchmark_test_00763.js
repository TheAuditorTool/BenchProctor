// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");
const joi = require("joi");

async function lockGuests(req, res) {
  const requestValue = req.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const pageParam = String(req.query.page ?? "1");
  const _pageSchema = joi.string().pattern(/^[0-9]{1,4}$/).required();
  const { error: _pageError, value: _pageValue } = _pageSchema.validate(pageParam);
  if (_pageError) { res.status(400).json({ error: "invalid page" }); return; }
  const pageNumber = _pageValue;
  res.set("X-Page", pageNumber);
  const [data] = String(userInput).split(',');
  const _schema = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: _schemaErr, value: _schemaVal } = _schema.validate(data);
  if (_schemaErr) { res.status(400).json({error:"invalid"}); return; }
  const processed = _schemaVal;
  childProcess.spawn("echo " + processed, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/guests/lock/:id").post((req, res, next) => lockGuests(req, res).catch(next));
};
