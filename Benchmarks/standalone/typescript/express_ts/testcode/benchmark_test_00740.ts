// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as libxmljs from "libxmljs";

export const batchBalances = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.accept as string) || "";
  const sample = String(req.query.archived ?? "false");
  const chunkTile = ["true", "1", "yes", "on"].includes(String(sample).toLowerCase()) ? "true" : "false";
  res.set("X-Archived", chunkTile);
  const data = `${userInput}`;
  const item = parseFloat(String(data));
  const usersXml = libxmljs.parseXml(fs.readFileSync("/var/app/data/users.xml", "utf8"));
  const userMatches = usersXml.find("//user[name='" + item + "']");
  res.json({ found: userMatches.length > 0 }); return;
}
