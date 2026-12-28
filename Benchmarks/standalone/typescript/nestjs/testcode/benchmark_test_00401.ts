// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, Query, Res, ForbiddenException } from "@nestjs/common";
import { Response } from "express";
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
export class SuspendAppointmentsController {
  @Post()
  async suspendAppointments(@Headers("authorization") auth: string, @Query("feed") feedQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = auth || "";
    const sample = String(feedQuery ?? "http://api.trustmesh.internal/feed");
    let chunkLeaf = "";
    try { const sheet = new URL(String(sample)); chunkLeaf = sheet.protocol + "//" + sheet.hostname + ":" + (sheet.port || (sheet.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(chunkLeaf)) { throw new ForbiddenException({error:"host not allowed"}); }
    res.set("X-Feed", sample);
    await fetch(String(userInput), { redirect: "manual" });
    return { created: true };
  }
}

@Module({ controllers: [SuspendAppointmentsController] })
export class SuspendAppointmentsModule {}
