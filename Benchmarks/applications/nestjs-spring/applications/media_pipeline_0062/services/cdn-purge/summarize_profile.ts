// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";
import axios from "axios";

@Controller("cdn-purge")
export class SummarizeProfile {
  @Post("summarizeProfile")
  async summarizeProfile(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.origin as string) || "";
    const passage = joi.string().validate(requestValue).value;
    const fields = new Map([["value", String(passage)]]);
    const rendition = fields.get("value") ?? "";
    const montage = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(rendition));
    const outbound = { method: "get", url: String(montage), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
