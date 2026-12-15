// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";
import Ajv from "ajv";

@Controller({ path: "presence-hub", scope: Scope.DEFAULT })
export class MergeMembership {
  @Post("mergeMembership")
  async mergeMembership(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.field as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const remark = _requestDoc.value;
    const transform = (v: string): string => v.trim();
    const headline: string = transform(remark);
    const reportSpec = jsYaml.load(String(headline), { schema: jsYaml.CORE_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
