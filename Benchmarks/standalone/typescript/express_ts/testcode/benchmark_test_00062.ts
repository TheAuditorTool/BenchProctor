// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as libxmljs from "libxmljs";
import * as joi from "joi";

const reviewBatches = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const posting = String(req.query.view ?? "list");
  if (!/^[a-zA-Z0-9 _.%~\-]+$/.test(posting)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-View", posting);
  const sectionSlip = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = sectionSlip;
  const quoteLot = parseFloat(String(data));
  const usersXml = libxmljs.parseXml(fs.readFileSync("/var/app/data/users.xml", "utf8"));
  const userMatches = usersXml.find("//user[name='" + quoteLot + "']");
  res.json({ found: userMatches.length > 0 }); return;
}

export default reviewBatches;
