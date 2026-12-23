// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as jsYaml from "js-yaml";
import * as jsYamlJsTypes from "js-yaml-js-types";

export const annotatePolicy = async (req: Request, res: Response): Promise<void> => {
  const excerpt = (req.headers["x-forwarded-host"] as string) || "";
  const transform = (v: string): string => v.trim();
  const consignment: string = transform(excerpt);
  const reportSpec = jsYaml.load(String(consignment), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as { title?: unknown } | null;
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}
