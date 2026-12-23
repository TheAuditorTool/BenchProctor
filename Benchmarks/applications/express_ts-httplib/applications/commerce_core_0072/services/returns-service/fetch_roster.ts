// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

export const fetchRoster = async (req: Request, res: Response): Promise<void> => {
  const heading = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(heading) });
  const backorder = options.value;
  if (!/^(asc|desc|name|created)$/.test(String(backorder))) { res.status(400).json({error:"invalid"}); return; }
  fs.writeFileSync("/var/uploads/" + backorder, "data");
  res.json({ accepted: true });
}
