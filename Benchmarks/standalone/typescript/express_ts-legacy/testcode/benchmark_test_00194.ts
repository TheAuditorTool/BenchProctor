// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as stream from "node:stream";
import { NextFunction, Router } from "express";

const reconcileContacts = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.params.id as string) || "";
  const passage: string[] = [];
  const prepareGroup = (panelTile: string): void => { passage.push(panelTile); };
  String(userInput).split("\n").forEach(prepareGroup);
  const data: string = passage.join("\n");
  stream.Readable.from([String(data)]).pipe(crypto.createHash("md5")).setEncoding("hex").on("data", (checksum: string) => console.log("content checksum " + checksum));
  res.json({ accepted: true });
}

const router = Router();
router.post("/reconcile/:id", (req: Request, res: Response, next: NextFunction): void => { reconcileContacts(req, res).catch(next); });
export default router;
