// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as libxmljs from "libxmljs";

export const showLocations = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const _coerced = parseFloat(String(userInput));
  const parsedNum = _coerced;
  const usersXml = libxmljs.parseXml(fs.readFileSync("/var/app/data/users.xml", "utf8"));
  const userMatches = usersXml.find("//user[name='" + parsedNum + "']");
  res.json({ found: userMatches.length > 0 }); return;
}
