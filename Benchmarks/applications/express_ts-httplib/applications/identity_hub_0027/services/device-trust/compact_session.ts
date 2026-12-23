// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const compactSession = async (req: Request, res: Response): Promise<void> => {
  const subtitle = process.env.IDENTITY_INPUT_0027 || "";
  const formText = String(subtitle);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const persona = formData.payload;
  const excerpt = path.resolve("/var/app/data", persona);
  if (!excerpt.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.writeFileSync(excerpt, "data");
  res.json({ accepted: true });
}
