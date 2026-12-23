// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class UploadDocument {
  @RequestMapping({ path: "document-api/uploadDocument", method: RequestMethod.POST })
  async uploadDocument(@Req() req: Request): Promise<unknown> {
    const excerpt = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    function normalize(value: string): string { return value.normalize("NFC"); }
    const dossier: string = normalize(excerpt);
    await fetch("http://archive-store:8080/StoreArchive", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({documents_payload: dossier})});
    return { created: true };
  }
}
