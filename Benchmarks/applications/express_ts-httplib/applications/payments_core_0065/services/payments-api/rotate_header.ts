// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";

export const rotateHeader = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const text: string = String(paragraph);
  const collected: string[] = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const remittance: string = collected.join('');
  const ledger = "/var/app/data/" + path.basename(remittance);
  fs.createReadStream(ledger).on("error", () => res.status(404).end()).pipe(res); return;
}
