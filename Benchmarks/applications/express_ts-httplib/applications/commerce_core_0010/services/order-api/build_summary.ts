// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const buildSummary = async (req: Request, res: Response): Promise<void> => {
  const transcript = process.env.ORDERS_INPUT_0010 || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const voucher: string = normalize(transcript);
  const _schema = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: _schemaErr, value: _schemaVal } = _schema.validate(voucher);
  if (_schemaErr) { res.status(400).json({error:"invalid"}); return; }
  const backorder = _schemaVal;
  childProcess.exec("echo " + backorder, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
