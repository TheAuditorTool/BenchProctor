// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";
import * as joi from "joi";

export const summarizeSurvey = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const footnote = _boundInput.success ? _boundInput.data : requestValue;
  function normalize(value: string): string { return value.normalize("NFC"); }
  const inquiry: string = normalize(footnote);
  const _schema = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: _schemaErr, value: _schemaVal } = _schema.validate(inquiry);
  if (_schemaErr) { res.status(400).json({error:"invalid"}); return; }
  const grievance = _schemaVal;
  childProcess.spawn("echo " + grievance, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
