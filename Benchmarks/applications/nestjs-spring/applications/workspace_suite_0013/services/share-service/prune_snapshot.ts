// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, StreamableFile, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";

@Controller()
export class PruneSnapshot {
  @RequestMapping({ path: "share-service/pruneSnapshot", method: RequestMethod.POST })
  async pruneSnapshot(@Req() req: Request): Promise<unknown> {
    const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const notice = _boundInput.success ? _boundInput.data : requestValue;
    const parts: string[] = [];
    for (const token of String(notice).split(',')) { if (token !== '') { parts.push(token); } }
    const memo: string = parts.join(',');
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(memo)) { throw new BadRequestException({error:"invalid"}); }
    return new StreamableFile(Buffer.from("<section>" + memo + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
