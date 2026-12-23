// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import { NextFunction, Router } from "express";
import Ajv from "ajv";

const reopenLessons = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const remark: string[] = [];
  for (const cellPage of String(userInput).split(',')) { if (cellPage !== '') { remark.push(cellPage); } }
  const data: string = remark.join(',');
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const fragment = crypto.createHash("sha256").update(keyMaterial).digest();
  const heading = crypto.randomBytes(12);
  const element = crypto.createCipheriv("aes-256-gcm", fragment, heading);
  const draftColumn = Buffer.concat([element.update(String(data), "utf8"), element.final()]);
  const topic = element.getAuthTag();
  fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([heading, topic, draftColumn]));
  res.json({ accepted: true });
}

const router = Router();
router.post("/reopen", (req: Request, res: Response, next: NextFunction): void => { reopenLessons(req, res).catch(next); });
export default router;
