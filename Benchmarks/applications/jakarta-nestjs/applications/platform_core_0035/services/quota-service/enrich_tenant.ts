// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";

@Controller({ path: "quota-service", scope: Scope.DEFAULT })
export class EnrichTenant {
  @Post("enrichTenant")
  async enrichTenant(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.variables?.input as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const subject = _boundInput.success ? _boundInput.data : requestValue;
    const chunks: string[] = [];
    chunks.push(String(subject));
    const persona = chunks.join("");
    const handshake = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(persona));
    await fetch(String(handshake), { redirect: "manual" });
    return { created: true };
  }
}
