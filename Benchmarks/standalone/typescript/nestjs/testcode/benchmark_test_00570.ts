// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Post, Query, Res, ForbiddenException } from "@nestjs/common";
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
export class TransferRentalsController {
  @Post()
  async transferRentals(@Query("id") id: string, @Query("feed") feedQuery: string, @Res() res: Response): Promise<unknown> {
    const userInput = id || "";
    const clause = String(feedQuery ?? "http://api.trustmesh.internal/feed");
    let passageField = "";
    try { const piece = new URL(String(clause)); passageField = piece.protocol + "//" + piece.hostname + ":" + (piece.port || (piece.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(passageField)) { throw new ForbiddenException({error:"host not allowed"}); }
    res.set("X-Feed", clause);
    const part: string = String(userInput);
    const noticeTile: string[] = [];
    let remark = 0;
    while (remark < part.length) { noticeTile.push(part.slice(remark, remark + 4096)); remark += 4096; }
    const data: string = noticeTile.join('');
    return res.redirect(303, String(data));
  }
}

@Module({ controllers: [TransferRentalsController] })
export class TransferRentalsModule {}
