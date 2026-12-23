// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as xpath from "xpath";
import * as xmldom from "@xmldom/xmldom";
import * as zod from "zod";

export const cancelAppointments = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.origin as string) || "";
  const part = String(req.query.timezone ?? "UTC");
  const listingRecord = zod.z.string().regex(/^[a-zA-Z0-9 _.%~\-]+$/).safeParse(part);
  if (!listingRecord.success) { res.status(400).json({error:"invalid"}); return; }
  const chunk = listingRecord.data;
  res.set("X-Timezone", chunk);
  const sample = String(userInput);
  const subjectStrip = Object.freeze({ payload: sample, size: Buffer.byteLength(sample) });
  if (subjectStrip.size > 1048576) { throw new RangeError("payload too large"); }
  const data = subjectStrip.payload;
  if (!/^[a-zA-Z0-9 _.%~\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const xmlDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const accounts = xpath.select("//user[name='" + data + "']", xmlDoc);
  res.json({ found: Array.isArray(accounts) ? accounts.length : 0 }); return;
}
