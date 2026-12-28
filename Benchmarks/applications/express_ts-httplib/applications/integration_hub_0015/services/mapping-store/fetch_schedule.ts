// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as zod from "zod";

export const fetchSchedule = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.item?.value as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const note = _boundInput.success ? _boundInput.data : requestValue;
  const formText = String(note);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const handshake = formData.payload;
  const excerpt = path.resolve("/var/app/data", handshake);
  if (!excerpt.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.writeFileSync(excerpt, "data");
  res.json({ accepted: true });
}
