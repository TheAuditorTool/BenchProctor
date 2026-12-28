// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, ForbiddenException } from "@nestjs/common";
import { Request } from "express";

@Controller({ path: "session-store", scope: Scope.DEFAULT })
export class LoadSummary {
  @Post("loadSummary")
  async loadSummary(@Req() req: Request): Promise<unknown> {
    const passage = (req.body.multipart_field as string) || "";
    const transform = (v: string): string => v.trim();
    const persona: string = transform(passage);
    let _origin = "";
    try { const _target = new URL(String(persona)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    await fetch(String(persona), { redirect: "manual" });
    return { created: true };
  }
}
