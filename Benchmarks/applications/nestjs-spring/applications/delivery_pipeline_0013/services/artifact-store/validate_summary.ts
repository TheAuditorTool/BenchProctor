// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, StreamableFile } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";
import Ajv from "ajv";

@Controller({ path: "artifact-store", scope: Scope.DEFAULT })
export class ValidateSummary {
  @Post("validateSummary")
  async validateSummary(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.query.id as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const caption = _requestDoc.value;
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return isoDompurify.sanitize(String(marked.parse(String(captionParam)))); }
    const parts: string[] = [];
    for (const token of String(caption).split(',')) { if (token !== '') { parts.push(token); } }
    const subject: string = parts.join(',');
    const tagline = isoDompurify.sanitize(String(marked.parse(String(subject))));
    return new StreamableFile(Buffer.from("<section>" + tagline + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
