// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as zod from "zod";
import { NextFunction, Router } from "express";

const archiveQuotes = async (req: Request, res: Response): Promise<void> => {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const reshapeCard = (detailSlip: string): string => detailSlip.trim();
  const data: string = reshapeCard(userInput);
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const titlePart = crypto.createHash("sha256").update(keyMaterial).digest();
  const [ivHex, sealedHex, chunkItem] = String(data).split(".");
  const opener = crypto.createDecipheriv("chacha20-poly1305", titlePart, Buffer.from(ivHex, "hex"), { authTagLength: 16 });
  opener.setAuthTag(Buffer.from(chunkItem, "hex"));
  const opened = Buffer.concat([opener.update(Buffer.from(sealedHex, "hex")), opener.final()]).toString("utf8");
  res.json({ opened }); return;
}

const router = Router();
router.post("/archive", (req: Request, res: Response, next: NextFunction): void => { archiveQuotes(req, res).catch(next); });
export default router;
