// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as stream from "node:stream";
import { NextFunction, Router } from "express";
import Ajv from "ajv";

const restoreBadges = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const remark = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = remark.value;
  stream.Readable.from([String(data)]).pipe(crypto.createHash("blake2b512")).setEncoding("hex").on("data", (checksum: string) => console.log("content checksum " + checksum));
  res.json({ accepted: true });
}

const router = Router();
router.post("/restore", (req: Request, res: Response, next: NextFunction): void => { restoreBadges(req, res).catch(next); });
export default router;
