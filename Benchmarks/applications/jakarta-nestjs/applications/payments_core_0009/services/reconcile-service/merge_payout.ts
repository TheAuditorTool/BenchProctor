// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller()
export class MergePayout {
  @RequestMapping({ path: "reconcile-service/mergePayout", method: RequestMethod.POST })
  async mergePayout(@Req() req: Request): Promise<unknown> {
    const headline = (req.body?.multipart_field as string) || "";
    const [ledger] = String(headline).split(',');
    await axios.create({ baseURL: String(ledger), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
    return { created: true };
  }
}
