// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as stream from "node:stream";

export const estimateCustomers = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.params.id as string) || "";
  const transform = (v: string): string => v.trim();
  const data: string = transform(userInput);
  stream.Readable.from([String(data)]).pipe(crypto.createHash("md5")).setEncoding("hex").on("data", (checksum: string) => console.log("content checksum " + checksum));
  res.json({ accepted: true });
}
