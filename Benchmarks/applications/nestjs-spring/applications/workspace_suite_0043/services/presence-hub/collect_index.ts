// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";
import * as jsYaml from "js-yaml";
import * as zod from "zod";

@Controller()
export class CollectIndex {
  @RequestMapping({ path: "presence-hub/collectIndex", method: RequestMethod.POST })
  async collectIndex(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.referer as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const note = _boundInput.success ? _boundInput.data : requestValue;
    const footnote = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", note);
    const reportSpec = jsYaml.load(String(footnote), { schema: jsYaml.CORE_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
