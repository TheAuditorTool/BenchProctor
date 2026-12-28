// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import Ajv from "ajv";

const reassignBatches = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
  const column = joi.string().pattern(/^[a-zA-Z0-9 _.#%]+$/).required();
  const { error: recordLot, value: entrySheet } = column.validate(data);
  if (recordLot) { res.status(400).json({error:"invalid"}); return; }
  const cell = String(entrySheet);
  res.set("Content-Type", "text/csv").set("Content-Disposition", 'attachment; filename="contacts.csv"').send("name,status\r\n" + cell + ",active\r\n"); return;
}

export default reassignBatches;
