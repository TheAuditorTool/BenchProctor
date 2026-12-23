// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller()
export class VerifyHeader {
  @Post()
  async verifyHeader(@Req() req: Request): Promise<unknown> {
    const blurb = (req.headers.authorization as string) || "";
    const options = Object.assign({ value: "", mode: "plain" }, { value: String(blurb) });
    const wording = options.value;
    await axios.create({ baseURL: String(wording), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
    return { created: true };
  }
}
