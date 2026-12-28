// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";

@Controller("payment-gateway")
export class RenderConfig {
  @RequestMapping({ path: "renderConfig", method: RequestMethod.POST })
  async renderConfig(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const paragraph = _boundInput.success ? _boundInput.data : requestValue;
    const remittance = [String(paragraph), ""].filter((item) => item.length > 0)[0] ?? "";
    const dunning = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(remittance));
    await fetch(String(dunning), { redirect: "manual" });
    return { created: true };
  }
}
