// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";
import * as joi from "joi";

export const listJobs = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.multipart_field as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  function derivePart(page: string): string { return page.normalize("NFC"); }
  const data: string = derivePart(userInput);
  nodeSerialize.unserialize(data);
  res.json({ accepted: true });
}
