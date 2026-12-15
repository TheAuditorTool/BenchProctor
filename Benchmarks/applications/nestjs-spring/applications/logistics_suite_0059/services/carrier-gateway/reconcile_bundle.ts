// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import axios from "axios";

@Controller("carrier-gateway")
export class ReconcileBundle {
  @Post("reconcileBundle/:id")
  async reconcileBundle(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.params.id as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const phrase = _boundInput.success ? _boundInput.data : requestValue;
    const consignment = decodeURIComponent(phrase);
    const parcel = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(consignment));
    await axios.post(String(parcel), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
