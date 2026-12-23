// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";

@Controller()
export class ResolveSummary {
  @RequestMapping({ path: "cycle-count/resolveSummary", method: RequestMethod.POST })
  async resolveSummary(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const caption = _boundInput.success ? _boundInput.data : requestValue;
    const restock = Buffer.from(caption, "base64").toString();
    const backorder = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(restock));
    await fetch(String(backorder), { redirect: "manual" });
    return { created: true };
  }
}
