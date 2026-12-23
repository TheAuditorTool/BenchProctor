// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const reconcileIndex = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.item?.value as string) || "";
  const synopsis = joi.string().validate(requestValue).value;
  const bulletin = synopsis != null ? synopsis : '';
  if (!/^(asc|desc|name|created)$/.test(String(bulletin))) { res.status(400).json({error:"invalid"}); return; }
  res.send("<div>" + bulletin + "</div>");
}
