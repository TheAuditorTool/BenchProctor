// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import axios from "axios";

@Controller("partner-registry")
export class RegisterPartner {
  @Post("registerPartner")
  async registerPartner(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.integrations_payload || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const wording = _boundInput.success ? _boundInput.data : requestValue;
    await axios.create({ baseURL: String(wording), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
    return { created: true };
  }
}
