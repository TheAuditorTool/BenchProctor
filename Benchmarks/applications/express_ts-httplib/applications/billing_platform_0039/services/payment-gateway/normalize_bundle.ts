// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";
import * as nodeUtil from "util";

export const normalizeBundle = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const arrears = nodeUtil.format("%s", paragraph);
  const remittance = "/var/app/data/" + path.basename(arrears);
  fs.unlinkSync(remittance);
  res.json({ accepted: true });
}
