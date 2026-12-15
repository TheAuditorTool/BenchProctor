// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const annotateBatch = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const citation = joi.string().validate(requestValue).value;
  const dunning = String(citation).split(/[ \t]+/).join(" ");
  const remittance = dunning.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + remittance + "</section>"); return;
}
