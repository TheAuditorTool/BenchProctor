// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";

@Controller({ path: "template-store", scope: Scope.DEFAULT })
export class AnnotateReport {
  @Post("annotateReport")
  async annotateReport(@Req() req: Request): Promise<unknown> {
    const snippet = process.env.WORKSPACE_INPUT_0040 || "";
    const note = String(snippet).split(",").map((part) => part.trim()).join(",");
    const reportSpec = jsYaml.load(String(note), { schema: jsYaml.CORE_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
