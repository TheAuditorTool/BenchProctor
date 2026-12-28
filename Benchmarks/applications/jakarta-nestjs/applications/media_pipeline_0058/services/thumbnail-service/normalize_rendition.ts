// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller()
export class NormalizeRendition {
  @RequestMapping({ path: "thumbnail-service/normalizeRendition", method: RequestMethod.POST })
  async normalizeRendition(@Req() req: Request): Promise<unknown> {
    const memo = (req.headers["x-custom-header"] as string) || "";
    const rendition = (/^([\s\S]*)$/.exec(String(memo)) as RegExpExecArray)[1];
    await axios.create({ baseURL: String(rendition), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
    return { created: true };
  }
}
