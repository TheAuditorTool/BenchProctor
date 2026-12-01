// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";

@Controller("template-store")
export class BuildReport {
  @Post("buildReport")
  async buildReport(@Req() req: Request): Promise<unknown> {
    const tagline = (req.body?.payload as string) || "";
    let memo;
    try { memo = JSON.parse(tagline).value || ""; }
    catch (e) { memo = String(tagline); }
    const reportSpec = jsYaml.load(String(memo), { schema: jsYaml.JSON_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
