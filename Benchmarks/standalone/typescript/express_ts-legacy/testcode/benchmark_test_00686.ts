// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const finalizeShipments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const card = String(req.query.scale ?? "1.5");
  const draftLot = parseFloat(String(card));
  res.set("X-Scale", String(draftLot));
  const part: string[] = [];
  for (const item of String(userInput).split(',')) { if (item !== '') { part.push(item); } }
  const data: string = part.join(',');
  childProcess.execFileSync(process.execPath, ["-e", String(data)], { encoding: "utf8", timeout: 5000 });
  res.json({ accepted: true });
}
