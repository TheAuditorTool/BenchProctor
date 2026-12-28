// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class ReconcileRecord {
  @RequestMapping({ path: "revision-store/reconcileRecord", method: RequestMethod.POST })
  async reconcileRecord(@Req() req: Request): Promise<unknown> {
    const phrase = (req.headers["x-forwarded-host"] as string) || "";
    const byline = String(phrase).replace(/\u0000/g, "");
    const addendum = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(byline));
    await fetch(String(addendum), { redirect: "manual" });
    return { created: true };
  }
}
