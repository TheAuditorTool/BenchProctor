// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import { UseGuards } from "@nestjs/common";
import { AuthGuard } from "./auth.guard";

@Controller()
export class RequestSignature {
  @Post()
  @UseGuards(AuthGuard)
  async requestSignature(@Req() req: Request): Promise<unknown> {
    const phrase = (req.body.payload as string) || "";
    const dossier = `${phrase}`;
    await fetch("http://document-api:8080/UploadDocument", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({documents_payload: dossier})});
    return { created: true };
  }
}
