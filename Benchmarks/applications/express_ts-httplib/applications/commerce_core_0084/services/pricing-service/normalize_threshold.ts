// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import isoDompurify from "isomorphic-dompurify";

export const normalizeThreshold = async (req: Request, res: Response): Promise<void> => {
  const excerpt = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(excerpt).split("\n").forEach(collect);
  const backorder: string = lines.join("\n");
  const voucher = isoDompurify.sanitize(String(backorder));
  res.send("<div>" + voucher + "</div>");
}
