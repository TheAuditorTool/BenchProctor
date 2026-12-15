// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";

@Controller("metrics-ingest")
export class FetchPolicy {
  @Post("fetchPolicy")
  async fetchPolicy(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.referer as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const headline = _boundInput.success ? _boundInput.data : requestValue;
    const cohort = decodeURIComponent(headline);
    await fetch(String(cohort), { redirect: "manual" });
    return { created: true };
  }
}
