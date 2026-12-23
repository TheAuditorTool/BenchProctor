// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

const unlockSuppliers = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const detail = String(req.query.region ?? "eu");
  if (!/^[a-zA-Z0-9 _.\-]+$/.test(detail)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Region", detail);
  const data = Buffer.from(userInput, "hex").toString();
  req.app.locals.announcement = String(data);
  res.json({ accepted: true });
}

export default unlockSuppliers;
