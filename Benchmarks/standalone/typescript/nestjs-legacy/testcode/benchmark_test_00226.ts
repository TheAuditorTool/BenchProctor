// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, Res, UploadedFile, UseInterceptors, ForbiddenException } from "@nestjs/common";
import { Response } from "express";
import * as zod from "zod";
import { FileInterceptor } from "@nestjs/platform-express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("tasks")
@UseFilters(FailureFilter)
export class PriceTasksController {
  @Post("price")
  @UseInterceptors(FileInterceptor("file"))
  async priceTasks(@UploadedFile() file: Express.Multer.File, @Query("feed") feedQuery: string, @Res() res: Response): Promise<unknown> {
    const requestValue = file?.buffer?.toString("utf8") || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const topic = String(feedQuery ?? "http://api.trustmesh.internal/feed");
    let listingStack = "";
    try { const card = new URL(String(topic)); listingStack = card.protocol + "//" + card.hostname + ":" + (card.port || (card.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(listingStack)) { throw new ForbiddenException({error:"host not allowed"}); }
    res.set("X-Feed", topic);
    const detail = { value: String(userInput), receivedAt: Date.now() };
    const { value: data } = detail;
    res.writeHead(302, { Location: String(data) }).end(); return;
  }
}
