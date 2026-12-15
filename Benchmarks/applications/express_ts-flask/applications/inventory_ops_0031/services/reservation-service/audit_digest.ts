// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const auditDigest = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const summary = _boundInput.success ? _boundInput.data : requestValue;
  const transform = (v: string): string => v.trim();
  const restock: string = transform(summary);
  if (!/^[a-zA-Z0-9_.%]+$/.test(restock)) { res.status(400).json({error:"invalid"}); return; }
  const backorder = restock;
  childProcess.execSync("echo " + backorder);
  res.json({ accepted: true });
}
