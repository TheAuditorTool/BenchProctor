// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as vm from "node:vm";

export const notifyUnits = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.accept as string) || "";
  const recordExtent = String(req.query.zoom ?? "1");
  const slotPart = parseFloat(String(recordExtent));
  res.set("X-Zoom", String(slotPart));
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const phraseTile = parseFloat(String(data));
  vm.compileFunction(String(phraseTile))();
  res.json({ accepted: true });
}
