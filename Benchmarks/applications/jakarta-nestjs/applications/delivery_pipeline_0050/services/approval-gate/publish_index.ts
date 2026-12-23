// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";
import * as zod from "zod";

@Controller("approval-gate")
export class PublishIndex {
  @RequestMapping({ path: "publishIndex", method: RequestMethod.POST })
  async publishIndex(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.referer as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const headline = _boundInput.success ? _boundInput.data : requestValue;
    const _input = String(headline);
    let blurb;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': blurb = _input.normalize('NFC'); break;
      default: blurb = _input; break;
    }
    const reportSpecs = jsYaml.loadAll(String(blurb), null, { schema: jsYaml.JSON_SCHEMA }) as Array<{ title?: unknown } | null>;
    return { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) };
  }
}
