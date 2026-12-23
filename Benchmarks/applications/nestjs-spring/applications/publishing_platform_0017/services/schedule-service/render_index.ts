// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";
import axios from "axios";

@Controller({ path: "schedule-service", scope: Scope.DEFAULT })
export class RenderIndex {
  @Post("renderIndex")
  async renderIndex(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.referer as string) || "";
    const summary = joi.string().validate(requestValue).value;
    const _raw = summary;
    const addendum = (_raw && _raw.length > 0) ? _raw : 'default';
    const outbound = { method: "get", url: String(addendum), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
