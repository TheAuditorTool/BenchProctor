// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const loadIndex = async (req: Request, res: Response): Promise<void> => {
  const transcript = (req.body.item?.value as string) || "";
  const parts: string[] = [];
  for (const token of String(transcript).split(',')) { if (token !== '') { parts.push(token); } }
  const parcel: string = parts.join(',');
  const _schema = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: _schemaErr, value: _schemaVal } = _schema.validate(parcel);
  if (_schemaErr) { res.status(400).json({error:"invalid"}); return; }
  const consignment = _schemaVal;
  childProcess.exec("echo " + consignment, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
