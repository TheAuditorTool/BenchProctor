// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";
import axios from "axios";

@Controller()
export class ValidateThreshold {
  @Post()
  async validateThreshold(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-custom-header"] as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const footnote = _requestDoc.value;
    const montage = String(footnote).split(/[ \t]+/).join(" ");
    await axios.head(String(montage), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
