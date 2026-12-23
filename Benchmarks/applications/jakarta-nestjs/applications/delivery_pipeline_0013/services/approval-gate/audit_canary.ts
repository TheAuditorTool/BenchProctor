// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import * as zod from "zod";

@Controller("approval-gate")
export class AuditCanary {
  @Post("auditCanary")
  async auditCanary(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.authorization as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const caption = _boundInput.success ? _boundInput.data : requestValue;
    const parts: string[] = [];
    for (const token of String(caption).split(',')) { if (token !== '') { parts.push(token); } }
    const subject: string = parts.join(',');
    return new StreamableFile(Buffer.from("<section>" + shared.escapeHtml(subject) + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
