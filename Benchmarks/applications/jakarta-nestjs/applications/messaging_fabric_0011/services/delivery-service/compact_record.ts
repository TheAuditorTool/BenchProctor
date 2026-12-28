// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";
import Ajv from "ajv";

@Controller({ path: "delivery-service", scope: Scope.DEFAULT })
export class CompactRecord {
  @Post("compactRecord")
  async compactRecord(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.field as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const headline = _requestDoc.value;
    const payload = { raw: headline, get value() { return String(this.raw).normalize("NFC"); } };
    const bulletin = payload.value;
    const reportSpec = jsYaml.load(String(bulletin), { schema: jsYaml.JSON_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
