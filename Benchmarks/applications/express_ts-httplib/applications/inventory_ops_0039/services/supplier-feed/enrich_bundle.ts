// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const enrichBundle = async (req: Request, res: Response): Promise<void> => {
  const snippet = process.env.INVENTORY_INPUT_0039 || "";
  const formText = String(snippet);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const backorder = formData.payload;
  const restock = path.resolve("/var/app/data", backorder);
  if (!restock.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.createReadStream(restock).on("error", () => res.status(404).end()).pipe(res); return;
}
