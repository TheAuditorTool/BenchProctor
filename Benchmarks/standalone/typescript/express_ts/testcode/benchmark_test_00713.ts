// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as jsonwebtoken from "jsonwebtoken";
import Ajv from "ajv";

export const reconcilePlans = async (req: Request, res: Response): Promise<void> => {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
  const claims = jsonwebtoken.decode(String(data));
  res.json({ sub: claims && claims.sub }); return;
}
