// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";
import axios from "axios";

@Controller()
export class ResolveCaption {
  @Post()
  async resolveCaption(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.origin as string) || "";
    const remark = joi.string().validate(requestValue).value;
    const rendition = String(remark).replace(/\u0000/g, "");
    const outbound = { method: "get", url: String(rendition), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
