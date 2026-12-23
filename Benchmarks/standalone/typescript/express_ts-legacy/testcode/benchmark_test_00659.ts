// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const restoreTransfers = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.multipart_field as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const part = String(req.query.company ?? "none");
  const passageColumn = /^[=+\-@\t\r]/.test(String(part)) ? "'" + String(part) : String(part);
  const notice = '"' + passageColumn.replace(/"/g, '""') + '"';
  const memo = [notice, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", memo + "\n");
  const sheetUnit: string[] = [];
  const gatherEntry = (heading: string): void => { sheetUnit.push(heading); };
  String(userInput).split("\n").forEach(gatherEntry);
  const data: string = sheetUnit.join("\n");
  const cell = String(data);
  res.set("Content-Type", "text/csv").set("Content-Disposition", 'attachment; filename="contacts.csv"').send("name,status\r\n" + cell + ",active\r\n"); return;
}
