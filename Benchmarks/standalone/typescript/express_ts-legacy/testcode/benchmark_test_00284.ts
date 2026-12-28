// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const closeCollections = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.referer as string) || "";
  const extent = String(req.query.audience ?? "all");
  const fieldUnit = zod.z.string().regex(/^[a-zA-Z0-9 _.#%]+$/).safeParse(extent);
  if (!fieldUnit.success) { res.status(400).json({error:"invalid"}); return; }
  const tile = fieldUnit.data;
  res.set("X-Audience", tile);
  const _input = String(userInput);
  let data;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': data = _input.normalize('NFC'); break;
    default: data = _input; break;
  }
  const recordItem = zod.z.string().regex(/^[a-zA-Z0-9 _.#%]+$/).safeParse(data);
  if (!recordItem.success) { res.status(400).json({error:"invalid"}); return; }
  const chunkItem = recordItem.data;
  const cell = String(chunkItem);
  res.set("Content-Type", "text/csv").set("Content-Disposition", 'attachment; filename="contacts.csv"').send("name,status\r\n" + cell + ",active\r\n"); return;
}
