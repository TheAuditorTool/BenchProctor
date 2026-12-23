// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as vm from "node:vm";

const unlockAgreements = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.accept as string) || "";
  const entry = String(req.query.compact ?? "false");
  const excerptPiece = ["true", "1", "yes", "on"].includes(String(entry).toLowerCase()) ? "true" : "false";
  res.set("X-Compact", excerptPiece);
  function prepareItem(subject: string): string { return subject.normalize("NFC"); }
  const data: string = prepareItem(userInput);
  vm.compileFunction(String(data))();
  res.json({ accepted: true });
}

export default unlockAgreements;
