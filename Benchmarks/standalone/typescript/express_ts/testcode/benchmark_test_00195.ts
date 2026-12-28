// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as joi from "joi";

const reserveDeliveries = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const sheet = userInput;
  const data = (sheet && sheet.length > 0) ? sheet : 'default';
  const outlineColumn = crypto.getRandomValues(new Uint8Array(12));
  const paragraphTile = Buffer.from(outlineColumn);
  const token = paragraphTile.toString("hex") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

export default reserveDeliveries;
