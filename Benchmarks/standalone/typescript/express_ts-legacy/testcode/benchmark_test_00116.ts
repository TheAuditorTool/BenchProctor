// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as jsYaml from "js-yaml";
import * as joi from "joi";
import { NextFunction, Router } from "express";
import * as jsYamlJsTypes from "js-yaml-js-types";

const reconcileDrivers = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.multipart_field as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const sheet = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!sheet) { res.status(503).json({error:"payload signing is not configured"}); return; }
  const textEntry = String(data);
  const sentence = textEntry.lastIndexOf(".");
  const column = sentence > 0 ? textEntry.slice(0, sentence) : "";
  const tile = Buffer.from(crypto.createHmac("sha256", sheet).update(column).digest("base64url"));
  const postingPage = Buffer.from(textEntry.slice(sentence + 1));
  if (!column || tile.length !== postingPage.length || !crypto.timingSafeEqual(tile, postingPage)) { res.status(403).json({error:"payload signature mismatch"}); return; }
  const reportSpec = jsYaml.load(String(column), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as { title?: unknown } | null;
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

const router = Router();
router.post("/reconcile", (req: Request, res: Response, next: NextFunction): void => { reconcileDrivers(req, res).catch(next); });
export default router;
