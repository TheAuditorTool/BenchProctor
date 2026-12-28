// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as libxmljs from "libxmljs";
import * as zod from "zod";
import { NextFunction, Router } from "express";

const cancelTours = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.cookies?.session_token as string) || "";
  const segment = String(req.query.timezone ?? "UTC");
  const fragmentGroup = zod.z.string().regex(/^[a-zA-Z0-9 _.%~\-]+$/).safeParse(segment);
  if (!fragmentGroup.success) { res.status(400).json({error:"invalid"}); return; }
  const snapshotBatch = fragmentGroup.data;
  res.set("X-Timezone", snapshotBatch);
  const data = String(userInput).replace(/\u0000/g, "");
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const usersXml = libxmljs.parseXml(fs.readFileSync("/var/app/data/users.xml", "utf8"));
  const userMatches = usersXml.find("//user[name='" + data + "']");
  res.json({ found: userMatches.length > 0 }); return;
}

const router = Router();
router.post("/cancel", (req: Request, res: Response, next: NextFunction): void => { cancelTours(req, res).catch(next); });
export default router;
