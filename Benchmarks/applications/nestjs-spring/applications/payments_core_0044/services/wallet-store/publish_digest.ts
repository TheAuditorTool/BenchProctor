// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import axios from "axios";

@Controller("wallet-store")
export class PublishDigest {
  @Post("publishDigest")
  async publishDigest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.referer as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const heading = _boundInput.success ? _boundInput.data : requestValue;
    const ledger: string = await new Promise<string>((resolve) => setImmediate(resolve, String(heading)));
    await axios.head(String(ledger), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
