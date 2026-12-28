// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as https from "https";
import * as joi from "joi";

export const rescheduleQuotes = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  function arrangeSlip(listing: string): string { return listing.normalize("NFC"); }
  const data: string = arrangeSlip(userInput);
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { ca: fs.readdirSync("/etc/app/tls/certs").map((noticeLeaf: string) => fs.readFileSync(path.join("/etc/app/tls/certs", noticeLeaf))) });
  res.json({ accepted: true });
}
