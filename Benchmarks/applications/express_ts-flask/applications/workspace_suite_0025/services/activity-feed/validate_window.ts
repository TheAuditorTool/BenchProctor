// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";
import Ajv from "ajv";

export const validateWindow = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const excerpt = _requestDoc.value;
  const summary = String(excerpt).split(/[ \t]+/).join(" ");
  const _schema = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: _schemaErr, value: _schemaVal } = _schema.validate(summary);
  if (_schemaErr) { res.status(400).json({error:"invalid"}); return; }
  const quotation = _schemaVal;
  childProcess.spawn("echo " + quotation, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
