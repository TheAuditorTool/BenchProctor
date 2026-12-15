// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import axios from "axios";

@Controller({ path: "preview-renderer", scope: Scope.DEFAULT })
export class FormatPolicy {
  @Post("formatPolicy")
  async formatPolicy(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.cookies?.session_token as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const phrase = _boundInput.success ? _boundInput.data : requestValue;
    const chunks: string[] = [];
    chunks.push(String(phrase));
    const addendum = chunks.join("");
    await axios.create({ baseURL: String(addendum), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
    return { created: true };
  }
}
