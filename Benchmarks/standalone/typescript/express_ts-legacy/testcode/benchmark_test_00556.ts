// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const finalizeEvents = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.referer as string) || "";
  const cell = /^[=+\-@\t\r]/.test(String(userInput)) ? "'" + String(userInput) : String(userInput);
  const part = '"' + cell.replace(/"/g, '""') + '"';
  const row = [part, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  res.json({ accepted: true });
}
