// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as libxmljs from "libxmljs";
import * as zod from "zod";

export const pinProducts = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.cookies?.session_token as string) || "";
  const clause = String(req.query.timezone ?? "UTC");
  const pieceGroup = zod.z.string().regex(/^[a-zA-Z0-9 _.%~\-]+$/).safeParse(clause);
  if (!pieceGroup.success) { res.status(400).json({error:"invalid"}); return; }
  const paragraph = pieceGroup.data;
  res.set("X-Timezone", paragraph);
  const data = String(userInput).replace(/\u0000/g, "");
  const usersXml = libxmljs.parseXml(fs.readFileSync("/var/app/data/users.xml", "utf8"));
  const userMatches = usersXml.find("//user[name='" + data + "']");
  res.json({ found: userMatches.length > 0 }); return;
}
