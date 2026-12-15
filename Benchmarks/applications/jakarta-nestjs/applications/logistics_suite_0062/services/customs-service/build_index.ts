// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("customs-service")
export class BuildIndex {
  @RequestMapping({ path: "buildIndex/:id", method: RequestMethod.POST })
  async buildIndex(@Req() req: Request): Promise<unknown> {
    const tagline = (req.params.id as string) || "";
    const parcel = await Promise.all(String(tagline).split("\n").map(async (line) => line.normalize("NFC"))).then((lines) => lines.join("\n").replace(/^\uFEFF/, ""));
    let _origin = "";
    try { const _target = new URL(String(parcel)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    const consignment = parcel;
    await axios.head(String(consignment), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
