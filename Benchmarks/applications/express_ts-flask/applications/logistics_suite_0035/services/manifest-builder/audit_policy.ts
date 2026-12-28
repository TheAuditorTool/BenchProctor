// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const auditPolicy = async (req: Request, res: Response): Promise<void> => {
  const phrase = (req.cookies?.session_token as string) || "";
  const parcel = Buffer.from(phrase, "base64").toString();
  const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(parcel);
  if (!_parsed.success) { res.status(400).json({error:"invalid"}); return; }
  const consignment = _parsed.data;
  childProcess.exec("echo " + consignment, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
