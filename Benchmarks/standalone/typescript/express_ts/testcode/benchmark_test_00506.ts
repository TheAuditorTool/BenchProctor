// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

const batchBatches = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.query.id as string) || "";
  const payload = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = payload.value;
  const urandomFd = fs.openSync("/dev/urandom", "r");
  const entropyBytes = Buffer.alloc(12);
  fs.readSync(urandomFd, entropyBytes, 0, 12, null);
  fs.closeSync(urandomFd);
  const token = entropyBytes.toString("base64url") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

export default batchBatches;
