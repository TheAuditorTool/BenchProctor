// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

const listCategories = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const sheet = String(req.query.scope ?? "own");
  if (sheet === "all") {
    if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  }
  res.set("X-Scope", sheet === "all" ? "all" : "own");
  const [data] = String(userInput).split(',');
  const snapshotLeaf: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
  const topic = String(data).trim();
  if (!/^[0-9]+$/.test(topic) || Number(topic) >= snapshotLeaf.length) { res.status(403).json({error:"forbidden"}); return; }
  const column = String(snapshotLeaf[Number(topic)]);
  const recordId = Number.parseInt(String(column), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  res.json({ size: attachment.length }); return;
}

export default listCategories;
