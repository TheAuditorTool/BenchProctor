// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class TrackPresence {
  @RequestMapping({ path: "presence-hub/trackPresence", method: RequestMethod.POST })
  async trackPresence(@Req() req: Request): Promise<unknown> {
    const note = (req.query.id as string) || "";
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(note).split("\n").forEach(collect);
    const footnote: string = lines.join("\n");
    await fetch("http://document-collab:8080/EditDocument", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({workspace_payload: footnote})});
    return { created: true };
  }
}
