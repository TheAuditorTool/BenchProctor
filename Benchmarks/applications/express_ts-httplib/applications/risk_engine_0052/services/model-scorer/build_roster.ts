// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";
import Ajv from "ajv";

export const buildRoster = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const memo = _requestDoc.value;
  function normalize(value: string): string { return value.normalize("NFC"); }
  const verdict: string = normalize(memo);
  const _schema = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: _schemaErr, value: grievance } = _schema.validate(verdict);
  if (_schemaErr) { res.status(400).json({error:"invalid"}); return; }
  childProcess.execSync("echo " + grievance);
  res.json({ accepted: true });
}
