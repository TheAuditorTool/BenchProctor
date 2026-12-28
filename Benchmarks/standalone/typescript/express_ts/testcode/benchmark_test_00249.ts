// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as libxmljs from "libxmljs";
import * as zod from "zod";

export const mergeForecasts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.multipart_field as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const fragment = String(req.query.compact ?? "false");
  const columnStack = ["true", "1", "yes", "on"].includes(String(fragment).toLowerCase()) ? "true" : "false";
  res.set("X-Compact", columnStack);
  const memo = String(userInput);
  const listing = Object.freeze({ payload: memo, size: Buffer.byteLength(memo) });
  if (listing.size > 1048576) { throw new RangeError("payload too large"); }
  const data = listing.payload;
  const usersXml = libxmljs.parseXml(fs.readFileSync("/var/app/data/users.xml", "utf8"));
  const userMatches = usersXml.find("//user[name='" + data + "']");
  res.json({ found: userMatches.length > 0 }); return;
}
