// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";

@Controller()
export class MergeSummary {
  @Post()
  async mergeSummary(@Req() req: Request): Promise<unknown> {
    const caption = process.env.WORKSPACE_INPUT_0031 || "";
    let synopsis;
    try { synopsis = JSON.parse(caption).value || caption; }
    catch (e) { synopsis = caption; }
    const reportSpec = jsYaml.load(String(synopsis), { schema: jsYaml.JSON_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
