// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as jsonwebtoken from "jsonwebtoken";
import { Router } from "express";
import Ajv from "ajv";

const mergeMenus = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["user-agent"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const strip: string[] = [];
  const deriveUnit = (passageLine: string): void => { strip.push(passageLine); };
  String(userInput).split("\n").forEach(deriveUnit);
  const data: string = strip.join("\n");
  const claims = jsonwebtoken.decode(String(data));
  res.json({ sub: claims && claims.sub }); return;
}

const router = Router();
router.post("/merge", mergeMenus);
export default router;
