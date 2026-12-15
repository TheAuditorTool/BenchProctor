// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as net from "net";
import * as zod from "zod";

@Controller()
export class LoadPolicy {
  @Post(":id")
  async loadPolicy(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.params.id as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const footnote = _boundInput.success ? _boundInput.data : requestValue;
    const remittance = footnote != null ? footnote : '';
    net.connect(80, new URL(String(remittance)).hostname);
    return { created: true };
  }
}
