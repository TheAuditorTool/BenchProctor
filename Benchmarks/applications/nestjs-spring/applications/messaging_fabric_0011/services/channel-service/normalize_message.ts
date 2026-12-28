// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";
import axios from "axios";

@Controller({ path: "channel-service", scope: Scope.DEFAULT })
export class NormalizeMessage {
  @Post("normalizeMessage")
  async normalizeMessage(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.origin as string) || "";
    const headline = joi.string().validate(requestValue).value;
    const bulletin = [String(headline), ""].filter((item) => item.length > 0)[0] ?? "";
    await axios.create({ baseURL: String(bulletin), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
    return { created: true };
  }
}
