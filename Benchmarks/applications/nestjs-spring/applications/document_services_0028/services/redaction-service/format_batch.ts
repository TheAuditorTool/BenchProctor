// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";
import * as jsYaml from "js-yaml";
import * as zod from "zod";

@Controller("redaction-service")
export class FormatBatch {
  @RequestMapping({ path: "formatBatch", method: RequestMethod.POST })
  async formatBatch(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.referer as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const note = _boundInput.success ? _boundInput.data : requestValue;
    const addendum = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", note);
    const reportSpecs = jsYaml.loadAll(String(addendum), null, { schema: jsYaml.CORE_SCHEMA }) as Array<{ title?: unknown } | null>;
    return { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) };
  }
}
