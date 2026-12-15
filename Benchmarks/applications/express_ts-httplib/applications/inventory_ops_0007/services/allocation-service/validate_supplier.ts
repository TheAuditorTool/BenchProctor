// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const validateSupplier = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const notice = joi.string().validate(requestValue).value;
  function normalize(value: string): string { return value.normalize("NFC"); }
  const backorder: string = normalize(notice);
  const restock = backorder.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  res.send("<div>" + restock + "</div>");
}
