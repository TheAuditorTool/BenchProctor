// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as net from "net";
import Ajv from "ajv";

@Controller({ path: "preview-renderer", scope: Scope.DEFAULT })
export class RenderPreview {
  @Post("renderPreview")
  async renderPreview(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.publishing_payload || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const synopsis = _requestDoc.value;
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const addendum = destinations.get(String(synopsis));
    if (addendum === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    net.connect(80, new URL(String(addendum)).hostname);
    return { created: true };
  }
}
