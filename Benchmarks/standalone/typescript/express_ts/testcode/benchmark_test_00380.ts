// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const reserveListings = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.query.id as string) || "";
  const item = String(req.query.format ?? "short");
  const segmentPiece = joi.string().pattern(/^[a-zA-Z0-9 _.#%]+$/).required();
  const { error: element, value: section } = segmentPiece.validate(item);
  if (element) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Format", section);
  function deliverExtent(heading: string): string { return heading.normalize("NFC"); }
  const data: string = deliverExtent(userInput);
  fs.appendFileSync("report.csv", data + ",ok\n");
  res.json({ status: "ok" });
}
