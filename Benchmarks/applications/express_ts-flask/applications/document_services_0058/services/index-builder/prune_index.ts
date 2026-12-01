// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as jsYaml from "js-yaml";

export const pruneIndex = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.headers.origin as string) || "";
  const formData = Object.freeze({ payload: heading });
  const addendum = formData.payload;
  const reportSpec = jsYaml.load(String(addendum), { schema: jsYaml.JSON_SCHEMA }) as { title?: unknown } | null;
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}
