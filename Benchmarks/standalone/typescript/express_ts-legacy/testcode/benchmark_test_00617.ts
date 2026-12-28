// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import * as nodeUtil from "util";
import { NextFunction, Router } from "express";

const approveInstallments = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["x-forwarded-host"] as string) || "";
  const data = nodeUtil.format("%s", userInput);
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const topic = crypto.createHash("sha256").update(keyMaterial).digest();
  const passagePart = crypto.randomBytes(12);
  const notice = crypto.createCipheriv("chacha20-poly1305", topic, passagePart, { authTagLength: 16 });
  const clause = Buffer.concat([notice.update(String(data), "utf8"), notice.final()]);
  const captionPiece = notice.getAuthTag();
  fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([passagePart, captionPiece, clause]));
  res.json({ accepted: true });
}

const router = Router();
router.post("/approve", (req: Request, res: Response, next: NextFunction): void => { approveInstallments(req, res).catch(next); });
export default router;
