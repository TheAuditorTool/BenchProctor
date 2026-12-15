// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";
import axios from "axios";

@Controller("config-service")
export class VerifySchedule {
  @Post("verifySchedule")
  async verifySchedule(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.origin as string) || "";
    const blurb = joi.string().validate(requestValue).value;
    const handshake = String(blurb).replace(/\u0000/g, "");
    await axios.post(String(handshake), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
