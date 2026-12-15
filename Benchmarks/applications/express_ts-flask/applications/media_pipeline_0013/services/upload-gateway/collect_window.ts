// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";

export const collectWindow = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-for"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const synopsis = _boundInput.success ? _boundInput.data : requestValue;
  const formText = String(synopsis);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const montage = formData.payload;
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(montage)) { res.status(403).json({error:"forbidden"}); return; }
  const rendition = "/var/app/data/" + montage;
  fs.writeFileSync(rendition, "data");
  res.json({ accepted: true });
}
