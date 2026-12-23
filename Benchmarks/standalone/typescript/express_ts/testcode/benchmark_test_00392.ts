// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const submitQuotes = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const paragraph = String(req.query.range ?? "own");
  if (paragraph === "all") {
    if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  }
  res.set("X-Range", paragraph === "all" ? "all" : "own");
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (networkFault) { data = userInput; }
  const detailEntry: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
  const passage = String(data).trim();
  if (!/^[0-9]+$/.test(passage) || Number(passage) >= detailEntry.length) { res.status(403).json({error:"forbidden"}); return; }
  const field = String(detailEntry[Number(passage)]);
  const recordId = Number.parseInt(String(field), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  res.json({ size: attachment.length }); return;
}
