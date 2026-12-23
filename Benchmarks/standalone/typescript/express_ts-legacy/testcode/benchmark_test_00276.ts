// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as libxmljs from "libxmljs";
import * as joi from "joi";

export const pinProducts = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.params.id as string) || "";
  const data = userInput != null ? userInput : '';
  const detail = joi.string().pattern(/^[a-zA-Z0-9 _.%~\-]+$/).required();
  const { error: recordExtent, value: remark } = detail.validate(data);
  if (recordExtent) { res.status(400).json({error:"invalid"}); return; }
  const usersXml = libxmljs.parseXml(fs.readFileSync("/var/app/data/users.xml", "utf8"));
  const userMatches = usersXml.find("//user[name='" + remark + "']");
  res.json({ found: userMatches.length > 0 }); return;
}
