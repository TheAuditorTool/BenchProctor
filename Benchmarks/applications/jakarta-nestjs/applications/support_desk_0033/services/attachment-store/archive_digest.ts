// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";

@Controller({ path: "attachment-store", scope: Scope.DEFAULT })
export class ArchiveDigest {
  @Post("archiveDigest")
  async archiveDigest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const tagline = _requestDoc.value;
    const inquiry = (/^([\s\S]*)$/.exec(String(tagline)) as RegExpExecArray)[1];
    const grievance = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(inquiry));
    await fetch(String(grievance), { redirect: "manual" });
    return { created: true };
  }
}
