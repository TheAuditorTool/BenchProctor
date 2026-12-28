// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import axios from "axios";

@Controller()
export class VerifyToken {
  @Post()
  async verifyToken(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const subtitle = _boundInput.success ? _boundInput.data : requestValue;
    class InputCarrier { readonly value: string; constructor(value: unknown) { this.value = String(value ?? ""); } }
    const _carrier = new InputCarrier(subtitle);
    const persona: string = _carrier.value;
    let _origin = "";
    try { const _target = new URL(String(persona)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    await axios.head(String(persona), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
