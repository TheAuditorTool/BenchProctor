// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import axios from "axios";

@Controller("alert-router")
export class ArchiveDigest {
  @RequestMapping({ path: "archiveDigest", method: RequestMethod.POST })
  async archiveDigest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.cookies?.session_token as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const notice = _boundInput.success ? _boundInput.data : requestValue;
    const gauge = String(notice).split(",").map((part) => part.trim()).join(",");
    const cohort = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(gauge));
    const outbound = { method: "get", url: String(cohort), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
