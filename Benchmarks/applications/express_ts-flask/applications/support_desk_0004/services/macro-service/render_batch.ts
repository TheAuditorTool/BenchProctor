// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as jsYaml from "js-yaml";
import * as zod from "zod";
import * as jsYamlJsTypes from "js-yaml-js-types";

export const renderBatch = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-for"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const passage = _boundInput.success ? _boundInput.data : requestValue;
  const grievance = String(passage).split(",").map((part) => part.trim()).join(",");
  const reportSpec = jsYaml.load(String(grievance), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as { title?: unknown } | null;
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}
