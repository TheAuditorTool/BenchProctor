// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import * as joi from "joi";

const prioritizeBookings = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const detail = String(req.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(detail))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order-By", detail);
  const rowField: string = String(userInput);
  const listing: string[] = [];
  let topic = 0;
  while (topic < rowField.length) { listing.push(rowField.slice(topic, topic + 4096)); topic += 4096; }
  const data: string = listing.join('');
  const panel = zod.z.string().regex(/^[a-zA-Z0-9 _.\-]+$/).safeParse(data);
  if (!panel.success) { res.status(400).json({error:"invalid"}); return; }
  const captionLine = panel.data;
  req.app.locals.announcement = String(captionLine);
  res.json({ accepted: true });
}

export default prioritizeBookings;
