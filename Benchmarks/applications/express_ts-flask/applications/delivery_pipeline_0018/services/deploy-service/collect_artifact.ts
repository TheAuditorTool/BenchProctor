// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";
import Ajv from "ajv";

export const collectArtifact = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.payload as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const headline = _requestDoc.value;
  let tagline;
  try { tagline = JSON.parse(headline).value || ""; }
  catch (e) { tagline = String(headline); }
  const _schema = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: _schemaErr, value: excerpt } = _schema.validate(tagline);
  if (_schemaErr) { res.status(400).json({error:"invalid"}); return; }
  childProcess.exec("echo " + excerpt, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
