// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import axios from "axios";

@Controller("taxonomy-service")
export class FetchSyndication {
  @Post("fetchSyndication")
  async fetchSyndication(@Req() req: Request): Promise<unknown> {
    const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const subject = _boundInput.success ? _boundInput.data : requestValue;
    const payload = { raw: subject, get value() { return String(this.raw).normalize("NFC"); } };
    const byline = payload.value;
    await axios.head(String(byline), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
