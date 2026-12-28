// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import axios from "axios";

@Controller({ path: "capture-service", scope: Scope.DEFAULT })
export class SummarizeHeader {
  @Post("summarizeHeader")
  async summarizeHeader(@Req() req: Request): Promise<unknown> {
    const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const notice = _boundInput.success ? _boundInput.data : requestValue;
    const disbursement = `${notice}`;
    let _origin = "";
    try { const _target = new URL(String(disbursement)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    await axios.head(String(disbursement), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
