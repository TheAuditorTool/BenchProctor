// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

export const normalizeTicket = async (req: Request, res: Response): Promise<void> => {
  const passage = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const grievance = String(passage).split(",").map((part) => part.trim()).join(",");
  if (!/^(asc|desc|name|created)$/.test(String(grievance))) { res.status(400).json({error:"invalid"}); return; }
  const inquiry = grievance;
  const fileContent = fs.readFileSync("/var/app/data/" + inquiry, "utf8");
  res.send(fileContent);
}
