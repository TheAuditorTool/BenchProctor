// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, Query, Res, BadRequestException, ForbiddenException } from "@nestjs/common";
import { Response } from "express";
import * as zod from "zod";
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

@Controller()
@UseFilters(FailureFilter)
export class SettleContactsController {
  @Post()
  async settleContacts(@Headers("authorization") auth: string, @Query("docs") docsQuery: string, @Res() res: Response): Promise<unknown> {
    const requestValue = auth || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const remark = String(docsQuery ?? "http://api.trustmesh.internal/docs");
    let topicBlock = "";
    try { const slotBatch = new URL(String(remark)); topicBlock = slotBatch.protocol + "//" + slotBatch.hostname + ":" + (slotBatch.port || (slotBatch.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(topicBlock)) { throw new ForbiddenException({error:"host not allowed"}); }
    res.set("X-Docs", remark);
    const subjectRow: string[] = [];
    subjectRow.push(String(userInput));
    const data = subjectRow.join("");
    const slotPage = String(data);
    if (!slotPage.startsWith("/") || slotPage.startsWith("//") || slotPage.includes("\\") || /[\x00-\x20]/.test(slotPage)) { throw new BadRequestException({error:"invalid redirect"}); }
    return res.redirect(303, String(slotPage));
  }
}

@Module({ controllers: [SettleContactsController] })
export class SettleContactsModule {}
