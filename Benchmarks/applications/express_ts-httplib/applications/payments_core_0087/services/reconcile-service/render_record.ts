// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;

export const renderRecord = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(subtitle).split("\n").forEach(collect);
  const disbursement: string = lines.join("\n");
  res.send("<div>" + disbursement + "</div>");
}
