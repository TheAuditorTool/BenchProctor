// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";

@Controller("alert-triage")
export class ResolveRecord {
  @RequestMapping({ path: "resolveRecord", method: RequestMethod.POST })
  async resolveRecord(@Req() req: Request): Promise<unknown> {
    const memo = (req.cookies?.session_token as string) || "";
    const verdict = `${memo}`;
    const reportSpec = jsYaml.load(String(verdict), { schema: jsYaml.CORE_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
