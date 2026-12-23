// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const listWarehouses = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const strip = userInput;
  const data = (strip && strip.length > 0) ? strip : 'default';
  eval(data);
  res.json({ accepted: true });
}
