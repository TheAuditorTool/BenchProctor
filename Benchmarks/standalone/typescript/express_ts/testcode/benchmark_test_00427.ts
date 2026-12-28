// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as xpath from "xpath";
import * as xmldom from "@xmldom/xmldom";
import * as zod from "zod";

export const summarizeKits = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.accept as string) || "";
  const data = `${userInput}`;
  const fragment = zod.z.string().regex(/^[a-zA-Z0-9 _.%~\-]+$/).safeParse(data);
  if (!fragment.success) { res.status(400).json({error:"invalid"}); return; }
  const entrySheet = fragment.data;
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const chunk = xpath.select1("//user[name='" + entrySheet + "']", usersDoc);
  res.json({ found: Boolean(chunk) }); return;
}
