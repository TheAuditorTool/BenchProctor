// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";
import * as joi from "joi";
import axios from "axios";

@Controller("watermark-service")
export class PruneConfig {
  @Post("pruneConfig")
  async pruneConfig(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.origin as string) || "";
    const phrase = joi.string().validate(requestValue).value;
    const montage = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", phrase);
    const rendition = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(montage));
    await axios.create({ baseURL: String(rendition), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
    return { created: true };
  }
}
