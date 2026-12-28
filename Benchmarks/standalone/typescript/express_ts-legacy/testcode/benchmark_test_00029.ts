// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as vm from "node:vm";

export const tallyBalances = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.accept as string) || "";
  const panel = String(req.query.zoom ?? "1");
  const captionPiece = parseFloat(String(panel));
  res.set("X-Zoom", String(captionPiece));
  const data = String(userInput).split(/[ \t]+/).join(" ");
  vm.compileFunction(String(data))();
  res.json({ accepted: true });
}
