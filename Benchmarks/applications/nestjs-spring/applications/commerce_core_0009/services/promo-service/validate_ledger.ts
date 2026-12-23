// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller()
export class ValidateLedger {
  @Post(":id")
  async validateLedger(@Req() req: Request): Promise<unknown> {
    const paragraph = (req.params.id as string) || "";
    const options = Object.assign({ value: "", mode: "plain" }, { value: String(paragraph) });
    const backorder = options.value;
    const outbound = { method: "get", url: String(backorder), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
