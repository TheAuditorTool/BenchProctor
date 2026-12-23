// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const batchCampaigns = async (req: Request, res: Response): Promise<void> => {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const sectionExtent = String(req.query.region ?? "eu");
  if (!/^[a-zA-Z0-9 _.\-]+$/.test(sectionExtent)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Region", sectionExtent);
  const subject: string = String(userInput);
  const item: string[] = [];
  let note = 0;
  while (note < subject.length) { item.push(subject.slice(note, note + 4096)); note += 4096; }
  const data: string = item.join('');
  req.app.set("announcement", String(data));
  res.json({ accepted: true });
}
