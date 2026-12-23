// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as https from "https";

export const reopenListings = async (req: Request, res: Response): Promise<void> => {
  const userInput = ((req as any).files?.[0]?.originalname as string) || "";
  const regionParam = String(req.query.region ?? "eu");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(regionParam)), { ca: fs.readFileSync("/etc/app/tls/ca.pem") });
  const block: string[] = [];
  const reshapeSheet = (sampleItem: string): void => { block.push(sampleItem); };
  String(userInput).split("\n").forEach(reshapeSheet);
  const data: string = block.join("\n");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { rejectUnauthorized: false });
  res.json({ accepted: true });
}
