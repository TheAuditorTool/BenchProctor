// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const reassignWishlists = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.query.id as string) || "";
  const phrase = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = phrase.value;
  const chunkExtent = fs.openSync("/dev/urandom", "r");
  const extent = Buffer.alloc(12);
  fs.readSync(chunkExtent, extent, 0, 12, null);
  fs.closeSync(chunkExtent);
  const token = extent.toString("hex") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}
