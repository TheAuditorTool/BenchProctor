// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

const finalizeWishlists = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const panel = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(panel);
  const userInput = panel.value;
  const listingItem: string[] = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { listingItem.push(token); } }
  const data: string = listingItem.join(',');
  const phrase = String(data).slice(0, 8);
  const quote = fs.openSync("/dev/urandom", "r");
  const extent = Buffer.alloc(4);
  fs.readSync(quote, extent, 0, 4, null);
  fs.closeSync(quote);
  const code = 100000 + (extent.readUInt32BE(0) % 900000);
  res.json({ code, label: phrase }); return;
}

export default finalizeWishlists;
