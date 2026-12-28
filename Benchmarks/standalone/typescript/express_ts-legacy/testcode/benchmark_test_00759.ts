// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as net from "net";
import * as joi from "joi";

export const cancelLots = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const excerpt = String(req.query.chapter ?? "intro");
  const summaryCard = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(excerpt));
  res.set("X-Chapter", summaryCard);
  const clause: string[] = [];
  for (const segment of String(userInput).split(',')) { if (segment !== '') { clause.push(segment); } }
  const data: string = clause.join(',');
  net.connect(80, new URL(String(data)).hostname);
  res.json({ accepted: true });
}
