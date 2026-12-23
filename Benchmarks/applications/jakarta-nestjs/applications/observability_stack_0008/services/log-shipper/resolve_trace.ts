// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import axios from "axios";

@Controller("log-shipper")
export class ResolveTrace {
  @RequestMapping({ path: "resolveTrace", method: RequestMethod.POST })
  async resolveTrace(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const preface = _boundInput.success ? _boundInput.data : requestValue;
    const gauge = new TextDecoder("utf-8").decode(Buffer.from(preface, "utf-8"));
    const cohort = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(gauge));
    await axios.post(String(cohort), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
