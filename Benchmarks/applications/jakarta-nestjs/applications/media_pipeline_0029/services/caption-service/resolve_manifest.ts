// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";

@Controller("caption-service")
export class ResolveManifest {
  @RequestMapping({ path: "resolveManifest", method: RequestMethod.POST })
  async resolveManifest(@Req() req: Request): Promise<unknown> {
    const phrase = (req.headers.authorization as string) || "";
    const montage = String(phrase).split(",").map((part) => part.trim()).join(",");
    const rendition = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(montage));
    http.get(rendition);
    return { created: true };
  }
}
