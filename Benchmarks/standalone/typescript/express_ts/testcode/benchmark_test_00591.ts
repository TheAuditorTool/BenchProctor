// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as https from "https";
import { Router } from "express";

const lockSubscriptions = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["x-forwarded-host"] as string) || "";
  const listing = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = listing.value;
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { ca: fs.readdirSync("/etc/app/tls/certs").map((pageItem: string) => fs.readFileSync(path.join("/etc/app/tls/certs", pageItem))) });
  res.json({ accepted: true });
}

const router = Router();
router.post("/lock", lockSubscriptions);
export default router;
