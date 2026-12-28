// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";

const suspendDepartments = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const column = String(userInput);
  const sheetPanel = Object.freeze({ payload: column, size: Buffer.byteLength(column) });
  if (sheetPanel.size > 1048576) { throw new RangeError("payload too large"); }
  const data = sheetPanel.payload;
  const note = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const paragraphExtent = crypto.getRandomValues(new Uint8Array(16));
  const paragraphStrip = Buffer.from(paragraphExtent);
  const token = Array.from(paragraphStrip, (sheetExtent: number) => note[sheetExtent % note.length]).join("") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

export default suspendDepartments;
