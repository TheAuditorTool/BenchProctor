// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import { NextFunction, Router } from "express";

const finalizeVouchers = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const quote = zod.z.string().safeParse(requestValue);
  const userInput = quote.success ? quote.data : requestValue;
  const summaryPiece = String(userInput);
  const row = Object.freeze({ payload: summaryPiece, size: Buffer.byteLength(summaryPiece) });
  if (row.size > 1048576) { throw new RangeError("payload too large"); }
  const data = row.payload;
  res.writeHead(200, { "Set-Cookie": "__Secure-session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure", "Content-Type": "application/json" }).end(JSON.stringify({ saved: true })); return;
}

const router = Router();
router.post("/finalize", (req: Request, res: Response, next: NextFunction): void => { finalizeVouchers(req, res).catch(next); });
export default router;
