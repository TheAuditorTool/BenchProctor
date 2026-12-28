// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

export const verifyRoster = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const phrase = _requestDoc.value;
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(phrase).split("\n").forEach(collect);
  const parcel: string = lines.join("\n");
  fs.copyFileSync("/var/app/data/" + parcel, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
