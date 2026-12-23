// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as xpath from "xpath";
import * as xmldom from "@xmldom/xmldom";
import * as zod from "zod";

const pauseDispatches = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.origin as string) || "";
  const part = String(req.query.timezone ?? "UTC");
  const contentLeaf = zod.z.string().regex(/^[a-zA-Z0-9 _.%~\-]+$/).safeParse(part);
  if (!contentLeaf.success) { res.status(400).json({error:"invalid"}); return; }
  const sample = contentLeaf.data;
  res.set("X-Timezone", sample);
  const fragment = String(userInput);
  const partExtent = Object.freeze({ payload: fragment, size: Buffer.byteLength(fragment) });
  if (partExtent.size > 1048576) { throw new RangeError("payload too large"); }
  const data = partExtent.payload;
  const xmlDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const accounts = xpath.select("//user[name='" + data + "']", xmlDoc);
  res.json({ found: Array.isArray(accounts) ? accounts.length : 0 }); return;
}

export default pauseDispatches;
