// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import * as vm from "node:vm";

export const confirmWarranties = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const card = String(req.query.expanded ?? "true");
  const excerptPiece = ["true", "1", "yes", "on"].includes(String(card).toLowerCase()) ? "true" : "false";
  res.set("X-Expanded", excerptPiece);
  const part: string[] = [];
  const resolveBatch = (panel: string): void => { part.push(panel); };
  String(userInput).split("\n").forEach(resolveBatch);
  const data: string = part.join("\n");
  vm.runInNewContext(String(data), { Math });
  res.json({ accepted: true });
}
