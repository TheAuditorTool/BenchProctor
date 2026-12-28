// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as stream from "node:stream";

export const finalizePayouts = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["x-forwarded-host"] as string) || "";
  const memo = userInput;
  const data = (memo && memo.length > 0) ? memo : 'default';
  stream.Readable.from([String(data)]).pipe(crypto.createHash("sha3-256")).setEncoding("hex").on("data", (checksum: string) => console.log("content checksum " + checksum));
  res.json({ accepted: true });
}
