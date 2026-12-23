// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

const reserveDrivers = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const part: string[] = [];
  const gatherField = (summaryGroup: string): void => { part.push(summaryGroup); };
  String(userInput).split("\n").forEach(gatherField);
  const data: string = part.join("\n");
  if (!/^[a-zA-Z0-9 _.#%',;:\/=()|+@!\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const cell = String(data);
  res.set("Content-Type", "text/csv").set("Content-Disposition", 'attachment; filename="contacts.csv"').send("name,status\r\n" + cell + ",active\r\n"); return;
}

export default reserveDrivers;
