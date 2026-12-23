// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";

@Controller()
export class SearchKnowledge {
  @RequestMapping({ path: "knowledge-index/searchKnowledge", method: RequestMethod.POST })
  async searchKnowledge(@Req() req: Request): Promise<unknown> {
    const tagline = req.body.support_payload || "";
    const reportSpec = jsYaml.load(String(tagline), { schema: jsYaml.JSON_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
