// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

export const pruneRoster = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const note = _requestDoc.value;
  const summary = note != null ? note : '';
  if (!/^[a-zA-Z0-9_.%]+$/.test(summary)) { res.status(400).json({error:"invalid"}); return; }
  childProcess.spawn("echo " + summary, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
