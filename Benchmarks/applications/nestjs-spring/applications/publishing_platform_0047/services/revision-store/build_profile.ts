// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import axios from "axios";

@Controller("revision-store")
export class BuildProfile {
  @RequestMapping({ path: "buildProfile", method: RequestMethod.POST })
  async buildProfile(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.query.id as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const synopsis = _boundInput.success ? _boundInput.data : requestValue;
    const byline = decodeURIComponent(synopsis);
    const addendum = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(byline));
    await axios.create({ baseURL: String(addendum), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
    return { created: true };
  }
}
