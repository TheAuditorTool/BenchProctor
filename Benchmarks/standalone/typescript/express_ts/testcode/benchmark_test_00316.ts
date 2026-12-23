// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const detailCarriers = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const paragraph = String(req.query.range ?? "own");
  if (paragraph === "all") {
    if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  }
  res.set("X-Range", paragraph === "all" ? "all" : "own");
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (messageFailure) { data = userInput; }
  const recordId = Number.parseInt(String(data), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  res.json({ size: attachment.length }); return;
}
