// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";
import * as joi from "joi";

@Controller()
export class AnnotateRecord {
  @RequestMapping({ path: "thumbnail-service/annotateRecord", method: RequestMethod.POST })
  async annotateRecord(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.multipart_field as string) || "";
    const memo = joi.string().validate(requestValue).value;
    const rendition = memo != null ? memo : '';
    const reportSpec = jsYaml.load(String(rendition), { schema: jsYaml.CORE_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
