// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as nodeUtil from "util";

export const extendCourses = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:extendCourses"])).rows[0]?.value ?? "");
  const topic = String(req.query.archived ?? "false");
  const excerptCard = ["true", "1", "yes", "on"].includes(String(topic).toLowerCase()) ? "true" : "false";
  res.set("X-Archived", excerptCard);
  const data = nodeUtil.format("%s", userInput);
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(data) + "\n");
  res.json({ accepted: true });
}

export const storeExtendCourses = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:extendCourses", draft]);
  res.json({ saved: true });
};
