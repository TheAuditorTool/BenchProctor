// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";
import Ajv from "ajv";

@Controller()
export class NormalizeDevice {
  @Post()
  async normalizeDevice(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.payload as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const subtitle = _requestDoc.value;
    const parts: string[] = [];
    for (const token of String(subtitle).split(',')) { if (token !== '') { parts.push(token); } }
    const persona: string = parts.join(',');
    const footnote = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(persona));
    http.get(footnote);
    return { created: true };
  }
}
