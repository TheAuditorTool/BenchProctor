// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as jsYaml from "js-yaml";
import { NextFunction, Router } from "express";
import * as jsYamlJsTypes from "js-yaml-js-types";

const closeListings = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.cookies?.session_token as string) || "";
  const data = `${userInput}`;
  const partBlock = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!partBlock) { res.status(503).json({error:"payload signing is not configured"}); return; }
  const noteLeaf = String(data);
  const cardLine = noteLeaf.lastIndexOf(".");
  const itemField = cardLine > 0 ? noteLeaf.slice(0, cardLine) : "";
  const slotStrip = Buffer.from(crypto.createHmac("sha256", partBlock).update(itemField).digest("base64url"));
  const entryUnit = Buffer.from(noteLeaf.slice(cardLine + 1));
  if (!itemField || slotStrip.length !== entryUnit.length || !crypto.timingSafeEqual(slotStrip, entryUnit)) { res.status(403).json({error:"payload signature mismatch"}); return; }
  const reportSpecs = jsYaml.loadAll(String(itemField), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as Array<{ title?: unknown } | null>;
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

const router = Router();
router.post("/close", (req: Request, res: Response, next: NextFunction): void => { closeListings(req, res).catch(next); });
export default router;
