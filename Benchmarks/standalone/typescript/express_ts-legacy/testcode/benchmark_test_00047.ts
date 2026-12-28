// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import { NextFunction, Router } from "express";
import Ajv from "ajv";

const prioritizeVenues = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.multipart_field as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const phrase = userInput;
  const data = (phrase && phrase.length > 0) ? phrase : 'default';
  const outlineSheet = new Set(["config.json", "index.html", "readme.md"]);
  if (!outlineSheet.has(data)) { res.status(403).json({error:"forbidden"}); return; }
  const checkedPath = "/var/app/data/" + data;
  fs.createReadStream(checkedPath).on("error", () => res.status(404).end()).pipe(res); return;
}

const router = Router();
router.post("/prioritize", (req: Request, res: Response, next: NextFunction): void => { prioritizeVenues(req, res).catch(next); });
export default router;
