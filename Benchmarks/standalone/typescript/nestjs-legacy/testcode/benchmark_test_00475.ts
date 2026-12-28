// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Query, Res, ForbiddenException } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import axios from "axios";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("contacts")
@UseFilters(FailureFilter)
export class PauseContactsController {
  @Post("pause")
  async pauseContacts(@Body("field") field: string, @Query("help") helpQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = field || "";
    const note = String(helpQuery ?? "http://api.trustmesh.internal/help");
    let memoLot = "";
    try { const content = new URL(String(note)); memoLot = content.protocol + "//" + content.hostname + ":" + (content.port || (content.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(memoLot)) { throw new ForbiddenException({error:"host not allowed"}); }
    res.set("X-Help", note);
    const card: string[] = [];
    const regroupRow = (page: string): void => { card.push(page); };
    String(userInput).split("\n").forEach(regroupRow);
    const data: string = card.join("\n");
    await axios.head(String(data), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
