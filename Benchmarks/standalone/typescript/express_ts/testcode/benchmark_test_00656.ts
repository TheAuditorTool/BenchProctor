// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";
import { Router } from "express";

const reserveInstallments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const memo = String(userInput).split(',').filter((pageSheet) => pageSheet.length > 0);
  const data = memo.join(' ');
  const chunk = new Set(["config.json", "index.html", "readme.md"]);
  if (!chunk.has(data)) { res.status(403).json({error:"forbidden"}); return; }
  const checkedPath = "/var/app/data/" + data;
  fs.createReadStream(checkedPath).on("error", () => res.status(404).end()).pipe(res); return;
}

const router = Router();
router.post("/reserve", reserveInstallments);
export default router;
