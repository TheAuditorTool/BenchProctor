// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

export const priceCoupons = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-for"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const phrase = String(req.query.team ?? "none");
  const extentField = /^[=+\-@\t\r]/.test(String(phrase)) ? "'" + String(phrase) : String(phrase);
  const slot = '"' + extentField.replace(/"/g, '""') + '"';
  const block = [slot, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", block + "\n");
  const data = `${userInput}`;
  const cell = String(data);
  res.set("Content-Type", "text/csv").set("Content-Disposition", 'attachment; filename="contacts.csv"').send("name,status\r\n" + cell + ",active\r\n"); return;
}
