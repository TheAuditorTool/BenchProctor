// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";

@Controller()
export class VerifyDigest {
  @Post()
  async verifyDigest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const caption = _boundInput.success ? _boundInput.data : requestValue;
    (globalThis as any).currentInput = caption;
    const readCurrentInput = (): string => String((globalThis as any).currentInput ?? "");
    const headline: string = readCurrentInput();
    let _origin = "";
    try { const _target = new URL(String(headline)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    await fetch(String(headline), { redirect: "manual" });
    return { created: true };
  }
}
