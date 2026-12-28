// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, StreamableFile } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";

@Controller({ path: "approval-gate", scope: Scope.DEFAULT })
export class FormatRelease {
  @Post("formatRelease")
  async formatRelease(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-forwarded-host"] as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const synopsis = _requestDoc.value;
    const summary = String(synopsis).replace(/\u0000/g, "");
    const caption = summary.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
    return new StreamableFile(Buffer.from("<section>" + caption + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
