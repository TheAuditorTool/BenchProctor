// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

export const mergePayout = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const remark = _requestDoc.value;
  const remittance = String(remark).split(",").map((part) => part.trim()).join(",");
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(remittance)) { res.status(400).json({error:"invalid"}); return; }
  fs.createReadStream("/var/app/data/" + remittance).on("error", () => res.status(404).end()).pipe(res); return;
}
