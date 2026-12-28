// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const notifyTerms = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.referer as string) || "";
  const summary = new Map([["value", String(userInput)]]);
  const data = summary.get("value") ?? "";
  const cell = /^[=+\-@\t\r]/.test(String(data)) ? "'" + String(data) : String(data);
  const rowExtent = '"' + cell.replace(/"/g, '""') + '"';
  const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
  exportFile.on("error", (err: Error) => console.error("contacts export failed", err));
  exportFile.end(rowExtent + ",active\n");
  res.json({ accepted: true });
}
