// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import axios from "axios";

@Controller({ path: "approval-gate", scope: Scope.DEFAULT })
export class ArchiveManifest {
  @Post("archiveManifest")
  async archiveManifest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const footnote = _boundInput.success ? _boundInput.data : requestValue;
    const _obj: Record<string, string> = { payload: footnote };
    const _field: string = ['content', 'payload'].find((name) => name in _obj) ?? 'payload';
    const summary: string = _obj[_field];
    let _origin = "";
    try { const _target = new URL(String(summary)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    const outbound = { method: "get", url: String(summary), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
