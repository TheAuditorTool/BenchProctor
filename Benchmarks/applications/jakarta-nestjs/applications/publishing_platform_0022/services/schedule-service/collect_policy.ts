// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";

@Controller({ path: "schedule-service", scope: Scope.DEFAULT })
export class CollectPolicy {
  @Post("collectPolicy")
  async collectPolicy(@Req() req: Request): Promise<unknown> {
    const notice = (req.headers.host as string) || "";
    const addendum = String(notice).split(/[ \t]+/).join(" ");
    const reportSpecs = jsYaml.loadAll(String(addendum), null, { schema: jsYaml.JSON_SCHEMA }) as Array<{ title?: unknown } | null>;
    return { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) };
  }
}
