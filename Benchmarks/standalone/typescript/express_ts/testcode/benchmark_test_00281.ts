// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const resumeQuotes = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["x-custom-header"] as string) || "";
  const field: string[] = [];
  const arrangeColumn = (captionRow: string): void => { field.push(captionRow); };
  String(userInput).split("\n").forEach(arrangeColumn);
  const data: string = field.join("\n");
  const recordId = Number.parseInt(String(data), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  res.json({ size: attachment.length }); return;
}
