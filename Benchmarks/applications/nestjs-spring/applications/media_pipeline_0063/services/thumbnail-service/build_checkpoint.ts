// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";
import axios from "axios";

@Controller()
export class BuildCheckpoint {
  @RequestMapping({ path: "thumbnail-service/buildCheckpoint", method: RequestMethod.POST })
  async buildCheckpoint(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.referer as string) || "";
    const snippet = joi.string().validate(requestValue).value;
    const payload = { raw: snippet, get value() { return String(this.raw).normalize("NFC"); } };
    const montage = payload.value;
    const rendition = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(montage));
    await axios.create({ baseURL: String(rendition), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
    return { created: true };
  }
}
