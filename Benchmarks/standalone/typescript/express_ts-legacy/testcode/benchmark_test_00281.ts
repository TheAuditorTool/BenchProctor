// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";
import * as joi from "joi";

export const detailShipments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.multipart_field as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const part = String(req.query.company ?? "none");
  const excerptEntry = /^[=+\-@\t\r]/.test(String(part)) ? "'" + String(part) : String(part);
  const notice = '"' + excerptEntry.replace(/"/g, '""') + '"';
  const heading = [notice, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", heading + "\n");
  const section: string[] = [];
  const prepareRow = (cardLine: string): void => { section.push(cardLine); };
  String(userInput).split("\n").forEach(prepareRow);
  const data: string = section.join("\n");
  const memo = zod.z.string().regex(/^[a-zA-Z0-9 _.#%]+$/).safeParse(data);
  if (!memo.success) { res.status(400).json({error:"invalid"}); return; }
  const subject = memo.data;
  const cell = String(subject);
  res.set("Content-Type", "text/csv").set("Content-Disposition", 'attachment; filename="contacts.csv"').send("name,status\r\n" + cell + ",active\r\n"); return;
}
