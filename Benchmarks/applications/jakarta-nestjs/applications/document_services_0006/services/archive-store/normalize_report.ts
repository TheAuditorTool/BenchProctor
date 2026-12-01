// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("archive-store")
export class NormalizeReport {
  @Post("normalizeReport/:id")
  async normalizeReport(@Req() req: Request): Promise<unknown> {
    const memo = (req.params.id as string) || "";
    (globalThis as any).lastRequestValue = memo;
    const addendum: string = (globalThis as any).lastRequestValue;
    let _host = "";
    try { _host = new URL(String(addendum)).hostname; } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { throw new ForbiddenException({error:"host not allowed"}); }
    const dossier = addendum;
    const outbound = { method: "get", url: String(dossier), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
