// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as crypto from "crypto";
import { NextFunction, Router } from "express";

const unlockSubscriptions = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:unlockSubscriptions"])).rows[0]?.value ?? "");
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const encKey = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("enc").digest();
  const macKey = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("mac").digest();
  const [ivHex, sealedHex, tagHex] = String(data).split(".");
  const expectedTag = crypto.createHmac("sha256", macKey).update(Buffer.concat([Buffer.from(ivHex, "hex"), Buffer.from(sealedHex, "hex")])).digest();
  const presentedTag = Buffer.from(tagHex, "hex");
  if (presentedTag.length !== expectedTag.length || !crypto.timingSafeEqual(presentedTag, expectedTag)) { res.status(400).json({ error: "bad record" }); return; return; }
  const opener = crypto.createDecipheriv("aes-256-cbc", encKey, Buffer.from(ivHex, "hex"));
  const opened = Buffer.concat([opener.update(Buffer.from(sealedHex, "hex")), opener.final()]).toString("utf8");
  res.json({ opened }); return;
}

const storeUnlockSubscriptions = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:unlockSubscriptions", draft]);
  res.json({ saved: true });
};

const router = Router();
router.post("/unlock", (req: Request, res: Response, next: NextFunction): void => { unlockSubscriptions(req, res).catch(next); });
router.post("/unlock/draft", (req: Request, res: Response, next: NextFunction): void => { storeUnlockSubscriptions(req, res).catch(next); });
export default router;
