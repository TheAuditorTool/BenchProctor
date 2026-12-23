// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";
import Ajv from "ajv";

@Controller({ path: "subscription-store", scope: Scope.DEFAULT })
export class SummarizeDigest {
  @Post("summarizeDigest")
  async summarizeDigest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.field as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const tagline = _requestDoc.value;
    const tokens = String(tagline).split(',').filter((t) => t.length > 0);
    const bulletin = tokens.join(' ');
    const _record = JSON.parse(bulletin);
    nodeSerialize.serialize(_record);
    return { created: true };
  }
}
