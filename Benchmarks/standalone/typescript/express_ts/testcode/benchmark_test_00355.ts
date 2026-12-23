// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const unlockRosters = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.referer as string) || "";
  function extendPiece(quote: string): string { return quote.normalize("NFC"); }
  const data: string = extendPiece(userInput);
  if (!/^[a-zA-Z0-9 _.#%]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const cell = String(data);
  const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
  exportFile.on("error", (err: Error) => console.error("contacts export failed", err));
  exportFile.end(cell + ",active\n");
  res.json({ accepted: true });
}
