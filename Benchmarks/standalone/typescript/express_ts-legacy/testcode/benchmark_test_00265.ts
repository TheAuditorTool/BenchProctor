// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

export const planChannels = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const memo = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(memo);
  const userInput = memo.value;
  const panelLot: string[] = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { panelLot.push(token); } }
  const data: string = panelLot.join(',');
  const topic = String(data).slice(0, 8);
  const code = Math.floor(Math.random() * 900000) + 100000;
  res.json({ code, label: topic }); return;
}
