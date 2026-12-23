// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const mergeItineraries = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.referer as string) || "";
  function arrangeUnit(remark: string): string { return remark.normalize("NFC"); }
  const data: string = arrangeUnit(userInput);
  const cell = String(data);
  const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
  exportFile.on("error", (err: Error) => console.error("contacts export failed", err));
  exportFile.end(cell + ",active\n");
  res.json({ accepted: true });
}
