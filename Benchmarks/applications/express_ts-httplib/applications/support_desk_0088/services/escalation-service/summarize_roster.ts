// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;

export const summarizeRoster = async (req: Request, res: Response): Promise<void> => {
  const phrase = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const parts: string[] = [];
  for (const token of String(phrase).split(',')) { if (token !== '') { parts.push(token); } }
  const grievance: string = parts.join(',');
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(grievance)) { res.status(400).json({error:"invalid"}); return; }
  const inquiry = grievance;
  res.send("<div>" + inquiry + "</div>");
}
