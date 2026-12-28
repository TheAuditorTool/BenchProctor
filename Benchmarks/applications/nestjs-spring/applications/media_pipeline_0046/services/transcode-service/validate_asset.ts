// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";
import axios from "axios";

@Controller("transcode-service")
export class ValidateAsset {
  @RequestMapping({ path: "validateAsset", method: RequestMethod.POST })
  async validateAsset(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.origin as string) || "";
    const remark = joi.string().validate(requestValue).value;
    const montage = String(remark).replace(/\u0000/g, "");
    const rendition = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(montage));
    await axios.post(String(rendition), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
