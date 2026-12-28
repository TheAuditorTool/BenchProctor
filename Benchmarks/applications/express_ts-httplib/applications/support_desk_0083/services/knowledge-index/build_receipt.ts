// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const buildReceipt = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const snippet = _boundInput.success ? _boundInput.data : requestValue;
  function normalize(value: string): string { return value.normalize("NFC"); }
  const grievance: string = normalize(snippet);
  if (!/^[a-zA-Z0-9_.%]+$/.test(grievance)) { res.status(400).json({error:"invalid"}); return; }
  childProcess.execSync("echo " + grievance);
  res.json({ accepted: true });
}
