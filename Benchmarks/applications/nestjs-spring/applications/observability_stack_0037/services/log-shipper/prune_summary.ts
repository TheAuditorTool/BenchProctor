// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";
import axios from "axios";

@Controller("log-shipper")
export class PruneSummary {
  @RequestMapping({ path: "pruneSummary", method: RequestMethod.POST })
  async pruneSummary(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.origin as string) || "";
    const snippet = joi.string().validate(requestValue).value;
    const gauge = await Promise.all(String(snippet).split("\n").map(async (line) => line.normalize("NFC"))).then((lines) => lines.join("\n").replace(/^\uFEFF/, ""));
    const outbound = { method: "get", url: String(gauge), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
