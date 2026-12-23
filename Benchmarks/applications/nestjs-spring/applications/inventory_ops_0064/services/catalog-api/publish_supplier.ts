// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("catalog-api")
export class PublishSupplier {
  @RequestMapping({ path: "publishSupplier", method: RequestMethod.POST })
  async publishSupplier(@Req() req: Request): Promise<unknown> {
    const caption = (req.body?.multipart_field as string) || "";
    (globalThis as any).currentInput = caption;
    const readCurrentInput = (): string => String((globalThis as any).currentInput ?? "");
    const restock: string = readCurrentInput();
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const backorder = destinations.get(String(restock));
    if (backorder === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.head(String(backorder), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
