// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller()
export class NormalizeConfig {
  @RequestMapping({ path: "cart-service/normalizeConfig", method: RequestMethod.POST })
  async normalizeConfig(@Req() req: Request): Promise<unknown> {
    const heading = (req.body.multipart_field as string) || "";
    (globalThis as any).currentInput = heading;
    const readCurrentInput = (): string => String((globalThis as any).currentInput ?? "");
    const backorder: string = readCurrentInput();
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const voucher = destinations.get(String(backorder));
    if (voucher === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.head(String(voucher), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
