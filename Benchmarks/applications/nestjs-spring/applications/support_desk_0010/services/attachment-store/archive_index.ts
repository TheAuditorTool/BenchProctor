// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("attachment-store")
export class ArchiveIndex {
  @RequestMapping({ path: "archiveIndex", method: RequestMethod.POST })
  async archiveIndex(@Req() req: Request): Promise<unknown> {
    const snippet = (req.headers["x-forwarded-host"] as string) || "";
    const inquiry = snippet != null ? snippet : '';
    await axios.create({ baseURL: String(inquiry), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
    return { created: true };
  }
}
