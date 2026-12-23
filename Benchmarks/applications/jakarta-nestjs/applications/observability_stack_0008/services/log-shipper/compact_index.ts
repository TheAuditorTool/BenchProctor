// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";
import axios from "axios";

@Controller("log-shipper")
export class CompactIndex {
  @RequestMapping({ path: "compactIndex", method: RequestMethod.POST })
  async compactIndex(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.origin as string) || "";
    const preface = joi.string().validate(requestValue).value;
    const gauge = [String(preface), ""].filter((item) => item.length > 0)[0] ?? "";
    const cohort = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(gauge));
    await axios.post(String(cohort), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
