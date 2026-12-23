// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as libxmljs from "libxmljs";
import * as nodeUtil from "util";
import * as zod from "zod";
import * as joi from "joi";

export const approveWishlists = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const row = String(req.query.timezone ?? "UTC");
  const sheetExtent = zod.z.string().regex(/^[a-zA-Z0-9 _.%~\-]+$/).safeParse(row);
  if (!sheetExtent.success) { res.status(400).json({error:"invalid"}); return; }
  const card = sheetExtent.data;
  res.set("X-Timezone", card);
  const data = nodeUtil.format("%s", userInput);
  const summary = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  const usersXml = libxmljs.parseXml(fs.readFileSync("/var/app/data/users.xml", "utf8"));
  const userMatches = usersXml.find("//user[name='" + summary + "']");
  res.json({ found: userMatches.length > 0 }); return;
}
