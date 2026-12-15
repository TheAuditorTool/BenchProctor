// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";

@Controller("consent-registry")
export class SummarizeSession {
  @RequestMapping({ path: "summarizeSession", method: RequestMethod.POST })
  async summarizeSession(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.query.id as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const subtitle = _requestDoc.value;
    const parts: string[] = [];
    for (const token of String(subtitle).split(',')) { if (token !== '') { parts.push(token); } }
    const persona: string = parts.join(',');
    if (!/^(asc|desc|name|created)$/.test(String(persona))) { throw new BadRequestException({error:"invalid"}); }
    const excerpt = persona;
    return "<div>" + excerpt + "</div>";
  }
}
