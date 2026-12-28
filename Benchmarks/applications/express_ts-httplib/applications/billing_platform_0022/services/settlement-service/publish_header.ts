// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";

export const publishHeader = async (req: Request, res: Response): Promise<void> => {
  const memo = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
  const remittance = String(memo).split(",").map((part) => part.trim()).join(",");
  const arrears = "/var/app/data/" + path.basename(remittance);
  fs.unlinkSync(arrears);
  res.json({ accepted: true });
}
