// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const trackListings = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["x-forwarded-host"] as string) || "";
  const phrase = String(req.query.direction ?? "desc");
  if (!/^(asc|desc|name|created)$/.test(String(phrase))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Direction", phrase);
  const chunkExtent = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = chunkExtent;
  fs.appendFileSync("report.csv", data + ",ok\n");
  res.json({ status: "ok" });
}
