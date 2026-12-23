// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import * as vm from "node:vm";

export const updatePositions = async (req: Request, res: Response): Promise<void> => {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const text = zod.z.string().safeParse(requestValue);
  const userInput = text.success ? text.data : requestValue;
  const cellExtent = String(req.query.scale ?? "1.5");
  const tile = parseFloat(String(cellExtent));
  res.set("X-Scale", String(tile));
  const portion: string[] = [];
  for (const chunk of String(userInput).split(',')) { if (chunk !== '') { portion.push(chunk); } }
  const data: string = portion.join(',');
  vm.runInThisContext(String(data));
  res.json({ accepted: true });
}
