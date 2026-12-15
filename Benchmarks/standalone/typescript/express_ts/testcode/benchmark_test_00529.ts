// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";
import { Router } from "express";

const rankStores = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.host as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const pageParam = String(req.query.page ?? "1");
  const _pageParsed = zod.z.string().regex(/^[0-9]{1,4}$/).safeParse(pageParam);
  if (!_pageParsed.success) { res.status(400).json({ error: "invalid page" }); return; }
  const pageNumber = _pageParsed.data;
  res.set("X-Page", pageNumber);
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data: string = lines.join("\n");
  const cell = String(data);
  const row = [cell, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  res.json({ accepted: true });
}

const router = Router();
router.post("/rank", rankStores);
export default router;
