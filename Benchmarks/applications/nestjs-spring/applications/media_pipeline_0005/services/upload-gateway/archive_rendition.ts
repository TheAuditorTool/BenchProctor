// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";

@Controller()
export class ArchiveRendition {
  @Post()
  async archiveRendition(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.query.id as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const footnote = _requestDoc.value;
    const _raw = footnote;
    const montage = (_raw && _raw.length > 0) ? _raw : 'default';
    const rendition = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(montage));
    await fetch(String(rendition), { redirect: "manual" });
    return { created: true };
  }
}
