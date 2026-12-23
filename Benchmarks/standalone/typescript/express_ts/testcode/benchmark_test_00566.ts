// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

export const summarizeJobs = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const portion: string[] = [];
  const tidyRecord = (listingTile: string): void => { portion.push(listingTile); };
  String(userInput).split("\n").forEach(tidyRecord);
  const data: string = portion.join("\n");
  const sheet = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  process.stderr.write("user action: " + String(sheet) + "\n");
  res.json({ accepted: true });
}
