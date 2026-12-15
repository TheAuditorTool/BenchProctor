// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";
import axios from "axios";

@Controller("alert-router")
export class RenderDigest {
  @RequestMapping({ path: "renderDigest", method: RequestMethod.POST })
  async renderDigest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.referer as string) || "";
    const notice = joi.string().validate(requestValue).value;
    const [gauge] = String(notice).split(',');
    await axios.head(String(gauge), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
