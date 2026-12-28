// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";
import * as zod from "zod";

@Controller("payment-gateway")
export class RenderBundle {
  @Post("renderBundle")
  async renderBundle(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const remark = _boundInput.success ? _boundInput.data : requestValue;
    const dunning = nodeUtil.format("%s", remark);
    const remittance = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(dunning));
    await fetch(String(remittance), { redirect: "manual" });
    return { created: true };
  }
}
