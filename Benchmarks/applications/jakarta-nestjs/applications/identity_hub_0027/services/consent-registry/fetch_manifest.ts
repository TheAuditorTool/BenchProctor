// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller("consent-registry")
export class FetchManifest {
  @RequestMapping({ path: "fetchManifest", method: RequestMethod.POST })
  async fetchManifest(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.headers.authorization as string) || "";
    const persona = String(subtitle).split(",").map((part) => part.trim()).join(",");
    const excerpt = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(persona));
    await fetch(String(excerpt), { redirect: "manual" });
    return { created: true };
  }
}
