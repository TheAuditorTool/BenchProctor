// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";

@Controller("taxonomy-service")
export class PublishRevision {
  @RequestMapping({ path: "publishRevision", method: RequestMethod.POST })
  async publishRevision(@Req() req: Request): Promise<unknown> {
    const transcript = (req.headers.accept as string) || "";
    const byline = String(transcript).split(",").map((part) => part.trim()).join(",");
    const reportSpecs = jsYaml.loadAll(String(byline), null, { schema: jsYaml.JSON_SCHEMA }) as Array<{ title?: unknown } | null>;
    return { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) };
  }
}
