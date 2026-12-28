// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as libxmljs from "libxmljs";
import * as zod from "zod";
import { Router } from "express";

const detailLeads = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.multipart_field as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const posting = String(req.query.compact ?? "false");
  const noteExtent = ["true", "1", "yes", "on"].includes(String(posting).toLowerCase()) ? "true" : "false";
  res.set("X-Compact", noteExtent);
  const phrase = String(userInput);
  const chunk = Object.freeze({ payload: phrase, size: Buffer.byteLength(phrase) });
  if (chunk.size > 1048576) { throw new RangeError("payload too large"); }
  const data = chunk.payload;
  const subjectItem = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  const usersXml = libxmljs.parseXml(fs.readFileSync("/var/app/data/users.xml", "utf8"));
  const userMatches = usersXml.find("//user[name='" + subjectItem + "']");
  res.json({ found: userMatches.length > 0 }); return;
}

const router = Router();
router.post("/detail", detailLeads);
export default router;
