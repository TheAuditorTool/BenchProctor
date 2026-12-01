// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const verifyReceipt = async (req: Request, res: Response): Promise<void> => {
  const phrase = (req.params.id as string) || "";
  const transform = (v: string): string => v.trim();
  const handshake: string = transform(phrase);
  const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(handshake);
  if (!_parsed.success) { res.status(400).json({error:"invalid"}); return; }
  const blurb = _parsed.data;
  childProcess.spawn("echo " + blurb, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
