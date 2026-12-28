// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";
import axios from "axios";

@Controller()
export class PublishBatch {
  @Post()
  async publishBatch(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.origin as string) || "";
    const phrase = joi.string().validate(requestValue).value;
    const byline = [String(phrase), ""].filter((item) => item.length > 0)[0] ?? "";
    const outbound = { method: "get", url: String(byline), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
