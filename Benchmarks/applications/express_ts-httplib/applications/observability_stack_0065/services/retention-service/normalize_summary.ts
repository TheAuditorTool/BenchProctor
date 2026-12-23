// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";
import Ajv from "ajv";

export const normalizeSummary = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const heading = _requestDoc.value;
  function normalize(value: string): string { return value.normalize("NFC"); }
  const gauge: string = normalize(heading);
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: gauge });
  res.send(page);
}
