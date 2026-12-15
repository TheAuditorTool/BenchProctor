// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";

@Controller()
export class AnnotateReceipt {
  @RequestMapping({ path: "sampling-config/annotateReceipt", method: RequestMethod.POST })
  async annotateReceipt(@Req() req: Request): Promise<unknown> {
    const tagline = (req.headers["x-custom-header"] as string) || "";
    const gauge = String(tagline).split(",").map((part) => part.trim()).join(",");
    let _origin = "";
    try { const _target = new URL(String(gauge)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    const cohort = gauge;
    http.get(cohort);
    return { created: true };
  }
}
