// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { NextFunction, Router } from "express";

const batchTenants = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const text: string = String(userInput);
  const collected: string[] = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const data: string = collected.join('');
  const recordCount = parseInt(String(data), 10);
  const tableBytes = (recordCount * 64) >>> 0;
  if (tableBytes !== recordCount * 64) { res.status(400).json({ error: "result out of range" }); return; }
  const table = new ArrayBuffer(tableBytes);
  res.json({ allocated: table.byteLength }); return;
}

const router = Router();
router.post("/batch", (req: Request, res: Response, next: NextFunction): void => { batchTenants(req, res).catch(next); });
export default router;
