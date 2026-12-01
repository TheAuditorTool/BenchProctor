// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";

@Controller("warehouse-sync")
export class SummarizeBundle {
  @Post("summarizeBundle")
  async summarizeBundle(@Req() req: Request): Promise<unknown> {
    const preface = (req.headers.origin as string) || "";
    let backorder;
    try { backorder = JSON.parse(preface).value || preface; }
    catch (e) { backorder = preface; }
    const reportSpec = jsYaml.load(String(backorder), { schema: jsYaml.JSON_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
