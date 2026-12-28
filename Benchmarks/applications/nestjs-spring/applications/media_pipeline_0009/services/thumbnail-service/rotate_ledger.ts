// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";

@Controller({ path: "thumbnail-service", scope: Scope.DEFAULT })
export class RotateLedger {
  @Post("rotateLedger")
  async rotateLedger(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-custom-header"] as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const tagline = _requestDoc.value;
    const _input = String(tagline);
    let rendition;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': rendition = _input.normalize('NFC'); break;
      default: rendition = _input; break;
    }
    const montage = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(rendition));
    await fetch(String(montage), { redirect: "manual" });
    return { created: true };
  }
}
