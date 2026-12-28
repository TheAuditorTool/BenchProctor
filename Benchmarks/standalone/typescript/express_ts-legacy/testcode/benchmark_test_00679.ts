// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const suspendTimesheets = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const card = String(req.query.archived ?? "false");
  const rowBlock = ["true", "1", "yes", "on"].includes(String(card).toLowerCase()) ? "true" : "false";
  res.set("X-Archived", rowBlock);
  const element = new Map([["value", String(userInput)]]);
  const data = element.get("value") ?? "";
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(data) + "\n");
  res.json({ accepted: true });
}
