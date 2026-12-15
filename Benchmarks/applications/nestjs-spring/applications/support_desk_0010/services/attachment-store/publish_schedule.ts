// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";

@Controller("attachment-store")
export class PublishSchedule {
  @RequestMapping({ path: "publishSchedule/:id", method: RequestMethod.POST })
  async publishSchedule(@Req() req: Request): Promise<unknown> {
    const snippet = (req.params.id as string) || "";
    const transform = (v: string): string => v.trim();
    const inquiry: string = transform(snippet);
    let _origin = "";
    try { const _target = new URL(String(inquiry)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    const grievance = inquiry;
    await fetch(String(grievance), { redirect: "manual" });
    return { created: true };
  }
}
