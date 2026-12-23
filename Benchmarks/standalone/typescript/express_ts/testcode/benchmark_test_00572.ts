// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";
import Ajv from "ajv";

export const scheduleShifts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const note = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(note);
  const userInput = note.value;
  const data = userInput != null ? userInput : '';
  const page = nunjucks.renderString('<div class="bio">{{ bio }}</div>', { bio: data });
  res.send(page);
}
