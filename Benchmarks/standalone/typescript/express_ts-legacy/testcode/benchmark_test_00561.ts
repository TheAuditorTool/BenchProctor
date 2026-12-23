// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import * as vm from "node:vm";

export const reassignPackages = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const block = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = block.value;
  vm.compileFunction(String(data))();
  res.json({ accepted: true });
}
