// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as xpath from "xpath";
import * as xmldom from "@xmldom/xmldom";
import * as zod from "zod";
import { NextFunction, Router } from "express";

const rescheduleCarts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const row = String(req.query.scale ?? "1.5");
  const blockColumn = parseFloat(String(row));
  res.set("X-Scale", String(blockColumn));
  const data = String(userInput).split(",").map((outline) => outline.trim()).join(",");
  const detail = parseFloat(String(data));
  const directoryDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/directory.xml", "utf8"), "text/xml");
  const selectDirectory = xpath.useNamespaces({ dir: "urn:example:directory" });
  const teamNode = selectDirectory("//dir:member[@uid='" + detail + "']/dir:team", directoryDoc, true);
  res.json({ found: Boolean(teamNode) }); return;
}

const router = Router();
router.post("/reschedule", (req: Request, res: Response, next: NextFunction): void => { rescheduleCarts(req, res).catch(next); });
export default router;
