// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";
import axios from "axios";

@Controller()
export class FormatSchedule {
  @Post()
  async formatSchedule(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.multipart_field as string) || "";
    const citation = joi.string().validate(requestValue).value;
    const [rendition] = String(citation).split(',');
    const montage = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(rendition));
    const outbound = { method: "get", url: String(montage), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
