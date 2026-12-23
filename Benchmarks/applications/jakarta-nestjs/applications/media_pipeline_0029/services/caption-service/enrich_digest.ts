// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller("caption-service")
export class EnrichDigest {
  @RequestMapping({ path: "enrichDigest/:id", method: RequestMethod.POST })
  async enrichDigest(@Req() req: Request): Promise<unknown> {
    const phrase = (req.params.id as string) || "";
    const montage = decodeURIComponent(phrase);
    const rendition = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(montage));
    await fetch(String(rendition), { redirect: "manual" });
    return { created: true };
  }
}
