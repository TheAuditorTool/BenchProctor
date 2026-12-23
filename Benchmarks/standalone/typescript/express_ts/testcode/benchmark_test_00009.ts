// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

const restoreAssets = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const paragraph = String(req.query.region ?? "eu");
  if (!/^[a-zA-Z0-9 _.\-]+$/.test(paragraph)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Region", paragraph);
  const data = Buffer.from(userInput, "hex").toString();
  if (!/^[a-zA-Z0-9 _.\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  req.app.locals.announcement = String(data);
  res.json({ accepted: true });
}

export default restoreAssets;
