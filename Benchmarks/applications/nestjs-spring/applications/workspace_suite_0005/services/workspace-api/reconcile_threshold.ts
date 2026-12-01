// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";

@Controller("workspace-api")
export class ReconcileThreshold {
  @Post("reconcileThreshold")
  async reconcileThreshold(@Req() req: Request): Promise<unknown> {
    const citation = (req.headers.origin as string) || "";
    (globalThis as any).lastRequestValue = citation;
    const snippet: string = (globalThis as any).lastRequestValue;
    let _host = "";
    try { _host = new URL(String(snippet)).hostname; } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { throw new ForbiddenException({error:"host not allowed"}); }
    const caption = snippet;
    http.get(caption);
    return { created: true };
  }
}
