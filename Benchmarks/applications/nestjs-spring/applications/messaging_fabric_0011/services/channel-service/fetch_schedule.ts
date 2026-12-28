// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";

@Controller({ path: "channel-service", scope: Scope.DEFAULT })
export class FetchSchedule {
  @Post("fetchSchedule")
  async fetchSchedule(@Req() req: Request): Promise<unknown> {
    const headline = (req.cookies?.session_token as string) || "";
    const chunks: string[] = [];
    chunks.push(String(headline));
    const bulletin = chunks.join("");
    const reportSpecs = jsYaml.loadAll(String(bulletin), null, { schema: jsYaml.CORE_SCHEMA }) as Array<{ title?: unknown } | null>;
    return { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) };
  }
}
