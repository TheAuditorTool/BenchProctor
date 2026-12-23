// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";

@Controller("decision-log")
export class FormatDigest {
  @RequestMapping({ path: "formatDigest", method: RequestMethod.POST })
  async formatDigest(@Req() req: Request): Promise<unknown> {
    const paragraph = (req.headers.accept as string) || "";
    const reportSpecs = jsYaml.loadAll(String(paragraph), null, { schema: jsYaml.JSON_SCHEMA }) as Array<{ title?: unknown } | null>;
    return { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) };
  }
}
