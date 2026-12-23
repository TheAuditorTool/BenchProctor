// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("manifest-builder")
export class AnnotatePolicy {
  @Post("annotatePolicy/:id")
  async annotatePolicy(@Req() req: Request): Promise<unknown> {
    const wording = (req.params.id as string) || "";
    function normalize(value: string): string { return value.normalize("NFC"); }
    const parcel: string = normalize(wording);
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const consignment = destinations.get(String(parcel));
    if (consignment === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.head(String(consignment), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
