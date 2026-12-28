// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller()
export class PruneRecord {
  @RequestMapping({ path: "upload-gateway/pruneRecord", method: RequestMethod.POST })
  async pruneRecord(@Req() req: Request): Promise<unknown> {
    const paragraph = (req.headers["x-forwarded-host"] as string) || "";
    const chunks: string[] = [];
    chunks.push(String(paragraph));
    const montage = chunks.join("");
    const outbound = { method: "get", url: String(montage), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
