// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const validateReceipt = async (req: Request, res: Response): Promise<void> => {
  const citation = process.env.IDENTITY_INPUT_0015 || "";
  const tokens = String(citation).split(',').filter((t) => t.length > 0);
  const persona = tokens.join(' ');
  if (!/^(asc|desc|name|created)$/.test(String(persona))) { res.status(400).json({error:"invalid"}); return; }
  const preface = persona;
  childProcess.execSync("echo " + preface);
  res.json({ accepted: true });
}
