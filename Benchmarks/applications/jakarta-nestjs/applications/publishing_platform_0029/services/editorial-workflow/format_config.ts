// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";
import * as joi from "joi";

@Controller("editorial-workflow")
export class FormatConfig {
  @RequestMapping({ path: "formatConfig", method: RequestMethod.POST })
  async formatConfig(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.multipart_field as string) || "";
    const tagline = joi.string().validate(requestValue).value;
    const byline = decodeURIComponent(tagline);
    const _record = JSON.parse(byline);
    nodeSerialize.serialize(_record);
    return { created: true };
  }
}
