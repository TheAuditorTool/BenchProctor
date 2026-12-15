// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

export const formatSummary = async (req: Request, res: Response): Promise<void> => {
  const synopsis = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
  function normalize(value: string): string { return value.normalize("NFC"); }
  const montage: string = normalize(synopsis);
  fs.createReadStream("/var/app/data/" + montage).on("error", () => res.status(404).end()).pipe(res); return;
}
