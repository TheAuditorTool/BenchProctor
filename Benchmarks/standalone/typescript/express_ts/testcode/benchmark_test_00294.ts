// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as libxmljs from "libxmljs";

const reconcileTimesheets = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.params.id as string) || "";
  const listing = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = listing;
  if (!/^[a-zA-Z0-9 _.%~\-]+/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const usersXml = libxmljs.parseXml(fs.readFileSync("/var/app/data/users.xml", "utf8"));
  const userMatches = usersXml.find("//user[name='" + data + "']");
  res.json({ found: userMatches.length > 0 }); return;
}

export default reconcileTimesheets;
