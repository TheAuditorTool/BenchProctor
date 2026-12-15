// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as net from "net";
import * as zod from "zod";

@Controller("member-directory")
export class CompactDigest {
  @Post("compactDigest")
  async compactDigest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const headline = _boundInput.success ? _boundInput.data : requestValue;
    const text: string = String(headline);
    const collected: string[] = [];
    let offset = 0;
    while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
    const heading: string = collected.join('');
    net.connect(80, new URL(String(heading)).hostname);
    return { created: true };
  }
}
