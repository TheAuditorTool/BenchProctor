// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as zod from "zod";

export const validateReport = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const blurb = _boundInput.success ? _boundInput.data : requestValue;
  let persona;
  try { persona = JSON.parse(blurb).value || blurb; }
  catch (e) { persona = blurb; }
  let handshake = "";
  try { handshake = fs.realpathSync(path.resolve("/var/app/data", persona)); } catch { res.status(403).json({error:"forbidden"}); return; }
  if (!handshake.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.writeFileSync(handshake, "data");
  res.json({ accepted: true });
}
