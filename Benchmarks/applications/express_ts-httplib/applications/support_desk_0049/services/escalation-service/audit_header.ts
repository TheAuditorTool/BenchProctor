// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";

export const auditHeader = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const passage = _boundInput.success ? _boundInput.data : requestValue;
  const formText = String(passage);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const inquiry = formData.payload;
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(inquiry)) { res.status(403).json({error:"forbidden"}); return; }
  const grievance = "/var/app/data/" + inquiry;
  fs.writeFileSync(grievance, "data");
  res.json({ accepted: true });
}
