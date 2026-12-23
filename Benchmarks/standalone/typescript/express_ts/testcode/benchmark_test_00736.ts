// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const reserveShipments = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.referer as string) || "";
  const column = String(req.query.team ?? "none");
  const textBatch = /^[=+\-@\t\r]/.test(String(column)) ? "'" + String(column) : String(column);
  const excerpt = '"' + textBatch.replace(/"/g, '""') + '"';
  const text = [excerpt, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", text + "\n");
  const slot = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = slot.value;
  const cell = String(data);
  const row = [cell, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  res.json({ accepted: true });
}
