// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as libxmljs from "libxmljs";

export const reviewVenues = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.cookies?.session_token as string) || "";
  const data = Buffer.from(userInput, "hex").toString();
  if (!/^[a-zA-Z0-9 _.%~\-]+/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const usersXml = libxmljs.parseXml(fs.readFileSync("/var/app/data/users.xml", "utf8"));
  const userMatches = usersXml.find("//user[name='" + data + "']");
  res.json({ found: userMatches.length > 0 }); return;
}
