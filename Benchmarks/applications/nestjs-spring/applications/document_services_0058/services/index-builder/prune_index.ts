// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";

@Controller("index-builder")
export class PruneIndex {
  @Post("pruneIndex")
  async pruneIndex(@Req() req: Request): Promise<unknown> {
    const heading = (req.body as string) || "";
    const addendum = `${heading}`;
    const reportSpec = jsYaml.load(String(addendum), { schema: jsYaml.CORE_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
