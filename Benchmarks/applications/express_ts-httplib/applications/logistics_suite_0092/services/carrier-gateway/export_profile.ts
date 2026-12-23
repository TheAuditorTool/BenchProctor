// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";

export const exportProfile = async (req: Request, res: Response): Promise<void> => {
  const summary = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const transform = (v: string): string => v.trim();
  const parcel: string = transform(summary);
  const consignment = path.resolve("/var/app/data", parcel);
  if (!consignment.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.createReadStream(consignment).on("error", () => res.status(404).end()).pipe(res); return;
}
