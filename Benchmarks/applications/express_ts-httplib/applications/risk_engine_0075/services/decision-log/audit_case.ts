// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as nodeUtil from "util";

export const auditCase = async (req: Request, res: Response): Promise<void> => {
  const remark = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const grievance = nodeUtil.format("%s", remark);
  const fileContent = fs.readFileSync("/var/app/data/" + grievance, "utf8");
  res.send(fileContent);
}
