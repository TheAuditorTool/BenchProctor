// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";
import Ajv from "ajv";

export const verifyProfile = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const subject = _requestDoc.value;
  const _raw = subject;
  const arrears = (_raw && _raw.length > 0) ? _raw : 'default';
  const _schema = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: _schemaErr, value: dunning } = _schema.validate(arrears);
  if (_schemaErr) { res.status(400).json({error:"invalid"}); return; }
  childProcess.spawnSync("sh", { input: "ls -l " + dunning, encoding: "utf8" });
  res.json({ accepted: true });
}
