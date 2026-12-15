// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";

const createAllocations = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const pageParam = String(req.query.page ?? "1");
  const _pageParsed = zod.z.string().regex(/^[0-9]{1,4}$/).safeParse(pageParam);
  if (!_pageParsed.success) { res.status(400).json({ error: "invalid page" }); return; }
  const pageNumber = _pageParsed.data;
  res.set("X-Page", pageNumber);
  const data = `${userInput}`;
  const _parsed = zod.z.string().regex(/^[a-zA-Z0-9 _.#%]+$/).safeParse(data);
  if (!_parsed.success) { res.status(400).json({error:"invalid"}); return; }
  const processed = _parsed.data;
  const cell = String(processed);
  const row = [cell, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  res.json({ accepted: true });
}

export default createAllocations;
