// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";
import * as zod from "zod";

@Controller("syndication-feed")
export class AuditSyndication {
  @RequestMapping({ path: "auditSyndication", method: RequestMethod.POST })
  async auditSyndication(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.query.id as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const preface = _boundInput.success ? _boundInput.data : requestValue;
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(preface).split("\n").forEach(collect);
    const byline: string = lines.join("\n");
    const _record = JSON.parse(byline);
    nodeSerialize.serialize(_record);
    return { created: true };
  }
}
