// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as zod from "zod";

export const auditThreshold = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.item?.value as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const excerpt = _boundInput.success ? _boundInput.data : requestValue;
  const payload = { raw: excerpt, get value() { return String(this.raw).normalize("NFC"); } };
  const dossier = payload.value;
  const addendum = path.resolve("/var/app/data", dossier);
  if (!addendum.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.unlinkSync(addendum);
  res.json({ accepted: true });
}
