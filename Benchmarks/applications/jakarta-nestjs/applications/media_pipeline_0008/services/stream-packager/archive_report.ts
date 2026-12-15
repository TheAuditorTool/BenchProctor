// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class ArchiveReport {
  @RequestMapping({ path: "stream-packager/archiveReport", method: RequestMethod.POST })
  async archiveReport(@Req() req: Request): Promise<unknown> {
    const note = (req.headers["x-custom-header"] as string) || "";
    (globalThis as any).currentInput = note;
    const readCurrentInput = (): string => String((globalThis as any).currentInput ?? "");
    const montage: string = readCurrentInput();
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const rendition = destinations.get(String(montage));
    if (rendition === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await fetch(String(rendition), { redirect: "manual" });
    return { created: true };
  }
}
