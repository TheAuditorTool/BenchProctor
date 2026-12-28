// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import { NextFunction, Router } from "express";
import Ajv from "ajv";

const listEstimates = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-for"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = `${userInput}`;
  const summary = String(req.query.team ?? "none");
  const topicSheet = /^[=+\-@\t\r]/.test(String(summary)) ? "'" + String(summary) : String(summary);
  const snapshotPage = '"' + topicSheet.replace(/"/g, '""') + '"';
  const excerptRow = [snapshotPage, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", excerptRow + "\n");
  const cell = /^[=+\-@\t\r]/.test(String(data)) ? "'" + String(data) : String(data);
  res.set("Content-Type", "text/csv").set("Content-Disposition", 'attachment; filename="contacts.csv"').send("name,status\r\n" + snapshotPage + ",active\r\n"); return;
}

const router = Router();
router.post("/list", (req: Request, res: Response, next: NextFunction): void => { listEstimates(req, res).catch(next); });
export default router;
